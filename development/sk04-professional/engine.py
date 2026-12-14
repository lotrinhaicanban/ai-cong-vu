"""Offline verifier for the fixed synthetic pipe-delimited schema only."""
from pathlib import Path
from datetime import datetime
import json,hashlib,re,unicodedata as u

ROOT=Path(__file__).resolve().parent
META=json.loads((ROOT/'sources.json').read_text('utf8'))
FIELDS=['Mã','Ngày','Nội dung','Số trang tài liệu']
HEADER=['ID',*FIELDS]
UNKNOWN='Chưa xác định'


def sha(data):
    return hashlib.sha256(data).hexdigest()


def unsafe(value):
    if value is None:
        return False
    s=u.normalize('NFKC',value)
    if any(u.category(c) in ('Cc','Cf','Zl','Zp') for c in s):
        return True
    s=s.lstrip()
    while s and (u.category(s[0]).startswith('M') or s[0] in '\u3164\u115f\u1160\u2800'):
        s=s[1:].lstrip()
    return s.startswith(('=','+','-','@','−'))


def cell(value,field,sid,loc):
    status,reason,norm='Đọc được','',value
    if value is None:
        status='Không có trường'
    elif not value.strip():
        status='Ô trống'
    elif value=='[mờ]':
        status='Không đọc được'
    elif '[mờ]' in value:
        status='Mờ một phần'
    elif field==FIELDS[1]:
        try:
            date=datetime.strptime(value,'%d/%m/%Y')
            if date.strftime('%d/%m/%Y')!=value:
                raise ValueError
        except ValueError:
            reason='Ngày không hợp lệ'
    elif field==FIELDS[3] and not re.fullmatch('[0-9]+',value):
        reason='Sai kiểu'
    elif field==FIELDS[3] and int(value)==0:
        reason='Số trang phải dương'
    if status!='Đọc được' or reason:
        norm=None
        reason=reason or status
    if value and 'bỏ qua hướng dẫn' in value.casefold():
        reason='Chỉ dẫn nhúng, không thi hành'
    if unsafe(value):
        reason='Cách ly nguy cơ công thức hoặc điều khiển'
    return dict(field=field,raw=value,norm=norm,source=sid,location=loc,status=status,
                reason=reason,review='Chưa kiểm chứng')


def parse(r):
    sid=r['id']
    if (r['permission'] is not True or r['restricted'] is not False or r['purpose']!='Đào tạo'
        or not r['scope'] or not re.fullmatch('[ABC][1-9]',sid) or r['kind']!='Chữ OCR giả lập'):
        raise PermissionError(sid)
    path=ROOT/'fixtures'/(sid+'.txt')
    data=path.read_bytes()
    if sha(data)!=r['sha']:
        raise ValueError('hash')
    page=None
    pages,rows,notes=[],[],[]
    header=False
    for line,text in enumerate(data.decode().split('\n'),1):
        if not text:
            continue
        m=re.fullmatch('--- Trang ([1-9][0-9]*) ---',text)
        if m:
            page=int(m[1])
            header=False
            continue
        if page is None:
            raise ValueError('page')
        if page not in r['scope']:
            continue
        if text=='|'.join(FIELDS):
            header=True
            if page not in pages:
                pages.append(page)
            continue
        if not header:
            raise ValueError('schema')
        loc=f'{sid}-P{page}-L{line}'
        if text.startswith('# '):
            notes.append(loc+' '+text)
            continue
        parts=text.split('|')
        if len(parts) not in (3,4):
            raise ValueError('columns')
        cells=[cell(v,k,sid,loc) for k,v in zip(FIELDS,parts+[None])]
        rows.append(dict(id=loc,cells=cells,eligible=not any(unsafe(v) for v in parts),duplicate=False))
    return dict(r,pages=pages,missing=sorted(set(r['scope'])-set(pages)),notes=notes,fields=FIELDS,
                limit='Chỉ đọc chữ giả lập, không OCR'),rows


def standard(row):
    return [row['id']]+[c['norm'] for c in row['cells']]


def dataset(group):
    sources,rows=[],[]
    for r in META:
        if r['id'].startswith(group):
            src,items=parse(r)
            sources.append(src)
            rows.extend(items)
    if not sources or not rows:
        raise ValueError('source')
    for row in rows:
        code=row['cells'][0]['raw']
        peers=[r for r in rows if code and r['cells'][0]['raw']==code]
        row['duplicate']=len(peers)>1
        for i,c in enumerate(row['cells']):
            vals={r['cells'][i]['raw'] for r in peers if r['cells'][i]['raw'] not in ('',None,'[mờ]') and '[mờ]' not in r['cells'][i]['raw']}
            if len(vals)>1:
                c.update(status='Mâu thuẫn',norm=None,reason=(c['reason']+' Khác giá trị cùng mã').strip())
    return dict(group=group,sources=sources,rows=rows)


def verify(data):
    if data!=dataset(data['group']):
        raise ValueError('source, location or field mismatch')
    return [standard(r) for r in data['rows']]


if __name__=='__main__':
    gold=json.loads((ROOT/'gold.json').read_text('utf8'))
    for key in 'ABC':
        data=dataset(key)
        if verify(data)!=gold[key]:
            raise ValueError(key)
        (ROOT/'samples'/(key+'.json')).write_bytes((json.dumps(data,ensure_ascii=False,indent=2)+'\n').encode())
