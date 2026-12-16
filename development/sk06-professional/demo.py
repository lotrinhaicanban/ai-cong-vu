"""Explicit demo for the supplied synthetic fixture, no arbitrary input/network."""
import sys
from datetime import datetime
from pathlib import Path

ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk06-meeting-assistant/scripts"))
from meeting import TASKS, read_json, run, write_outputs

def main():
    doc=read_json(ROOT/"fixtures/meeting.json")
    dest=ROOT/("demo-output-"+datetime.now().strftime("%Y%m%d-%H%M%S-%f"))
    for task in TASKS:
        out=run(doc,task)
        if out["state"] not in ("DRAFT_LIMITED","DRAFT_REVIEW"):
            raise RuntimeError("Fixture invalid")
        write_outputs(out,dest/task)
    print("Đã tạo 6 bản nháp đào tạo tại:",dest)
if __name__=="__main__":main()
