"""Extract Term 3 (lessons 17-26) from the five KTP .docx files -> src/content/ktp.json (verbatim)."""
import sys, zipfile, re, json, glob, os
from xml.etree import ElementTree as T
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
def tx(e): return '\n'.join(filter(None,(''.join(t.text or '' for t in p.iter(W+'t')).strip() for p in e.iter(W+'p'))))
out=[]
for g in range(5,10):
    f=glob.glob(os.path.join(sys.argv[1],f'*-{g}-synyp*.docx'))[0]
    b=T.fromstring(zipfile.ZipFile(f).read('word/document.xml'))[0]
    sec=''
    for r in b.iter(W+'tr'):
        c=[tx(x) for x in r.findall(W+'tc')]
        if len(c)==7 and c[0].isdigit():
            n=int(c[0]); sec=c[1] or sec
            if 17<=n<=26:
                objs=[dict(zip(('code','text'),re.match(r'(\d\.\d\.\d\.\d)\s+(.*)',o,re.S).groups())) for o in c[3].split('\n')]
                out.append(dict(grade=g,term=3,week=n-16,lesson=n,section=sec,title=c[2],objectives=objs,hours=int(c[4]),dates=c[5],note=c[6]))
assert len(out)==50, len(out)
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
print(len(out),'lessons;',len({o['code'] for l in out for o in l['objectives']}),'objectives; summative:',[(l['grade'],l['lesson'],l['note']) for l in out if l['note']])
