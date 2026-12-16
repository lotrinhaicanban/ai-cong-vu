"""WEB-015B – local, allowlisted, synthetic-only runner. Python 3.10+ stdlib."""
import argparse, datetime, hashlib, json, os, re, subprocess, sys, tempfile
from pathlib import Path

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[2]
REGISTRY_SHA="69ea30b11345b9eae9786e8182dfbbb9d21589d7ff9cd29b357723609c6be20f"
REQUEST_SCHEMA="AICV-015B-REQUEST-1"
RESULT_SCHEMA="AICV-015B-RESULT-1"
MAX_REQUEST=32*1024
MAX_FILE=1024*1024
MAX_RESULT=4*1024*1024
BASE_KEYS={'schema','run_id','task_id','skill_version','registry_sha256','engine_hash','fixture_hash','permission','scope','suspected_sensitive','fields','fields_sha256'}
DRAFTS={'DRAFT_LIMITED','DRAFT_REVIEW'}
class Block(Exception):pass
def need(cond,code):
    if not cond:raise Block(code)
def canon(v):return json.dumps(v,ensure_ascii=False,sort_keys=True,separators=(",",":"),allow_nan=False).encode("utf-8")
def sha(b):return hashlib.sha256(b).hexdigest()
def unique(pairs):
    d={}
    for k,v in pairs:
        need(k not in d,"DUPLICATE_KEY")
        d[k]=v
    return d
def parse(raw):
    try:return json.loads(raw.decode("utf-8"),object_pairs_hook=unique,parse_constant=lambda x:(_ for _ in ()).throw(Block("NONFINITE")))
    except (UnicodeError,ValueError,RecursionError):raise Block("INVALID_JSON") from None
def local_path(p):
    # No UNC/device paths; user explicitly chooses a local file. A mapped/network
    # filesystem cannot be detected portably, so this is not an OS network sandbox.
    p=Path(p)
    need(not str(p).startswith(("\\","//")),"LOCAL_PATH_ONLY")
    return p
def read_limited(p,limit):
    p=local_path(p)
    need(not p.is_symlink() and p.is_file(),"NOT_REGULAR_FILE")
    with p.open("rb") as fp:raw=fp.read(limit+1)
    need(len(raw)<=limit,"FILE_LIMIT")
    return raw
def pinned(root,relative,digest):
    rel=Path(relative)
    need(not rel.is_absolute() and all(p not in ("..",".") for p in rel.parts),"PIN_PATH")
    cur=root
    for part in rel.parts:
        cur=cur/part
        need(not cur.is_symlink(),"PIN_SYMLINK")
    b=read_limited(cur,MAX_FILE)
    need(sha(b)==digest,"PIN_MISMATCH")
    return b
def registry():
    raw=read_limited(HERE/"registry.json",MAX_FILE)
    need(sha(raw)==REGISTRY_SHA,"REGISTRY_PIN")
    obj=parse(raw);need(obj['release_authorized'] is False,"REGISTRY_RELEASE")
    return obj
def route(reg,tid):
    need(isinstance(tid,str),"TASK")
    need(not tid.upper().startswith("SK04"),"BLOCKED_RECOVERY")
    r=next((x for x in reg["tasks"] if x["id"]==tid),None)
    need(r is not None and r["mode"]=="OFFLINE_CANDIDATE" and r["skill"] in {"SK06","SK07","SK08","SK09","SK10"},"NOT_CONNECTED")
    return r
def valid_value(v,f):
    kind=f["kind"]
    if kind=="int":return type(v) is int and f["min"]<=v<=f["max"]
    if not isinstance(v,str):return False
    if kind=="enum":return v in f["choices"]
    if kind=="time":return re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d",v,re.ASCII) is not None
    if kind=="date":
        try:return re.fullmatch(r"\d{4}-\d{2}-\d{2}",v,re.ASCII) is not None and datetime.date.fromisoformat(v).isoformat()==v
        except ValueError:return False
    return False
def validate_request(q,reg):
    need(isinstance(q,dict),"REQUEST")
    # Enforce gate before accepting any fields or finding an engine.
    need(q.get("permission") is True and q.get("scope")=="synthetic-only" and q.get("suspected_sensitive") is False,"PERMISSION_OR_SCOPE")
    need(q.keys()==BASE_KEYS and q["schema"]==REQUEST_SCHEMA,"REQUEST_SCHEMA")
    need(isinstance(q["run_id"],str) and re.fullmatch(r"[a-f0-9]{32}",q["run_id"]),"RUN_ID")
    r=route(reg,q["task_id"])
    need(q["registry_sha256"]==REGISTRY_SHA and all(q[k]==r[v] for k,v in [("skill_version","version"),("engine_hash","engine_hash"),("fixture_hash","fixture_hash")]),"REQUEST_PIN")
    f=q["fields"];need(isinstance(f,dict) and f.keys()=={x["path"] for x in r["fields"]},"FIELD_SET")
    for desc in r["fields"]:need(valid_value(f[desc["path"]],desc),"FIELD_TYPE")
    need(q["fields_sha256"]==sha(canon(f)),"FIELD_HASH")
    return r
def make_request(tid,reg,run_id,fields=None):
    r=route(reg,tid);f={x["path"]:x["default"] for x in r["fields"]} if fields is None else fields
    return dict(schema=REQUEST_SCHEMA,run_id=run_id,task_id=tid,skill_version=r["version"],registry_sha256=REGISTRY_SHA,engine_hash=r["engine_hash"],fixture_hash=r["fixture_hash"],permission=True,scope="synthetic-only",suspected_sensitive=False,fields=f,fields_sha256=sha(canon(f)))
