"""Export an exact replay-verified B result as an atomic, local draft Office pack."""
import argparse,os,sys,tempfile,zipfile,xml.etree.ElementTree as ET
from pathlib import Path,PurePosixPath
import runner as r
sys.path.insert(0,str(Path(__file__).resolve().parent/'office'))
import model,render

FILES={'du-thao.docx','so-lieu.xlsx','du-thao.pdf','report.json'}
SCHEMA='AICV-015C-OFFICE-1'
def verified(path,confirmed,root=r.ROOT):
    r.need(confirmed is True,'OPERATOR_PERMISSION')
    raw=r.read_limited(path,r.MAX_RESULT)
    obj=r.parse(raw)
    r.need(isinstance(obj,dict) and obj.get('schema')==r.RESULT_SCHEMA and obj.get('method')=='OFFLINE' and obj.get('release_authorized') is False,'RESULT_CONTRACT')
    reg=r.registry();route=r.validate_request(obj.get('request'),reg)
    r.need(r.canon(obj)==raw,'RESULT_CANONICAL')
    r.need(r.execute(obj['request'],reg,root)==obj,'RESULT_REPLAY')
    return obj,route

def guard_zip(path):
    with zipfile.ZipFile(path) as z:
        infos=z.infolist();names=[i.filename for i in infos]
        r.need(len(names)==len(set(names)) and sum(i.file_size for i in infos)<=64*1024*1024,'OOXML_LIMIT')
        for name in names:
            p=PurePosixPath(name);low=name.lower()
            r.need(not p.is_absolute() and '..' not in p.parts and '\\' not in name,'OOXML_PATH')
            r.need(not any(x in low for x in ('vbaproject','activex','embeddings/','externallinks/','customui/','oleobject')),'OOXML_ACTIVE')
            if not low.endswith(('.xml','.rels')):continue
            raw=z.read(name)
            r.need(b'<!DOCTYPE' not in raw.upper() and b'<!ENTITY' not in raw.upper(),'OOXML_DTD')
            tree=ET.fromstring(raw)
            for el in tree.iter():
                tag=el.tag.rsplit('}',1)[-1]
                r.need(el.attrib.get('TargetMode','').lower()!='external','OOXML_EXTERNAL')
                r.need(tag not in ('f','instrText','fldSimple','oleObject','object','altChunk','hyperlink'),'OOXML_ACTIVE')

def verify_manifest(path):
    m=r.parse(r.read_limited(path/'manifest.json',r.MAX_FILE))
    r.need(m['schema']==SCHEMA and m['release_authorized'] is False and set(m['files'])==FILES,'MANIFEST')
    r.need({p.name for p in path.iterdir()}==FILES|{'manifest.json'},'OFFICE_NAMES')
    for name,digest in m['files'].items():
        r.need(r.sha(r.read_limited(path/name,32*1024*1024))==digest,'OFFICE_HASH')
    return m

def export(result,confirmed,out,choice='auto',root=r.ROOT):
    env,route=verified(result,confirmed,root)
    dest=r.local_path(out) if out is not None else r.local_path(result).parent/('aicv-office-'+env['request']['run_id'])
    r.need(not dest.exists() and not dest.is_symlink() and dest.parent.is_dir(),'OUTPUT_EXISTS_OR_PARENT')
    for p in (dest.parent,*dest.parent.parents):
        r.need(not p.is_symlink(),'OUTPUT_SYMLINK')
    render.dependencies()
    m=model.build(env,route)
    # Stage in private scratch; only publish when all three formats pass.
    with tempfile.TemporaryDirectory(prefix='.aicv-office-',dir=dest.parent) as td:
        stage=Path(td)
        (stage/'report.json').write_bytes(r.canon(m))
        doc=stage/'du-thao.docx';xls=stage/'so-lieu.xlsx';pdf=stage/'du-thao.pdf'
        render.make_docx(m,doc,root);render.make_xlsx(m,xls)
        guard_zip(doc);guard_zip(xls)
        dc=render.verify_docx(m,doc);xc=render.verify_xlsx(m,xls)
        kind=render.render_pdf(doc,pdf,choice)
        pc=render.verify_pdf(m,pdf)
        manifest=dict(schema=SCHEMA,run_id=m['run_id'],task_id=m['task_id'],skill_version=m['version'],
          source_result_sha256=m['result_sha256'],source_input_sha256=m['input_sha256'],method='OFFLINE',renderer=kind,
          release_authorized=False,review_required=True,checks=dict(docx_cells=dc,xlsx_cells=xc,pdf=pc),
          files={n:r.sha(r.read_limited(stage/n,32*1024*1024)) for n in sorted(FILES)})
        (stage/'manifest.json').write_bytes(r.canon(manifest));verify_manifest(stage)
        # Exclusive directory creation; existing paths are never overwritten.
        try:dest.mkdir()
        except FileExistsError:raise r.Block('OUTPUT_EXISTS') from None
        written=[]
        try:
            for name in sorted(FILES|{'manifest.json'}):
                target=dest/name
                with target.open('xb') as f:
                    written.append(target);f.write((stage/name).read_bytes())
            verify_manifest(dest)
        except BaseException:
            for target in written:target.unlink(missing_ok=True)
            try:dest.rmdir()
            except OSError:pass
            raise
    return {**manifest,'output_dir':str(dest.resolve())}

def main(argv=None):
    p=argparse.ArgumentParser(description='AI Công Vụ — Office draft, synthetic only.')
    p.add_argument('--confirm-synthetic',action='store_true');p.add_argument('--result',required=True,type=Path);p.add_argument('--out-dir',required=True,type=Path);p.add_argument('--renderer',choices=['auto','word','libreoffice'],default='auto')
    a=p.parse_args(argv)
    try:
        export(a.result,a.confirm_synthetic,a.out_dir,a.renderer);print('OFFLINE OFFICE: DRAFT, 3 formats verified');return 0
    except r.Block as e:print('STOP: '+str(e));return 2
    except Exception:print('STOP: OFFICE_INPUT_OR_OUTPUT');return 2
if __name__=='__main__':sys.exit(main())
