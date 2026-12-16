"use strict";
const C=JSON.parse(document.getElementById("catalog").textContent);
const $=id=>document.getElementById(id);
const element=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
let selected={kind:"recipe",target:"meeting"},activeSkill=null,last=null;
function stateClear(){last=null;$("steps").replaceChildren();$("status").textContent="Chọn phạm vi rồi xem phương án.";$("status").className="status";$("export").disabled=true;}
function populateSelect(skill){
 const s=$("task-select");s.replaceChildren();
 const empty=element("option",skill==="SK04"?"SK04 đang khóa":"Chọn một tác vụ");empty.value="";s.append(empty);
 for(const t of C.tasks.filter(x=>!skill||x.skill===skill)){const o=element("option",t.skill+" · "+t.title);o.value=t.id;s.append(o);}
 s.disabled=skill==="SK04";
}
function selectTask(id,skill){
 activeSkill=skill;$("permission").checked=false;populateSelect(skill);$("task-select").value=id==="SK04"?"":id;
 selected={kind:"task",target:id};const t=C.tasks.find(x=>x.id===id);
 $("selected").textContent=t?.title||(id==="SK04"?"SK04 — bị khóa":"Chọn một tác vụ");
 $("limit").textContent=t?.limit||(id==="SK04"?"T13 0/3 · T11 0/3 khóa. Không có prompt hoặc tải xuống.":"Chỉ phương án thiết kế.");
 $("skills").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.id===skill)));
 stateClear();
}
function chooseRecipe(r){activeSkill=null;$("permission").checked=false;populateSelect(null);selected={kind:"recipe",target:r.id};$("selected").textContent=r.title;$("limit").textContent=r.description;$("skills").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed","false"));stateClear();}
for(const s of C.skills){const b=element("button",null,"side-item"+(s.id==="SK04"?" locked":""));b.type="button";b.dataset.id=s.id;b.setAttribute("aria-pressed","false");b.append(element("span",s.id),element("span",s.title));b.addEventListener("click",()=>selectTask(C.tasks.find(t=>t.skill===s.id)?.id||s.id,s.id));$("skills").append(b);}
for(const r of C.recipes){const card=element("section",null,"card recipe");card.append(element("span",r.steps.length+" bước · chờ kiểm duyệt","badge"),element("h3",r.title),element("p",r.description));const b=element("button","Chọn quy trình","secondary");b.type="button";b.addEventListener("click",()=>chooseRecipe(r));card.append(b);$("recipes").append(card);}
$("task-select").addEventListener("change",()=>{const t=C.tasks.find(x=>x.id===$("task-select").value);if(t)selectTask(t.id,t.skill);else selectTask("",activeSkill);});
for(const id of ["permission","sensitive"])$(id).addEventListener("change",stateClear);
$("reset").addEventListener("click",()=>{$("permission").checked=false;$("sensitive").checked=false;chooseRecipe(C.recipes[0]);});
$("inspect").addEventListener("click",()=>{
 const p=WorkspacePlan.plan(C,{...selected,scope:"synthetic-only",permission:$("permission").checked,suspected_sensitive:$("sensitive").checked});
 stateClear();last=p;const el=$("status");
 if(p.state==="PLAN_ONLY"){el.textContent="Phương án thiết kế · chưa thực thi";for(const s of p.steps){const li=element("li",null,"step");li.append(element("strong",s.order+". "+s.skill+" · "+s.title),element("p","v"+s.version+" · "+(s.mode==="FIXTURE_ONLY"?"Giới hạn mẫu ghim":"Engine ứng viên ngoại tuyến")),element("p","Đầu ra dự kiến: "+s.outputs),element("small","Cần kiểm duyệt trước bước tiếp theo."));if(s.handoff_from)li.append(element("small","Bàn giao: "+s.handoff_from+" (chưa chạy)"));$("steps").append(li);}$("export").disabled=false;}
 else {el.className="locked-msg";el.textContent=p.state==="STOP"?"Dừng: quyền hoặc phạm vi chưa đủ; không xử lý.":p.state==="BLOCKED_RECOVERY"?"SK04 đang khóa. Không tạo phương án hoặc tải dữ liệu.":"Cần chọn tác vụ hợp lệ.";}
});
$("export").addEventListener("click",()=>{if(!last||last.state!=="PLAN_ONLY")return;const b=new Blob([JSON.stringify(last,null,2)+"\n"],{type:"application/json"}),url=URL.createObjectURL(b),a=document.createElement("a");a.href=url;a.download="workspace-design-plan.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
chooseRecipe(C.recipes[0]);
