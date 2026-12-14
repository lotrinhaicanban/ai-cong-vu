"""One independent team per row, one full period. No model calls."""
from pathlib import Path
from datetime import date, timedelta
from decimal import Decimal as D, ROUND_HALF_UP
import calendar
import json
import re

ROOT = Path(__file__).resolve().parent
OUT = ROOT/'samples'
DATA = json.loads((ROOT/'fixtures.json').read_bytes())
GOLD = json.loads((ROOT/'expected.json').read_bytes())
FIELDS = ('plan','done','timely','prior')


def pct(a,b):
    if a is None or not b:
        return None
    return (D(a)*100/D(b)).quantize(D('0.1'),rounding=ROUND_HALF_UP)


def check(ok, msg):
    if not ok:
        raise ValueError(msg)


def compute(f):
    check(f.get('permitted') is True,'permission')
    start,end = (date.fromisoformat(f[k]) for k in ('start','end'))
    periods=[(start,end)]
    if f.get('prev') is None and f.get('until') is None:
        check(all(r['prior'] is None for r in f['rows']),'missing period')
    else:
        check(bool(f.get('prev') and f.get('until')),'missing period')
        prev,until = (date.fromisoformat(f[k]) for k in ('prev','until'))
        periods.append((prev,until))
        check(prev<=until<start<=end,'overlap')
        check(until+timedelta(days=1)==start,'gap')
    for a,b in periods:
        if f['id']=='thang':
            check(a.day==1 and a.year==b.year and a.month==b.month and b.day==calendar.monthrange(a.year,a.month)[1],'month')
        else:
            check(b-a==timedelta(days=6),'week')
    check(f['unit']=='tài liệu' and f['indicator']=='Số hóa','scope')
    rows=f['rows']
    ids=set()
    teams=set()
    for r in rows:
        check(r['unit']==f['unit'],'unit')
        check(re.fullmatch(r'S[0-9]+',r['source']) and re.fullmatch(r'Tổ [0-9]{2}',r['team']),'label')
        check(r['source'] not in ids and r['team'] not in teams,'duplicate')
        ids.add(r['source'])
        teams.add(r['team'])
        for key in FIELDS:
            n=r[key]
            check(n is None or type(n) is int and 0<=n<=10**9,'count')
        for a,b in [('plan','done'),('done','timely')]:
            check(None in (r[a],r[b]) or r[a]>=r[b],'conflict')
    check(rows and teams=={f'Tổ {i+1:02}' for i in range(f['count'])},'coverage')
    def total(field):
        values=[r[field] for r in rows]
        return None if None in values else sum(values)
    p,d,t,h=map(total,FIELDS)
    if f.get('reported') is not None:
        check(type(f['reported']) is int and (d is None or d==f['reported']),'reported')
    pairs=[r for r in rows if None not in (r['plan'],r['done'])]
    sub={k:sum(r[k] for r in pairs) if pairs else None for k in ('plan','done')}
    sub['sources']=[r['source'] for r in pairs]
    delta=None if None in (d,h) else d-h
    late=None if None in (d,t) else d-t
    weighted=None
    if p and d is not None:
        weighted=pct(sum(D(r['done'])/r['plan']*r['plan'] for r in rows if r['plan']),p)
        check(weighted==pct(d,p),'weights')
    values=[p,d,None if None in (p,d) else p-d,pct(d,p),t,late,pct(t,d),pct(late,d),h,
            delta,None if delta is None else abs(delta),pct(delta,h),weighted]
    definitions=['Σ kế hoạch','Σ hoàn thành','Kế hoạch − thực hiện','Thực hiện / kế hoạch',
                 'Σ đúng hạn','Hoàn thành − đúng hạn','Đúng hạn / hoàn thành','Trễ / hoàn thành',
                 'Σ kỳ trước','Hiện tại − trước','|Chênh lệch|','Chênh lệch / trước','Σ(tỷ lệ × kế hoạch) / Σ kế hoạch']
    operands=[[r['plan'] for r in rows],[r['done'] for r in rows],[p,d],[d,p],[r['timely'] for r in rows],
              [d,t],[t,d],[late,d],[r['prior'] for r in rows],[d,h],[delta],[delta,h],
              [[r['done'],r['plan']] for r in rows]]
    trace=[dict(formula=formula,operands=args,result=str(n) if n is not None else None,
                unit='%' if i in (3,6,7,11,12) else f['unit'],source=[r['source'] for r in rows])
           for i,(formula,args,n) in enumerate(zip(definitions,operands,values))]
    return values,sub,trace


if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    for f in DATA:
        values,sub,trace=compute(f)
        check(values==list(map(lambda v:D(str(v)),GOLD[f['id']])),f['id'])
        (OUT/(f['id']+'.json')).write_text(json.dumps(dict(subtotal=sub,trace=trace),ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n')
        print(f['id'],values)
