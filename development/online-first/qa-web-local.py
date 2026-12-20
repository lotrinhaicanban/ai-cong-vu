"""One-command developer QA; no deployment, model, API key or learner install.
Requires Node 22, npm, Python and Playwright/Chromium available externally.
Explicit --install enables npm ci; otherwise use installed locked dependencies.
Output is only aggregate statuses + local logs in a new folder outside repo.
"""
import argparse
import datetime
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import threading
from qa_static_server import make_server

ROOT=Path(__file__).resolve().parents[2]
WEB=ROOT/"website"
DEV=ROOT/"development/online-first"

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--evidence-dir",type=Path,required=True,help="New local directory outside repository")
    ap.add_argument("--install",action="store_true",help="Developer only: npm ci from the checked-in lockfile")
    args=ap.parse_args()
    dest=args.evidence_dir.resolve()
    if dest.is_relative_to(ROOT) or dest.exists():
        raise SystemExit("Evidence directory must be new and outside repository")
    dest.mkdir(parents=True)
    env=dict(os.environ,NEXT_TELEMETRY_DISABLED="1")
    env.pop("NEXT_PUBLIC_AICV_WORKSPACE_PILOT",None)
    summary={"schema":"AICV-ONLINE-QA-1","release_authorized":False,"started_utc":datetime.datetime.now(datetime.timezone.utc).isoformat(),"checks":[]}
    def flush():
        (dest/"summary.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    def run(name,argv,cwd=ROOT,overrides=None):
        f=dest/(name+".log")
        with f.open("wb") as log:
            try:
                result=subprocess.run(argv,cwd=cwd,env={**env,**(overrides or {})},stdout=log,stderr=subprocess.STDOUT,timeout=600,check=False)
                code=result.returncode
            except (OSError,subprocess.TimeoutExpired):
                code=-1
        summary["checks"].append({"id":name,"returncode":code,"state":"PASS_TECHNICAL" if code==0 else "BLOCKED_OR_FAILED"})
        flush()
        print(name,code,flush=True)
        if code!=0:raise RuntimeError(name)
    def clean_generated():
        for name in (".next","out"):
            p=WEB/name
            if p.is_symlink():raise RuntimeError("Refuse symlink generated path")
            if p.exists():shutil.rmtree(p)
    def browser(mode,legacy=False):
        with make_server(WEB/"out",0) as server:
            t=threading.Thread(target=server.serve_forever,daemon=True);t.start()
            url="http://127.0.0.1:"+str(server.server_port)
            try:
                run("browser-"+mode,["node",str(DEV/"test-web-browser.cjs"),url,mode])
                if mode=="pilot":
                    run("browser-races",["node",str(DEV/"test-web-browser-races.cjs"),url])
                    downloads=dest/"browser-office";downloads.mkdir()
                    run("browser-workflow",["node",str(DEV/"test-web-workflow-browser.cjs"),url,str(downloads)])
                    run("browser-office-read",["python",str(DEV/"check-browser-office.py"),str(downloads)])
                if legacy:
                    for f in ("course","lab","library","toolkit","multi-ai","beta"):
                        run("legacy-"+f,["node","scripts/"+f+"-qa.mjs",url],WEB)
            finally:
                server.shutdown();t.join()
    try:
        node=subprocess.check_output(["node","-p","process.version"],env=env,text=True).strip()
        summary["node"]=node;flush()
        if not node.startswith("v22."):raise RuntimeError("Node22 required")
        if args.install:run("npm-ci",["npm","ci","--no-audit","--no-fund"],WEB)
        with tempfile.TemporaryDirectory(prefix="aicv-online-golden-") as td:
            g=str(Path(td)/"gold.json")
            run("reference",["python",str(DEV/"generate-web-golden.py"),g])
            run("parity",["node","--experimental-strip-types",str(DEV/"test-web-engine.mjs"),g])
            run("worker",["node","--experimental-strip-types",str(DEV/"test-worker.mjs")])
            golden=str(Path(td)/"workflow-gold.json")
            office=Path(td)/"office";office.mkdir()
            run("workflow-reference",["python",str(DEV/"generate-workflow-golden.py"),golden])
            run("workflow-parity",["node","--experimental-strip-types",str(DEV/"test-web-workflow.mjs"),golden,str(office)])
            run("office-read",["python",str(DEV/"check-web-office.py"),str(office)])
        run("source-invariants",["python",str(DEV/"test-web-source.py")])
        run("unittest",["python","-m","unittest","discover","-s","development/professional-workspace/mvp/tests","-p","test_*.py","-q"])
        run("lint",["npm","run","lint"],WEB)
        run("typecheck",["npm","run","typecheck"],WEB)
        clean_generated()
        run("build-default",["npm","run","build"],WEB);browser("default",legacy=True)
        clean_generated()
        run("build-pilot",["npm","run","build"],WEB,{"NEXT_PUBLIC_AICV_WORKSPACE_PILOT":"1"})
        browser("pilot")
        summary["state"]="TECHNICAL_OK_SCOPE"
    except (RuntimeError,OSError,subprocess.SubprocessError) as error:
        summary["state"]="BLOCKED_OR_FAILED";summary["failed_stage"]=str(error)
        return 1
    finally:
        summary["finished_utc"]=datetime.datetime.now(datetime.timezone.utc).isoformat();flush()
    return 0

if __name__=="__main__":
    raise SystemExit(main())
