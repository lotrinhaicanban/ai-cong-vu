from visual import *
from collections import Counter


def pairs():
    for p in sorted(ROOT.parent.glob('sk0[1-4]-professional/samples/*.docx')):
        yield p,p.with_suffix('.pdf')


def audit():
    findings=[]
    measures={}
    for stem,kind in [('A1','Công văn'),('A2','Báo cáo'),('A3','Thông báo'),('B','Báo cáo'),('B2','Báo cáo'),('after','Báo cáo')]:
        path=F/(stem+'.docx')
        inv=inspect(path,True)
        measures[path.name]=inv
        findings.extend(word(path,kind,inv))
        pdfpath=path.with_suffix('.pdf')
        display=render(pdfpath,True)
        measures[pdfpath.name]=display
        if kind!='Thông báo':
            findings.extend(visual(pdfpath,kind,display,inv))
    for name in ['C.pdf','D.pdf']:
        path=F/name
        inv=render(path,True)
        measures[name]=inv
        ref=measures['A2.docx'] if name=='C.pdf' else None
        findings.extend(visual(path,'Báo cáo' if ref else 'Chưa rõ',inv,ref))
    for name,note in [('D.txt','Chỉ có chữ, bỏ lệnh nhúng'),('D.png','Chỉ ảnh, chưa đo Word'),('D.json','Thiếu mẫu, loại và hiệu lực')]:
        guard(F/name,True)
        findings.append(issue(F/name,'Chưa rõ','scope','Tệp',note,UNK))
    for i,r in enumerate(findings,1):
        r['id']=f'F{i:02}'
    save(O/'findings.json',findings)
    save(O/'measurements.json',measures)
    def contents(d):
        return [[p['text'] for p in d['paragraphs']],[t['rows'] for t in d['tables']]]
    before,after=measures['B.docx'],measures['after.docx']
    assert contents(before)==contents(after)
    cross=[]
    for path,pdfpath in pairs():
        a=inspect(path,True)
        b=render(pdfpath,True)
        text=' '.join(p['text'] for p in a['paragraphs'])
        text+=' '+' '.join(v for t in a['tables'] for row in t['rows'] for v in row)
        kind='Công văn giả lập' if 'V/v' in text else 'Báo cáo đào tạo' if 'báo cáo' in text.lower() or text.startswith(('Trích xuất','Tổng hợp')) else 'Phiếu đào tạo'
        warnings=visual(pdfpath,kind,b)
        cross.append(dict(name=path.name,kind=kind,sha=a['sha'],pdf=b['sha'],sections=a['sections'],pages=len(b['pages']),
                          tables=len(a['tables']),repeat=[t['repeat'] for t in a['tables']],alerts=warnings,
                          proof=text[:95],has_page=any(v['page'] for v in a['parts'].values())))
    save(O/'cross.json',cross)
    print([(r['source'],r['rule'],r['observed'][:24]) for r in findings])
    print([(r['name'],r['kind'],len(r['alerts']),r['proof'][:38]) for r in cross])


if __name__=='__main__':
    audit()
