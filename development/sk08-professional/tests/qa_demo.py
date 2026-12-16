"""Check generated demo's static anchors, exact prompts and isolated copy handlers."""
from html.parser import HTMLParser
from pathlib import Path
import json,subprocess,tempfile
ROOT=Path(__file__).resolve().parents[1]
TASKS=("source-list","scope-check","effectiveness","claim-check","conflict","questions")
class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.ids=[];self.href=[];self.copy=[];self.text={};self.cur=None;self.js="";self.injs=False
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if "id" in a:self.ids.append(a["id"])
        for k in ("href","src"):
            if k in a:self.href.append(a[k])
        if tag=="textarea":self.cur=a["id"];self.text[self.cur]=""
        if "data-copy" in a:self.copy.append(a["data-copy"])
        if tag=="script":self.injs=True
    def handle_endtag(self,tag):
        if tag=="textarea":self.cur=None
        if tag=="script":self.injs=False
    def handle_data(self,d):
        if self.cur:self.text[self.cur]+=d
        if self.injs:self.js+=d
def main():
    p=Parser();p.feed((ROOT/"SK08-DEMO.html").read_text());assert len(p.ids)==len(set(p.ids))
    assert set(p.href)=={"#"+t for t in TASKS}
    assert set(p.copy)=={"prompt-"+t for t in TASKS}
    for t in TASKS:assert p.text["prompt-"+t]==(ROOT/"prompts"/(t+".txt")).read_text()
    with tempfile.TemporaryDirectory() as td:
        f=Path(td)/"mock.js"
        f.write_text("""const assert=require('assert');let fn;let copied='';const a={value:'data',focus(){},select(){this.selected=true;}},s={textContent:''},b={dataset:{copy:'x'},nextElementSibling:s,addEventListener(k,cb){fn=cb;}};
global.document={querySelectorAll(){return [b]},getElementById(){return a},execCommand(){return false}};global.window={isSecureContext:true};Object.defineProperty(global,'navigator',{value:{clipboard:{writeText:async v=>{copied=v}}},configurable:true});
"""+p.js+"""
(async()=>{await fn();assert.equal(copied,'data');assert.equal(s.textContent,'Đã sao chép.');window.isSecureContext=false;await fn();assert.equal(a.selected,true);assert.equal(s.textContent,'Đã chọn, nhấn Ctrl+C.');console.log('mock clipboard and fallback OK');})().catch(e=>{console.error(e);process.exitCode=1});
""")
        subprocess.run(["node","--check",str(f)],check=True);subprocess.run(["node",str(f)],check=True)
    print("6 anchors, 6 prompts, no external source, JS syntax+mock OK")
if __name__=="__main__":main()
