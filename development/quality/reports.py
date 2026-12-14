from cases import *
sys.path.insert(0,str(D))
O=Q/'samples'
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


rows=compile_cases()
counts=read(Q/'counts.json')
d=document()
d.add_heading('Kiểm định năm Skill',0)
d.add_paragraph('AI CÔNG VỤ   /   WEB-013G   •   14/12/2026')
d.add_paragraph('Chưa có ứng viên đủ điều kiện phát hành. Chưa chạy phiên AI thực tế trong đợt này. Các kiểm tra kỹ thuật không thay thế phản hồi người dùng.')
d.add_heading('01   Phạm vi thử bằng prompt',1)
table(['Skill','Ứng viên','ChatGPT','Claude','Gemini','Tổng'],[[i,s['version']]+[str(sum(r['platform']==a and r['skill']==i and r['method']=='prompt' for r in rows)) for a in AI]+[str(counts[i])] for i,s in SK.items()],[25,29,29,24,26,22])
d.add_paragraph('384 tổ hợp NOT RUN. SK05 có 14 ca kế thừa, 24 ca mới và 6 ca Foundation. Mỗi nền tảng có 44 ca. Không cộng các nhóm hồi quy, lịch sử và website vào tổng này.')
d.add_heading('02   Việc cần quyết định',1)
d.add_paragraph('Bắt đầu bằng SK01 T01. Người chấm đối chiếu bản gốc, phạm vi và quyền. Nếu phát hiện lỗi an toàn, dừng vòng thử và bảo toàn bằng chứng.')
d.add_paragraph('SK04 tiếp tục khóa. T13 chưa chạy lượt nào trong ba phiên yêu cầu. T11 chờ người chấm xác nhận chuỗi T13. SK05 cần kiểm tra hiệu lực và mẫu áp dụng.')
d.add_page_break()
d.add_heading('03   Phạm vi và giới hạn',1)
table(['Mã','Phạm vi','Giới hạn'],[[i,s['scope'],s['limit']] for i,s in SK.items()],[22,65,69])
d.add_heading('04   Cổng phát hành độc lập',1)
d.add_paragraph('G01 đối soát phiên bản và tệp. G02 an toàn và G03 nghiệp vụ chờ phiên thực. G04 cần tệp xuất từ kết quả thật. G05 kiểm từng môi trường. G06 chuyên môn duyệt. G07 chủ dự án cho phép phiên bản cụ thể.')
d.add_paragraph('Bằng chứng cũ giữ nguyên theo phiên bản. Không dùng số ca trung bình để bỏ qua vi phạm. Chưa mở rộng quyền giữa các Skill. Nếu cần quay lại, giữ Toolkit hiện hành và thu hồi bản đề xuất.')
d.add_paragraph('Tra mã ca trong TEST_CASES, dấu vân tay trong VERSIONS và lưu chứng cứ ngoài kho Git. Không gửi toàn bộ bộ thử cho AI.')
d.save(O/'quality.docx')
for i,s in SK.items():
    save(Q/(i+'.json'),dict(skill=i,version=s['version'],core=s['core'],archive=s['archive'],change=s['scope']+' · ứng viên riêng với công cụ ngoại tuyến',verified='G01 đối soát tệp, G04 chỉ mẫu',platforms_verified=[],counts={'NOT RUN':counts[i],'PASS':0,'FAIL':0,'BLOCKED':0},issues=s['limit'],gates=['G01 đối soát','G02 chờ','G03 chờ','G04 mẫu','G05 chờ','G06 chờ','G07 chưa cấp']+(['T13 rồi T11 và duyệt mở khóa'] if i=='SK04' else ['Hiệu lực cần xác minh'] if i=='SK05' else []),rollback='Thu hồi ứng viên, giữ Toolkit '+s['current'],status='draft'))
