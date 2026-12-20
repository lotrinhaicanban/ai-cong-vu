"""Re-run pinned Python engines; no AI/API, no saved raw results under repo."""
import json
import sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "development/professional-workspace/mvp"))
import runner
def main():
    dest = Path(sys.argv[1]).resolve()
    if dest.is_relative_to(ROOT):
        raise SystemExit("Golden output must be outside repository")
    reg = runner.registry()
    cases = [("SK06:minutes", {}), ("SK06:action-handoff", {}), ("SK10:clarify", {})]
    cases += [("SK07:tracker", {"data/as_of": day}) for day in [
        "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-18", "2026-12-23",
        "2026-12-24", "2000-02-29", "0001-01-01", "9999-12-31"]]
    cases += [("SK10:invite", {"data/confirmed_fields/date": d, "data/confirmed_fields/time": t, "data/confirmed_fields/room": r}) for d,t,r in [
        ("2026-12-18","08:00","P3"), ("2026-12-18","00:00","P1"), ("2026-12-18","23:59","P2"),
        ("2028-02-29","12:30","P4"), ("2000-02-29","09:01","P1"), ("1900-02-28","01:00","P2"),
        ("0001-01-01","00:00","P4"), ("9999-12-31","23:59","P3")]]
    cases += [(task, {"data/declared_transfer_date": day}) for task in ("SK09:compare","SK09:handover") for day in ("2026-12-16","2028-02-29","0001-01-01","9999-12-31")]
    cases += [("SK10:acknowledge", {"data/confirmed_fields/received": count, "data/confirmed_fields/date": day}) for count,day in [(2,"2026-12-16"),(0,"2028-02-29"),(1,"0001-01-01"),(1000,"9999-12-31"),(7,"2026-12-19")]]
    cases += [(task, {"data/as_of": day}) for task in ("SK08:source-list", "SK08:scope-check", "SK08:claim-check") for day in ("2026-11-30","2026-12-01","2026-12-16","2026-12-31","2027-01-01","0001-01-01","9999-12-31")]
    cases += [("SK09:inventory", {"data/declared_transfer_date": day}) for day in ("2026-12-16","2028-02-29","0001-01-01","9999-12-31")]
    cases += [("SK07:"+task, {"data/as_of": day})
              for task in ("week-plan","deadline-check","overlap","dependency","handoff-report")
              for day in ("2026-12-14","2026-12-19","2026-12-20","2026-12-21","2026-12-23","2000-02-29","0001-01-01","9999-12-31")]
    cases += [("SK06:agenda", {
        "data/time_window/date": day, "data/time_window/start": start, "data/time_window/end": end,
        **{f"data/agenda_items/{i}/minutes": n for i,n in enumerate(durations)}
    }) for day,start,end,durations in [
        ("2026-12-18","08:00","08:30",(10,15,5)),
        ("2026-12-18","08:00","08:35",(10,15,5)),
        ("2026-12-18","08:00","08:20",(10,15,5)),
        ("2028-02-29","23:56","23:59",(1,1,1)),
        ("2027-01-01","00:00","09:00",(180,180,180)),
        ("9999-12-31","00:00","00:01",(1,1,1)),
        ("0001-01-01","12:00","12:03",(1,1,1)),
    ]]
    cases += [(task,{}) for task in ("SK06:questions","SK06:decision-log","SK06:follow-up")]
    cases += [(task, {"data/as_of": day})
              for task in ("SK08:effectiveness","SK08:conflict","SK08:questions")
              for day in ("2026-11-30","2026-12-01","2026-12-16","2026-12-31","2027-01-01","2028-02-29","0001-01-01","9999-12-31")]
    cases += [(task, {"data/declared_transfer_date": day})
              for task in ("SK09:versions","SK09:toc","SK09:duplicate")
              for day in ("2026-12-16","2028-02-29","0001-01-01","9999-12-31")]
    cases += [("SK10:reschedule", {
        "data/confirmed_fields/date": day, "data/confirmed_fields/old_time": old,
        "data/confirmed_fields/new_time": new, "data/confirmed_fields/room": room,
    }) for day,old,new,room in [
        ("2026-12-18","08:00","10:00","P3"),
        ("2028-02-29","23:59","00:00","P4"),
        ("1900-02-28","09:00","08:30","P1"),
        ("2000-02-29","00:00","00:01","P2"),
        ("0001-01-01","08:00","23:59","P3"),
        ("9999-12-31","23:59","23:58","P4"),
        ("2026-12-18","09:00","12:30","P2"),
        ("2027-01-01","12:00","12:01","P1"),
    ]]
    cases += [(task,{}) for task in ("SK10:rewrite","SK10:faq")]
    out = []
    for i,(tid,fields) in enumerate(cases):
        q = runner.make_request(tid,reg,f"{i:032x}",fields)
        res = runner.execute(q,reg,ROOT)
        core = json.loads(next(a["text"] for a in res["artifacts"] if a["name"] == "result.json"))
        out.append(dict(task=tid,fields=fields,core=core,input_sha256=res["input_sha256"]))
    dest.write_text(json.dumps(out,ensure_ascii=False),encoding="utf-8")
    print(f"{len(out)} reference reruns")
if __name__ == "__main__":
    main()
