"""Create repeatable internal candidate ZIP from package source (not published)."""
from pathlib import Path
import hashlib
import zipfile
import argparse
ROOT=Path(__file__).resolve().parent/"skill/sk10-internal-communication"

def pack(path):
    with zipfile.ZipFile(path,"x",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for p in sorted(ROOT.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts:
                name=ROOT.name+"/"+p.relative_to(ROOT).as_posix()
                zi=zipfile.ZipInfo(name,date_time=(2026,12,16,0,0,0));zi.compress_type=zipfile.ZIP_DEFLATED;zi.external_attr=0o644<<16
                z.writestr(zi,p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("path");a=p.parse_args();print(pack(a.path))
