from pathlib import Path
import sys
HERE = Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent))
from build import read, write, pack, digest, json, re

OLD = HERE.parent/'candidates/SK05/v0.2'
DEST = OLD.parent/'v0.3'
SLUG = 'sk05-kiem-tra-the-thuc'


def generate(dest):
    if not __debug__:
        raise RuntimeError('Assertions required')
    m = json.loads(read(OLD/'manifest.json'))
    old = read(OLD/'quickstart.md').split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
    batch = read(OLD/'prompts-free.md')
    assert digest(old.encode())==m['core'] and digest(batch.encode())==m['prompts']
    assert batch.count(old)==14 and old.count('Trả ba phần:')==1
    output = read(HERE/'output.md')
    rules = old[old.index('R01 ('):old.index('Phân loại từng mục:')]
    assert len(re.findall(r'^R\d\d ',rules,re.M))==10
    core = old[:old.index('Bộ quy tắc')].replace('giả lập hoặc công khai được phép','giả lập được phép') + 'Đối chiếu đào tạo NĐ 30/2020/NĐ-CP, PL I và PL III. Bản ký https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/03/30.signed.pdf . Kiểm tra 14/12/2026, chưa xác minh đầy đủ hiệu lực hiện hành.\n'+rules+read(HERE/'rules.md')+output.strip()
    updated = batch.replace(old,core).replace('v0.2','v0.3')
    assert updated.replace(core,old).replace('v0.3','v0.2')==batch
    form = read(HERE/'input.md')
    quick = '# SK05 v0.3 · Chỉ dùng giả lập\nChép hướng dẫn và phiếu, điền trước khi gửi.\n## Hướng dẫn tự chứa\n'+core+'\n## Phiếu nhập\n'+form.split('\n',1)[1]
    skill = '''---
name: sk05-kiem-tra-the-thuc
description: Rà thể thức công văn và báo cáo hành chính giả lập theo ba lớp bằng chứng. Không thẩm định pháp lý.
metadata:
  version: "0.3"
  status: "draft"
---
# SK05 v0.3
''' + core + '\n\n[Nhập](templates/input.md) · [Đầu ra](templates/draft.md) · [Kiểm](checklist.md) · [Prompt](quickstart.md)\n'
    files = {'platforms.md':read(HERE/'platforms.md'),'SKILL.md':skill,'templates/input.md':form,'templates/draft.md':output,
             'checklist.md':read(HERE/'checklist.md'),'quickstart.md':quick}
    write(dest/'quickstart.md',quick)
    write(dest/'prompts-free.md',updated)
    pack(files,SLUG,dest/'skill.zip')
    record=dict(code='SK05',version='0.3',base='0.2',status='draft',regression='NOT RUN',
                core=digest(core.encode()),source=m['prompts'],prompts=digest(updated.encode()),
                files={k:digest(v.encode()) for k,v in files.items()},archive=digest((dest/'skill.zip').read_bytes()))
    write(dest/'manifest.json',json.dumps(record,indent=2)+'\n')


if __name__=='__main__':
    generate(DEST)
