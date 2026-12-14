import pymupdf as pdf
from engine import *


def controlled_faults():
    # Create a separate rendering with known faults. Never touch the Word PDF.
    doc=pdf.open(F/'A2.pdf')
    p=doc[0]
    for phrase in ('Kết quả kiểm kê học liệu','[Chưa ký]','Tổ giả lập rà soát học liệu và ghi nhận kết quả trong kỳ.'):
        boxes=p.search_for(phrase)
        assert boxes,phrase
        for box in boxes:
            p.add_redact_annot(box)
    p.apply_redactions()
    p.insert_text((88,660),'To gia lap ra soat hoc lieu.',fontsize=13)
    p.insert_text((88,727),'KET QUA KIEM KE',fontsize=13)
    p.draw_rect((84,600,580,630))
    p.draw_line((300,600),(300,630))
    doc.new_page()
    p=doc.new_page()
    p.insert_text((92,80),'[Chua ky]')
    doc.save(F/'C.pdf',garbage=4)


def render(path,permission=False):
    guard(path,permission)
    with pdf.open(path) as doc:
        pages=[]
        for p in doc:
            pix=p.get_pixmap(matrix=pdf.Matrix(1.2,1.2))
            items=[(s['text'],s['font'],round(s['size'],2),list(map(lambda v:round(v,1),s['bbox'])))
                   for b in p.get_text('dict',flags=pdf.TEXTFLAGS_TEXT)['blocks'] for line in b.get('lines',[]) for s in line['spans']]
            drawings=[list(d['rect']) for d in p.get_drawings()]
            pages.append(dict(page=p.number+1,size=list(p.rect)[2:],orientation='ngang' if p.rect.width>p.rect.height else 'dọc',
                              spans=items,drawings=drawings,images=len(p.get_images()),raster=hashlib.sha256(pix.samples).hexdigest()))
    return dict(sha=sha(path),pages=pages)


def visual(path,kind,inv,worddata=None):
    findings=[]
    def flag(key,loc,value,status=ASK):
        findings.append(issue(path,kind,key,loc,value,status,'PDF render và lớp chữ'))
    texts=[]
    for page in inv['pages']:
        at='PDF '+str(page['page'])
        text=' '.join(s[0] for s in page['spans'])
        texts.append(text)
        if not text.strip():
            if not page['images'] and not page['drawings']:
                flag('blank',at,'Không thấy chữ hoặc đồ họa')
            else:
                flag('scope',at,'Không có lớp chữ đọc được',UNK)
        # Internal review region in points, never infer Word margins.
        edge=page['size'][0]-42
        for box in page['drawings']:
            if box[2]>edge and box[2]-box[0]>100:
                flag('table',at,str([round(x,1) for x in box])+' pt')
        for value,font,size,box in page['spans']:
            if box[2]>edge and value.strip():
                flag('table',at,'Chữ sát mép '+str(box))
            if value.strip()=='KET QUA KIEM KE' and box[1]>page['size'][1]*.8:
                flag('split',at,'Tiêu đề cuối trang '+str(box))
    if worddata and any(texts):
        full=' '.join(' '.join(texts).split())
        for i,t in enumerate(texts):
            if 'NGƯỜI PHỤ TRÁCH' in t and '[Chua ky]' in full and '[Chua ky]' not in t:
                flag('split',f'PDF {i+1}','Khối ký khác trang với nhãn')
        for i,p in enumerate(worddata['paragraphs'],1):
            value=' '.join(p['text'].split())
            if value and value not in full:
                flag('loss',f'Đoạn {i} so PDF',value[:70],BAD)
    return findings


if __name__=='__main__':
    controlled_faults()
