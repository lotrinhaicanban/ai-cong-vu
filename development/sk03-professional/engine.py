"""Offline, pinned synthetic fixtures. Never executes source instructions."""
from pathlib import Path
import hashlib, json, re
from graphlib import TopologicalSorter
import pymupdf

ROOT = Path(__file__).resolve().parent
REG = json.loads((ROOT/'sources.json').read_text('utf8'))
GOLD = json.loads((ROOT/'gold.json').read_text('utf8'))


def index(records, directory=ROOT/'sources'):
    if not records or any(r.get('permitted') is not True for r in records):
        raise PermissionError('Chưa có quyền')
    catalog, segments, seen, repeated = {}, {}, {}, []
    for r in records:
        sid, kind = r['id'], r['type']
        if not re.fullmatch('S[0-9]{2,}',sid) or sid in catalog or kind not in ('txt','pdf'):
            raise ValueError('source')
        path = directory/(sid+'.'+kind)
        if path.is_symlink():
            raise ValueError('path')
        raw = path.read_bytes()
        sha = hashlib.sha256(raw).hexdigest()
        if sha != r['sha256']:
            raise ValueError('hash')
        if any(sha == item['sha256'] for item in catalog.values()):
            raise ValueError('duplicate source')
        if kind == 'pdf':
            with pymupdf.open(stream=raw,filetype='pdf') as doc:
                parts = [page.get_text().strip() for page in doc]
            prefix = sid+'-P'
        else:
            parts = re.split(r'\r?\n\r?\n',raw.decode('utf8'))
            prefix = sid+'-D'
        scope, missing = [], []
        for i in range(max(len(parts),r['count'])):
            loc = prefix+f'{i+1:03}'
            text = parts[i] if i<len(parts) else ''
            if text.strip() in ('','[THIẾU]'):
                missing.append(loc)
                continue
            key = ' '.join(text.split())
            if key in seen:
                repeated.append([seen[key],loc])
            seen[key] = loc
            segments[loc] = text
            scope.append(loc)
        catalog[sid] = dict(r,actual=len(parts),scope=scope,missing=missing,
                            status='Thiếu hoặc lệch phạm vi' if missing or len(parts)!=r['count'] else 'Đã trích chữ')
    return catalog,segments,repeated


def facts(text):
    return re.findall(r'\d+(?:[/.,:-]\d+)*|(?:Tổ|Phòng|Ban|Đội) [A-ZĐ][^\s,.]*',text.replace(chr(160),' '))


def verify(catalog,segments,claims,dependencies=None):
    graph, seen = {}, set()
    for cid,statement,loc,quote in claims:
        if not cid or cid in graph or (statement,loc) in seen:
            raise ValueError('duplicate claim')
        graph[cid] = []
        seen.add((statement,loc))
        if not statement.strip() or not quote.strip() or not loc:
            raise ValueError('evidence')
        if loc.split('-')[0] not in catalog:
            raise ValueError('source')
        if loc not in segments:
            raise ValueError('location')
        if quote not in segments[loc]:
            raise ValueError('quote')
        if facts(statement)!=facts(quote):
            raise ValueError('facts')
    for cid,parents in (dependencies or {}).items():
        if cid not in graph or not set(parents)<=graph.keys() or len(set(parents))!=len(parents):
            raise ValueError('reference')
        graph[cid] = parents
    return list(TopologicalSorter(graph).static_order())


def run():
    catalog,segments,repeated = index(REG)
    verify(catalog,segments,GOLD['claims'])
    for task in GOLD['tasks']:
        quote, = [q for _,_,loc,q in GOLD['claims'] if loc==task[7]]
        for item in task[1:7]:
            if item!='Chưa xác định' and item.casefold() not in quote.casefold():
                raise ValueError(task[0])
    return dict(catalog=catalog,segments=segments,repeated=repeated,**GOLD)


if __name__=='__main__':
    (ROOT/'trace.json').write_bytes((json.dumps(run(),indent=2,ensure_ascii=False)+'\n').encode())
