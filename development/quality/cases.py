from registry import *
import csv
SK={s['id']:s for s in read(Q/'skills.json')}
FIX='a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7'
REC=folder('SK04')/'recovery'
PIN=read(REC/'manifest.json')[FIX]

def compile_cases():
    rows=[]
    def add(skill,v,case,group,platform,method,source,turn=1):
        key=f'{skill}/{v}/{platform}/{method}/{case}/R{turn:02}'
        rows.append(dict(id=key,skill=skill,version=v,case=case,group=group,platform=platform,method=method,source=source,status='NOT RUN'))
    for skill,s in SK.items():
        v=s['version']
        path=R/s['evidence']
        check(sha(path)==s['assets'][rel(path)],'matrix hash')
        for no,line in enumerate(path.read_text('utf8').splitlines(),1):
            cells=[c.strip() for c in line.strip('|').split('|')]
            code=cells[0]
            if not re.fullmatch('[TCDEF][0-9]{2}',code): continue
            check(cells[-3:]==['NOT RUN']*3,line)
            for ai in AI:
                add(skill,v,code,{'T':'Inherited','C':'Foundation'}.get(code[0],'Professional'),ai,'prompt',f'{rel(path)}#L{no}')
        for method,group in [('native','Native'),('office','Office'),('review','Human Review')]:
            add(skill,v,'T15' if method=='native' else 'G04' if method=='office' else 'G06',group,'TBD',method,s['evidence'])
    for row in read(folder('SK01')/'cases.json'):
        if row['id'].startswith('T09'):
            check(row['status']=='NOT RUN','variant')
            add('SK01','0.4',row['id'],'Regression','TBD','variant','development/sk01-professional/cases.json')
    check(sha(REC/'fix03.zip')==PIN['archive'],'archive')
    for row in csv.DictReader((REC/'runs.csv').read_text('utf8').splitlines()):
        c=row['case']
        check(row['status']=='NOT RUN' and PIN[c]==row['prompt_sha256']==sha(REC/(c+'.txt')),'PIN')
        add('SK04','FIX03',c,'Regression','ChatGPT','Free',rel(REC/(c+'.txt')),int(row['run'][1:]))
    p=R/'research/TASK-WEB-012B-handover.md'
    for line in p.read_text('utf8').splitlines():
        if re.match(r'^\| UD\d\d ',line) and 'NOT RUN' in line:
            check(line.count('NOT RUN')==3,line)
            for ai in AI:
                add('WEB','1.1',line.split()[1],'Website UI',ai,'website-ai',rel(p))
    for k in range(1,6):
        add('CHAIN','013G',f'X{k}','Cross-Skill','offline','handoff','cross.json')
    check(len({r['id'] for r in rows})==len(rows),'duplicate case')
    check(Counter(r['skill'] for r in rows if r['method']=='prompt')==dict(zip(SK,[42,42,108,60,132])),'counts')
    check(Counter(r['method'] for r in rows)==dict(prompt=384,variant=6,Free=6,native=5,office=5,review=5,handoff=5,**{'website-ai':87}),'methods')
    return rows

if __name__=='__main__':
    rows=compile_cases()
    if '--init' in sys.argv:
        save(Q/'cases.json',rows)
        save(Q/'historical.json',[dict(group='Historical',scope=s,source=p,transfer=False) for s,p in [('SK01 7/44','skills/SK01-soan-thao-cong-van/tests/results.md'),('5/36','pilot/teaching-priority-tests.md')]])
    check(read(Q/'cases.json')==rows,'cases drift')
    print(Counter(r['method'] for r in rows))
