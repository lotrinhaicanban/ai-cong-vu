"""Explicit offline adapter: recompute pinned SK06 output; only separate human-reviewed rows enter SK07.
Review is a training assertion, not a signature. Never auto-generate review records.
"""
import argparse,copy,hashlib,json,re,sys
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE/"skill/sk07-work-planner/scripts"))
import planner as p
SK06=HERE.parent/"sk06-professional/skill/sk06-meeting-assistant/scripts/meeting.py"
def load_engine(path):
    import importlib.util
    # Require exact version used in WEB-014B; don't execute arbitrary scripts.
    path=Path(path)
    p.need(hashlib.sha256(path.read_bytes()).hexdigest()==ENGINE_SHA,"SK06_ENGINE_HASH")
    spec=importlib.util.spec_from_file_location("pinned_sk06",path);mod=importlib.util.module_from_spec(spec);spec.loader.exec_module(mod);return mod
def handoff(meeting,base,review,engine):
    if not (p.gate(meeting) and p.gate(base) and p.gate(review)):return p.stop()
    try:
        p.keys(review,("schema","permitted","scope","suspected_sensitive","meeting_sha256","handoff_sha256","rows"),
               ("schema","permitted","scope","suspected_sensitive","meeting_sha256","handoff_sha256","rows"))
        p.need(review["schema"]=="AICV-SK06-SK07-REVIEW-1","REVIEW_SCHEMA")
        p.need(review["meeting_sha256"]==p.digest(p.canon(meeting)),"MEETING_HASH")
        res=engine.run(meeting,"action-handoff")
        p.need(res["state"].startswith("DRAFT_") and review["handoff_sha256"]==p.digest(p.canon(res)),"HANDOFF_HASH")
        p.need(p.run(base,"tracker")["state"].startswith("DRAFT_"),"BASE_INVALID")
        doc=copy.deepcopy(base);d=doc["data"];eligible={a["id"]:a for a in res["view"]["review_ready"]};held=res["view"]["held"]
        selected=set();add=[];source_ids=set();waiting=[]
        for r in p.listof(review["rows"]):
            p.keys(r,("annotation_id","task_id","review_confirmed","due_date","due_time"),("annotation_id","task_id","review_confirmed","due_date","due_time"))
            aid=p.ident(r["annotation_id"]);tid=p.ident(r["task_id"]);p.need(aid not in selected,"DUPLICATE_REVIEW");selected.add(aid)
            p.need(type(r["review_confirmed"]) is bool,"REVIEW_TYPE")
            p.need(aid in eligible or aid in {x["id"] for x in held},"UNKNOWN_ANNOTATION")
            if not r["review_confirmed"]:
                waiting.append(aid);continue
            p.need(aid in eligible,"NOT_REVIEW_READY")
            a=eligible[aid];due=r["due_date"];tm=r["due_time"]
            # Preserve due text; only explicit normalized values matching source accepted.
            p.day(due);p.need(tm is not None or not re.search(r"\b\d{2}:\d{2}\b",a["due_text"]),"DUE_TIME_REQUIRED")
            source_ids.add(res["packet"]["segments"][a["ref"]]["source_id"])
            add.append(dict(id=tid,origin="SK06",origin_id=res["meeting_id"]+"-"+aid,confirmed=True,title=a["quote"],owner=a["owner"],
                       due_date=due,due_time=tm,due_text=a["due_text"],condition_text=a["condition_text"],status="unknown",
                       evidence={k:a[k] for k in ("ref","source_sha256","quote")}))
        # Only copy needed source originals, unchanged and with stable source IDs.
        existing={s["id"] for s in d["source_packet"]};p.need(not existing&source_ids,"SOURCE_ID_COLLISION")
        d["source_packet"]+= [copy.deepcopy(s) for s in meeting["data"]["source_packet"] if s["id"] in source_ids]
        d["confirmed_tasks"]+=add
        candidate=p.run(doc,"tracker");p.need(candidate["state"].startswith("DRAFT_"),"IMPORTED_CONTRACT")
        waiting=sorted(set(waiting)| (set(eligible)-{x["origin_id"].removeprefix(res["meeting_id"]+"-") for x in add}) | {x["id"] for x in held})
        return dict(state="DRAFT_REVIEW",draft_only=True,human_review_required=True,dispatch=False,imported_ids=[x["id"] for x in add],
                    wait_review=waiting,review_attestation_sha256=p.digest(p.canon(review)),handoff_sha256=review["handoff_sha256"],input=doc)
    except (p.ContractError,ValueError,KeyError,TypeError,UnicodeError) as e:
        return p.result("CLARIFY",code=str(e) if isinstance(e,p.ContractError) else "IMPORT_INVALID")
def main():
    ap=argparse.ArgumentParser();ap.add_argument("--confirm-synthetic",action="store_true")
    ap.add_argument("--meeting",required=True);ap.add_argument("--base",required=True);ap.add_argument("--review",required=True);ap.add_argument("--out",required=True)
    a=ap.parse_args()
    if not a.confirm_synthetic:print(p.stop()["state"]);return 2
    try:
        m,b,r=(p.read_json(x) for x in (a.meeting,a.base,a.review))
        if not all(p.gate(x) for x in (m,b,r)):print("STOP");return 2
        out=handoff(m,b,r,load_engine(SK06))
        if "input" not in out:print(out["state"]);return 2
        dest=Path(a.out);dest.mkdir(parents=True,exist_ok=False)
        (dest/"plan.json").write_bytes(p.json_bytes(out["input"]))
        (dest/"import-review.json").write_bytes(p.json_bytes({k:v for k,v in out.items() if k!="input"}))
        print("DRAFT_REVIEW");return 0
    except (OSError,ValueError,TypeError,UnicodeError):print("CLARIFY: IMPORT_INPUT");return 2
ENGINE_SHA="be140ebaf82ec8185dd0ad845aa995e9e29a2c7a1730252d3d8ba7fb1c30da34"
if __name__=="__main__":sys.exit(main())
