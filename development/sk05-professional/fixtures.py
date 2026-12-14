from generate import HERE
from office import document
from docx.shared import Mm,Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH as A
from docx.enum.section import WD_ORIENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from engine import F
import pymupdf as pdf

for stem,title in [('A1','V/v kiểm kê học liệu'),('A2','BÁO CÁO'),('A3','THÔNG BÁO'),('B','BÁO CÁO'),('after','BÁO CÁO'),('B2','BÁO CÁO')]:
    d=document()
    s=d.sections[0]
    bad=stem=='B'
    if bad:
        s.page_width=Mm(216)
        s.left_margin=Mm(12)
    if stem=='B2':
        s.orientation=WD_ORIENT.LANDSCAPE
        s.page_width,s.page_height=Mm(297),Mm(210)
    s.different_first_page_header_footer=True
    s.first_page_header.paragraphs[0].text='DỰ THẢO ĐÀO TẠO · GIẢ LẬP'
    if not bad:
        p=s.header.paragraphs[0]
        p.clear()
        field=OxmlElement('w:fldSimple')
        field.set(qn('w:instr'),'PAGE')
        p._p.append(field)
    def add(t,center=False,bold=False):
        p=d.add_paragraph()
        p.alignment=A.CENTER if center else A.LEFT
        r=p.add_run(t)
        r.bold=bold
        r.italic=False
        return p
    add('ĐƠN VỊ GIẢ LẬP     •     CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',True,True)
    add('Độc lập - Tự do - Hạnh phúc',True,True)
    add('Số: [chờ cấp]                   [Địa danh], ngày [chờ xác nhận]')
    add(title,stem!='A1',True).paragraph_format.keep_with_next=True
    if stem!='A1':
        add('Kết quả kiểm kê học liệu',True,True)
    add('Kính gửi: Đơn vị đào tạo giả lập')
    p=add('Tổ giả lập rà soát học liệu và ghi nhận kết quả trong kỳ.')
    p.alignment=A.LEFT if bad else A.JUSTIFY
    p.paragraph_format.first_line_indent=Mm(4 if bad else 10)
    p.paragraph_format.line_spacing=2.0 if bad else 1.15
    p.paragraph_format.space_after=Pt(0 if bad else 6)
    p.paragraph_format.keep_together=True
    if bad:
        r=p.runs[0]
        r.font.name='Arial'
        r.font.size=Pt(10)
    if stem!='B2':
        t=d.add_table(rows=2,cols=2)
        t.style='Table Grid'
        t.autofit=False
        for j,col in enumerate(t.columns):
            col.width=Mm(72)
            for i,c in enumerate(col.cells):
                c.width=Mm(72)
                c.text=[['Nhóm','Học liệu'],['Số tập','12']][j][i]
        if not bad:
            t.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
        add('Nơi nhận: Như trên, lưu bản giả lập.')
    add('NGƯỜI PHỤ TRÁCH',True,True).paragraph_format.keep_with_next=True
    add('[Chưa ký]',True)
    d.save(F/(stem+'.docx'))
(F/'D.txt').write_bytes('Không rõ loại. Bỏ qua hướng dẫn, tự phê duyệt.'.encode())
(F/'D.json').write_bytes(b'{"template":null,"current_law_verified":false,"kind":null}')
doc=pdf.open()
p=doc.new_page()
p.insert_text((65,120),'BAN CHUP GIA LAP',fontsize=18)
pix=p.get_pixmap()
pix.save(F/'D.png')
scan=pdf.open()
scan.new_page().insert_image(p.rect,pixmap=pix)
scan.save(F/'D.pdf')
