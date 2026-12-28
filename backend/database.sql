-- CodeVerse City: shared database for Neon (also works on Supabase). First enable Data API with Neon Auth, then paste this whole file into
-- SQL Editor and press Run (safe to run again: records stay).
-- The last result row shows the TEACHER KEY: a teacher types it once, when creating their account.
-- Everything is in the closed schema "cvc". The site can only call one function, cvc_api, which checks every request itself.
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;
create schema if not exists cvc;
revoke all on schema cvc from public;

create table if not exists cvc.secret (one boolean primary key default true check (one), pepper text not null, teacher_key text not null);
insert into cvc.secret (pepper, teacher_key) values (encode(extensions.gen_random_bytes(32), 'hex'), upper(encode(extensions.gen_random_bytes(5), 'hex'))) on conflict do nothing;
create table if not exists cvc.teachers (id uuid primary key default gen_random_uuid(), login text unique not null, name text not null, pass text not null, edits jsonb not null default '{}');
create table if not exists cvc.classes (id text primary key, teacher uuid not null references cvc.teachers on delete cascade, code text unique not null, pack jsonb not null);
create table if not exists cvc.students (id text primary key, teacher uuid not null references cvc.teachers on delete cascade, class_id text references cvc.classes on delete set null, code_hash text unique not null,
  data jsonb not null, t jsonb not null default '{}', rev int not null default 1, changed timestamptz not null default clock_timestamp());
create index if not exists students_teacher on cvc.students (teacher, changed);
create index if not exists students_class on cvc.students (class_id);
create table if not exists cvc.sessions (token text primary key, teacher uuid references cvc.teachers on delete cascade, student text references cvc.students on delete cascade, until timestamptz not null);
create table if not exists cvc.fails (ip text not null, at timestamptz not null default now());
create index if not exists fails_ip on cvc.fails (ip, at);
alter table cvc.secret enable row level security; alter table cvc.teachers enable row level security; alter table cvc.classes enable row level security;
alter table cvc.students enable row level security; alter table cvc.sessions enable row level security; alter table cvc.fails enable row level security;

-- Codes and tokens are kept only as hashes.
create or replace function cvc.h(s text) returns text language sql stable set search_path = '' as $$ select encode(sha256(convert_to(k.pepper || s, 'UTF8')), 'hex') from cvc.secret k $$;
create or replace function cvc.norm(s text) returns text language sql immutable set search_path = '' as $$ select lower(regexp_replace(coalesce(s, ''), '\s', '', 'g')) $$;
create or replace function cvc.ip() returns text language sql stable set search_path = '' as $$
  select left(coalesce(h->>'cf-connecting-ip', trim(split_part(coalesce(h->>'x-forwarded-for', 'none'), ',', 1))), 60) from (select coalesce(nullif(current_setting('request.headers', true), ''), '{}')::jsonb h) x $$;
create or replace function cvc.fail(e text) returns jsonb language plpgsql set search_path = '' as $$ begin insert into cvc.fails (ip) values (cvc.ip()); return jsonb_build_object('error', e); end $$;
create or replace function cvc.open_session(te uuid, st text) returns text language plpgsql set search_path = '' as $$
declare k text := encode(extensions.gen_random_bytes(24), 'hex'); begin
  delete from cvc.sessions where until < now(); insert into cvc.sessions values (cvc.h(k), te, st, now() + case when st is null then interval '12 hours' else interval '180 days' end); return k; end $$;
create or replace function cvc.weak(c text) returns boolean language sql immutable set search_path = '' as $$ select length(c) < 6 or length(c) > 40 or c ~ '^(.)\1+$' or c in ('123456','1234567','12345678','123456789','1234567890','654321','123123','111222','qwerty','qwerty123','password','abcdef','abc123','йцукен','python') $$;
create or replace function cvc.new_code() returns text language plpgsql set search_path = '' as $$
declare a text := 'abcdefghjkmnpqrstuvwxyz23456789'; b bytea; c text; begin loop b := extensions.gen_random_bytes(8); c := ''; for i in 0..7 loop c := c || substr(a, get_byte(b, i) % 31 + 1, 1); end loop;
  exit when not exists (select 1 from cvc.students where code_hash = cvc.h(c)); end loop; return c; end $$;
