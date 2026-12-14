from datetime import date
import sys
from docx.shared import Mm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH as Align
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from engine import ROOT, DATA, OUT, GOLD, compute, pct, D, check

sys.path.insert(0,str(ROOT.parent/'sk01-professional'))
from letters import document, line, rule, pair


def percent(x):
    return str(x).replace('.',',')+'%'


def report(f):
    values,_,_=compute(f)
    check(values==[D(str(v)) for v in GOLD[f['id']]],'standard')
    plan,done,left,rate,on,late,onrate,laterate,prior,delta,absolute,growth,weighted=values
    doc=document()
    section=doc.sections[0]
    section.different_first_page_header_footer=True
    for old,new in [(section.header,section.first_page_header),(section.footer,section.first_page_footer)]:
        first=new.paragraphs[0]
        first.text=old.paragraphs[0].text
        first.alignment=Align.CENTER
    head=section.header.paragraphs[0]
    head.clear()
    field=OxmlElement('w:fldSimple')
    field.set(qn('w:instr'),'PAGE')
    head._p.append(field)
    a,b=pair(doc,58)
    rule(line(a,'ĐƠN VỊ A',12,True,after=12),17)
    line(a,'Số: …/BC-…')
    line(b,'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',12,True)
    rule(line(b,'Độc lập - Tự do - Hạnh phúc',13,True,after=12),20)
    line(b,'…, ngày … tháng … năm …',13,italic=True)
    def span(s,e):
        return ' đến '.join(date.fromisoformat(f[k]).strftime('%d/%m/%Y') for k in (s,e))
    for text in ['BÁO CÁO',f['title']]:
        p=doc.add_paragraph()
        p.alignment=Align.CENTER
        r=p.add_run(text)
        r.bold=True
        r.font.size=Pt(14)
    sep=doc.add_paragraph()
    sep.paragraph_format.line_spacing=Pt(1)
    rule(sep,64)
    def prose(text):
        p=doc.add_paragraph(text)
        p.alignment=Align.JUSTIFY
        p.paragraph_format.first_line_indent=Mm(10)
    prose(f"Trong kỳ {span('start','end')}, Đơn vị A đã số hóa {done} trong số {plan} tài liệu theo kế hoạch, đạt {percent(rate)}. Còn lại {left} tài liệu.")
    prose(f"Trong số đã hoàn thành, {on} tài liệu đúng hạn ({percent(onrate)}) và {late} tài liệu trễ hạn ({percent(laterate)}).")
    prose(f"So với kỳ {span('prev','until')} có {prior} tài liệu đã số hóa, kết quả kỳ này tăng {delta} tài liệu ({percent(growth)}).")
    doc.add_paragraph('Số liệu theo tổ (đơn vị tính: tài liệu)').runs[0].bold=True
    table=doc.add_table(rows=0,cols=7)
    table.autofit=False
    table.style='Table Grid'
    widths=[17,21,24,26,22,22,29]
    for c,width in zip(table.columns,widths):
        c.width=Mm(width)
    def add(items,emphasis=False):
        row=table.add_row()
        row._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
        for cell,width,value in zip(row.cells,widths,items):
            cell.width=Mm(width)
            p=line(cell,str(value),12,emphasis,after=4)
            p.paragraph_format.space_before=Pt(4)
            if emphasis:
                sh=OxmlElement('w:shd')
                sh.set(qn('w:fill'),'E5EFF5')
                cell._tc.get_or_add_tcPr().append(sh)
    add(['Mã','Tổ','Kế hoạch','Hoàn thành','Còn lại','Đúng hạn','Tỷ lệ đạt'],True)
    table.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))
    for r in f['rows']:
        add([r['source'],r['team'],r['plan'],r['done'],r['plan']-r['done'],r['timely'],percent(pct(r['done'],r['plan']))])
    add(['','Tổng',plan,done,left,on,percent(rate)],True)
    prose('Nguồn giả lập: '+f['id']+', mã S1 đến S'+str(f['count'])+'. Chưa có thông tin về nguyên nhân, khó khăn và nhiệm vụ tiếp theo.')
    a,b=pair(doc,78)
    line(a,'Nơi nhận:',12,True,True,center=False)
    line(a,'[Chờ xác định]',11,center=False)
    line(b,'[QUYỀN HẠN, CHỨC VỤ]',13,True,after=36)
    line(b,'[Họ và tên]',13,True)
    doc.save(OUT/(f['id']+'.docx'))


if __name__=='__main__':
    for f in DATA:
        report(f)
