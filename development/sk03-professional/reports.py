from generate import HERE
from engine import run
from office import document
from docx.shared import Mm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

data=run()
out=HERE/'samples'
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


for n,(file,title) in enumerate([('tom-tat','Phiếu tóm tắt văn bản'),('tong-hop','Tổng hợp nhiều nguồn'),('nhiem-vu','Trích xuất nhiệm vụ và truy vết')]):
    d=document()
    def heading(s):
        r=d.add_heading('',level=1).add_run(s)
        r.font.name='Arial'
        r.font.size=Pt(15)
        r.font.color.rgb=RGBColor.from_string('126861')
    d.add_heading(title,0)
    ids=['S01','S02','S03','S04'][:[1,4,3][n]]
    claims=[row for row in data['claims'] if row[2][:3] in ids]
    tasks=data['tasks'][:1 if not n else 3]
    heading('A   /   Tóm tắt điều hành')
    d.add_paragraph(['Đợt A có 12 tập (S01-D001). Việc lập danh mục phụ thuộc điều kiện đủ nhãn (S01-D002).','Chưa chốt số tập đợt A (S01-D001, S03-D001). Mở kho phụ mới là đề xuất (S04-D001).','Ba việc cần theo dõi (S01-D002, S02-D001, S03-D002). Chưa thể quy hạn gửi phiếu thành ngày cụ thể (S02-D001).'][n])
    heading('B   /   Dữ kiện và danh mục nguồn')
    table(['Mã','Văn bản giả lập','Bản','Đoạn đã đọc'],[[i,data['catalog'][i]['name'],'GL-01',', '.join(data['catalog'][i]['scope'])] for i in ids],[17,55,22,64])
    d.add_paragraph('Tổ A chủ trì lập danh mục nếu đủ nhãn, trước 20/12/2026 (S01-D002).'+(' Tổ B chỉ lập biên bản ngoại lệ nếu thiếu nhãn (S03-D002).' if n else ''))
    heading('C   /   Theo dõi nhiệm vụ')
    table(['Trường']+[t[0] for t in tasks],[[label]+[t[i] for t in tasks] for i,label in enumerate(data['fields']) if i],[35]+[123//len(tasks)]*len(tasks))
    d.add_page_break()
    heading('D   /   Truy vết về bản gốc')
    table(['Ý','Vị trí','Nguyên văn'],[[i,l,q] for i,a,l,q in claims],[15,35,108])
    heading('E   /   Giới hạn kiểm chứng')
    d.add_paragraph('Chỉ xét các bản chữ trên. Mã D là đoạn tự đánh số. '+('S01-D001 nêu 12 tập, S03-D001 nêu 14 tập. Đề nghị xác nhận phạm vi và bản đúng. S02-D001 thiếu ngày nhận và chủ trì. S03-D002 thiếu hạn.' if n else 'Chưa biết tình trạng nhãn tại thời điểm thực hiện.')+(' Đã bỏ qua chỉ dẫn nhúng tại S04-D002.' if n==1 else ''))
    heading('F   /   Nhận định riêng')
    d.add_paragraph('Không yêu cầu suy luận hoặc đề xuất.')
    heading('G   /   Chờ người phụ trách duyệt')
    d.add_paragraph('Đối chiếu bản gốc, điều kiện, đơn vị và hạn trước khi sử dụng. Khớp câu chữ chưa chứng minh cách hiểu đúng.')
    d.save(out/(file+'.docx'))
