from gate import OUT,sample,json,UNKNOWN,HEADER
from zipfile import ZipFile
import openpyxl,pymupdf

if not __debug__:
    raise RuntimeError('Require assertions')

for key in 'ABC':
    print(key,sample(key))
    data=json.loads((OUT/(key+'.json')).read_text('utf8'))
    path=OUT/(key+'.xlsx')
    with ZipFile(path) as z:
        assert not any('externalLinks' in f or 'vba' in f.lower() or 'connections.xml' in f for f in z.namelist())
        assert all(b'TargetMode="External"' not in z.read(f) for f in z.namelist() if f.endswith('.rels'))
    w=openpyxl.load_workbook(path)
    assert len(w.sheetnames)==7
    for s in w:
        assert s.freeze_panes=='C6' and s.auto_filter.ref
        assert all(c.data_type not in ('f','e') for row in s for c in row)
    rows=[r for r in data['rows'] if r['eligible']]
    def check(name,expected):
        s=w[name]
        actual=[[v or '' for v in row[1:]] for row in list(s.values)[5:]]
        assert actual==expected,(name,actual)
    check('DU_LIEU_GOC',[[r['id']]+[c['raw'] or '' for c in r['cells']] for r in rows])
    check('DU_LIEU_CHUAN_HOA',[line.split('\t') for line in (OUT/(key+'.tsv')).read_text('utf8').splitlines()[1:]])
    check('TRUY_VET',[[r['id'],c['field'],c['raw'] or '',c['norm'] or UNKNOWN,c['status'],c['review']] for r in rows for c in r['cells']])
    for i,s in enumerate(data['sources'],6):
        assert w['DANH_MUC_NGUON'][f'F{i}'].value==s['sha']
    for name in ('DU_LIEU_GOC','DU_LIEU_CHUAN_HOA'):
        assert list(w[name].values)[4][1:]==tuple(HEADER)
        assert all(c.number_format=='@' for row in w[name].iter_rows(min_row=6,min_col=2) for c in row)
with pymupdf.open(OUT/'so-hoa.pdf') as doc:
    assert len(doc)==2 and all('DỰ THẢO ĐÀO TẠO' in page.get_text() for page in doc)
print('Office comparison OK')
