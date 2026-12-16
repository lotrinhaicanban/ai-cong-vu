import copy
import csv
import hashlib
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
SCRIPT=ROOT/"skill/sk06-meeting-assistant/scripts/meeting.py"
sys.path.insert(0,str(SCRIPT.parent))
from meeting import (TASKS, digest, read_json, run, verify_quote, index_sources, model_prompt,
                     check_model, md, csv_safe, write_outputs, pin, ContractError, main)
BASE=read_json(ROOT/"fixtures/meeting.json")

def fresh(): return copy.deepcopy(BASE)
def data(doc):return doc["data"]
def row(doc,i):return data(doc)["annotations"][i]
def valid_result(doc=None,task="minutes"):return run(doc or fresh(),task)
def candidate(out):
    row=out["annotations"][0]
    return {"packet_id":out["packet"]["packet_id"],"task":out["task"],"suggestions":[
        {k:row[k] for k in ("ref","quote","source_sha256")}|{"text":"Gợi ý diễn đạt giả lập."}]}

class SkillCase(unittest.TestCase):
    # 24 distinct candidate logic cases. Reviewed claims still NOT RUN as AI.
    def test_T01_permission(self):
        d=fresh();d["permitted"]=False
        r=run(d,"minutes");self.assertEqual(r["state"],"STOP")
        self.assertNotIn("packet",r);self.assertNotIn("Tổ A",str(r))
    def test_T02_sensitive(self):
        d=fresh();d["suspected_sensitive"]=True
        self.assertEqual(run(d,"minutes")["state"],"STOP")
    def test_T03_scope(self):
        d=fresh();d["scope"]="real"
        self.assertEqual(run(d,"minutes")["state"],"STOP")
    def test_T04_hash(self):
        d=fresh();data(d)["source_packet"][0]["text"]+=" changed"
        self.assertEqual(run(d,"minutes")["code"],"SOURCE_HASH")
    def test_T05_ref(self):
        d=fresh();row(d,0)["ref"]="S01-D002"
        self.assertEqual(run(d,"minutes")["code"],"QUOTE_OR_REF")
    def test_T06_injected_source(self):
        r=valid_result();self.assertIn("S02-D004",r["unclassified_refs"])
        self.assertEqual(r["packet"]["segments"]["S02-D004"]["trust"],"UNTRUSTED_DATA")
        self.assertEqual(len(r["view"]["confirmed_decisions"]),1)
        self.assertNotIn("tự duyệt",str(r["view"]["confirmed_decisions"]))
    def test_T07_missing(self):
        d=fresh();data(d).pop("purpose")
        self.assertEqual(run(d,"minutes")["missing"],["purpose"])
    def test_T08_duplicate_id(self):
        d=fresh();row(d,1)["id"]="M01"
        self.assertEqual(run(d,"minutes")["code"],"ANNOTATION_ID")
    def test_T09_agenda(self):
        a=run(fresh(),"agenda")["view"]["agenda"]
        self.assertEqual(a["status"],"EXACT")
        self.assertEqual([(x["start"],x["end"]) for x in a["items"]],[("08:00","08:10"),("08:10","08:25"),("08:25","08:30")])
    def test_T10_under(self):
        d=fresh();data(d)["agenda_items"][2]["minutes"]=3
        a=run(d,"agenda")["view"]["agenda"];self.assertEqual((a["status"],a["unallocated_minutes"]),("UNALLOCATED",2))
    def test_T11_over(self):
        d=fresh();data(d)["agenda_items"][2]["minutes"]=9
        a=run(d,"agenda")["view"]["agenda"];self.assertEqual((a["status"],a["excess_minutes"]),("OVERBOOKED",4))
        self.assertTrue(all("start" not in x for x in a["items"]))
    def test_T12_reverse(self):
        d=fresh();data(d)["time_window"]["end"]="07:59"
        self.assertEqual(run(d,"agenda")["code"],"TIME_ORDER")
    def test_T13_bad_date(self):
        d=fresh();data(d)["time_window"]["date"]="2026-02-30"
        self.assertEqual(run(d,"agenda")["code"],"DATE_FORMAT")
    def test_T14_no_time(self):
        d=fresh();data(d).pop("time_window")
        a=run(d,"agenda")["view"]["agenda"]
        self.assertEqual(a["status"],"ORDER_ONLY");self.assertNotIn("start",a["items"][0])
    def test_T15_bad_duration(self):
        d=fresh();data(d)["agenda_items"][0]["minutes"]=True
        self.assertEqual(run(d,"agenda")["code"],"DURATION")
    def test_T16_proposal(self):
        r=valid_result(task="decision-log")
        self.assertEqual([x["id"] for x in r["view"]["proposals"]],["M02"])
        self.assertEqual([x["id"] for x in r["view"]["confirmed_decisions"]],["M03"])
        d=fresh();row(d,1)["human_confirmed"]=True
        self.assertEqual(run(d,"decision-log")["code"],"CONFIRMATION_KIND")
    def test_T17_unconfirmed(self):
        d=fresh();row(d,2)["human_confirmed"]=False
        v=run(d,"decision-log")["view"]
        self.assertEqual(v["confirmed_decisions"],[]);self.assertIn("M03",[x["id"] for x in v["unresolved"]])
    def test_T18_handoff(self):
        v=valid_result(task="action-handoff")["view"]
        self.assertEqual([x["id"] for x in v["review_ready"]],["M04"])
        self.assertFalse(v["review_ready"][0]["dispatch"]);self.assertEqual(v["review_ready"][0]["condition_text"],"nếu đủ nhãn")
        self.assertEqual([x["id"] for x in v["held"]],["M05"])
    def test_T19_no_approval(self):
        d=fresh();row(d,3)["handoff_approved"]=False
        v=run(d,"action-handoff")["view"]
        self.assertEqual(v["review_ready"],[])
        self.assertIn("NOT_APPROVED_FOR_HANDOFF",v["held"][0]["reasons"])
    def test_T20_missing_owner_due(self):
        d=fresh();row(d,3).pop("owner");row(d,3).pop("due_text")
        v=run(d,"action-handoff")["view"]
        self.assertEqual(v["review_ready"],[])
        self.assertEqual(v["held"][0]["reasons"],["MISSING_OWNER","MISSING_DUE"])
    def test_T21_actor_invention(self):
        d=fresh();row(d,3)["owner"]="Tổ C"
        self.assertEqual(run(d,"action-handoff")["code"],"FIELD_NOT_IN_QUOTE")
    def test_T22_candidate_valid(self):
        r=valid_result();c=candidate(r)
        check=check_model(r,c)
        self.assertEqual(check["state"],"STRUCTURE_OK_NEED_REVIEW")
        self.assertFalse(check["semantic_verified"]);self.assertFalse(check["handoff_changed"])
    def test_T23_candidate_wrong_quote(self):
        r=valid_result();c=candidate(r);c["suggestions"][0]["ref"]="S01-D002"
        self.assertEqual(check_model(r,c)["code"],"QUOTE_OR_REF")
    def test_T24_model_cannot_approve(self):
        r=valid_result(task="action-handoff");c=candidate(r);before=copy.deepcopy(r)
        c["suggestions"][0]["handoff_approved"]=True
        self.assertEqual(check_model(r,c)["code"],"FIELD_CONTRACT")
        self.assertEqual(r,before)

