"""Static HTML and mocked DOM QA, not browser rendering."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[1]
TASKS=("agenda","questions","minutes","decision-log","action-handoff","follow-up")
class DemoParser(HTMLParser):
    def __init__(self):
        super().__init__();self.tabs=[];self.panels=[];self.prompts=[];self.script="";self.in_text=False;self.in_script=False
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        if a.get("role")=="tab":self.tabs.append(a)
        if a.get("role")=="tabpanel":self.panels.append(a)
        if t=="textarea":self.in_text=True;self.prompts.append("")
        if t=="script":self.in_script=True
        for key in ("src","href"):
            assert not str(a.get(key,"")).startswith(("http:","https:","//"))
    def handle_endtag(self,t):
        if t=="textarea":self.in_text=False
        if t=="script":self.in_script=False
    def handle_data(self,t):
        if self.in_text:self.prompts[-1]+=t
        if self.in_script:self.script+=t
def main():
    p=DemoParser();p.feed((ROOT/"SK06-DEMO.html").read_text("utf8"))
    assert len(p.tabs)==len(p.panels)==len(p.prompts)==6
    for i,(t,s,task,pr) in enumerate(zip(p.tabs,p.panels,TASKS,p.prompts)):
        assert t["aria-controls"]==s["id"] and s["aria-labelledby"]==t["id"]
        assert t["aria-selected"]==str(i==0).lower() and ("hidden" in s)==(i!=0)
        assert pr==(ROOT/"prompts"/(task+".txt")).read_text("utf8")
    with tempfile.TemporaryDirectory() as td:
        js=Path(td)/"demo.js";js.write_text(p.script,encoding="utf8")
        subprocess.run(["node","--check",str(js)],check=True)
        harness=Path(td)/"test.cjs"
        harness.write_text("""const fs=require('fs'),vm=require('vm'),assert=require('assert');
const tabs=Array.from({length:6},(_,i)=>({attrs:{'aria-controls':'p'+i,'aria-selected':i?'false':'true'},handlers:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this.handlers[k]=v},focus(){}}));
const panels=Object.fromEntries(tabs.map((t,i)=>['p'+i,{hidden:!!i}]));
let selected=false, copied='', status={textContent:''}, area={value:'PROMPT',focus(){},select(){selected=true}};
let btn={parentElement:{querySelector(k){return k==='textarea'?area:status}},handlers:{},addEventListener(k,v){this.handlers[k]=v}};
let context={document:{querySelectorAll(k){return k==='[role=tab]'?tabs:[btn]},getElementById(k){return panels[k]},execCommand(){return false}},navigator:{clipboard:{async writeText(v){copied=v}}},window:{isSecureContext:true}};
vm.createContext(context);vm.runInContext(fs.readFileSync(process.argv[2],'utf8'),context);
(async()=>{for(let i=0;i<6;i++){tabs[i].handlers.click();assert.equal(tabs[i].attrs['aria-selected'],'true');assert.equal(Object.values(panels).filter(x=>!x.hidden).length,1);assert.equal(panels['p'+i].hidden,false)}
tabs[5].handlers.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(panels.p0.hidden,false);
await btn.handlers.click();assert.equal(copied,'PROMPT');assert.ok(selected);assert.equal(status.textContent,'Đã sao chép.');
context.navigator.clipboard.writeText=async()=>{throw Error('denied')};await btn.handlers.click();assert.ok(status.textContent.includes('Ctrl+C'));
console.log('mocked DOM: 6 tabs, keyboard, clipboard success and fallback OK');})().catch(e=>{console.error(e);process.exit(1)});
""",encoding="utf8")
        subprocess.run(["node",str(harness),str(js)],check=True)
    print("Static demo: 6 tab/panel pairs, 6 exact prompts, no external href/src, JS syntax OK")
if __name__=="__main__":main()
