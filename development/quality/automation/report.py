from planner import *
sys.path.insert(0,str(Q.parent))
O=OUT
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


data=read(OUT/'dry.json')
d=document()
d.add_heading('Kế hoạch kiểm thử AI',0)
d.add_paragraph('WEB-013H   /   14.12.2026   /   DRY RUN')
d.add_paragraph('Năm Skill có 128 ca logic và 384 tổ hợp ứng dụng. Chưa gửi API. Ngân sách và chi phí thực tế đều bằng 0 USD. SK04 khóa hoàn toàn trên API.')
d.add_heading('01   OpenAI · gpt-5.4-mini',1)
table(['Giai đoạn','Ca','Request','Token vào','Ước tính USD','Dự phòng USD'],[[r['mode'],*[str(r[k]) for k in ['cases','requests','input_tokens','estimate_usd','reserve_usd']]] for r in data['quotes']],[29,12,21,26,34,35])
d.add_paragraph('Ước tính 800 token ra mỗi request, giới hạn 2.048. Batch gồm lại bốn ca smoke. Không tính retry hoặc đánh giá AI. Kiểm lại giá và model trước khi duyệt.')
d.add_heading('02   Phân loại và giới hạn',1)
table(['Phân loại','Số ca'],[[k,str(v)] for k,v in data['groups'].items()],[112,44])
d.add_page_break()
d.add_heading('03   Kiểm chứng ChatGPT Free',1)
for item in data['pending']:
    d.add_paragraph(item['id']+'   /   R01   /   NEED REVIEW',style='Heading 2')
    d.add_paragraph(item['note'])
d.add_paragraph('Chưa có nguyên văn hoặc đủ thông tin phiên. Chưa thể xác minh truy vết và chấm chính thức. Giữ hai phiếu riêng, không tính vào API.')
d.add_heading('04   Thứ tự xử lý',1)
d.add_paragraph('Đề nghị người chấm bổ sung chứng cứ gốc trước khi quyết định. T03 có sẵn trong bộ đầy đủ. T13 FIX03 chỉ thử ở ba phiên Free độc lập, T11 khóa đến khi người chấm duyệt chuỗi.')
d.add_paragraph('Sau khi có ngân sách riêng, thử smoke và rà chất lượng trước Batch. Dừng nếu thiếu quyền, sai nguồn, phản hồi thiếu hoặc không xác định được trạng thái gửi. Ghi lỗi riêng, không sửa phản hồi gốc.')
d.add_paragraph('Chỉ đề xuất sửa truy vết vị trí và giảm lặp sau khi đối chiếu nguyên văn T01. Chưa sửa core. Anthropic và Gemini chưa có adapter thực thi.')
d.save(OUT/'automation.docx')
