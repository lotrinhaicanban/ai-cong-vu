"""Run from repo root. Preserve Git blobs, including whitespace."""
import subprocess, hashlib, json, re, zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parent/'recovery'
FIX='a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7'
SK='skills/SK04-so-hoa-trich-xuat/'
def git(*args):
    return subprocess.check_output(['git',*args])

def sha(data):
    return hashlib.sha256(data).hexdigest()

def save(name,obj):
    (ROOT/name).write_bytes((json.dumps(obj,indent=2,ensure_ascii=False)+'\n').encode())

def build():
    groups={}
    for rev in ['d4e8838','41a76c9','45326ac','c8d6e03','d73c9eedecfc63ba43a8ac41f23b4808c699b24e',FIX]:
        commit=git('rev-parse',rev).decode().strip()
        blobs={}
        for line in git('ls-tree','-r',commit,SK,'pilot/TASK-006A/fixtures').decode().splitlines():
            meta,path=line.split('\t')
            blobs[path]=meta.split()[-1]
        proc=subprocess.run(['git','cat-file','--batch'],input=('\n'.join(blobs.values())+'\n').encode(),capture_output=True,check=True)
        import io
        stream=io.BytesIO(proc.stdout)
        files={}
        for path,oid in blobs.items():
            header=stream.readline().split()
            assert header[0].decode()==oid
            files[path]=stream.read(int(header[-1]))
            assert stream.read(1)==b'\n'
        batch=files[SK+'tests/prompts-free.md']
        groups[commit]={'files':{p:sha(d) for p,d in files.items()}}
        for case in ['T13','T11']:
            part=re.search(rb'(?m)^## '+case.encode()+rb'[^\n]*\n.*?^' + b'\x60'*3+rb'text\n(.*?)^'+b'\x60'*3,batch,re.S)
            if part:
                data=part[1]
                groups[commit][case]=sha(data)
                if commit==FIX:
                    pin=Path('research/web-009b/fix03',case+'.txt').read_bytes()
                    assert pin==data
                    (ROOT/(case+'.txt')).write_bytes(pin)
        if commit==FIX:
            archive=ROOT/'fix03.zip'
            with zipfile.ZipFile(archive,'w') as z:
                for p,d in files.items():
                    z.writestr(zipfile.ZipInfo(p),d,zipfile.ZIP_DEFLATED)
            with zipfile.ZipFile(archive) as z:
                assert {p:z.read(p) for p in z.namelist()}==files
            groups[commit]['archive']=sha(archive.read_bytes())
    save('manifest.json',groups)
    print(len(files),[(c[:7],list(v)) for c,v in groups.items()])

if __name__=='__main__':
    build()
