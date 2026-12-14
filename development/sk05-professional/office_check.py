from engine import *
from collections import Counter
import openpyxl,pymupdf

if not __debug__:
    raise RuntimeError('Enable assertions')
data=json.loads((O/'findings.json').read_text('utf8'))
book=O/'kiem-tra.xlsx'
w=openpyxl.load_workbook(book,data_only=True)
assert len(w.sheetnames)==8
for s in w:
    assert s.auto_filter.ref and s.freeze_panes=='C6'
    assert all(c.data_type!='e' for row in s for c in row)
with zipfile.ZipFile(book) as z:
    assert not any('vba' in f.lower() or 'externalLinks' in f or 'connections.xml' in f for f in z.namelist())
    assert not any(b'TargetMode="External"' in z.read(f) for f in z.namelist() if f.endswith('.rels'))
for i,r in enumerate(data,6):
    def cells(sheet):
        return [c.value for c in w[sheet][i][1:]]
    assert cells('PHAT_HIEN')==[r[k] for k in ['id','rule','source','location','observed','status','basis']]+['Mở'],cells('PHAT_HIEN')
    assert cells('BANG_CHUNG')==[r[k] for k in ['id','sha','evidence','method','fix']],cells('BANG_CHUNG')
    assert cells('KIEM_TRA')==[r['id'],'Có mã','Có nguồn','Có ghi','Lỗi chưa xử lý' if r['status']==BAD else 'Xem trạng thái'],cells('KIEM_TRA')
for i,status in enumerate([OK,BAD,ASK,UNK,NA],6):
    assert w['TONG_HOP']['C'+str(i)].value==sum(r['status']==status for r in data)
seen=set()
for p in O.glob('*.docx'):
    doc=Document(p)
    with pymupdf.open(p.with_suffix('.pdf')) as pdf:
        text=' '.join(' '.join(pg.get_text() for pg in pdf).split())
        assert all('DỰ THẢO' in pg.get_text() for pg in pdf)
    for table in doc.tables:
        for row in table.rows[1:]:
            a,b,c,d=[cell.text for cell in row.cells]
            key=a.splitlines()[0]
            r,=[r for r in data if r['id']==key]
            assert [a,b,c,d]==[key+'\n'+r['basis'],r['source']+'\n'+r['location'],r['observed'],r['status']+'\n'+r['fix']]
            assert key in text
            seen.add(key)
assert seen=={r['id'] for r in data}
print(len(seen),Counter(r['status'] for r in data))
