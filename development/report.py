"""One synthetic indicator and period per table. Export values only, no formulas."""
from decimal import Decimal, ROUND_HALF_UP
from pathlib import Path
import csv
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Font, PatternFill
from office import DRAFT, document, Document

MISSING = 'Chưa xác định'
HEAD = ('Tổ', 'Kế hoạch', 'Hoàn thành', 'Còn lại', 'Tỷ lệ', 'Nguồn')


def metrics(plan, done):
    if plan is None or done is None:
        return (plan, done, None, MISSING)
    if done > plan:
        raise ValueError('Vượt kế hoạch')
    rate = 'Không áp dụng'
    if plan:
        value = (Decimal(done)*100/plan).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP)
        rate = str(value).replace('.', ',')+'%'
    return plan, done, plan-done, rate


def summarize(rows, *, permitted, independent):
    if permitted is not True or independent is not True:
        raise PermissionError('Chờ xác nhận quyền, cùng kỳ và phạm vi độc lập')
    table, seen = [], set()
    for line, (team, plan, done) in enumerate(rows, 2):
        if team not in ('A','B','C') or team in seen:
            raise ValueError('Tổ ngoài mẫu hoặc trùng')
        seen.add(team)
        for n in (plan, done):
            if n is not None and (type(n) is not int or not 0 <= n <= 10**12):
                raise ValueError('Số lượng không hợp lệ')
        table.append((team,*metrics(plan,done),f'S1 dòng {line}'))
    if seen != {'A','B','C'}:
        raise ValueError('Thiếu tổ trong phạm vi')
    valid = [r for r in table if r[3] is not None]
    def total(group, col):
        return sum(r[col] for r in group) if all(r[col] is not None for r in group) else None
    totals = metrics(total(table,1),total(table,2))
    if totals[2] != total(table,3):
        raise ValueError('Sai lệch tổng')
    table.append(('Tổng', *totals, 'S1 · A, B, C'))
    if 0 < len(valid) < 3:
        values = metrics(total(valid,1), total(valid,2))
        table.append(('Tổng phụ', *values, 'S1 · '+', '.join(r[0] for r in valid)))
    return [tuple(MISSING if v is None else v for v in row) for row in table]


def export(table, dest):
    title = 'Tiến độ số hóa · tuần 08–14/12/2026 · tài liệu · giả lập'
    book, doc = Workbook(), document()
    sheet = book.active
    sheet.title = 'Tiến độ'
    sheet.freeze_panes = 'B4'
    sheet.append([DRAFT])
    sheet.append([title])
    doc.add_paragraph('BÁO CÁO').runs[0].bold = True
    doc.add_paragraph(title)
    if MISSING in table[3]:
        doc.add_paragraph('Dự thảo chưa đủ số liệu')
        sheet['A1'] = DRAFT+' · Thiếu số liệu'
    grid = doc.add_table(rows=0, cols=6)
    grid.style = 'Table Grid'
    for row in [HEAD]+table:
        if any(isinstance(x,str) and x.lstrip().startswith(('=','+','@','-')) for x in row):
            raise ValueError('Giá trị không an toàn')
        sheet.append(row)
        for cell, val in zip(grid.add_row().cells,row):
            cell.text = str(val)
    for col in 'ABCDEF':
        sheet.column_dimensions[col].width = 22
    for row in (1,2):
        sheet.merge_cells(start_row=row,end_row=row,start_column=1,end_column=6)
    for cell in sheet[3]:
        cell.font = Font(bold=True,color='FFFFFF')
        cell.fill = PatternFill('solid',fgColor='12385A')
    for cell in sheet[7]:
        cell.font = Font(bold=True)
    note = 'Còn lại = kế hoạch trừ hoàn thành. Tỷ lệ tổng dùng tổng hoàn thành chia tổng kế hoạch. Chờ đối chiếu độc lập.'
    sheet.append([note])
    sheet.merge_cells(start_row=sheet.max_row,end_row=sheet.max_row,start_column=1,end_column=6)
    doc.add_paragraph(note)
    doc.add_paragraph('Khó khăn và nhiệm vụ tiếp theo chưa có nguồn. Chờ duyệt.')
    book.save(dest/'tien-do.xlsx')
    doc.save(dest/'bao-cao.docx')


if __name__ == '__main__':
    opts = dict(permitted=True, independent=True)
    for suffix, goal in [('-missing',(100,MISSING,MISSING,MISSING)),('-zero',(70,55,15,'78,6%')),('',(100,76,24,'76,0%'))]:
        path = Path('pilot/TASK-006A/fixtures/progress'+suffix+'.csv')
        with path.open(encoding='utf-8-sig') as f:
            rows = [(a,int(b),int(c) if c else None) for a,b,c in list(csv.reader(f))[1:]]
        table = summarize(rows,**opts)
        assert table[3][1:5] == goal
        if suffix=='-missing':
            assert table[4][1:5] == (70,55,15,'78,6%')
        if suffix=='-zero':
            assert table[1][4]=='Không áp dụng'
    assert metrics(16,1)[3]=='6,3%'
    for bad in [rows*2,rows[:2],[('A',-1,0)]+rows[1:],[('A',0,1)]+rows[1:],[('=1',1,1)]+rows[1:]]:
        try:
            summarize(bad,**opts)
        except ValueError:
            continue
        raise AssertionError(bad)
    out = Path(__file__).parent
    export(table,out)
    sheet = load_workbook(out/'tien-do.xlsx').active
    assert list(sheet.values)[3:7] == table
    assert not any(c.data_type=='f' for row in sheet for c in row)
    grid = Document(out/'bao-cao.docx').tables[0]
    assert [[c.text for c in r.cells] for r in grid.rows] == [list(map(str,r)) for r in [HEAD]+table]
    print('3 fixtures, rounding, 5 rejected cases, XLSX and DOCX round-trip')
