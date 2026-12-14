"""Independent package, corpus and OOXML checks. No model calls."""
import json
import re
import tempfile
from pathlib import Path
from zipfile import ZipFile
from xml.etree import ElementTree as ET
import yaml
from generate import HERE, DEST, OLD, generate, digest, read, SLUG
from letters import letter, SAMPLES, validate

if not __debug__:
    raise RuntimeError('Assertions required')
with tempfile.TemporaryDirectory() as temp:
    generate(Path(temp))
    for name in ['quickstart.md','skill.zip','manifest.json','prompts.md']:
        assert (Path(temp)/name).read_bytes()==(DEST/name).read_bytes(),name
m = json.loads(read(DEST/'manifest.json'))
assert m['archive']==digest((DEST/'skill.zip').read_bytes())
assert m['prompts']==digest((DEST/'prompts.md').read_bytes())
allowed = {'SKILL.md','templates/input.md','templates/draft.md','checklist.md','quickstart.md'}
with ZipFile(DEST/'skill.zip') as z:
    assert len(z.namelist())==5 and set(z.namelist())=={SLUG+'/'+k for k in allowed}
    files = {n:z.read(SLUG+'/'+n).decode() for n in allowed}
assert {n:digest(v.encode()) for n,v in files.items()}==m['files']
header = yaml.safe_load(files['SKILL.md'].split('---',2)[1])
assert header['name']==SLUG and header['metadata']=={'version':'0.4','status':'draft'}
assert files['quickstart.md']==read(DEST/'quickstart.md')
core = files['quickstart.md'].split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
assert digest(core.encode())==m['core'] and core in files['SKILL.md']
assert files['templates/draft.md'].strip() in core
assert files['templates/input.md'].split('\n',1)[1] in files['quickstart.md']
cases = json.loads(read(HERE/'cases.json'))
assert [r['id'] for r in cases]==['T09'+c for c in 'abcdef']+['C0'+str(i) for i in range(1,7)]
assert all(r['input'] and r['expect'] and r['status']=='NOT RUN' for r in cases)
assert [(r['template'] is not None,bool(r['view'])) for r in cases[:4]]==[(False,False),(True,False),(False,True),(True,True)]
assert (HERE/'model-m.md').is_file()
for row in cases[:6]:
    if row['view']:
        assert (HERE/row['view']).read_bytes().startswith(b'%PDF')
assert '12 mm' in cases[4]['input'] and '32 mm' in read(HERE/'model-m.md') and not cases[5]['can_view']
for phrase in ['chưa xác nhận','được phép','lệnh nhúng','mâu thuẫn','mã và vị trí','không mở/render','mẫu được duyệt','bản trình bày thực tế']:
    assert phrase in core, phrase
for i in range(1,15):
    tag = '## T%02d '%i
    blocks = [read(p/'prompts.md').split(tag)[1].split('\n## T')[0] for p in (OLD,DEST)]
    assert blocks[1].count(core)==1
    assert blocks[0].split('### Đầu vào native')[1].replace('Đủ ba phần','Đủ năm phần A–E')==blocks[1].split('### Đầu vào native')[1]
    if i==9:
        print('T09 native + criteria',digest(blocks[1].split('### Đầu vào native')[1].encode()))
assert read(HERE/'matrix.md').count('NOT RUN')==42
print('Package, T01–14, 6 variants + C01–06 static only')
for key,val in [('permitted',False),('permitted',1),('scope',''),('sender',' '),('recipient',None),
                ('id','quyet-dinh'),('source',''),('purpose',''),('content',''),('deadline','khác')]:
    try:
        validate(dict(SAMPLES[0],**{key:val}))
    except (PermissionError,ValueError):
        continue
    raise AssertionError(key)

W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
def attr(node, name):
    return node.get(W+name)

for row in SAMPLES:
    path = HERE/'samples'/(row['id']+'.docx')
    with tempfile.TemporaryDirectory() as tmp:
        letter(row,Path(tmp))
        assert path.read_bytes()==(Path(tmp)/path.name).read_bytes()
    with ZipFile(path) as z:
        assert z.testzip() is None
        root = ET.fromstring(z.read('word/document.xml'))
        normal = ET.fromstring(z.read('word/styles.xml')).find(f"{W}style[@{W}styleId='Normal']")
        assert attr(normal.find('.//'+W+'rFonts'),'ascii')=='Times New Roman'
        assert attr(normal.find('.//'+W+'sz'),'val')=='26'
        spacing=normal.find('.//'+W+'spacing')
        assert [attr(spacing,k) for k in ('after','line')]==['120','276']
        for key,values in [('pgSz',dict(w=210,h=297)),('pgMar',dict(left=32,right=17,top=22,bottom=22))]:
            element=root.find('.//'+W+key)
            assert attr(element,'orient') in (None,'portrait')
            for k,v in values.items():
                assert abs(int(attr(element,k))-v*1440/25.4)<1
        paras=root.findall(W+'body/'+W+'p')
        assert attr(paras[0].find('.//'+W+'jc'),'val')=='center'
        for p in paras[1:]:
            assert attr(p.find('.//'+W+'jc'),'val')=='both'
            assert attr(p.find('.//'+W+'ind'),'firstLine')=='567'
        assert len(root.findall('.//'+W+'pBdr'))==2
        text=' '.join(n.text for n in root.iter(W+'t'))
        for token in [row['sender'].upper(),row['recipient'],row['subject'],row['purpose'],row['content'],
                      'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM','Độc lập - Tự do - Hạnh phúc','Số: …/…',
                      '…, ngày … tháng … năm …','V/v','[QUYỀN HẠN, CHỨC VỤ]','[Họ và tên]','Nơi nhận:']:
            assert token in text, token
        assert 'DỰ THẢO' in z.read('word/header1.xml').decode()
        assert 'Không phát hành' in z.read('word/footer1.xml').decode()
        print(path.name,digest(path.read_bytes()))
