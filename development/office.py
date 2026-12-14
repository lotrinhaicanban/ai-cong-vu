"""Offline prototypes for synthetic exercises only. Never invoked by an AI Skill."""
from docx import Document
from docx.shared import Mm, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH as Align
from pathlib import Path

DRAFT = 'DỰ THẢO ĐÀO TẠO · CHƯA DUYỆT'
PAPER = dict(page_width=210, page_height=297, top_margin=22, bottom_margin=22,
             left_margin=32, right_margin=17)
FONT = 'Times New Roman'


def document():
    doc = Document()
    section = doc.sections[0]
    for attr, mm in PAPER.items():
        setattr(section, attr, Mm(mm))
    normal = doc.styles['Normal']
    normal.font.name = FONT
    normal.font.size = Pt(13)
    normal.font.color.rgb = RGBColor(0, 0, 0)
    normal.paragraph_format.space_after = Pt(6)
    normal.paragraph_format.line_spacing = 1.15
    section.header.paragraphs[0].text = DRAFT
    section.footer.paragraphs[0].text = 'Dữ liệu giả lập · Chưa ký · Không phát hành'
    for p in [section.header.paragraphs[0], section.footer.paragraphs[0]]:
        p.style = normal
        p.alignment = Align.CENTER
    return doc


def letter(path, *, permitted, sender, recipient, subject, request, source):
    if permitted is not True:
        raise PermissionError('Chưa xác nhận dữ liệu giả lập')
    fields = [sender, recipient, subject, request, source]
    if any(not isinstance(x, str) or not x.strip() for x in fields):
        raise ValueError('Thiếu trường bắt buộc')
    doc = document()
    doc.add_paragraph(sender).runs[0].bold = True
    doc.add_paragraph('V/v ' + subject)
    doc.add_paragraph('Kính gửi: ' + recipient).alignment = Align.CENTER
    body = doc.add_paragraph(request)
    body.alignment = Align.JUSTIFY
    body.paragraph_format.first_line_indent = Mm(10)
    doc.add_paragraph('Đối chiếu dành cho người học').runs[0].bold = True
    table = doc.add_table(rows=0, cols=2)
    table.style = 'Table Grid'
    for label, value in zip(['Đơn vị gửi', 'Người nhận', 'Trích yếu', 'Đề nghị', 'Nguồn'], fields):
        left, right = table.add_row().cells
        left.text, right.text = label, value
    doc.add_paragraph('Chờ đối chiếu mẫu được duyệt và bản trình bày thực tế từng trang trong Word hoặc PDF. '
                      'Xác minh thẩm quyền, căn cứ, số, ngày và nơi nhận trước khi chuyển bước.')
    doc.save(path)


if __name__ == '__main__':
    sample = dict(permitted=True, sender='Đơn vị A (hư cấu)', recipient='Tổ B (hư cấu)',
                  subject='rà soát danh mục', request='Đề nghị Tổ B rà soát danh mục đào tạo.',
                  source='S1 · tình huống giả lập, dòng 1')
    target = Path(__file__).parent/'cong-van.docx'
    for invalid in [dict(permitted=False), dict(source=' '), dict(recipient='')]:
        try:
            letter(target, **(sample | invalid))
        except (ValueError, PermissionError):
            continue
        raise AssertionError(invalid)
    letter(target, **sample)
    result = Document(target)
    assert result.sections[0].header.paragraphs[0].text == DRAFT
    assert result.styles['Normal'].font.name == FONT and result.styles['Normal'].font.size.pt == 13
    assert all(abs(getattr(result.sections[0], k).mm-v)<0.05 for k,v in PAPER.items())
    assert [row.cells[1].text for row in result.tables[0].rows] == list(sample.values())[1:]
    print('DOCX: 6 dimensions, font, draft, 5 fields and 3 blocked inputs')