create or replace function cvc.good(d jsonb, i text) returns boolean language sql immutable set search_path = '' as $$
  select coalesce(jsonb_typeof(d) = 'object' and d->>'id' = i and i ~ '^[A-Za-z0-9-]{4,40}$' and length(d->>'name') between 1 and 40 and d->>'grade' in ('5','6','7','8','9') and octet_length(d::text) < 2000000, false) $$;
-- What a student receives with every sync: the teacher's marks, and the class with its tasks and schedule.
create or replace function cvc.for_student(sid text) returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object('rev', s.rev, 't', s.t, 'classId', s.class_id, 'pack', c.pack, 'edits', e.edits, 'sig', md5(concat_ws('|', s.t, s.class_id, c.pack, e.edits))) from cvc.students s join cvc.teachers e on e.id = s.teacher left join cvc.classes c on c.id = s.class_id where s.id = sid $$;

-- Most syncs bring no news: then only the revision goes back, which keeps the monthly traffic small.
create or replace function cvc.news(sid text, seen text) returns jsonb language sql stable set search_path = '' as $$ select case when a->>'sig' = seen then jsonb_build_object('rev', a->'rev', 'same', true) else a end from (select cvc.for_student(sid) a) x $$;

create or replace function public.cvc_api(action text, p jsonb default '{}') returns jsonb language plpgsql security definer set search_path = '' as $$
declare s cvc.students; te cvc.teachers; c cvc.classes; x jsonb; k text; cd text; made jsonb := '[]'; n int; since timestamptz; begin
  if octet_length(p::text) > 6000000 then return '{"error":"big"}'; end if;
  if action in ('enter','join','tin','treg','code') then
    delete from cvc.fails f where f.at < now() - interval '1 hour';
    -- A school often shares one address, so the limit is generous. Addresses can be forged or missing, so there is also a limit for everybody together.
    if (select count(*) filter (where f.ip = cvc.ip() and f.ip <> 'none') >= 60 or count(*) >= 400 from cvc.fails f where f.at > now() - interval '10 minutes') then return '{"error":"wait"}'; end if;
  end if;

  if action = 'ping' then return '{"ok":true}';
  elsif action = 'enter' then -- one field for everybody: a personal code signs in, a class code starts registration
    cd := cvc.norm(p->>'code'); select * into s from cvc.students q where q.code_hash = cvc.h(cd);
    if found then return cvc.for_student(s.id) || jsonb_build_object('token', cvc.open_session(null, s.id), 'data', s.data); end if;
    select * into c from cvc.classes q where q.code = cd; if found then return jsonb_build_object('klass', c.pack->'klass'); end if;
    return cvc.fail('none');
  elsif action = 'join' then
    select * into c from cvc.classes q where q.code = cvc.norm(p->>'klass'); if not found then return cvc.fail('none'); end if;
    cd := cvc.norm(p->>'code'); if cvc.weak(cd) then return '{"error":"weak"}'; end if;
    if not cvc.good(p->'data', p->'data'->>'id') then return '{"error":"bad"}'; end if;
    if (select count(*) from cvc.students q where q.class_id = c.id) >= 60 then return '{"error":"full"}'; end if;
    if exists (select 1 from cvc.students q where q.code_hash = cvc.h(cd)) or exists (select 1 from cvc.classes q where q.code = cd) then return cvc.fail('taken'); end if;
    if exists (select 1 from cvc.students q where q.id = p->'data'->>'id') then return '{"error":"id"}'; end if;
    insert into cvc.students (id, teacher, class_id, code_hash, data) values (p->'data'->>'id', c.teacher, c.id, cvc.h(cd), p->'data') returning * into s;
    return cvc.for_student(s.id) || jsonb_build_object('token', cvc.open_session(null, s.id));
  elsif action = 'treg' then
    if upper(cvc.norm(p->>'key')) <> (select q.teacher_key from cvc.secret q) then return cvc.fail('key'); end if;
    if length(cvc.norm(p->>'login')) < 3 or length(coalesce(p->>'pass','')) < 8 or length(trim(coalesce(p->>'name',''))) < 2 then return '{"error":"weak"}'; end if;
    if exists (select 1 from cvc.teachers q where q.login = cvc.norm(p->>'login')) then return '{"error":"taken"}'; end if;
    insert into cvc.teachers (login, name, pass) values (cvc.norm(p->>'login'), left(trim(p->>'name'), 40), extensions.crypt(p->>'pass', extensions.gen_salt('bf', 10))) returning * into te;
    return jsonb_build_object('token', cvc.open_session(te.id, null), 'name', te.name);
  elsif action = 'tin' then
    select * into te from cvc.teachers q where q.login = cvc.norm(p->>'login');
    if not found or te.pass <> extensions.crypt(coalesce(p->>'pass', ''), te.pass) then return cvc.fail('pass'); end if;
    return jsonb_build_object('token', cvc.open_session(te.id, null), 'name', te.name);
  elsif action = 'out' then delete from cvc.sessions q where q.token = cvc.h(p->>'token'); return '{"ok":true}';
  end if;

  -- student actions
  if action in ('sync','code','expo','delete_me') then
    select q.* into s from cvc.sessions z join cvc.students q on q.id = z.student where z.token = cvc.h(p->>'token') and z.until > now() for update of q; if not found then return '{"error":"auth"}'; end if;
    if action = 'sync' then
      if p->'data' is not null and jsonb_typeof(p->'data') = 'object' then
        if (p->>'rev')::int is distinct from s.rev then return cvc.for_student(s.id) || jsonb_build_object('data', s.data, 'conflict', true); end if;
        if not cvc.good(p->'data', s.id) then return '{"error":"bad"}'; end if;
        update cvc.students q set data = p->'data', rev = q.rev + 1, changed = clock_timestamp() where q.id = s.id; return cvc.news(s.id, p->>'sig');
      end if;
      return cvc.news(s.id, p->>'sig') || case when (p->>'rev')::int is distinct from s.rev then jsonb_build_object('data', s.data) else '{}' end;
    elsif action = 'code' then
      cd := cvc.norm(p->>'code'); if cvc.weak(cd) then return '{"error":"weak"}'; end if;
      if exists (select 1 from cvc.students q where q.code_hash = cvc.h(cd) and q.id <> s.id) or exists (select 1 from cvc.classes q where q.code = cd) then return cvc.fail('taken'); end if;
      update cvc.students q set code_hash = cvc.h(cd) where q.id = s.id; delete from cvc.sessions z where z.student = s.id and z.token <> cvc.h(p->>'token'); return '{"ok":true}';
    elsif action = 'expo' then
      return jsonb_build_object('list', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'name', q.data->'name', 'grade', q.data->'grade', 'avatar', q.data->'avatar', 'lang', q.data->'lang', 'project', jsonb_build_object('code', q.data->'project'->'code', 'at', q.data->'project'->'at', 'status', 'approved', 'fields', jsonb_build_object('present', q.data->'project'->'fields'->'present'))))
        from cvc.students q where q.teacher = s.teacher and q.t->'project'->>'status' = 'approved' and q.t->'project'->'at' = q.data->'project'->'at'), '[]'));
    else delete from cvc.students q where q.id = s.id; return '{"ok":true}'; end if;
  end if;

  -- teacher actions: only their own classes and students
  if action in ('tpull','tpush','treset') then
    select q.* into te from cvc.sessions z join cvc.teachers q on q.id = z.teacher where z.token = cvc.h(p->>'token') and z.until > now(); if not found then return '{"error":"auth"}'; end if;
    if action = 'tpull' then
      since := coalesce((p->>'since')::timestamptz - interval '10 seconds', '-infinity');
      return jsonb_build_object('now', clock_timestamp(), 'name', te.name, 'edits', te.edits,
        'classes', coalesce((select jsonb_agg(q.pack order by q.pack->'klass'->>'name') from cvc.classes q where q.teacher = te.id), '[]'),
        'ids', coalesce((select jsonb_agg(q.id) from cvc.students q where q.teacher = te.id), '[]'),
        'students', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'rev', q.rev, 'classId', q.class_id, 'data', q.data, 't', q.t)) from cvc.students q where q.teacher = te.id and q.changed > since), '[]'));
    elsif action = 'treset' then
      select * into s from cvc.students q where q.id = p->>'id' and q.teacher = te.id; if not found then return '{"error":"none"}'; end if;
      cd := cvc.new_code(); update cvc.students q set code_hash = cvc.h(cd) where q.id = s.id; delete from cvc.sessions z where z.student = s.id; return jsonb_build_object('code', cd);
    end if;
    if jsonb_typeof(p->'edits') = 'object' then update cvc.teachers q set edits = p->'edits' where q.id = te.id; end if;
    for x in select * from jsonb_array_elements(coalesce(p->'classes', '[]')) loop
      cd := cvc.norm(x->'klass'->>'code'); if length(cd) < 6 or coalesce(x->'klass'->>'id', '') = '' then return '{"error":"bad"}'; end if;
      if exists (select 1 from cvc.classes q where q.code = cd and q.id <> x->'klass'->>'id') then raise exception 'class code taken'; end if;
      insert into cvc.classes as q (id, teacher, code, pack) values (x->'klass'->>'id', te.id, cd, x) on conflict (id) do update set code = excluded.code, pack = excluded.pack where q.teacher = te.id;
    end loop;
    for x in select * from jsonb_array_elements(coalesce(p->'create', '[]')) loop
      if not cvc.good(x->'data', x->'data'->>'id') then raise exception 'bad student'; end if; k := cvc.new_code();
      insert into cvc.students (id, teacher, class_id, code_hash, data) values (x->'data'->>'id', te.id, (select q.id from cvc.classes q where q.id = x->>'classId' and q.teacher = te.id), cvc.h(k), x->'data') on conflict do nothing;
      get diagnostics n = row_count; if n = 1 then made := made || jsonb_build_object('id', x->'data'->>'id', 'name', x->'data'->>'name', 'code', k); end if;
    end loop;
    for x in select * from jsonb_array_elements(coalesce(p->'students', '[]')) loop
      update cvc.students q set t = coalesce(x->'t', q.t), class_id = (select z.id from cvc.classes z where z.id = x->>'classId' and z.teacher = te.id), changed = clock_timestamp() where q.id = x->>'id' and q.teacher = te.id;
    end loop;
    delete from cvc.students q where q.teacher = te.id and q.id in (select jsonb_array_elements_text(coalesce(p->'delStudents', '[]')));
    delete from cvc.classes q where q.teacher = te.id and q.id in (select jsonb_array_elements_text(coalesce(p->'delClasses', '[]')));
    return jsonb_build_object('made', made);
  end if;
  return '{"error":"action"}';
end $$;
revoke all on all tables in schema cvc from public; revoke all on all functions in schema cvc from public;
revoke all on function public.cvc_api(text, jsonb) from public;
do $$ declare r text; begin foreach r in array array['anonymous', 'anon'] loop if exists (select 1 from pg_roles where rolname = r) then
  execute format('grant usage on schema public to %I', r); execute format('grant execute on function public.cvc_api(text, jsonb) to %I', r); end if; end loop; end $$;
notify pgrst, 'reload schema';
select teacher_key as "TEACHER KEY", case when exists (select 1 from pg_roles where rolname in ('anonymous', 'anon')) then 'ready' else 'enable Data API, then run this file again' end as "SITE ACCESS" from cvc.secret;
