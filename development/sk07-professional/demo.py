"""Offline demo with the pinned synthetic plan fixture; no API."""
from pathlib import Path
from datetime import datetime
import sys
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk07-work-planner/scripts"))
from planner import TASKS,read_json,run,write_outputs
def main():
    d=read_json(ROOT/"fixtures/plan.json");dest=ROOT/("demo-output-"+datetime.now().strftime("%Y%m%d-%H%M%S-%f"))
    for t in TASKS:write_outputs(run(d,t),dest/t)
    print("Đã sinh sáu bản nháp:",dest)
if __name__=="__main__":main()
