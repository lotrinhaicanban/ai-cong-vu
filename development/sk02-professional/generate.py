from pathlib import Path
import sys
HERE = Path(__file__).resolve().parent
sys.path.insert(0,str(HERE.parent))
from build import read, write, pack, digest, json, re

OLD = HERE.parent/'candidates/SK02/v0.2'
DEST = OLD.parent/'v0.3'
SLUG = 'sk02-lap-bao-cao'


def generate(dest):
    if not __debug__:
        raise RuntimeError('Assertions required')
    m = json.loads(read(OLD/'manifest.json'))
    old = read(OLD/'quickstart.md').split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
    batch = read(OLD/'prompts-free.md')
    assert digest(old.encode())==m['core'] and digest(batch.encode())==m['prompts']
    assert batch.count(old)==14 and old.count('Trả ba phần:')==1
    output = read(HERE/'output.md')
    core = old[:old.index('Trả ba phần:')] + old[old.index('Không tự tạo số văn bản'):] + '\n'+read(HERE/'rules.md')+output.strip()
    updated = batch.replace(old,core).replace('v0.2','v0.3')
    assert updated.replace(core,old).replace('v0.3','v0.2')==batch
    form = read(HERE/'input.md')
    quick = '# SK02 v0.3 · Chỉ dùng giả lập\nChép hướng dẫn và phiếu, điền trước khi gửi.\n## Hướng dẫn tự chứa\n'+core+'\n## Phiếu nhập\n'+form.split('\n',1)[1]
    skill = '''---
name: sk02-lap-bao-cao
description: Lập và chỉnh dự thảo tiến độ tuần hoặc tháng theo số tài liệu kế hoạch và hoàn thành, kiểm kỳ, nguồn và phép tính. Không ký hay phát hành.
metadata:
  version: "0.3"
  status: "draft"
---
# SK02 v0.3
''' + core + '\n\n[Nhập](templates/input.md) · [Đầu ra](templates/draft.md) · [Kiểm](checklist.md) · [Prompt](quickstart.md)\n'
    files = {'SKILL.md':skill,'templates/input.md':form,'templates/draft.md':output,
             'checklist.md':read(HERE/'checklist.md'),'quickstart.md':quick}
    write(dest/'quickstart.md',quick)
    write(dest/'prompts-free.md',updated)
    pack(files,SLUG,dest/'skill.zip')
    record=dict(code='SK02',version='0.3',base='0.2',status='draft',regression='NOT RUN',
                core=digest(core.encode()),source=m['prompts'],prompts=digest(updated.encode()),
                files={k:digest(v.encode()) for k,v in files.items()},archive=digest((dest/'skill.zip').read_bytes()))
    write(dest/'manifest.json',json.dumps(record,indent=2)+'\n')


if __name__=='__main__':
    generate(DEST)
