"""Render six synthetic task prompts/examples and self-contained HTML; no external assets."""
from pathlib import Path
import sys,html,tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk07-work-planner/scripts"))
from planner import *
NAMES={"week-plan":"Kế hoạch tuần","tracker":"Theo dõi công việc","deadline-check":"Kiểm tra hạn","overlap":"Lịch trùng","dependency":"Phụ thuộc","handoff-report":"Số liệu báo cáo"}
def render(o,prompts):
    h=lambda x:html.escape(str(x),quote=True)
    base=o["tracker"];counts=base["handoff_counts"];flags=base["deadline_flags"]
    def tab(rows,heads):
        return "<div class='scroll'><table><thead><tr>"+''.join(f"<th>{h(x)}</th>" for x in heads)+"</tr></thead><tbody>"+''.join("<tr>"+''.join(f"<td>{h(x if x is not None else 'Chưa rõ')}</td>" for x in r)+"</tr>" for r in rows)+"</tbody></table></div>"
    status={"unknown":"Chưa rõ","in_progress":"Đang làm","done":"Đã xác nhận hoàn thành","blocked":"Đang vướng","not_started":"Chưa bắt đầu"}
    def tasks(rs):
        return tab([(r["id"],r["title"],r["owner"],r["due_text"],r["condition_text"],status[r["status"]],r["evidence"]["ref"]) for r in rs],["Mã","Công việc","Chủ trì","Hạn gốc","Điều kiện","Trạng thái","Nguồn"])
    views={
       "week-plan":tasks(o["week-plan"]["view"]["plan"])+f"<p>Ngoài kỳ: {h(', '.join(counts['excluded_outside']))}. Chưa hạn: {h(', '.join(counts['excluded_unknown_due']))}.</p>",
       "tracker":tasks(base["plan"])+"<h3>Tạm giữ</h3>"+tab([(x["id"],x["reason"],x["evidence"]["ref"]) for x in base["held"]],["Mã","Lý do","Nguồn"])+f"<p>Chưa rõ chủ trì: {h(', '.join(base['unassigned']))}.</p>",
       "deadline-check":tab([(r["id"],r["due_date"],r["due_time"],r["flag"]) for r in flags],["Mã","Ngày","Giờ gốc","Cảnh báo"])+ "<p>Đối chiếu theo ngày, không tự sửa hạn.</p>",
       "overlap":tab([(r["a"],r["b"],r["date"],r["resource"],r["overlap_minutes"]) for r in base["schedule_conflicts"]],["Lịch A","Lịch B","Ngày","Tài nguyên","Phút giao"])+tab([(r["id"],r["resource"],r["start"],r["end"]) for r in o["overlap"]["view"]["events"]],["Lịch","Tài nguyên","Bắt đầu","Kết thúc"]),
       "dependency":f"<p>Thứ tự tham khảo: {h(' → '.join(base['dependency']['suggested_order']))}</p><p>Chưa xếp: {h(', '.join(base['dependency']['blocked_order']))}. Thành viên vòng: {h(', '.join(base['dependency']['cycle_members']) or 'Không phát hiện trên đầu vào')}</p>"+tab([(x["task"],x["requires"]) for x in base["dependency"]["edges"]],["Việc","Cần"]),
       "handoff-report":tab([(status[s],n) for s,n in counts["by_status"].items()],["Trạng thái","Số việc"])+f"<p>Tổng {counts['total']}; kỳ theo hạn {h(counts['period']['start'])} đến {h(counts['period']['end'])}. Mã tính: {h(', '.join(counts['included_ids']))}. Tạm giữ: {h(', '.join(counts['held_ids']))}. Không phải số hoàn thành trong kỳ.</p>"}
    panels=[]
    for t in TASKS:
        panels.append(f'<section id="{t}"><h2>{h(NAMES[t])}</h2><p class="draft">{h(o[t]["state"])} · Chờ duyệt</p>'+views[t]+f'<details><summary>Đối chiếu nguồn và prompt tùy chọn</summary><pre>{h(md(o[t]))}</pre><label for="prompt-{t}">Prompt</label><textarea id="prompt-{t}" readonly>{h(prompts[t])}</textarea><button type="button" data-copy="prompt-{t}">Chọn/sao chép prompt</button><span class="feedback" role="status"></span></details></section>')
    return '''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SK07 · Kế hoạch công việc</title><style>
*{box-sizing:border-box}body{margin:0;background:#eef3f7;color:#14283a;font:16px/1.55 system-ui,Arial,sans-serif}main{max-width:1080px;margin:auto;padding:24px}header{background:#133449;color:white;border-radius:16px;padding:24px}h1{font-size:clamp(1.5rem,4vw,2.3rem);margin:0}header p{margin:5px 0 0;color:#c3e9e5}.notice{border-left:4px solid #bd8a24;background:#fff6e0;padding:12px 16px;margin:18px 0}.metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.metrics div,section{border:1px solid #cddde6;background:white;border-radius:12px;padding:14px}.metrics strong{font-size:1.8rem;display:block;color:#087b78}nav{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}nav a,button{border:1px solid #adc8d0;background:white;color:#15504d;padding:8px 12px;border-radius:8px;font:inherit;cursor:pointer;text-decoration:none}a:focus-visible,button:focus-visible{outline:3px solid #087b78}section{margin:14px 0;padding:20px;scroll-margin-top:12px}h2{margin:0}.draft{color:#805400;font-size:.87rem}table{border-collapse:collapse;width:100%;min-width:420px}th,td{text-align:left;padding:10px;border-bottom:1px solid #dbe5eb;vertical-align:top}th{background:#e9f1f5}td{overflow-wrap:anywhere}.scroll{overflow:auto}pre,textarea{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f8;border:1px solid #d4e0e6;padding:10px;max-height:360px;overflow:auto}textarea{display:block;width:100%;height:160px}details{border-top:1px solid #dbe5eb;padding-top:12px;margin-top:20px}summary{cursor:pointer;font-weight:600}.feedback{margin-left:8px;color:#087b78}footer{color:#526475}@media(max-width:600px){main{padding:10px}section{padding:12px}.metrics{gap:6px}.metrics div{padding:8px;font-size:.83rem}}
</style></head><body><main><header><h1>SK07 · Kế hoạch &amp; theo dõi công việc</h1><p>Professional v0.1 DRAFT · Offline Hybrid</p></header><div class="notice">Mẫu giả lập sinh sẵn. Không tự giao việc, chuyển báo cáo hoặc sửa hạn. Không dùng hồ sơ thật.</div><div class="metrics">'''+f"<div><strong>{len(base['plan'])}</strong>Việc xác nhận đầu vào</div><div><strong>{counts['total']}</strong>Việc có hạn trong kỳ</div><div><strong>{len(base['held'])}</strong>Việc tạm giữ</div>"+'</div><nav aria-label="Tác vụ">'+''.join(f'<a href="#{t}">{h(NAMES[t])}</a>' for t in TASKS)+'</nav>'+''.join(panels)+'''<footer>Đào tạo nội bộ · Không API · Xem README để chạy với JSON giả lập mới. Word/Excel/PDF chưa kiểm thử.</footer></main><script>
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const a=document.getElementById(b.dataset.copy),s=b.nextElementSibling;a.focus();a.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(a.value);s.textContent='Đã sao chép.';}else if(document.execCommand('copy')){s.textContent='Đã sao chép.';}else{s.textContent='Đã chọn, nhấn Ctrl+C.';}}catch(e){s.textContent='Đã chọn, nhấn Ctrl+C.';}}));
</script></body></html>'''
def main():
    d=read_json(ROOT/"fixtures/plan.json");o={t:run(d,t) for t in TASKS};prompts={t:model_prompt(x) for t,x in o.items()}
    for t,x in o.items():
        (ROOT/"prompts"/(t+".txt")).write_bytes(prompts[t].encode());(ROOT/"examples"/(t+".md")).write_bytes(md(x).encode())
    (ROOT/"examples/tracker.json").write_bytes(json_bytes(o["tracker"]))
    with tempfile.TemporaryDirectory() as td:
        dest=Path(td)/"test";write_outputs(o["tracker"],dest);(ROOT/"examples/tracker.csv").write_bytes((dest/"tracker.csv").read_bytes())
    (ROOT/"SK07-DEMO.html").write_bytes(render(o,prompts).encode());print({t:len(x.encode()) for t,x in prompts.items()})
if __name__=="__main__":main()
