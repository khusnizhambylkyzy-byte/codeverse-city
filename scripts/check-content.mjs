// Runs every reference solution, bug, gap and "predict" question through the real runtime (CPython).
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import { tsImport } from 'tsx/esm/api';
const grades = process.argv.slice(2).length ? process.argv.slice(2) : ['5', '6', '7', '8', '9'], all = {};
for (const n of grades) all[n] = (await tsImport(`../src/content/g${n}.ts`, import.meta.url))['g' + n];
fs.writeFileSync('/tmp/cvc.json', JSON.stringify(all));
try { execFileSync('python3', ['scripts/check_content.py', '/tmp/cvc.json'], { stdio: 'inherit' }); } catch { process.exit(1); }
