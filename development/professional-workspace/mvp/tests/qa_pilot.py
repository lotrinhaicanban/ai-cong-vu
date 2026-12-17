"""Full synthetic simulated pilot. Temporary jobs and attestations are NOT human UAT."""
import argparse,json,subprocess,sys,tempfile,time
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import pilot as p
import runner as r
import workflow as w

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--confirm-synthetic',action='store_true');parser.add_argument('--out',required=True,type=Path);parser.add_argument('--renderer',choices=('auto','word','libreoffice'),default='auto');a=parser.parse_args()
    w.gate(a.confirm_synthetic);r.need(not a.out.exists() and not a.out.is_symlink(),'OUTPUT_EXISTS')
    rows=[];begin=time.monotonic()
    with tempfile.TemporaryDirectory(prefix='aicv-pilot-sim-') as t:
        base=Path(t);pilot=p.Pilot();pilot.confirm(True);pilot.choose_workspace(base)
        for key in p.CASES:
            start=time.monotonic();pilot.start(key);edges=0;resume=False
            while (v:=pilot.present())['can_review']:
                pilot.advance(v['proposal_sha256'],'operator',{k:True for k in w.CHECKS});edges+=1
                if key=='meeting' and edges==1:
                    latest=pilot.session.path;pilot.new_case();pilot.resume(latest);resume=True
            path,man=pilot.export(a.renderer)
            before={str(f.relative_to(path)):r.sha(f.read_bytes()) for f in path.rglob('*') if f.is_file()}
            again,man2=pilot.export(a.renderer)
            after={str(f.relative_to(path)):r.sha(f.read_bytes()) for f in path.rglob('*') if f.is_file()}
            r.need(again==path and man2==man and before==after,'REOPEN_CHANGED')
            obsfile,obs=pilot.record(None,{k:'NOT_CHECKED' for k in ('word','excel','pdf')},'NOT_ASSESSED')
            r.need(obs['release_authorized'] is False and obs['observation_state']=='NEED_REVIEW' and obs['action_reduction_percent'] is None
                   and obs['native_verification']=='NOT_VERIFIED_BY_TOOL' and obs['rating'] is None,'OBS_STATE')
            packs=list(man['packs'].values());j=pilot.current()
            rows.append(dict(recipe=key,state=j['state'],steps=len(j['steps']),handoffs=edges,resume_exercised=resume,office_packs=len(packs),office_files=3*len(packs),
                             pdf_pages=sum(q['checks']['pdf']['pages'] for q in packs),docx_cells=sum(q['checks']['docx_cells'] for q in packs),
                             xlsx_cells=sum(q['checks']['xlsx_cells'] for q in packs),reopen_same_bytes=True,observation_guard=True,elapsed_technical_seconds=round(time.monotonic()-start,2)))
            # A manifest with self-consistent hashes but altered report is not a valid bundle.
            sub=path/'tong-hop';report=sub/'report.json';raw=report.read_bytes();value=r.parse(raw);value['title']+=' altered'
            report.write_bytes(r.canon(value));q=man['packs']['tong-hop'];q['files']['report.json']=r.sha(report.read_bytes())
            (sub/'manifest.json').write_bytes(r.canon(q));(path/'manifest.json').write_bytes(r.canon(man))
            try:pilot.export(a.renderer)
            except r.Block as exc:r.need(str(exc)=='PILOT_OFFICE_REPLAY','WRONG_TAMPER_BLOCK')
            else:raise r.Block('TAMPER_ACCEPTED')
            rows[-1]['rehashed_report_blocked']=True;pilot.new_case()
        cli_base=base/'cli';cli_base.mkdir()
        cp=subprocess.run([sys.executable,'-B',str(Path(p.__file__).with_name('pilot_cli.py')),'--workspace',str(cli_base),'--case','source-dossier','--renderer',a.renderer],
                          input='GIA LAP\noperator\nC C C C\nC\nC\n\n0\n0\n0\n0\n',text=True,capture_output=True,timeout=180)
        r.need(cp.returncode==0 and 'NEED REVIEW:' in cp.stdout,'PILOT_CLI_RUN')
        obs=r.parse(next(cli_base.glob('*/pilot-observation-*.json')).read_bytes())
        r.need(obs['rating'] is None and obs['office']=={k:'NOT_CHECKED' for k in ('word','excel','pdf')} and obs['controller_operations']['handoff']==1,'CLI_OBSERVATION')
        gui=subprocess.run([sys.executable,'-B',str(Path(p.__file__).with_name('pilot_launcher.py'))],capture_output=True,text=True,timeout=5) if not __import__('os').environ.get('DISPLAY') and sys.platform!='win32' else None
    result=dict(schema='AICV-016A-QA-1',mode='QA_SIMULATION_NOT_HUMAN_UAT',release_authorized=False,ai_api_requests=0,ai_api_cost_usd=0,
                human_uat='NOT_RUN',native_microsoft='NOT_RUN',native_gui='GUI_NOT_AVAILABLE' if gui and gui.returncode==3 else 'NOT_RUN',
                cases=rows,cli=dict(state='TECHNICAL_OK',recipe='source-dossier',separate_repeat_not_counted=True),manual_prompt_submissions_in_app=0,
                totals={k:sum(x[k] for x in rows) for k in ('steps','handoffs','office_packs','office_files','pdf_pages','docx_cells','xlsx_cells')},
                elapsed_technical_seconds=round(time.monotonic()-begin,2))
    r.save_new(result,a.out);print(json.dumps(result,ensure_ascii=False,indent=2));return 0
if __name__=='__main__':sys.exit(main())
