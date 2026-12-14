from generate import HERE
from engine import *
from office import document
from docx.shared import Mm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


out=O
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


all_rows=json.loads((O/'findings.json').read_text('utf8'))
metrics=json.loads((O/'measurements.json').read_text('utf8'))
for name,title,keys in [
    ('phieu','Phiếu kiểm tra thể thức',['A3.docx','B2.docx','D.pdf','D.png','D.txt','D.json']),
    ('chi-tiet','Lỗi kỹ thuật Word và PDF',['B.docx','C.pdf']),
    ('doi-chieu','Đối chiếu trước và sau sửa',['B.docx'])]:
    rows=[r for r in all_rows if r['source'] in keys]
    d=document()
    d.add_heading(title,0)
    d.add_paragraph('SK05   /   v0.3   •   Mẫu giả lập   •   '+str(len(rows))+' phát hiện')
    d.add_heading('01   Phạm vi và căn cứ',1)
    d.add_paragraph(', '.join(keys)+'. '+('So bản sửa after.docx và hai bản PDF tương ứng.' if name=='doi-chieu' else 'Xem mã nguồn trong bảng và SHA-256 trong sổ kiểm.'))
    d.add_paragraph('Đối chiếu kỹ thuật Nghị định 30/2020/NĐ-CP, Phụ lục I và III. L02 là yêu cầu chung, L03 là thành phần chính. QA là quy ước nội bộ. Chưa xác minh đầy đủ hiệu lực.')
    if name=='doi-chieu':
        for k in ('B.docx','after.docx'):
            d.add_paragraph(k+'   /   '+metrics[k]['sha'])
        d.add_paragraph('Giữ nguyên chữ các đoạn và ô bảng. Đổi khổ A4, lề trái 32 mm, thêm trường PAGE, căn đều, thụt 10 mm, dòng 1,15, sau đoạn 6 pt, bỏ phông và cỡ trực tiếp để kế thừa Times New Roman 13 pt, bật lặp hàng đầu. Hai PDF cùng một trang. Không thấy lỗi mới trong phép kiểm đã chạy.')
    elif name=='chi-tiet':
        d.add_paragraph('B là nháp báo cáo có lỗi Word. C là bản xuất biến đổi từ A2 để thử mất chữ, tách khối ký, tiêu đề, tràn khung và trang trống.')
    else:
        d.add_paragraph('Thông báo nằm ngoài phạm vi kết luận. B2 thiếu nơi nhận trên bản nháp. Nhóm D thiếu lớp chữ, loại hoặc mẫu nên cần bổ sung bằng chứng.')
    d.add_heading('02   Cần người phụ trách xác nhận',1)
    d.add_paragraph('Xác nhận đúng mẫu, loại, quan hệ gửi, phạm vi, ngắt trang và bản in. Không dùng các phép đo riêng để xác nhận chữ ký hoặc cho phép ban hành.')
    for j in range(0,len(rows),10):
        h=d.add_heading('03   Bằng chứng và cách xử lý',1)
        h.paragraph_format.page_break_before=bool(j or name=='doi-chieu')
        table(['Mã','Nguồn và vị trí','Quan sát','Kết quả và đề xuất'],[[r['id']+'\n'+r['basis'],r['source']+'\n'+r['location'],r['observed'],r['status']+'\n'+r['fix']] for r in rows[j:j+10]],[18,38,46,56])
        if j+10>=len(rows): d.add_paragraph('Đơn vị Word dùng 20 twip cho 1 pt. Tọa độ PDF tính bằng pt. Dòng 480/240 tương ứng giãn đôi. Trạng thái xét riêng ở bản được nêu trong bảng.')
    d.save(out/(name+'.docx'))
