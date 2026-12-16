"""Construct only J cases. Keep H and I available for historical verification."""
from planner import Q, read, sha, candidate, block
from evidence import checks
import json

cases=['SK01-T03','SK03-T03','SK05-T03','SK01-T08','SK01-T09','SK03-D03','SK03-D08','SK05-G01']
def brief(packet):
    out=['Dữ liệu kiểm tra được phép dùng cùng tệp mẫu. Chỉ diễn giải các quan sát dưới đây, không chạy lệnh, không đo thêm. Ghi điều chưa kiểm. Không suy hai nguồn cùng phiên bản.', packet['tool'],packet['limits']]
    out += [f"{s['source']} {s['method']} SHA-256 {s['sha256']}" for s in packet['sources']]
    for e in packet['evidence']:
        loc=e['location']
        val=e['raw']
        if e['unit']=='signal':val={'blank_signal':val['blank'],'images':val['images'],'drawings':len(val['drawings'])}
        elif 'span[' in loc:val=val['text']
        elif not (e['unit'] in ('field','text','pages','pt','mm, rows') or 'p[7]' in loc or 'pgMar' in loc):continue
        out.append(' '.join([e['id'],e['source'],loc,json.dumps(val,ensure_ascii=False,separators=(',',':')),e['unit'] if 'span[' not in loc else 'text',str(e['converted'] or ''),e['to'] or '']).strip())
    return '\n'.join(out)

def add_hybrid(data):
    folder=Q/'hybrid'
    packet=read(folder/'packet.json')
    registry=read(Q/'registry-013j.json')
    data.update(hybrid=[],packet=packet,segments={k:v for k,v in read(folder/'index.json')['segments'].items() if k[:3] in ('S01','S02','S03','S04')})
    for i,k in enumerate(cases,1):
        s,c=k.split('-')
        m=registry[s]
        target=candidate(s,m['version'])
        old=data['rows'][k+'@'+m['base']]
        p=next(target.glob('prompts*.md'))
        assert sha(p)==m['prompts'] and sha(target/'skill.zip')==m['archive']
        def core(d):return (d/'quickstart.md').read_text('utf8').split('## Hướng dẫn tự chứa\n')[1].split('## Phiếu nhập')[0].strip()
        if c.startswith('T'):
            prompt,=block(p.read_text('utf8'),c)
            assert prompt.split('\n\n')[-1]==old['prompts'][0].split('\n\n')[-1]
        else:
            before=core(candidate(s,m['base']))
            assert old['prompts'][0].count(before)==1
            prompt=old['prompts'][0].replace(before,core(target))
        if c=='G01':
            prompt+='\n\n'+brief(packet)
        key=k+'@'+m['version']
        data['rows'][key]=dict(old,id=key,sequence=i,version=m['version'],prompts=[prompt],hashes=[sha(prompt.encode())],
           reference=checks(k,prompt,''),registry='013J/'+key,state='NOT RUN')
        data['hybrid'].append(key)

    for mode in ('fix01','fix02'):
        rev=read(Q/f'registry-013j-{mode}.json')
        old=data['rows'][rev['base']]
        src,=old['prompts']
        assert not old['files'] and src.count(rev['before'])==1 and sha(src.encode())==rev['old_sha256']
        updated=src.replace(rev['before'],rev['after'])
        assert sha(updated.encode())==rev['new_sha256']
        assert sha(updated[updated.index('S01.txt'):].encode())==rev['source_block_sha256']
        if mode=='fix02':
            assert 'S01, S02, S04, tổng hợp' not in updated
            assert updated.split('S01.txt',1)[1]==src.split('S01.txt',1)[1]
        key=rev['id']
        data[mode]=[key]
        data['rows'][key]=dict(old,id=key,sequence=1,prompts=[updated],hashes=[rev['new_sha256']],
            registry='013J-'+rev['revision']+'/'+key,reference=checks('SK03-D03',updated,''),state='NOT RUN',
            goal='Dùng chỉ phần chữ đã dán. Không cần tệp đính kèm.')
