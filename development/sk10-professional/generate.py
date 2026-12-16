"""Render six reproducible training drafts; no browser, external assets or API."""
from pathlib import Path
import html,sys,tempfile
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/"skill/sk10-internal-communication/scripts"))
from communication import *
NAMES=dict(invite="Thư mời nội bộ",reschedule="Thông báo đổi lịch",acknowledge="Xác nhận tiếp nhận",clarify="Đề nghị bổ sung",rewrite="Biên tập nội bộ",faq="FAQ và hướng dẫn")
def render(outs,prompts):
    h=lambda x:html.escape(str(x),quote=True)
    parts=[]
    for t,o in outs.items():
        rows=''.join("<tr><th scope='row'>"+h(x["field"])+"</th><td>"+h(canon(x["input_value"]))+"</td><td>"+h(x["basis"])+"</td></tr>" for x in o["changes"])
        parts.append(f'<section id="{t}"><div class="sectionhead"><h2>{h(NAMES[t])}</h2><span class="status">{h(o["state"])}</span></div><pre class="message">{h(o["draft_message"])}</pre><details><summary>Đối chiếu trường bảo toàn</summary><div class="scroll"><table><thead><tr><th>Trường</th><th>Giá trị</th><th>Căn cứ</th></tr></thead><tbody>{rows}</tbody></table></div></details><details><summary>Prompt tùy chọn cho AI</summary><p>Chỉ sao chép dữ liệu giả lập được phép. Phản hồi AI cần người kiểm tra độc lập.</p><label for="prompt-{t}">Prompt</label><textarea id="prompt-{t}" readonly>{h(prompts[t])}</textarea><button type="button" data-copy="prompt-{t}">Chọn/sao chép prompt</button><span class="feedback" role="status"></span></details></section>')
    return '''<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>SK10 · Giao tiếp nội bộ</title><style>
*{box-sizing:border-box}body{margin:0;background:#edf3f5;color:#172d40;font:16px/1.55 system-ui,Arial,sans-serif}main{max-width:1000px;margin:auto;padding:24px}header{background:#143349;color:white;border-radius:18px;padding:25px}header h1{font-size:clamp(1.5rem,4vw,2.2rem);margin:0}header p{color:#c2e6e1;margin:4px 0 0}.notice{border-left:4px solid #b48021;background:#fff5db;padding:12px 16px;margin:18px 0;border-radius:6px}nav{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}nav a,button{border:1px solid #abc5cd;background:white;color:#15514d;padding:9px 12px;border-radius:9px;font:inherit;cursor:pointer;text-decoration:none}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #0a827d}section{background:white;border:1px solid #cddce4;border-radius:14px;padding:20px;margin:14px 0;scroll-margin-top:12px}.sectionhead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}h2{font-size:1.3rem;margin:0}.status{color:#825500;background:#fff4d4;border-radius:20px;padding:3px 10px;font-size:.82rem}.message,textarea{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;background:#f3f7f8;border:1px solid #d3e1e7;padding:14px;border-radius:8px}textarea{width:100%;height:165px;display:block}details{border-top:1px solid #dbe5eb;padding:12px 0;margin-top:12px}summary{cursor:pointer;font-weight:650}table{border-collapse:collapse;min-width:420px;width:100%;table-layout:fixed}th,td{text-align:left;vertical-align:top;overflow-wrap:anywhere;border-bottom:1px solid #dbe5eb;padding:10px}thead th{background:#e9f1f4}.scroll{overflow:auto}.feedback{margin-left:8px;color:#087b78}footer{color:#526475}@media(max-width:600px){main{padding:10px}section{padding:12px}header{padding:18px}}
</style></head><body><main><header><h1>SK10 · Giao tiếp và hướng dẫn nội bộ</h1><p>Professional v0.1 DRAFT · Hybrid ngoại tuyến</p></header><div class="notice"><strong>Đào tạo — chưa gửi.</strong> Đây là sáu mẫu tĩnh sinh từ dữ liệu giả lập. Không duyệt, không gửi, không biến bản nháp thành quy định. AI tùy chọn chỉ diễn đạt.</div><nav aria-label="Tác vụ">'''+''.join(f'<a href="#{t}">{h(NAMES[t])}</a>' for t in TASKS)+'</nav>'+''.join(parts)+'''<footer>Không API · Chạy Python demo.py để tạo đầu ra mới · Người có trách nhiệm duyệt trước khi sử dụng.</footer></main><script>
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{const a=document.getElementById(b.dataset.copy),s=b.nextElementSibling;a.focus();a.select();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(a.value);s.textContent='Đã sao chép.';}else if(document.execCommand('copy')){s.textContent='Đã sao chép.';}else{s.textContent='Đã chọn, nhấn Ctrl+C.';}}catch(e){s.textContent='Đã chọn, nhấn Ctrl+C.';}}));
</script></body></html>'''
def main():
    outs={t:run(read_json(ROOT/"fixtures"/(t+".json"))) for t in TASKS}
    prompts={t:model_prompt(o) for t,o in outs.items()}
    with tempfile.TemporaryDirectory() as td:
        for t,o in outs.items():
            d=Path(td)/t;write_outputs(o,d)
            for src,suff in (("result.json",".json"),("draft.md",".md"),("fields.csv",".csv")):
                (ROOT/"examples"/(t+suff)).write_bytes((d/src).read_bytes())
            (ROOT/"prompts"/(t+".txt")).write_bytes((d/"prompt.txt").read_bytes())
    (ROOT/"SK10-DEMO.html").write_bytes(render(outs,prompts).encode())
    print({t:{"state":outs[t]["state"],"prompt_bytes":len(prompts[t].encode())} for t in TASKS})
if __name__=="__main__":main()
