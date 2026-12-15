from generate import *
import tiktoken
from unittest.mock import patch
from collections import Counter
with patch('tiktoken.load.read_file',side_effect=ValueError('cache required')):
    tokenizer=tiktoken.get_encoding('o200k_base')

def stats(text,n):
    parts=[x.strip() for x in re.split(r'(?<=[.;!?])\s+|\n+',text) if x.strip()]
    norm=Counter(re.sub(r'\s+',' ',p.lower()) for p in parts)
    conditions=re.findall(r'\b(nếu|khi|chỉ khi|trừ khi)\s+([\w ]+)',text.lower())
    overlap=sum(v-1 for v in Counter(t.split()[0] for _,t in conditions if t.strip()).values())
    return [len(text.split()),len(text),len(text.splitlines()),len(tokenizer.encode(text)),len(parts),
            sum(v-1 for v in norm.values()),overlap,len(conditions),n]
lines=['| Skill | Từ | Ký tự | Dòng | Token | Mệnh đề | Trùng | Giao | Nhánh | Đầu ra |','|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|']
for s,v,n in [('SK01','0.5',5),('SK02','0.3',6),('SK03','0.4',7),('SK04','0.4',5),('SK05','0.4',7)]:
    d=candidate(s,v)
    raw=(d/'quickstart.md').read_text('utf8')
    t=core(raw) if s!='SK04' else raw[:-(len((d/'templates/input.md').read_text('utf8'))+1)]
    assert sha(t.encode())==read(d/'manifest.json')['core']
    old=stats(t,n)
    def put(label,a):lines.append('| '+' | '.join(map(str,[label,*a]))+' |')
    put(s+' '+v,old)
    if s in versions:
        version=versions[s][1]
        new=core((candidate(s,version)/'quickstart.md').read_text('utf8'))
        value=stats(new,n)
        put(s+' '+version,value)
        print(s,old[3],value[3],round(100-100*value[3]/old[3],1))
        if s=='SK01':put('SK01 0.6 soạn Free',stats(instruction(s,'T08',t),5))
        put(s+' T03 mới',stats(instruction(s,'T03',t),1))
print(tiktoken.__version__)
print('\n'.join(lines))
save(J/'metrics.json',dict(tokenizer=tiktoken.__version__,table=lines))
