from cli import *
import openpyxl,docx,pymupdf,zipfile
d=read(OUT/'dry.json')
check(summary(read(H/'config.json'))['groups']==d['groups'],'counts')
w=openpyxl.load_workbook(OUT/'automation.xlsx',data_only=True)
check(len(w.sheetnames)==7,'sheets')
for s in w:
    check(s.auto_filter.ref and s.freeze_panes=='C6' and all(c.data_type!='e' for row in s for c in row),s.title)
doc=docx.Document(OUT/'automation.docx')
for i,r in enumerate(d['rows'],6):
    check([c.value for c in w['API_PLANS'][i][1:]]==[r[k] for k in ('id','version','classification','state')],i)
for i,(k,n) in enumerate(d['groups'].items(),6):
    check(w['EVALUATIONS'][f'C{i}'].value==n and doc.tables[1].rows[i-5].cells[1].text==str(n),k)
for i,r in enumerate(d['quotes'],6):
    check([c.value for c in w['COSTS'][i][1:]]==[r[k] for k in ('mode','cases','requests','input_tokens','estimate_usd','reserve_usd')],i)
    check(doc.tables[0].rows[i-5].cells[-1].text==str(r['reserve_usd']),i)
with zipfile.ZipFile(OUT/'automation.xlsx') as z:
    check(not any('vba' in f.lower() or 'externalLinks' in f or (f.endswith('.rels') and b'TargetMode="External"' in z.read(f)) for f in z.namelist()),'unsafe')
check(len(pymupdf.open(OUT/'automation.pdf'))==2,'pdf')
check(sha(OUT/'SK01-T03.txt')==verify()[0]['SK01-T03']['hashes'][0],'T03')
check((R/'website/public/course-showcase.html').read_text('utf8').count('<section')==16,'premium')
files=list((R/'website/out').rglob('*'))
check(files,'build first')
for p in files:
    if p.is_file():
        raw=clean(p.read_bytes())
        check(not any(v in raw for v in [b'OPENAI_API_KEY',b'QUALITY CENTER V2',b'BLOCKED_RECOVERY',b'GATE 02-X',b'private-v0.4',b'FIX03.zip',b'WEB-013H',b'quality/automation']),'static export')
print('Office, matrix, T03 and site checks OK')
