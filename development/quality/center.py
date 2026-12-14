from runner import *

def render(root):
    rows,n,t=inspect_runs(root)
    skills=inventory()
    check(skills==read(Q/'skills.json'),'drift')
    for s in skills:
        s['gates']=['G01 Đã đối soát','G02 Chờ an toàn','G03 Chờ AI','G04 Mẫu kỹ thuật','G05 Chưa thử','G06 Chờ duyệt','G07 Chưa cấp']
        if s['id']=='SK04': s['gates'].append('Khóa hồi quy')
        if s['id']=='SK05': s['gates'].append('Chờ hiệu lực')
    data=dict(rows=rows,skills=skills,n=n,t=t,priority=read(Q/'priority.json'),
              proofs=[read(p)['case_id']+' · '+read(p)['result'] for p in root.glob('*/run.json')])
    return (Q/'center.html').read_text('utf8').replace('PAYLOAD',json.dumps(data,ensure_ascii=False).replace('<','\\u003c'))

if __name__=='__main__':
    root=Path(sys.argv[1]) if len(sys.argv)>1 else Q/'empty'
    (root/'local.html' if len(sys.argv)>1 else Q/'samples/index.html').write_bytes(render(root).encode())
