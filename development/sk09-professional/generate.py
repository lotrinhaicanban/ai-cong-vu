"""Render static synthetic manifest review and six task examples."""
from pathlib import Path
import sys,html,tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk09-dossier-manager/scripts"))
from dossier import *
NAMES={"inventory":"Danh mục hồ sơ","compare":"Đối chiếu dự kiến / nhận","versions":"Phiên bản","toc":"Mục lục","duplicate":"Dấu hiệu trùng","handover":"Dự thảo bàn giao"}
LABELS={"RECEIVED_UNCHECKED":"Nhận khai báo · chưa kiểm","REVIEW_DECLARED_NEED_APPROVAL":"Khai báo đã kiểm · chờ duyệt","DECLARED_HASH_MATCH_REVIEW":"Hash khai báo khớp",
"DECLARED_HASH_MISMATCH_REVIEW":"Hash khai báo khác","HASH_UNKNOWN_REVIEW":"Thiếu hash","AMBIGUOUS_NAME_REVIEW":"Tên trùng · cần phân biệt",
"NAME_DIFF_DECLARED_HASH_REVIEW":"Cùng tên, hash khai báo khác","DUPLICATE_EXACT_NAME_REVIEW":"Cùng tên","DUPLICATE_DECLARED_HASH_REVIEW":"Cùng hash khai báo","CASE_OR_UNICODE_ALIAS_REVIEW":"Tên khác hoa/thường hoặc Unicode"}
def render(o,prompts):
    h=lambda x:html.escape(str(x),quote=True)
    v=o["inventory"];recs=v["inventory"];c=v["reconciliation"];vs=v["version_questions"];tc=v["toc"];dups=v["duplicate_signals"];hand=v["handover_draft"]
    def lab(x):return LABELS.get(x,x)
    def tab(rows,heads):
        return "<div class='scroll'><table><thead><tr>"+''.join(f"<th>{h(x)}</th>" for x in heads)+"</tr></thead><tbody>"+''.join("<tr>"+''.join(f"<td>{h(x if x is not None else 'Chưa rõ')}</td>" for x in r)+"</tr>" for r in rows)+"</tbody></table></div>"
    def table_recs(rs):
        return tab([(r["id"],r["name"],r["category"],r["page_count"],r["sha256"][:10]+"…" if r["sha256"] else None,lab(r["review_state"])) for r in rs],["Mã","Tên nguyên bản","Nhóm khai báo","Trang khai báo","Hash khai báo (rút gọn)","Trạng thái"])
    views={
      "inventory":table_recs(recs),
      "compare":tab([(x["name"],x["expected_id"],x["receipt_id"],lab(x["state"])) for x in c["hash_checks"]],["Tên","Mã dự kiến","Mã nhận","So hash khai báo"])+"<h3>Thiếu theo tên</h3>"+tab([(x["id"],x["name"]) for x in c["missing"]],["Mã","Tên"])+ "<h3>Thừa theo tên</h3>"+tab([(x["id"],x["name"]) for x in c["unexpected"]],["Mã","Tên"]),
      "versions":''.join(f"<article><h3>{h(g['series_id'])}</h3>"+tab([(x["receipt_id"],x["name"],x["label"]) for x in g["versions"]],["Mã","Tên","Nhãn"])+f"<p>{h(', '.join(g['flags']) or 'Chờ đối chiếu bản gốc')}. Không chọn bản chính thức.</p></article>" for g in vs["groups"])+f"<p>Chưa nhãn: {h(', '.join(vs['unlabelled_receipt_ids']))}</p>",
      "toc":tab([(x["id"],x["receipt_id"],x["heading"],x["start_page"],x["end_page"],", ".join(x["flags"]) or "Chờ kiểm") for x in tc["entries"]],["Mục","Tài liệu","Tiêu đề","Trang đầu","Trang cuối","Cờ"])+tab([(x["a"],x["b"],x["declared_overlap_pages"]) for x in tc["declared_overlaps"]],["Mục A","Mục B","Trang giao khai báo"]),
      "duplicate":tab([(lab(x["kind"]),", ".join(x["receipt_ids"]),", ".join(x["names"])) for x in dups],["Dấu hiệu","Mã","Tên nguyên bản"])+ "<p>Các nhóm có thể giao nhau. Không xóa hay sửa tên.</p>",
      "handover":tab([("Nhận khai báo",len(hand["received_declared_ids"])),("Chưa kiểm",len(hand["unchecked_ids"])),("Khai báo đã kiểm",len(hand["reviewer_declared_ids"])),("Được phê duyệt",len(hand["approved_ids"]))],["Trạng thái","Số lượt"])+f"<p>Ngày bàn giao khai báo: {h(hand['declared_transfer_date'])}. <strong>DỰ THẢO — CHƯA CHẤP NHẬN.</strong></p>"}
    panels=[]
    for t in TASKS:panels.append(f'<section id="{t}"><h2>{h(NAMES[t])}</h2><p class="draft">{h(o[t]["state"])} · Chờ người duyệt</p>'+views[t]+f'<details><summary>Đối chiếu chi tiết và prompt tùy chọn</summary><pre>{h(md(o[t]))}</pre><label for="prompt-{t}">Prompt</label><textarea id="prompt-{t}" readonly>{h(prompts[t])}</textarea><button type="button" data-copy="prompt-{t}">Chọn/sao chép prompt</button><span class="feedback" role="status"></span></details></section>')
    return '''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SK09 · Hồ sơ và bàn giao</title><style>
*{box-sizing:border-box}body{margin:0;background:#eef3f7;color:#14283a;font:16px/1.55 system-ui,Arial,sans-serif}main{max-width:1080px;margin:auto;padding:24px}header{background:#133449;color:white;border-radius:16px;padding:24px}h1{font-size:clamp(1.5rem,4vw,2.3rem);margin:0}header p{margin:5px 0 0;color:#c3e9e5}.notice{border-left:4px solid #bd8a24;background:#fff6e0;padding:12px 16px;margin:18px 0}.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.metrics div,section{border:1px solid #cddde6;background:white;border-radius:12px;padding:14px}.metrics strong{font-size:1.8rem;display:block;color:#087b78}nav{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}nav a,button{border:1px solid #adc8d0;background:white;color:#15504d;padding:8px 12px;border-radius:8px;font:inherit;cursor:pointer;text-decoration:none}a:focus-visible,button:focus-visible{outline:3px solid #087b78}section{margin:14px 0;padding:20px;scroll-margin-top:12px}h2{margin:0}.draft{color:#805400;font-size:.87rem}table{border-collapse:collapse;width:100%;min-width:420px}th,td{text-align:left;padding:10px;border-bottom:1px solid #dbe5eb;vertical-align:top}th{background:#e9f1f5}td{overflow-wrap:anywhere}.scroll{overflow:auto}pre,textarea{white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f6f8;border:1px solid #d4e0e6;padding:10px;max-height:360px;overflow:auto}textarea{display:block;width:100%;height:160px}details{border-top:1px solid #dbe5eb;padding-top:12px;margin-top:20px}summary{cursor:pointer;font-weight:600}.feedback{margin-left:8px;color:#087b78}article{margin:12px 0;padding:12px 14px;border:1px solid #dbe5eb;border-radius:8px;background:#f7fafb}footer{color:#526475}@media(max-width:600px){main{padding:10px}section{padding:12px}.metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.metrics div{padding:8px;font-size:.83rem}}
</style></head><body><main><header><h1>SK09 · Quản lý hồ sơ &amp; bàn giao</h1><p>Professional v0.1 DRAFT · Offline Hybrid</p></header><div class="notice"><strong>Chỉ metadata giả lập.</strong> Không mở tệp được liệt kê, hash khai báo không phải đo byte thật; không OCR, xóa, sửa tên hoặc chấp nhận bàn giao.</div><div class="metrics">'''+f"<div><strong>{c['expected_count']}</strong>Tên dự kiến</div><div><strong>{c['received_count']}</strong>Lượt nhận khai báo</div><div><strong>{len(c['missing'])}</strong>Tên thiếu</div><div><strong>{len(c['unexpected'])}</strong>Lượt thừa</div>"+'</div><nav aria-label="Tác vụ">'+''.join(f'<a href="#{t}">{h(NAMES[t])}</a>' for t in TASKS)+'</nav>'+''.join(panels)+'''<footer>Đào tạo nội bộ · Không API · Xem README để chạy với JSON giả lập mới. Office chưa kiểm thử.</footer></main><script>
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const a=document.getElementById(b.dataset.copy),s=b.nextElementSibling;a.focus();a.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(a.value);s.textContent='Đã sao chép.';}else if(document.execCommand('copy')){s.textContent='Đã sao chép.';}else{s.textContent='Đã chọn, nhấn Ctrl+C.';}}catch(e){s.textContent='Đã chọn, nhấn Ctrl+C.';}}));
</script></body></html>'''
def main():
    d=read_json(ROOT/"fixtures/dossier.json");o={t:run(d,t) for t in TASKS};prompts={t:model_prompt(x) for t,x in o.items()}
    for t,x in o.items():
        (ROOT/"prompts"/(t+".txt")).write_bytes(prompts[t].encode());(ROOT/"examples"/(t+".md")).write_bytes(md(x).encode())
    (ROOT/"examples/dossier-review.json").write_bytes(json_bytes(o["compare"]))
    with tempfile.TemporaryDirectory() as td:
        dest=Path(td)/"test";write_outputs(o["inventory"],dest)
        for n in ("inventory.csv","comparison.csv"):(ROOT/"examples"/n).write_bytes((dest/n).read_bytes())
    (ROOT/"SK09-DEMO.html").write_bytes(render(o,prompts).encode());print({t:len(x.encode()) for t,x in prompts.items()})
if __name__=="__main__":main()