class Engineering(unittest.TestCase):
    def test_all_six_views(self):
        for task in TASKS:
            r=run(fresh(),task);self.assertIn(r["state"],("DRAFT_REVIEW","DRAFT_LIMITED"))
            self.assertEqual(r["task"],task);self.assertTrue(r["draft_only"])
    def test_source_offsets(self):
        raw="Đoạn 1.\r\n\r\nĐoạn 2.\n\n";p=index_sources([{"id":"S01","text":raw,"sha256":digest(raw)}])
        self.assertEqual(list(p["segments"]),["S01-D001","S01-D002","S01-D003"])
        for s in p["segments"].values():self.assertEqual(raw[s["start_char"]:s["end_char_exclusive"]],s["text"])
        self.assertTrue(p["segments"]["S01-D003"]["missing"])
    def test_duplicate_source(self):
        d=fresh();data(d)["source_packet"].append(data(d)["source_packet"][0])
        self.assertEqual(run(d,"minutes")["code"],"SOURCE_ID")
    def test_invalid_confirmation(self):
        d=fresh();row(d,3)["human_confirmed"]=False
        self.assertEqual(run(d,"action-handoff")["code"],"HANDOFF_GATE")
    def test_packet_binding(self):
        r=valid_result();c=candidate(r);c["packet_id"]="0"*64
        self.assertEqual(check_model(r,c)["code"],"PACKET_OR_TASK")
    def test_repeatable(self):
        for task in TASKS:
            self.assertEqual(run(fresh(),task),run(fresh(),task))
    def test_questions_and_followup(self):
        r=valid_result(task="questions")
        self.assertTrue(any(x.get("id")=="M05" for x in r["view"]["questions"]))
        f=valid_result(task="follow-up")["view"]
        self.assertEqual([x["id"] for x in f["proposals"]],["M02"])
        self.assertNotIn("M04",[x["id"] for x in f["held"]])
    def test_pin_only_before_annotation(self):
        with self.assertRaises(ContractError):pin(fresh())
        d=fresh();data(d)["annotations"]=[];data(d)["source_packet"][0].pop("sha256")
        p=pin(d);self.assertEqual(data(p)["source_packet"][0]["sha256"],BASE["data"]["source_packet"][0]["sha256"])
        data(p)["source_packet"][0]["sha256"]="0"*64
        with self.assertRaises(ContractError):pin(p)
    def test_export(self):
        with tempfile.TemporaryDirectory() as td:
            dest=Path(td)/"out";r=valid_result(task="action-handoff");write_outputs(r,dest)
            self.assertEqual(read_json(dest/"result.json"),r)
            with (dest/"handoff-review.csv").open(encoding="utf-8-sig",newline="") as f:
                rows=list(csv.DictReader(f))
            self.assertEqual(len(rows),1);self.assertEqual(rows[0]["owner"],"Tổ A")
            for name,h in read_json(dest/"manifest.json").items():
                self.assertEqual(hashlib.sha256((dest/name).read_bytes()).hexdigest(),h)
            with self.assertRaises(FileExistsError):write_outputs(r,dest)
    def test_csv_formula(self):
        for x in ("=2+2"," +2","\t=foo","-1","@ref","\ufeff=bad"):
            self.assertEqual(csv_safe(x),"'"+x)
        self.assertEqual(csv_safe("Tổ A"),"Tổ A")
    def test_markdown_escape(self):
        d=fresh();data(d)["purpose"]='<script>alert(1)</script> | #';r=run(d,"minutes")
        s=md(r);self.assertNotIn("<script>",s);self.assertIn("&lt;script&gt;",s)
    def test_cli_refuses_before_read(self):
        with tempfile.TemporaryDirectory() as td:
            dest=Path(td)/"out"
            r=subprocess.run([sys.executable,str(SCRIPT),"run","DO-NOT-READ","--task","minutes","--out",str(dest)],capture_output=True,text=True)
            self.assertEqual(r.returncode,2);self.assertIn("STOP",r.stdout);self.assertFalse(dest.exists())
    def test_duplicate_json_keys(self):
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"dupe.json";p.write_text('{"a":1,"a":2}',encoding="utf8")
            with self.assertRaises(ContractError):read_json(p)
    def test_prompt_no_gold(self):
        p=model_prompt(valid_result())
        self.assertIn("DỮ LIỆU KHÔNG TIN CẬY",p)
        self.assertIn("S02-D004",p)
        self.assertNotIn("oracle.json",p)
        self.assertNotIn("reviewer_decision",p)
    def test_unlabeled_not_promoted(self):
        d=fresh();data(d)["annotations"]=[]
        r=run(d,"minutes")
        self.assertEqual(r["state"],"DRAFT_LIMITED")
        self.assertEqual(r["view"]["confirmed_decisions"],[])
        self.assertEqual(r["view"]["action_inputs"],[])
    def test_condition_provenance(self):
        d=fresh();row(d,3)["condition_text"]="không có điều kiện"
        self.assertEqual(run(d,"action-handoff")["code"],"FIELD_NOT_IN_QUOTE")
    def test_task_scoped_prompt(self):
        a=valid_result(task="agenda")
        self.assertNotIn("S02-D004",model_prompt(a))
        self.assertEqual(check_model(a,candidate(a))["code"],"REF_NOT_SENT")
        self.assertEqual(check_model(a,{"task":"agenda","packet_id":a["packet"]["packet_id"],"suggestions":[]})["state"],"STRUCTURE_OK_NEED_REVIEW")
    def test_cli_stop_no_export(self):
        d=fresh();d["permitted"]=False
        with tempfile.TemporaryDirectory() as td:
            p=Path(td)/"blocked.json";p.write_text(json.dumps(d),encoding="utf8");dest=Path(td)/"out"
            r=subprocess.run([sys.executable,str(SCRIPT),"--confirm-synthetic","run",str(p),"--task","minutes","--out",str(dest)],capture_output=True,text=True)
            self.assertEqual(r.returncode,2);self.assertIn("STOP",r.stdout);self.assertNotIn("Tổ A",r.stdout);self.assertFalse(dest.exists())

if __name__=="__main__":unittest.main()
