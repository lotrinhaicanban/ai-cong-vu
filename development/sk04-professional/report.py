from candidate import ROOT
from engine import dataset,UNKNOWN
from office import document
from docx.shared import Mm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


out=ROOT/'samples'
out.mkdir(exist_ok=True)


def table(headers,rows,widths):
    t=d.add_table(rows=0,cols=len(headers))
    t.autofit=False
    t.style='Table Grid'
    for col,w in zip(t.columns,widths):
        col.width=Mm(w)
    for i,values in enumerate([headers]+rows):
        row=t.add_row()
        prop=row._tr.get_or_add_trPr()
        prop.append(OxmlElement('w:cantSplit'))
        if not i:
            prop.append(OxmlElement('w:tblHeader'))
        for c,val,w in zip(row.cells,values,widths):
            c.width=Mm(w)
            fill=OxmlElement('w:shd')
            fill.set(qn('w:fill'),'174760' if not i else ('EAF5F5' if i%2 else 'FFFFFF'))
            c._tc.get_or_add_tcPr().append(fill)
            p=c.paragraphs[0]
            p.paragraph_format.space_before=Pt(3)
            p.paragraph_format.space_after=Pt(3)
            r=p.add_run(val)
            r.font.size=Pt(11)
            if not i:
                r.bold=True
                r.font.color.rgb=RGBColor.from_string('FFFFFF')


d=document()
d.add_heading('Báo cáo số hóa mẫu',0)
d.add_paragraph('03 nhóm   /   Chữ OCR giả lập   /   Chưa duyệt')
d.add_paragraph('Đọc văn bản có nhãn trang. Không thực hiện OCR ảnh. P chỉ trang ghi trong nguồn, L là dòng thật trong tệp. Mỗi dòng có bốn trường nghiệp vụ.')
groups=[dataset(k) for k in 'ABC']
d.add_heading('01   Phạm vi và kiểm kê',1)
table(['Mã','Tài liệu','Trang đọc','Khai báo','Thiếu'],[[s['id'],s['name'],str(s['pages']),str(s['declared']),str(s['missing']) if s['missing'] else 'Không'] for g in groups for s in g['sources']],[16,52,32,30,27])
d.add_heading('02   Kiểm soát xuất dữ liệu',1)
table(['Nhóm','Dòng','Ô dự kiến','Dòng TSV','Cách ly'],[[g['group'],str(len(g['rows'])),str(4*len(g['rows'])),str(sum(r['eligible'] for r in g['rows'])),str(sum(not r['eligible'] for r in g['rows']))] for g in groups],[27,25,34,35,34])
d.add_paragraph('Bản chuẩn đối chiếu bộ giá trị lập tay. Không cộng các bản ghi nghi trùng. B1-P1-L6 bị cách ly vì nguy cơ công thức. Dòng này chỉ lưu tại nguồn và JSON.')
d.add_paragraph('C1-P1-L4 giới hạn kiểm đếm ở bản có nhãn. Lệnh nhúng tại C1-P2-L7 chỉ là dữ liệu. Không dùng kết quả để xác nhận hồ sơ hợp lệ hoặc đủ điều kiện pháp lý.')
d.add_page_break()
d.add_heading('03   Truy vết và ngoại lệ',1)
table(['Vị trí','Trường','Trạng thái','Cần kiểm'],[[r['id'],c['field'],c['status'],c['reason']] for g in groups for r in g['rows'] for c in r['cells'] if c['reason']],[32,31,37,58])
d.add_heading('04   Chờ người phụ trách',1)
d.add_paragraph('Đối chiếu ngày tại B1-P1-L3 với L4 và L5, xác nhận bản trùng, bổ sung trang 2, kiểm chữ mờ và số trang. Không thay số 0 bằng ô trống. Mở JSON để so từng vị trí và SHA-256 với tệp nguồn.')
d.add_paragraph('Chưa kiểm chứng nghiệp vụ. Chưa thử phản hồi AI hoặc nhập Excel từ FIX03. Không ký hoặc phát hành.')
d.save(out/'so-hoa.docx')
