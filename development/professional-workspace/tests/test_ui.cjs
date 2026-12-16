const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=path.join(__dirname,'..'),C=JSON.parse(fs.readFileSync(path.join(dir,'catalog.json'),'utf8'));
class El {
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.attrs={};this.dataset={};this.textContent='';this.value='';this.disabled=false;this.checked=false;}
 append(...els){this.children.push(...els)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.events[k]=v}
 querySelectorAll(tag){return this.children.filter(e=>e.tag===tag)}
 click(){if(!this.disabled)this.events.click?.();}
}
const dom={};for(const id of ['catalog','skills','recipes','task-select','selected','limit','permission','sensitive','inspect','reset','status','steps','export'])dom[id]=new El(id);dom.catalog.textContent=JSON.stringify(C);
let download=null,raw=null;const document={getElementById:id=>dom[id],createElement:tag=>{let e=new El(tag);if(tag==='a')e.click=()=>download={href:e.href,name:e.download};return e;}};
const ctx=vm.createContext({document,URL:{createObjectURL:b=>{raw=b.parts.join('');return'blob:mock'},revokeObjectURL(){}},Blob:class {constructor(parts){this.parts=parts}},setTimeout:fn=>fn()});
vm.runInContext(fs.readFileSync(path.join(dir,'prototype/planner.js'),'utf8'),ctx);vm.runInContext(fs.readFileSync(path.join(dir,'prototype/ui.js'),'utf8'),ctx);
assert.equal(dom.skills.children.length,10);assert.equal(dom.recipes.children.length,4);assert(dom.export.disabled);
dom.inspect.click();assert(dom.status.textContent.startsWith('Dừng'));assert(dom.export.disabled);
dom.permission.checked=true;dom.inspect.click();assert.equal(dom.steps.children.length,4);assert(!dom.export.disabled);
dom.export.click();assert.equal(download.name,'workspace-design-plan.json');assert.equal(JSON.parse(raw).execution,'NONE');
dom.skills.children.find(x=>x.dataset.id==='SK04').click();assert.equal(dom.permission.checked,false);assert(dom['task-select'].disabled);assert(dom.export.disabled);
dom.permission.checked=true;dom.inspect.click();assert(dom.status.textContent.startsWith('SK04'));assert.equal(dom.steps.children.length,0);assert(dom.export.disabled);
dom.skills.children.find(x=>x.dataset.id==='SK10').click();assert.equal(dom.permission.checked,false);assert(!dom['task-select'].disabled);assert.equal(dom['task-select'].children.length,7);
dom.permission.checked=true;dom.sensitive.checked=true;dom.inspect.click();assert(dom.status.textContent.startsWith('Dừng'));assert(dom.export.disabled);
dom.reset.click();assert.equal(dom.permission.checked,false);assert.equal(dom.sensitive.checked,false);assert(dom.export.disabled);
console.log('UI mock OK: 10 skills, 4 recipes, scope reset, lock, sensitive gate, plan JSON export');
