"""Build registry from the approved, locally present WEB-015A catalog and SK06–10.
Run only to prepare a new candidate; never auto-refresh pins at runtime.
"""
import hashlib,json
from pathlib import Path
HERE=Path(__file__).resolve().parent
def canon(v):return json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(",",":"),allow_nan=False)
def sha(b):return hashlib.sha256(b).hexdigest()
def field(path,label,kind,**kw):return dict(path=path,label=label,kind=kind,**kw)
def build(root):
    catalog=json.loads((root/'development/professional-workspace/catalog.json').read_text(encoding='utf8'))
    defs={'SK06':('sk06-meeting-assistant','meeting.py','meeting'), 'SK07':('sk07-work-planner','planner.py','plan'),
          'SK08':('sk08-source-review','review.py','source-review'), 'SK09':('sk09-dossier-manager','dossier.py','dossier'),
          'SK10':('sk10-internal-communication','communication.py',None)}
    routes=[]
    for t in catalog['tasks']:
        r=dict(id=t['id'],skill=t['skill'],task=t['task'],title=t['title'],version=t['version'],limit=t['limit'],mode='NOT_CONNECTED')
        if t['skill'] not in defs:routes.append(r);continue
        sid=t['skill']; base=Path('development')/(sid.lower()+'-professional'); skill,entry,f=defs[sid]
        scripts=base/'skill'/skill/'scripts'
        files={(scripts/p).as_posix():sha((root/scripts/p).read_bytes()) for p in ([entry] if sid=='SK06' else [entry,'source_tools.py'])}
        fixture=base/'fixtures'/((f or t['task'])+'.json')
        doc=json.loads((root/fixture).read_text(encoding='utf8')); task=t['task']; fs=[]
        if sid=='SK06':
            # Edit only agenda scheduling; not source quotes, decisions or task annotations.
            if task=='agenda':
                fs=[field('data/time_window/'+k,l,ty) for k,l,ty in [('date','Ngày họp','date'),('start','Bắt đầu','time'),('end','Kết thúc','time')]]
                fs += [field(f'data/agenda_items/{i}/minutes','Phút: '+a['label'],'int',min=1,max=180) for i,a in enumerate(doc['data']['agenda_items'])]
        elif sid=='SK07':fs=[field('data/as_of','Ngày đối chiếu','date')]
        elif sid=='SK08':fs=[field('data/as_of','Ngày đối chiếu mô phỏng','date')]
        elif sid=='SK09':fs=[field('data/declared_transfer_date','Ngày bàn giao khai báo','date')]
        else:
            common={'invite':[('date','Ngày','date'),('time','Giờ','time'),('room','Phòng giả lập','enum')],
                    'reschedule':[('date','Ngày','date'),('old_time','Giờ cũ','time'),('new_time','Giờ mới','time'),('room','Phòng giả lập','enum')],
                    'acknowledge':[('received','Số lượng nhận khai báo','int'),('date','Ngày nhận','date')]}
            for k,l,ty in common.get(task,[]):
                kw={'min':0,'max':1000} if ty=='int' else {'choices':['P1','P2','P3','P4']} if ty=='enum' else {}
                fs.append(field('data/confirmed_fields/'+k,l,ty,**kw))
        for x in fs:
            v=doc
            for k in x['path'].split('/'):v=v[int(k)] if isinstance(v,list) else v[k]
            x['default']=v
        names=['draft.md','prompt.txt','result.json']
        names+=({'SK06':['handoff-review.csv'] if task=='action-handoff' else [],'SK07':['tracker.csv'],
                 'SK08':['source-register.csv','quote-table.csv'],'SK09':['inventory.csv','comparison.csv'],'SK10':['fields.csv']}[sid])
        r.update(mode='OFFLINE_CANDIDATE',entry=(scripts/entry).as_posix(),engine_files=files,engine_hash=sha(canon(files).encode()),
                 fixture=fixture.as_posix(),fixture_hash=sha((root/fixture).read_bytes()),fields=fs,artifacts=sorted(names))
        routes.append(r)
    return dict(schema='AICV-015B-REGISTRY-1',release_authorized=False,base_head='49faa082d8753195894c27e0b7821bfea5fd1ee4',
                skills=catalog['skills'],tasks=routes,recipes=catalog['recipes'])
if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=HERE.parents[2]);p.add_argument('--out',type=Path,default=HERE/'registry.json');a=p.parse_args()
    a.out.write_text(json.dumps(build(a.root),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
