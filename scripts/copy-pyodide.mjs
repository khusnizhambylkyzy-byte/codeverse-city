// Copies Pyodide next to our worker and writes the needed part of the standard library, plus our runtime, as readable source
// in one JSON file: some hosts refuse to serve .py and .zip files.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const src = 'node_modules/pyodide/', dst = 'public/py/';
for (const f of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'pyodide-lock.json']) fs.copyFileSync(src + f, dst + f);
const SKIP = /^(unittest|test|idlelib|pydoc_data|ensurepip|venv|tkinter|turtledemo|lib2to3|sqlite3|xmlrpc|wsgiref|curses|dbm|xml|multiprocessing|_pyrepl|compression|zoneinfo|sysconfig|_ios|_android|_apple|turtle\.py|pydoc|imaplib|smtplib|ftplib|poplib|mailbox|tarfile|pdb|doctest|optparse|pickletools|_pydecimal|_pydatetime|encodings\/(cp|mac|iso|big|euc|gb|hz|johab|jis|koi|kz|ptcp|shift|tis|uu|bz2|zlib|quopri|rot|palmos|hp|punycode|charmap|undefined|mbcs|oem))/;
const py = `import zipfile,json,sys,re
z=zipfile.ZipFile(sys.argv[1]);S=re.compile(sys.argv[2])
L={n:z.read(n).decode() for n in z.namelist() if n.endswith('.py') and not S.match(n)}
L['cvc_runtime.py']=open('runtime/cvc_runtime.py',encoding='utf-8').read()
json.dump(L,open(sys.argv[3],'w'),ensure_ascii=False,indent=0)`;
execFileSync('python3', ['-I', '-c', py, src + 'python_stdlib.zip', SKIP.source, dst + 'stdlib.json']);
console.log('pyodide copied; stdlib.json', (fs.statSync(dst + 'stdlib.json').size / 1e6).toFixed(1), 'MB');
