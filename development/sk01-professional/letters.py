"""Local renderer for synthetic examples. Never invoked by the Skill."""
import io
import json
import sys
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from docx.shared import Pt, Mm
from docx.enum.text import WD_ALIGN_PARAGRAPH as Align
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from office import document, FONT

SAMPLES = json.loads((HERE/'fixtures.json').read_bytes())


def validate(row):
    if row.get('permitted') is not True or row.get('scope') != 'Đào tạo, chỉ dữ liệu giả lập':
        raise PermissionError('Chưa xác nhận quyền và phạm vi')
    if row.get('id') not in ('de-nghi','phoi-hop','cung-cap'):
        raise ValueError('Ngoài phạm vi')
    for key in ('source','sender','recipient','subject','purpose','content'):
        value = row.get(key)
        if not isinstance(value,str) or not value.strip() or len(value)>300 or not value.isprintable():
            raise ValueError(key)
    if row not in SAMPLES:
        raise ValueError('Chỉ dựng ba mẫu cố định đã rà soát')


def pair(doc, left):
    table = doc.add_table(rows=1,cols=2)
    table.autofit = False
    for i,width in enumerate((left,161-left)):
        table.columns[i].width = table.cell(0,i).width = Mm(width)
    return table.rows[0].cells


def line(cell, text, size=13, bold=False, italic=False, after=4, center=True):
    p = cell.add_paragraph() if cell.paragraphs[0].text else cell.paragraphs[0]
    p.alignment = Align.CENTER if center else Align.LEFT
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.line_spacing = 1
    r = p.add_run(text)
    r.font.name, r.font.size, r.bold, r.italic = FONT, Pt(size), bold, italic
    return p


def rule(p, mm):
    p.paragraph_format.left_indent = p.paragraph_format.right_indent = Mm(mm)
    border = OxmlElement('w:pBdr')
    edge = OxmlElement('w:bottom')
    for key,value in [('val','single'),('sz','6'),('space','2')]:
        edge.set(qn('w:'+key), value)
    border.append(edge)
    p._p.get_or_add_pPr().insert(0,border)


def letter(row, directory):
    validate(row)
    doc = document()
    a,b = pair(doc,58)
    rule(line(a,row['sender'].upper(),12,True,after=12),17)
    line(a,'Số: …/…',13)
    subject = row['subject'].replace('thông tin tập huấn','thông tin\ntập huấn')
    line(a,'V/v '+subject,12)
    line(b,'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM',12,True)
    rule(line(b,'Độc lập - Tự do - Hạnh phúc',13,True,after=12),20)
    line(b,'…, ngày … tháng … năm …',13,italic=True)
    p = doc.add_paragraph('Kính gửi: '+row['recipient'])
    p.alignment = Align.CENTER
    p.paragraph_format.space_before = Pt(24)
    p.paragraph_format.space_after = Pt(16)
    body = [row['purpose'],row['content']]
    if row['deadline']:
        body.append('Thời hạn gửi bảng tiến độ: '+row['deadline']+'.')
    for text in body:
        p = doc.add_paragraph(text)
        p.alignment = Align.JUSTIFY
        p.paragraph_format.first_line_indent = Mm(10)
        p.paragraph_format.keep_together = True
    p.paragraph_format.space_after = Pt(22)
    a,b = pair(doc,76)
    line(a,'Nơi nhận:',12,True,True,center=False)
    line(a,'- Như trên.',11,center=False)
    line(b,'[QUYỀN HẠN, CHỨC VỤ]',13,True,after=52)
    line(b,'[Họ và tên]',13,True)
    buffer = io.BytesIO()
    doc.save(buffer)
    directory.mkdir(exist_ok=True,parents=True)
    with ZipFile(buffer) as src, ZipFile(directory/(row['id']+'.docx'),'w') as dest:
        for n in sorted(src.namelist()):
            dest.writestr(ZipInfo(n),src.read(n),compress_type=ZIP_DEFLATED)


if __name__=='__main__':
    for sample in SAMPLES:
        letter(sample,HERE/'samples')
