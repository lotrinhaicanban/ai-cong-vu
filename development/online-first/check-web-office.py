"""Independent OOXML parser round-trip; never upload or commit generated artifacts."""
import hashlib,json,sys
from pathlib import Path
from zipfile import ZipFile
from lxml import etree
from docx import Document
from openpyxl import load_workbook

def check(root):
    count=0
    for p in root.glob('*-expected.json'):
        name=p.name.removesuffix('-expected.json')
        d=json.loads(p.read_text());rows=d['expected']
        for ext in ('docx','xlsx'):
            f=root/f'ai-cong-vu-{name}-du-thao.{ext}'
            proof=d['proof'][ext]
            assert hashlib.sha256(f.read_bytes()).hexdigest()==proof['file_sha256']
            assert not proof['release_authorized'] and proof['review_required'] and proof['rows']==len(rows)
            with ZipFile(f) as z:
                assert z.testzip() is None
                for part in z.namelist():
                    assert '..' not in part and not part.startswith('/') and 'vba' not in part.lower()
                    xml=etree.fromstring(z.read(part),parser=etree.XMLParser(resolve_entities=False,no_network=True))
                    assert not xml.xpath('//*[@TargetMode="External"]|//*[local-name()="f"]')
            if ext=='docx':
                assert [p.text for p in Document(f).paragraphs]==[' | '.join(map(str,r)) for r in rows]
            else:
                sheet=load_workbook(f,read_only=True,data_only=False).active
                for actual,want in zip(sheet.iter_rows(values_only=True),rows,strict=True):
                    assert [x if x is not None else '' for x in actual[:len(want)]]==want
                    assert all(x is None for x in actual[len(want):])
            count+=1
    assert count==6,count
    print('Independent Office round-trip:',count,'files, full text/cells, SHA and no external/formula parts')
if __name__=='__main__':check(Path(sys.argv[1]))
