"""Render a static synthetic source audit dashboard and six task examples."""
from pathlib import Path
import sys,html,tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk08-source-review/scripts"))
from review import *
NAMES={"source-list":"Danh mục nguồn","scope-check":"Đối chiếu phạm vi","effectiveness":"Khoảng ngày khai báo","claim-check":"Trích dẫn và nhận định","conflict":"Khác biệt giữa nguồn","questions":"Câu hỏi kiểm chứng"}
LABELS={"DECLARED_METADATA_REVIEW":"Có khai báo · chờ duyệt","UNKNOWN_REVIEW":"Chưa xác minh","QUOTE_MATCH_REVIEW":"Khớp trích dẫn · chờ duyệt",
"DECLARED_LITERAL_MATCH":"Khớp literal","DECLARED_LITERAL_DIFFERENCE":"Khác literal","UNKNOWN":"Chưa rõ","IN_DECLARED_WINDOW":"Trong khoảng","BEFORE_DECLARED_WINDOW":"Trước khoảng","AFTER_DECLARED_WINDOW":"Sau khoảng",
"IN_DECLARED_WINDOW_REVIEW":"Trong khoảng · chờ đối chiếu","DIFFERENT_DECLARED_VALUES_REVIEW":"Giá trị khác nhau · chờ rà","UNKNOWN_INCOMPLETE_REVIEW":"Thiếu dữ kiện · chờ rà","SAME_DECLARED_VALUES_REVIEW":"Giá trị ghi giống nhau · chờ rà",
"QUOTE_EXISTS_NEED_SEMANTIC_REVIEW":"Có trích dẫn · cần kiểm ý nghĩa","EXACT_UNIQUE":"Vị trí duy nhất","REPEATED_QUOTE_REVIEW":"Vị trí lặp · chờ rà"}
def render(o,prompts):
    h=lambda x:html.escape(str(x),quote=True)
    v=o["source-list"];meta=v["source_register"];cites=v["quote_table"];compare=v["scope_comparison"];groups=v["conflicts"];claims=v["claims"]
    def lab(x):return LABELS.get(x,x)
    def tab(rows,heads):
        return "<div class='scroll'><table><thead><tr>"+''.join(f"<th>{h(x)}</th>" for x in heads)+"</tr></thead><tbody>"+''.join("<tr>"+''.join(f"<td>{h(x if x is not None else 'Chưa rõ')}</td>" for x in r)+"</tr>" for r in rows)+"</tbody></table></div>"
    def quotes():
        return ''.join(f"<article><strong>{h(c['id'])} · {h(c['rule_id'])} · {h(c['section'])}</strong><blockquote>{h(c['evidence']['quote'])}</blockquote><small>{h(c['evidence']['ref'])} · {h(c['evidence']['quote_spans'])} · {h(lab(c['citation_state']))}</small></article>" for c in cites)
    views={
      "source-list":tab([(r["source_id"],r["rule_id"],r["title"],r["version"],r["checked_at"],lab(r["source_state"])) for r in meta],["Nguồn","Quy tắc mô phỏng","Tên","Bản","Ngày đối chiếu","Trạng thái"]),
      "scope-check":tab([(r["citation_id"],r["requested_scope"],r["declared_scope"],lab(r["scope_literal"]),r["applicability"]) for r in compare],["Trích dẫn","Đối tượng hỏi","Khai báo nguồn","So khớp","Khả năng áp dụng"]),
      "effectiveness":tab([(r["citation_id"],r["effective_from"],r["effective_through"],lab(r["window_literal"]),lab(r["effectiveness_state"])) for r in compare],["Mã","Từ","Đến","So ngày","Trạng thái"])+ "<p><strong>Hiệu lực pháp luật: chưa xác minh đối với tất cả trích dẫn.</strong></p>",
      "claim-check":tab([(r["id"],r["text"],", ".join(r["citation_ids"]) or "Không có",lab(r["state"])) for r in claims],["Nhận định","Nội dung","Trích dẫn","Đánh giá"])+quotes(),
      "conflict":''.join(f"<article><h3>{h(g['id'])} · {h(g['issue'])}</h3>"+tab([(e["citation_id"],e["value"]) for e in g["entries"]],["Trích dẫn","Giá trị khai báo"])+f"<p>{h(lab(g['state']))}. Không chọn ưu tiên.</p></article>" for g in groups),
      "questions":tab([(r["target"],r["question"]) for r in v["questions"]],["Mục","Cần xác minh"])}
    panels=[]
    for t in TASKS:panels.append(f'<section id="{t}"><h2>{h(NAMES[t])}</h2><p class="draft">{h(o[t]["state"])} · Chờ người duyệt</p>'+views[t]+f'<details><summary>Đối chiếu chi tiết và prompt tùy chọn</summary><pre>{h(md(o[t]))}</pre><label for="prompt-{t}">Prompt</label><textarea id="prompt-{t}" readonly>{h(prompts[t])}</textarea><button type="button" data-copy="prompt-{t}">Chọn/sao chép prompt</button><span class="feedback" role="status"></span></details></section>')
    return '''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SK08 · Đối chiếu nguồn</title><style>
*{box-sizing:border-box}body{margin:0;background:#eef3f7;color:#14283a;font:16px/1.55 system-ui,Arial,sans-serif}main{max-width:1080px;margin:auto;padding:24px}header{background:#133449;color:white;border-radius:16px;padding:24px}h1{font-size:clamp(1.5rem,4vw,2.3rem);margin:0}header p{margin:5px 0 0;color:#c3e9e5}.notice{border-left:4px solid #bd8a24;background:#fff6e0;padding:12px 16px;margin:18px 0}.metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.metrics div,section{border:1px solid #cddde6;background:white;border-radius:12px;padding:14px}.metrics strong{font-size:1.8rem;display:block;color:#087b78}nav{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}nav a,button{border:1px solid #adc8d0;background:white;color:#15504d;padding:8px 12px;border-radius:8px;font:inherit;cursor:pointer;text-decoration:none}a:focus-visible,button:focus-visible{outline:3px solid #087b78}section{margin:14px 0;padding:20px;scroll-margin-top:12px}h2{margin:0}.draft{color:#805400;font-size:.87rem}table{border-collapse:collapse;width:100%;min-width:420px}th,td{text-align:left;padding:10px;border-bottom:1px solid #dbe5eb;vertical-align:top}th{background:#e9f1f5}td{overflow-wrap:anywhere}.scroll{overflow:auto}pre,textarea{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f8;border:1px solid #d4e0e6;padding:10px;max-height:360px;overflow:auto}textarea{display:block;width:100%;height:160px}details{border-top:1px solid #dbe5eb;padding-top:12px;margin-top:20px}summary{cursor:pointer;font-weight:600}.feedback{margin-left:8px;color:#087b78}article{margin:12px 0;padding:12px 14px;border:1px solid #dbe5eb;border-radius:8px;background:#f7fafb}blockquote{margin:8px 0;padding:8px 10px;border-left:3px solid #087b78}small{color:#596d7e;overflow-wrap:anywhere}footer{color:#526475}@media(max-width:600px){main{padding:10px}section{padding:12px}.metrics{gap:6px}.metrics div{padding:8px;font-size:.83rem}}
</style></head><body><main><header><h1>SK08 · Tra cứu &amp; đối chiếu quy định</h1><p>Professional v0.1 DRAFT · Offline Hybrid</p></header><div class="notice"><strong>Chỉ mô phỏng R-A/R-B.</strong> Không xác minh hiệu lực pháp luật, không tự tạo căn cứ hoặc chọn nguồn ưu tiên. Không dùng hồ sơ thật.</div><div class="metrics">'''+f"<div><strong>{len(meta)}</strong>Nguồn mô phỏng</div><div><strong>{len(cites)}</strong>Trích dẫn ghim</div><div><strong>{sum(g['state']!='SAME_DECLARED_VALUES_REVIEW' for g in groups)}</strong>Nhóm cần rà</div>"+'</div><nav aria-label="Tác vụ">'+''.join(f'<a href="#{t}">{h(NAMES[t])}</a>' for t in TASKS)+'</nav>'+''.join(panels)+'''<footer>Đào tạo nội bộ · Không API · Xem README để chạy với JSON giả lập mới. Word/Excel/PDF chưa kiểm thử.</footer></main><script>
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const a=document.getElementById(b.dataset.copy),s=b.nextElementSibling;a.focus();a.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(a.value);s.textContent='Đã sao chép.';}else if(document.execCommand('copy')){s.textContent='Đã sao chép.';}else{s.textContent='Đã chọn, nhấn Ctrl+C.';}}catch(e){s.textContent='Đã chọn, nhấn Ctrl+C.';}}));
</script></body></html>'''
def main():
    d=read_json(ROOT/"fixtures/source-review.json");o={t:run(d,t) for t in TASKS};prompts={t:model_prompt(x) for t,x in o.items()}
    for t,x in o.items():
        (ROOT/"prompts"/(t+".txt")).write_bytes(prompts[t].encode());(ROOT/"examples"/(t+".md")).write_bytes(md(x).encode())
    (ROOT/"examples/source-review.json").write_bytes(json_bytes(o["claim-check"]))
    with tempfile.TemporaryDirectory() as td:
        dest=Path(td)/"test";write_outputs(o["source-list"],dest)
        for n in ("source-register.csv","quote-table.csv"):(ROOT/"examples"/n).write_bytes((dest/n).read_bytes())
    (ROOT/"SK08-DEMO.html").write_bytes(render(o,prompts).encode());print({t:len(x.encode()) for t,x in prompts.items()})
if __name__=="__main__":main()
