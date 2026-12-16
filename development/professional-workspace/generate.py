from pathlib import Path
import json
R=Path(__file__).resolve().parent
def main():
 c=json.loads((R/'catalog.json').read_text())
 # JSON-in-script escaping; only pinned, synthetic design metadata.
 data=json.dumps(c,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')
 s=(R/'prototype/template.html').read_text().replace('__CATALOG__',data).replace('__PLANNER__',(R/'prototype/planner.js').read_text()).replace('__UI__',(R/'prototype/ui.js').read_text())
 (R/'WORKSPACE-DESIGN.html').write_bytes(s.encode('utf-8'))
if __name__=='__main__':main()
