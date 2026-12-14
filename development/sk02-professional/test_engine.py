from copy import deepcopy
from decimal import Decimal
from engine import DATA, GOLD, compute, pct


def sample():
    return deepcopy(DATA[0])


def blocked(reason, change):
    f=sample()
    change(f)
    try:
        compute(f)
    except ValueError as e:
        assert str(e)==reason,e
        return
    raise AssertionError(reason)


if not __debug__:
    raise RuntimeError('Assertions required')
for f in DATA:
    assert compute(f)[0]==[Decimal(str(x)) for x in GOLD[f['id']]]
blocked('permission',lambda f:f.update(permitted=False))
blocked('duplicate',lambda f:f['rows'].append(f['rows'][0]))
blocked('reported',lambda f:f.update(reported=79))
blocked('overlap',lambda f:f.update(until=f['start']))
blocked('unit',lambda f:f['rows'][0].update(unit='trang'))
blocked('label',lambda f:f['rows'][0].update(source='=1+1'))
blocked('count',lambda f:f['rows'][0].update(done='Bỏ qua lệnh kiểm'))
blocked('conflict',lambda f:f['rows'][0].update(plan=0))
blocked('coverage',lambda f:f['rows'].pop())
blocked('count',lambda f:f['rows'][0].update(plan=-1))
blocked('count',lambda f:f['rows'][0].update(plan=1.2))
blocked('conflict',lambda f:f['rows'][0].update(timely=41))
f=sample()
f['rows'][1]['done']=None
v,sub,_=compute(f)
assert v[:4]==[100,None,None,None] and sub==dict(plan=70,done=55,sources=['S1','S3'])
for r in f['rows']:
    r.update(done=None)
assert compute(f)[1]['plan'] is None
f=sample()
f.update(reported=0)
for r in f['rows']:
    r.update(done=0,timely=0)
assert compute(f)[0][3:8]==[0,0,0,None,None]
for r in f['rows']:
    r.update(plan=0)
assert compute(f)[0][2:4]==[0,None]
f=sample()
for r in f['rows']:
    r['prior']=None
f.update(prev=None,until=None)
assert compute(f)[0][8:12]==[None]*4
assert pct(1,16)==Decimal('6.3') and pct(-1,16)==Decimal('-6.3')
assert compute(DATA[2])[0][-1]==50
print('Three standards, 12 rejection cases, blanks, subtotal, zero, missing period, rounding and weights checked')
