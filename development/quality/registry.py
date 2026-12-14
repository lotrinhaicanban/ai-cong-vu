import hashlib,json,re,subprocess,zipfile,yaml,sys
from pathlib import Path
from collections import Counter
from jsonschema import validate
Q=Path(__file__).resolve().parent
R=Q.parents[1]
D=Q.parent
BASE='abbfed1dfe299ba1e7755ee203429947ed60a561'
AI=['ChatGPT','Claude','Gemini']
def check(ok,msg):
    if not ok: raise ValueError(msg)
def read(p): return json.loads(p.read_text('utf8'))
def save(p,v): p.write_bytes((json.dumps(v,ensure_ascii=False,indent=2)+'\n').encode())
def sha(v): return hashlib.sha256(v if isinstance(v,bytes) else v.read_bytes()).hexdigest()
def rel(p): return p.relative_to(R).as_posix()
def folder(i): return D/(i.lower()+'-professional')
def candidate(i,v): return folder(i)/'private-v0.4' if i=='SK04' else D/'candidates'/i/('v'+v)
def inventory():
    out=[]
    for n,(name,v,scope,inputs,output,limit) in enumerate([
        ('Soạn công văn','0.4','Đề nghị, phối hợp, cung cấp thông tin','Mục đích, đơn vị, dữ kiện','Dự thảo công văn','Không cấp số hoặc ký'),
        ('Lập báo cáo','0.3','Tiến độ tuần và tháng','Kỳ, đơn vị, kế hoạch và thực hiện','Bảng tính và báo cáo','Không cộng khác đơn vị'),
        ('Tóm tắt','0.3','Văn bản đọc được','Mục đích, nguồn và vị trí','Tóm tắt và nhiệm vụ','Không OCR'),
        ('Số hóa','0.4','Chữ giả lập, kiểm TSV','Nguồn, phạm vi, schema','Bảng chuẩn và truy vết','Khóa phân phối, chưa thử OCR'),
        ('Kiểm tra thể thức','0.3','Công văn và báo cáo độc lập','Loại, phiên bản, lớp bằng chứng','Phiếu phát hiện','Không chứng nhận pháp lý')],1):
        i=f'SK0{n}'
        p=candidate(i,v)
        m=read(p/'manifest.json')
        with zipfile.ZipFile(p/'skill.zip') as z:
            files={k.split('/',1)[1]:z.read(k) for k in z.namelist()}
            check(len(files)==len(z.namelist()) and {k:sha(b) for k,b in files.items()}==m['files'],i)
        meta=yaml.safe_load(files['SKILL.md'].decode().split('---')[1])['metadata']
        check(str(meta['version'])==v and meta['status']=='draft' and m['archive']==sha(p/'skill.zip'),i)
        quick=(p/'quickstart.md').read_text('utf8')
        core=quick.split('\n# Phiếu nhập')[0] if n==4 else quick.split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
        check(sha(core.encode())==m['core'] and core in files['SKILL.md'].decode() and sha(p/'quickstart.md')==m['files']['quickstart.md'],i+' core')
        prompt=next(p.glob('prompts*.md'),p/'quickstart.md')
        check(n==4 or sha(prompt)==m['prompts'],i)
        toolkit=R/'website/public/toolkit'
        public=toolkit/(i.lower()+'.zip')
        if n==4:
            check(not public.exists() and not (toolkit/'sk04-prompt.txt').exists(),'SK04')
            current='Khóa · chỉ MD'
        else:
            with zipfile.ZipFile(public) as z:
                current=str(yaml.safe_load(z.read(next(k for k in z.namelist() if k.endswith('SKILL.md'))).decode().split('---')[1])['metadata']['version'])
        git=['git','-C',str(R)]
        commit=subprocess.check_output(git+['log','-1','--format=%H',BASE,'--',rel(p)]).decode().strip()
        for f in [p/'manifest.json',p/'quickstart.md',prompt,p/'skill.zip']:
            check(sha(f)==sha(subprocess.check_output(git+['show',commit+':'+rel(f)])),rel(f))
        src=folder(i)
        out.append(dict(id=i,name=name,version=v,current=current,commit=commit,core=m['core'],archive=m['archive'],
          manifest=sha(p/'manifest.json'),quickstart=sha(p/'quickstart.md'),prompt=sha(prompt),files=m['files'],scope=scope,
          inputs=inputs,permission='Xác nhận từng nguồn giả lập và mục đích',output=output,platforms=AI,tools='Python, Word/PDF, Excel khi áp dụng',
          tests='NOT RUN',acceptance='draft',distribution='locked' if n==4 else 'internal',limit=limit,
          evidence=rel(src/'matrix.md'),history='research/TASK-WEB-009B-reconciliation.md',
          assets={rel(f):sha(f) for f in sorted(src.rglob('*')) if f.suffix in ['.docx','.pdf','.xlsx','.py','.mjs','.ps1'] or f.name=='matrix.md'}))
    return out

if __name__=='__main__':
    rows=inventory()
    validate(rows,read(Q/'skills.schema.json'))
    if '--init' in sys.argv: save(Q/'skills.json',rows)
    check(rows==read(Q/'skills.json'),'registry drift')
    print([(r['id'],r['current']) for r in rows])
