"""Byte-level evidence checks. No implicit decoding repair or Excel imports."""
import json,sys
from pathlib import Path
from engine import ROOT,HEADER,UNKNOWN,verify,sha,unsafe

OUT=ROOT/'samples'
HIST=[HEADER,['S1-P2-L1','002',UNKNOWN,'kiểm tra bản quét','2'],
      ['S1-P3-L1','003','07/12/2026','tổng hợp tiến độ',UNKNOWN]]


def gate(raw,expected,historical=False):
    text=raw.decode('utf8')
    if text.startswith('\ufeff'):
        raise ValueError('BOM review required')
    nl='\r\n' if '\r\n' in text else '\n'
    if (not historical and nl!='\n') or '\r' in text.replace(nl,'') or '\n' in text.replace(nl,''):
        raise ValueError('line endings')
    rows=[s.split('\t') for s in text.removesuffix(nl).split(nl)]
    if len(rows)<2 or rows[0]!=HEADER or any(len(row)!=5 for row in rows):
        raise ValueError('structure')
    if any(unsafe(v) or not v or '[mờ]' in v for row in rows for v in row):
        raise ValueError('unsafe or missing')
    if rows!=expected:
        raise ValueError('cell mismatch')
    return dict(sha256=sha(raw),bytes=len(raw),encoding='UTF-8',bom=False,tabs=raw.count(b'\t'),
                ending=repr(nl),terminal=text.endswith(nl),lines=len(rows),columns=5)


def sample(key,create=False):
    data=json.loads((OUT/(key+'.json')).read_text('utf8'))
    if data['group']!=key:
        raise ValueError('group')
    gold=json.loads((ROOT/'gold.json').read_text('utf8'))[key]
    if verify(data)!=gold:
        raise ValueError('gold')
    rows=[HEADER]+[[v if v is not None else UNKNOWN for v in row] for row,r in zip(gold,data['rows']) if r['eligible']]
    p=OUT/(key+'.tsv')
    if create:
        p.write_bytes((''.join('\t'.join(r)+'\n' for r in rows)).encode())
    return gate(p.read_bytes(),rows)


def evidence(path,start,end,folder):
    raw=path.read_bytes()
    if not 0<=start<end<=len(raw):
        raise ValueError('offset')
    folder.mkdir(exist_ok=False)
    part=raw[start:end]
    (folder/'original.bin').write_bytes(raw)
    (folder/'extracted.tsv').write_bytes(part)
    record=dict(original=sha(raw),extracted=sha(part),transform='byte slice only',start=start,end_exclusive=end)
    try:
        record.update(gate(part,HIST,True))
    except ValueError as exc:
        record['blocked']=str(exc)
        raise
    finally:
        (folder/'report.json').write_text(json.dumps(record,indent=2),encoding='utf8')


if __name__=='__main__':
    if len(sys.argv)==5:
        evidence(Path(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),Path(sys.argv[4]))
    elif len(sys.argv)==1:
        print({k:sample(k,True) for k in 'ABC'})
    else:
        raise SystemExit('gate.py [raw start end_exclusive new_directory]')
