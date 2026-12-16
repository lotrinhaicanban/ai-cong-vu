"""Regenerate public-to-training synthetic examples; no AI or source mutation."""
from pathlib import Path
import html
import json
import sys
import tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk06-meeting-assistant/scripts"))
from meeting import TASKS, read_json, run, model_prompt, md, write_outputs, json_bytes

NAMES={"agenda":"Chương trình họp","questions":"Câu hỏi giao ban","minutes":"Biên bản dự thảo",
       "decision-log":"Kết luận và đề xuất","action-handoff":"Bàn giao nhiệm vụ","follow-up":"Việc cần làm rõ"}

def render_demo(outs, prompts):
    h=html.escape
    agenda=outs["agenda"]["view"]["agenda"]
    dec=outs["decision-log"]["view"]
    action=outs["action-handoff"]["view"]
    labels={"agenda":"Chương trình họp","questions":"Câu hỏi cần làm rõ","statements":"Ý kiến/ghi nhận",
            "proposals":"Đề xuất chưa là kết luận","confirmed_decisions":"Kết luận được người vận hành xác nhận",
            "unresolved":"Vấn đề chưa thống nhất","action_inputs":"Nhiệm vụ đầu vào — chưa bàn giao",
            "review_ready":"Đủ trường và xác nhận đầu vào · chờ duyệt","held":"Tạm giữ, chưa bàn giao"}
    def agenda_html(a):
        if a is None:return "<p>Chưa cung cấp chương trình.</p>"
        rows=''.join(f'<tr><td>{h(x["label"])}</td><td>{h(x.get("start","—"))}–{h(x.get("end","—"))}</td><td>{x["minutes"]}</td></tr>' for x in a["items"])
        return f'<p>{h(a["status"])} · {a["allocated_minutes"]} phút phân bổ</p><table><thead><tr><th>Nội dung</th><th>Giờ</th><th>Phút</th></tr></thead><tbody>{rows}</tbody></table>'
    def list_html(rows):
        if not rows:return "<p>Không ghi nhận mục nào.</p>"
        parts=[]
        for x in rows:
            caption=" · ".join(h(str(x[k])) for k in ("id","ref") if x.get(k))
            fields=[]
            for k,v in (("speaker","Người phát biểu"),("owner","Chủ thể"),("due_text","Hạn"),("condition_text","Điều kiện"),("reasons","Chờ")):
                if x.get(k):fields.append(h(v)+": "+h(", ".join(x[k]) if isinstance(x[k],list) else str(x[k])))
            main=h(x.get("quote",x.get("question","Chưa có dữ kiện")))
            parts.append('<li><small>'+caption+'</small><p>'+main+'</p>'+('<small>'+' · '.join(fields)+'</small>' if fields else '')+'</li>')
        return '<ul class="items">'+''.join(parts)+'</ul>'
    panels=[]
    for i,t in enumerate(TASKS):
        o=outs[t]
        body=''.join(f'<h3>{h(labels.get(k,k))}</h3>'+(agenda_html(v) if k=="agenda" else list_html(v)) for k,v in o["view"].items())
        body+='<details><summary>Giới hạn và phiếu kiểm</summary><ul>'+''.join('<li>'+h(x)+'</li>' for x in o["limitations"]+o["review_checklist"])+'</ul></details>'
        panels.append(f'<section id="p{i}" role="tabpanel" aria-labelledby="t{i}" {"hidden" if i else ""}><h2>{h(NAMES[t])}</h2><span class="status">{h(o["state"])} · cần duyệt</span>{body}<details><summary>Prompt mẫu tùy chọn</summary><p>Chỉ dùng dữ liệu giả lập và nền tảng được phép. Không cần chạy AI để xem kết quả.</p><textarea readonly aria-label="Prompt {h(NAMES[t])}">{h(prompts[t])}</textarea><button type="button" class="copy">Sao chép prompt</button><span class="copy-status" role="status"></span></details></section>')
    tabs=''.join(f'<button type="button" id="t{i}" role="tab" aria-selected="{str(i==0).lower()}" aria-controls="p{i}">{h(NAMES[t])}</button>' for i,t in enumerate(TASKS))
    return """<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SK06 · Trợ lý giao ban</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f7fb;color:#162b42;font:16px/1.55 system-ui,'Segoe UI',sans-serif}main{max-width:1050px;margin:auto;padding:28px 22px 50px}
header{background:#112d47;color:white;padding:26px 30px;border-radius:14px}header p{color:#d7e7ef;margin:6px 0 0}h1{font-size:clamp(1.65rem,4vw,2.3rem);line-height:1.15;margin:0}h2{margin:0 0 10px;font-size:1.45rem}h3,p{margin-top:8px}
.notice{margin:16px 0;border-left:4px solid #0c8b88;background:#e5f5f3;padding:12px 16px}.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:18px 0}.metrics div{background:white;border:1px solid #d7e2ed;border-radius:10px;padding:14px}.metrics strong{font-size:1.6rem;display:block;color:#075d61}.metrics span{color:#4f6074;font-size:.92rem}
[role=tablist]{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}button{font:inherit;cursor:pointer;border:1px solid #b9ccd9;color:#16354e;border-radius:8px;background:white;padding:10px 13px}button[aria-selected=true],.copy{background:#075d61;color:white;border-color:#075d61}button:focus-visible,summary:focus-visible,textarea:focus-visible{outline:3px solid #e3a638;outline-offset:2px}
section{padding:22px;background:white;border:1px solid #d7e2ed;border-radius:12px;min-width:0}.status{display:inline-block;font-size:.83rem;color:#835800;background:#fff3d4;padding:4px 8px;border-radius:6px}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{padding:12px 8px;text-align:left;border-bottom:1px solid #e0e7ed}th{background:#e8eff5}td:nth-child(2){font-variant-numeric:tabular-nums;white-space:nowrap}.items{list-style:none;padding:0;margin:8px 0 18px}.items li{padding:12px 14px;background:#f7fafc;border:1px solid #e0e7ed;border-radius:8px;margin:7px 0}.items p{margin:4px 0;overflow-wrap:anywhere}.items small{color:#526278;overflow-wrap:anywhere}details{border-top:1px solid #d7e2ed;margin-top:18px;padding-top:14px}summary{cursor:pointer;font-weight:600}textarea{display:block;width:100%;height:160px;font:13px/1.4 monospace;resize:vertical;border:1px solid #b9ccd9;padding:10px;margin:10px 0;border-radius:8px}.copy-status{display:block;margin-top:6px;color:#075d61}
footer{font-size:.9rem;color:#526278;margin-top:22px}@media(max-width:550px){main{padding:12px}header{padding:18px}.metrics{gap:6px}.metrics div{padding:8px}.metrics strong{font-size:1.25rem}.metrics span{font-size:.78rem}section{padding:13px}button{padding:8px}th,td{padding:8px 4px;font-size:.9rem}}
</style></head><body><main><header><h1>SK06 · Trợ lý họp giao ban</h1><p>Professional v0.1 draft · Hybrid ngoại tuyến</p></header>
<div class="notice"><strong>Mẫu đào tạo giả lập.</strong> Chưa có quyết định hoặc văn bản được ban hành. Bản xem này được tạo trước bằng công cụ ngoại tuyến, không gọi AI; không nhập hồ sơ thật.</div>
<div class="metrics"><div><strong>"""+str(agenda["allocated_minutes"])+""" phút</strong><span>Chương trình đã đối chiếu</span></div><div><strong>"""+str(len(dec["proposals"]))+"""</strong><span>Đề xuất chưa thống nhất</span></div><div><strong>"""+str(len(action["review_ready"]))+" + "+str(len(action["held"]))+"""</strong><span>Việc đủ điều kiện đầu vào + việc tạm giữ</span></div></div>
<div role="tablist" aria-label="Tác vụ">"""+tabs+"</div>"+''.join(panels)+"""<footer>Chỉ bản nháp đào tạo. Xem README để chạy với dữ liệu giả lập mới. DOCX/XLSX/PDF dành cho giai đoạn WEB-015.</footer></main>
<script>
const ts=[...document.querySelectorAll('[role=tab]')];
function show(n){ts.forEach((t,i)=>{t.setAttribute('aria-selected',i===n?'true':'false');document.getElementById(t.getAttribute('aria-controls')).hidden=i!==n;});}
ts.forEach((t,i)=>{t.addEventListener('click',()=>show(i));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();let n=(i+(e.key==='ArrowRight'?1:-1)+ts.length)%ts.length;show(n);ts[n].focus();}});});
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',async()=>{const area=b.parentElement.querySelector('textarea'), status=b.parentElement.querySelector('.copy-status');area.focus();area.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(area.value);status.textContent='Đã sao chép.';}else if(document.execCommand('copy')){status.textContent='Đã sao chép.';}else{status.textContent='Đã chọn prompt; nhấn Ctrl+C.';}}catch(_){status.textContent='Đã chọn prompt; nhấn Ctrl+C.';}}));
</script></body></html>\n"""

def main():
    doc=read_json(ROOT/"fixtures/meeting.json")
    outs={t:run(doc,t) for t in TASKS}
    assert all(x["state"].startswith("DRAFT_") for x in outs.values())
    prompts={t:model_prompt(x) for t,x in outs.items()}
    for t,o in outs.items():
        (ROOT/"prompts"/(t+".txt")).write_text(prompts[t],encoding="utf-8")
        (ROOT/"examples"/(t+".md")).write_text(md(o),encoding="utf-8")
    (ROOT/"examples/minutes.json").write_bytes(json_bytes(outs["minutes"]))
    with tempfile.TemporaryDirectory() as td:
        target=Path(td)/"handoff";write_outputs(outs["action-handoff"],target)
        (ROOT/"examples/handoff-review.csv").write_bytes((target/"handoff-review.csv").read_bytes())
    (ROOT/"SK06-DEMO.html").write_text(render_demo(outs,prompts),encoding="utf-8")
    print({t:len(p.encode("utf-8")) for t,p in prompts.items()})
if __name__=="__main__":main()
