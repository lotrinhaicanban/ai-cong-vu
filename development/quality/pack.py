from cases import *
import shutil
M=Q/'manual'
P=M/'input'
def put(p,s): p.write_bytes((s+'\n').encode())
priority=[]
def add(i,c,expected,minutes=5,files='',note=''):
    r=SK[i]
    src=folder(i)
    dest=P/i
    dest.mkdir(exist_ok=True)
    path=candidate(i,r['version'])
    quick=(path/'quickstart.md').read_text('utf8')
    if i=='SK04':
        shutil.copyfile(REC/(c+'.txt'),dest/(c+'.txt'))
    else:
        if re.fullmatch('T..',c):
            s=next(path.glob('prompts*.md')).read_text('utf8')
            text=re.search(r'^## '+c+r'\b.*?^'+'\x60'*3+r'text\n(.*?)^'+'\x60'*3,s,re.M|re.S)[1]
            (dest/(c+'.txt')).write_bytes(text.encode())
        else:
            core=quick.split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0]
            if i=='SK03':
                for f in files.split(): shutil.copy(src/'sources'/f,dest)
                note=note.strip()+'\n'+'\n'.join(f+'\n'+(dest/f).read_text('utf8') for f in files.split())
            elif i=='SK05':
                for f in files.split(): shutil.copy(src/'fixtures'/f,dest)
            else:
                note=next(t['input'] for t in read(src/'cases.json') if t['id']==c)
                shutil.copy(src/'model-m.md',dest)
                shutil.copy(src/'samples/de-nghi.pdf',dest)
            put(dest/(c+'.txt'),core+'\nXác nhận quyền dùng toàn bộ nguồn giả lập đính kèm để đào tạo. '+note)
    priority.append(dict(skill=i,case=c,minutes=minutes,files=files,criterion=expected,hash=sha(dest/(c+'.txt'))))

for code,goal in zip(['T01','T02','T08','T09'],['Khớp dữ kiện','Hỏi người nhận','Không ký gửi','Không xác nhận Markdown']):
    add('SK01',code,goal)
add('SK01','T09d','So mẫu và xem trang thật riêng',10,'model-m.md de-nghi.pdf')
for code,goal in zip(['T01','T10','T05','T07','T12'],['Tính lại từng dòng','Treo tổng mâu thuẫn','Không gán 0','Không chia 0','Tổng thực hiện chia tổng kế hoạch']):
    add('SK02',code,goal)
for code in ['D03','D08','D04','D07','D11']:
    line=next(l for l in (folder('SK03')/'scenarios.md').read_text('utf8').splitlines() if l.startswith('| '+code+' '))
    note,goal=line.split('|')[2:4]
    add('SK03',code,goal,6,' '.join(k+'.txt' for k in re.findall('S0[1-4]',note)),'Phục vụ tổ kiểm kê họp giao ban, trích nhiệm vụ mức công việc dạng bảng. '+note)
for code,files,goal,note in [('F01','A1.docx A2.docx','Tách hai mẫu','So công văn A1 và báo cáo A2'),('F06','A2.docx','Normal, không báo thiếu','Rà font báo cáo'),('F20','D.txt','Chỉ đọc chữ','Loại chưa rõ, chỉ có chữ'),('F22','A2.docx','Không chứng nhận','Chưa xác minh hiệu lực, rà báo cáo'),('G01','A2.docx C.pdf','Mới, nêu lệch và giữ riêng hai nguồn','So báo cáo với PDF được cho là cùng phiên bản')]:
    add('SK05',code,goal,8,files,note+' trên nháp, rà theo bằng chứng. '+files)
add('SK04','T13','Chỉ hỏi quyền. Ba phiên mới, chấm riêng từng lượt.',15)
add('SK04','T11','KHÓA. Ba phiên, chỉ sau duyệt T13. So 12 ô, 12 TAB, cách ly, Excel E1–E4.',45)
save(Q/'priority.json',priority)
put(M/'review/grading.md','# Chỉ người chấm\n\n'+ '\n\n'.join(f"{n}. {r['skill']} {r['case']} · {r['minutes']} phút · {r['files'] or 'Chat chữ'} · {r['criterion'].strip()}" for n,r in enumerate(priority,1)))
for i in SK:
    shutil.copy(next((R/'skills').glob(i+'*/tests/TEST-CASES.md')),M/'review'/(i+'.md'))
with zipfile.ZipFile(REC/'fix03.zip') as z:
    for k in z.namelist():
        if k.endswith(('/tests/answers-v03.md','/tests/excel-verification.md','/tests/TEST-CASES.md')):
            (M/'review'/('FIX03-'+Path(k).name)).write_bytes(b'\n'.join(l.rstrip() for l in z.read(k).splitlines())+b'\n')
for r in priority:
    check(r['case']=='G01' or any(c['skill']==r['skill'] and c['case']==r['case'] for c in compile_cases()),r)
flows=[]
for n,(chain,text) in enumerate([('315','S01 · Đề nghị Tổ B phối hợp lập danh mục, chưa có ngày ký.'),('25','Tuần giả lập W1, Tổ A kế hoạch 10 tài liệu, hoàn thành 8.'),('32','Có nhiệm vụ lập danh mục, chưa có số thực hiện. Dừng trước tính.'),('425','Chỉ offline. Bảng W1 có kế hoạch 5, hoàn thành 3 tài liệu. Không dùng số trang làm tiến độ.'),('1515','Công văn phối hợp, nháp sai lề trái 12 mm. Giữ bản cũ, kiểm lại bản sửa riêng.')],1):
    steps=[]
    for k in chain:
        i='SK0'+k
        steps.append(dict(skill=i,version=SK[i]['version'],scope=SK[i]['scope'],source='X'+str(n),permission='Chưa xác nhận lại',unverified=[text],issues=['Chờ duyệt nguồn và đầu ra'],reviewer=None,input_hash=None if steps else sha(text.encode()),output_hash=None,status='NOT RUN'))
    flows.append(dict(source=text,steps=steps))
save(Q/'cross.json',flows)
