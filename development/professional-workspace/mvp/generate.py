"""Reproducible single-file HTML, no dependencies or external assets."""
import base64, hashlib, json
from pathlib import Path
HERE=Path(__file__).resolve().parent
def generate():
    raw=(HERE/'registry.json').read_bytes()
    reg=json.dumps(json.loads(raw),ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    script='const REG='+reg+';\nconst REG_HASH="'+hashlib.sha256(raw).hexdigest()+'";\n'+(HERE/'ui/contract.js').read_text(encoding='utf8')+'\n'+(HERE/'ui/app.js').read_text(encoding='utf8')
    assert '</script' not in script.lower()
    h=base64.b64encode(hashlib.sha256(script.encode()).digest()).decode()
    return (HERE/'ui/template.html').read_text(encoding='utf8').replace('__SCRIPT_HASH__',h).replace('__SCRIPT__',script)
if __name__=='__main__':(HERE/'WORKSPACE.html').write_bytes(generate().encode())
