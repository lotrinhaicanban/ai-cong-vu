from pathlib import Path
from datetime import datetime
import sys
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk10-internal-communication/scripts"))
from communication import TASKS,read_json,run,write_outputs
def main():
    dest=ROOT/("demo-output-"+datetime.now().strftime("%Y%m%d-%H%M%S-%f"))
    for t in TASKS:write_outputs(run(read_json(ROOT/"fixtures"/(t+".json"))),dest/t)
    print("Đã sinh sáu bản nháp ngoại tuyến:",dest)
if __name__=="__main__":main()
