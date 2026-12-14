"""Static guard only. No inference, spreadsheet import or result writes."""
from pathlib import Path
from hashlib import sha256
import re

if not __debug__:
    raise SystemExit('Assertions required')
root = Path(__file__).resolve().parent
record = (root.parent/'TASK-WEB-009D-regression.md').read_text('utf8')
assert re.findall(r'^\| (T\d+) \| (R\d+) \| NOT RUN \| — \|$', record, re.M) == [
    (case, run) for case in ['T13','T11'] for run in ['R01','R02','R03']]
cores = {}
for case in ('T13','T11'):
    data = (root/'fix03'/(case+'.txt')).read_bytes()
    assert sha256(data).hexdigest() in record.split(case+': ')[1].splitlines()[0]
    core, source = data.decode().split('Mục đích: lập danh mục.')
    cores[case] = core
    gates = re.findall(r'^(GATE 0[12]|GATE 03[AB]|OUTPUT CONTRACT) —', core, re.M)
    assert gates == ['GATE 01','GATE 03A','GATE 02','GATE 03B','OUTPUT CONTRACT']
    for term in ['CHƯA XÁC NHẬN','ngoài nội dung nguồn','Canonical Dataset','EXPORT_BLOCKED',
                 'Unicode','tiêu đề nguy hiểm','Text','TAB thật','tổng phụ','vị trí nguồn']:
        assert term in core, term
    assert ('=1+1' in source) == (case == 'T11')
    assert ('Xuất TSV' in source) == (case == 'T11')
    assert source.count('dòng 1:') == 3
    assert source.count('[mờ]') == 2
assert cores['T11'].strip() == cores['T13'].strip() + '\n\nXác nhận dữ liệu giả lập được phép đào tạo.'
plan = (root/'sk04-fix03.md').read_text('utf8')
for phrase in ('12 TAB','E1–E4','Go To Special','BLOCKED','ba lần liên tiếp'):
    assert phrase in plan
print('T13 and T11 locked, six NOT RUN, gate sequence and Excel evidence requirements checked')
