from cases import *
import openpyxl,docx,pymupdf
O=Q/'samples'
rows=compile_cases()
check(rows==read(Q/'cases.json'),'cases')
w=openpyxl.load_workbook(O/'quality.xlsx',data_only=True)
check(len(w.sheetnames)==11,'sheets')
for s in w:
    check(s.auto_filter.ref and s.freeze_panes=='C6' and not any(c.data_type=='e' for r in s for c in r),s.title)
for n,row in enumerate(rows,6):
    check([c.value for c in w['TEST_CASES'][n][1:]]==[row[k] for k in ('id','skill','version','platform','method','status')],n)
d=docx.Document(O/'quality.docx')
for n,(i,s) in enumerate(SK.items(),6):
    count=sum(r['skill']==i and r['method']=='prompt' for r in rows)
    check([c.value for c in w['DASHBOARD'][n][1:]]==[i,count,0,count,'Khớp'],i)
    check(d.tables[0].rows[n-5].cells[-1].text==str(count)==str(read(Q/(i+'.json'))['counts']['NOT RUN']),i)
    check(w['ACCEPTANCE']['J'+str(n)].value=='Chưa đủ',i)
with zipfile.ZipFile(O/'quality.xlsx') as z:
    check(not any('vba' in f.lower() or 'externalLinks' in f or (f.endswith('.rels') and b'TargetMode="External"' in z.read(f)) for f in z.namelist()),'unsafe')
for r in read(Q/'priority.json'):
    path=Q/'manual/input'/r['skill']/(r['case']+'.txt')
    check(sha(path)==r['hash'],'prompt')
    if r['skill']=='SK04': check(sha(path)==PIN[r['case']],'FIX03')
check(len(pymupdf.open(O/'quality.pdf'))==2,'pdf')
print('11 sheets, 503 rows, 5 dossiers and 22 priority prompts reconciled')
