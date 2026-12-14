"""Build the private SK01 v0.4 candidate without touching old candidates."""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from build import digest, pack, read, write, json, re

OLD = HERE.parent/'candidates/SK01/v0.3'
DEST = OLD.parent/'v0.4'
SLUG = 'sk01-soan-thao-cong-van'


def generate(dest):
    if not __debug__:
        raise RuntimeError('Assertions required')
    old = read(OLD/'quickstart.md').split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
    manifest = json.loads(read(OLD/'manifest.json'))
    assert digest(old.encode()) == manifest['core']
    batch = read(OLD/'prompts.md')
    assert digest(batch.encode()) == manifest['prompts'] and batch.count(old)==14
    # Retain both safety paragraphs verbatim, replace three-part output and old layout rule.
    prefix, sep, tail = old.partition('Trả ba phần:')
    assert sep and 'bản trình bày thực tế' in tail
    form = read(HERE/'input.md')
    output = read(HERE/'output.md')
    core = prefix + '\n'.join(read(HERE/n).strip() for n in ('rules.md','output.md','presentation.md'))
    quick = '# SK01 v0.4 · Dự thảo đào tạo\nSao chép từ mục Hướng dẫn đến hết phiếu và điền nguồn giả lập.\n\n## Hướng dẫn tự chứa\n'+core+'\n\n## Phiếu nhập\n'+form.split('\n',1)[1]
    skill = '''---
name: sk01-soan-thao-cong-van
description: Soạn hoặc sửa dự thảo công văn đề nghị, phối hợp hoặc cung cấp thông tin từ dữ liệu giả lập hoặc công khai được phép. Không dùng cho quyết định hay tờ trình.
metadata:
  version: "0.4"
  status: "draft"
---
# SK01 v0.4

''' + core + '\n\n[Nhập](templates/input.md) · [Khung](templates/draft.md) · [Tự kiểm](checklist.md) · [Prompt](quickstart.md)\n'
    files = {'SKILL.md':skill,'templates/input.md':form,'templates/draft.md':output,
             'checklist.md':read(HERE/'review.md'),'quickstart.md':quick}
    prompts = batch.replace(old,core).replace('v0.3','v0.4').replace('Đủ ba phần','Đủ năm phần A–E')
    assert prompts.replace(core,old).replace('v0.4','v0.3').replace('Đủ năm phần A–E','Đủ ba phần')==batch
    assert prompts.count(core)==14 and quick.count(core)==skill.count(core)==1
    for path, value in [('quickstart.md',quick),('prompts.md',prompts)]:
        write(dest/path,value)
    pack(files,SLUG,dest/'skill.zip')
    hashes = {k:digest(v.encode()) for k,v in files.items()}
    record = dict(code='SK01',version='0.4',base='0.3',status='draft',regression='NOT RUN',
                  source=manifest['prompts'],core=digest(core.encode()),files=hashes,
                  prompts=digest(prompts.encode()),archive=digest((dest/'skill.zip').read_bytes()))
    write(dest/'manifest.json',json.dumps(record,indent=2)+'\n')


if __name__=='__main__':
    generate(DEST)