def set_fields(doc,fields):
    diffs=[]
    for p,value in fields.items():
        obj=doc;parts=p.split("/")
        for k in parts[:-1]:obj=obj[int(k)] if isinstance(obj,list) else obj[k]
        key=int(parts[-1]) if isinstance(obj,list) else parts[-1]
        orig=obj[key];obj[key]=value
        if orig!=value:diffs.append(dict(path=p,original=orig,value=value))
    return diffs
def verify_engine_output(out,r):
    need(out.is_dir() and not out.is_symlink(),"OUTPUT_DIR")
    names={p.name for p in out.iterdir()}
    need(names==set(r["artifacts"])|{"manifest.json"},"OUTPUT_NAMES")
    m=parse(read_limited(out/"manifest.json",MAX_FILE));need(isinstance(m,dict) and m.keys()==set(r["artifacts"]),"MANIFEST_NAMES")
    artifacts=[]
    for name in sorted(m):
        raw=read_limited(out/name,MAX_FILE);need(sha(raw)==m[name],"ARTIFACT_HASH")
        artifacts.append(dict(name=name,sha256=m[name],size=len(raw),text=raw.decode("utf-8")))
    obj=parse(next(a["text"].encode() for a in artifacts if a["name"]=="result.json"))
    need(obj.get("schema")==f'AICV-{r["skill"]}-1' and obj.get("version")==r["version"] and obj.get("task")==r["task"] and obj.get("state") in DRAFTS and obj.get("draft_only") is True and obj.get("human_review_required") is True,"ENGINE_RESULT")
    return obj,artifacts
def gather_refs(v):
    found=set()
    def walk(x):
        if isinstance(x,dict):
            if isinstance(x.get("ref"),str) and isinstance(x.get("source_sha256"),str):found.add((x["ref"],x["source_sha256"]))
            for vv in x.values():walk(vv)
        elif isinstance(x,list):
            for vv in x:walk(vv)
    walk(v)
    return [dict(ref=a,source_sha256=b) for a,b in sorted(found)]
def execute(q,reg,root=ROOT):
    r=validate_request(q,reg)
    need(sha(canon(r["engine_files"]))==r["engine_hash"],"ENGINE_PIN")
    fixture=pinned(root,r["fixture"],r["fixture_hash"])
    doc=parse(fixture)
    need(doc.get("permitted") is True and doc.get("scope")=="synthetic-only" and doc.get("suspected_sensitive") is False,"FIXTURE_GATE")
    diffs=set_fields(doc,q["fields"]);input_bytes=canon(doc)
    # Private scratch with only pinned code; no unverified sibling imports.
    with tempfile.TemporaryDirectory(prefix="aicv-015b-") as td:
        tmp=Path(td)
        for path,digest in r["engine_files"].items():
            (tmp/Path(path).name).write_bytes(pinned(root,path,digest))
        inp=tmp/"input.json";inp.write_bytes(input_bytes);out=tmp/"outputs"
        argv=[sys.executable,"-E","-s","-S","-B","-X","utf8",str(tmp/Path(r["entry"]).name),"--confirm-synthetic"]
        if r["skill"]=="SK06":argv+=["run"]
        argv+=[str(inp)]
        if r["skill"]!="SK10":argv+=["--task",r["task"]]
        argv+=["--out",str(out)]
        env={k:os.environ[k] for k in ("SystemRoot","WINDIR","TEMP","TMP","TMPDIR") if k in os.environ}
        try:p=subprocess.run(argv,cwd=tmp,env=env,shell=False,timeout=20,capture_output=True,check=False)
        except subprocess.TimeoutExpired:raise Block("ENGINE_TIMEOUT") from None
        if p.returncode!=0:
            # Engine error text may contain input values. Never echo it.
            raise Block("ENGINE_CLARIFY_OR_ERROR")
        obj,artifacts=verify_engine_output(out,r)
        result=dict(schema=RESULT_SCHEMA,request=q,request_sha256=sha(canon(q)),input_sha256=sha(input_bytes),input_json=input_bytes.decode(),input_diff=diffs,
            method="OFFLINE",state=obj["state"],source_refs=gather_refs([doc,obj]),
            review_required=True,release_authorized=False,artifacts=artifacts,
            limits=["Dự thảo đào tạo, chưa duyệt nghiệp vụ.","Chỉ nguồn giả lập ghim; SHA kiểm toàn vẹn, không xác thực danh tính hoặc thẩm quyền."])
        result["result_sha256"]=sha(canon(result))
        need(len(canon(result))<=MAX_RESULT,"RESULT_LIMIT")
        return result
def process(path,confirmed,root=ROOT):
    need(confirmed is True,"OPERATOR_PERMISSION") # before reading selected file or registry
    q=parse(read_limited(path,MAX_REQUEST))
    return execute(q,registry(),root)
def save_new(result,path):
    # Caller chooses local output; exclusive create never clobbers an existing file.
    raw=canon(result)
    try:
        with local_path(path).open("xb") as f:f.write(raw)
    except FileExistsError:raise Block("OUTPUT_EXISTS") from None
def main(argv=None):
    p=argparse.ArgumentParser(description="AI Công Vụ Workspace – chỉ đào tạo giả lập.")
    p.add_argument("--confirm-synthetic",action="store_true");p.add_argument("--request",type=Path,required=True);p.add_argument("--out",type=Path,required=True)
    a=p.parse_args(argv)
    try:result=process(a.request,a.confirm_synthetic);save_new(result,a.out);print("OFFLINE: "+result["state"]);return 0
    except Block as e:print("STOP: "+str(e));return 2
    except (OSError,ValueError,KeyError,TypeError,RecursionError,UnicodeError):print("STOP: INPUT_OR_OUTPUT");return 2
if __name__=="__main__":sys.exit(main())
