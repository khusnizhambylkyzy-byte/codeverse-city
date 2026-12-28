#!/bin/bash
# Local copy of the Neon stack for tests: PostgreSQL + PostgREST on :3999. usage: testdb.sh DIR  (DIR must hold the postgrest binary)
set -e; D=$1; B=/usr/lib/postgresql/16/bin; rm -rf $D/pg; mkdir -p $D/pg; chown postgres $D/pg; P="runuser -u postgres --"
$P $B/initdb -D $D/pg -E UTF8 --locale=C.UTF-8 -A trust >/dev/null; $P $B/pg_ctl -D $D/pg -o "-p 5499 -k /tmp" -l /tmp/cvc-pg.log -w start >/dev/null
psql -h /tmp -p 5499 -U postgres -qc "create role anonymous nologin; create role authenticator login noinherit; grant anonymous to authenticator"
psql -h /tmp -p 5499 -U postgres -v ON_ERROR_STOP=1 -q -f backend/database.sql -At | tail -1
printf 'db-uri="postgres://authenticator@127.0.0.1:5499/postgres"\ndb-schemas="public"\njwt-secret="local-test-secret-local-test-secret"\nserver-port=3999\n' > $D/p.conf
setsid nohup $D/postgrest $D/p.conf >$D/postgrest.log 2>&1 & sleep 1.5
