"""Inspect only the pinned synthetic F05 and generated training document."""
from pathlib import Path
from hashlib import sha256
from docx import Document
from office import PAPER, FONT

LIMITS = {'page_width':(210,210),'page_height':(297,297),'left_margin':(30,35),
          'right_margin':(15,20),'top_margin':(20,25),'bottom_margin':(20,25)}


def inspect(path):
    doc = Document(path)
    rows = []
    for section, properties in enumerate(doc.sections,1):
        for name, (low,high) in LIMITS.items():
            value = getattr(properties,name)
            if value is None or (name.startswith('page_') and properties.orientation):
                rows.append((section,name,None,'Cần kiểm tra'))
            else:
                mm = round(value.mm,2)
                status = 'Trong khoảng tham khảo' if low-.03 <= mm <= high+.03 else 'Cần đối chiếu'
                rows.append((section,name,mm,status))
    return rows, doc.styles['Normal'].font.name


if __name__ == '__main__':
    fixture = Path('pilot/TASK-006A/fixtures/f05.docx')
    if sha256(fixture.read_bytes()).hexdigest() != '9761a5d02ca58ee202bc624c66fa2cbe4bc05c39ff8850e3c5620b1ac89d4f25':
        raise ValueError('Fixture changed')
    values, font = inspect(fixture)
    assert font == 'Arial'
    assert (1,'left_margin',20.0,'Cần đối chiếu') in values
    print('F05', values, 'Normal', font)
    values, font = inspect(Path(__file__).parent/'cong-van.docx')
    assert font == FONT and len(values)==len(PAPER)
    assert all(row[3]=='Trong khoảng tham khảo' for row in values)
    print('Chỉ đo thuộc tính section và Normal. Chưa kiểm từng đoạn hoặc bản in.')
