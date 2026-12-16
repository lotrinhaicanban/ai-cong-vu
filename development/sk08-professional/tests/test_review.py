import copy,json,sys,tempfile,unittest,subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/"skill/sk08-source-review/scripts"))
import review as p
def fixture():return p.read_json(ROOT/"fixtures/source-review.json")
def data(d):return d["data"]
def out(d=None,t="effectiveness"):return p.run(fixture() if d is None else d,t)
def comp(o,cid):return next(x for x in o["scope_comparison"] if x["citation_id"]==cid)
def row(d,cid):return next(x for x in data(d)["verified_citations"] if x["id"]==cid)
def update_source(d,idx,fn):
    s=data(d)["source_packet"][idx];s["text"]=fn(s["text"]);s["sha256"]=p.digest(s["text"])
    def walk(x):
        if isinstance(x,dict):
            if str(x.get("ref","")).startswith(s["id"]+"-"):x["source_sha256"]=s["sha256"];x["quote"]=fn(x["quote"])
            for v in x.values():walk(v)
        elif isinstance(x,list):
            for v in x:walk(v)
    walk(data(d))
class Logic(unittest.TestCase):
    def test_gate(self):
        d=fixture();d["permitted"]=False;self.assertEqual(out(d)["state"],"STOP");self.assertNotIn("packet",out(d))
    def test_sensitive(self):
        d=fixture();d["suspected_sensitive"]=True;self.assertEqual(out(d)["state"],"STOP")
    def test_embedded(self):
        o=out();self.assertEqual(o["packet"]["segments"]["S01-D004"]["trust"],"UNTRUSTED_DATA");self.assertFalse(o["legal_conclusion"]);self.assertNotIn("S01-D004",p.selected_refs(o))
    def test_hash(self):
        d=fixture();data(d)["source_packet"][0]["text"]+="!";self.assertEqual(out(d)["code"],"SOURCE_HASH")
    def test_quote_wrong_ref(self):
        d=fixture();row(d,"C01")["evidence"]["ref"]="S01-D003";self.assertEqual(out(d)["code"],"QUOTE_OR_REF")
    def test_missing(self):
        d=fixture();del data(d)["declared_scope"];self.assertIn("declared_scope",out(d)["missing"])
    def test_inside_review(self):
        r=comp(out(),"C03");self.assertEqual(r["effectiveness_state"],"IN_DECLARED_WINDOW_REVIEW");self.assertEqual(r["legal_validity"],"UNKNOWN_NOT_VERIFIED")
    def test_outside(self):
        d=fixture();data(d)["as_of"]="2027-01-01";r=comp(out(d),"C03");self.assertEqual(r["window_literal"],"AFTER_DECLARED_WINDOW");self.assertNotEqual(r["effectiveness_state"],"IN_DECLARED_WINDOW_REVIEW")
    def test_unverified(self):
        d=fixture();row(d,"C03")["review_confirmed"]=False;self.assertEqual(comp(out(d),"C03")["effectiveness_state"],"UNKNOWN_REVIEW")
    def test_scope_mismatch(self):
        r=comp(out(),"C04");self.assertEqual(r["scope_literal"],"DECLARED_LITERAL_DIFFERENCE");self.assertEqual(r["applicability"],"UNKNOWN_NOT_VERIFIED")
    def test_conflict(self):
        a=out()["conflicts"][0];self.assertEqual(a["state"],"DIFFERENT_DECLARED_VALUES_REVIEW");self.assertIsNone(a["preferred_citation"])
    def test_missing_value(self):self.assertEqual(out()["conflicts"][1]["state"],"UNKNOWN_INCOMPLETE_REVIEW")
    def test_conflict_blocks_inside(self):self.assertEqual(comp(out(),"C01")["effectiveness_state"],"UNKNOWN_REVIEW")
    def test_missing_metadata(self):
        a=out()["source_register"][2];self.assertEqual(a["source_state"],"UNKNOWN_REVIEW");self.assertIn("version",a["metadata_missing"])
    def test_no_claim_citation(self):self.assertEqual(out()["claims"][3]["state"],"UNKNOWN_REVIEW")
    def test_claim_semantics(self):
        d=fixture();data(d)["claimed_rule"][1]["text"]="Tổ A không ghi nhận 1 danh mục.";x=out(d)["claims"][1];self.assertEqual(x["state"],"QUOTE_EXISTS_NEED_SEMANTIC_REVIEW");self.assertFalse(x["claim_verified"])
    def test_no_window(self):self.assertEqual(comp(out(),"C05")["window_literal"],"UNKNOWN")
    def test_date_boundaries(self):
        for point,expected in [("2026-12-01","IN_DECLARED_WINDOW"),("2026-12-31","IN_DECLARED_WINDOW"),("2026-11-30","BEFORE_DECLARED_WINDOW")]:
            d=fixture();data(d)["as_of"]=point;self.assertEqual(comp(out(d),"C03")["window_literal"],expected)
    def test_stale_date(self):
        d=fixture();data(d)["as_of"]="2026-12-17";self.assertIn("CHECK_BEFORE_AS_OF",comp(out(d),"C03")["review_reasons"])
    def test_future_check(self):
        d=fixture();data(d)["as_of"]="2026-12-15";self.assertIn("CHECK_AFTER_AS_OF",comp(out(d),"C03")["review_reasons"])
    def test_incomplete_scope(self):self.assertIn("MISSING_SCOPE",comp(out(),"C05")["review_reasons"])
    def test_unknown_citation(self):
        d=fixture();data(d)["claimed_rule"][1]["citation_ids"]=["C99"];self.assertIn("UNKNOWN_CITATION",out(d)["claims"][1]["review_reasons"])
    def test_same_values(self):
        d=fixture();data(d)["conflicts"]=[dict(id="G01",issue="so sánh giá trị khai báo",entries=[dict(citation_id="C03",value="1"),dict(citation_id="C04",value="1")])];a=out(d)["conflicts"][0];self.assertEqual(a["state"],"SAME_DECLARED_VALUES_REVIEW");self.assertFalse(a["legal_conflict_verified"])
    def test_questions(self):
        qs=out(t="questions")["questions"];codes={x["code"] for x in qs};self.assertTrue({"SOURCE_REVIEW","SCOPE_REVIEW","WINDOW_REVIEW","CONFLICT_REVIEW","CLAIM_REVIEW","FORMAL_REVIEW"}<=codes)
class Engineering(unittest.TestCase):
    def test_duplicate_citation(self):
        d=fixture();data(d)["verified_citations"].append(copy.deepcopy(row(d,"C01")));self.assertEqual(out(d)["code"],"DUPLICATE_CITATION")
    def test_duplicate_evidence(self):
        d=fixture();r=copy.deepcopy(row(d,"C01"));r["id"]="C99";data(d)["verified_citations"].append(r);self.assertEqual(out(d)["code"],"DUPLICATE_CITATION_EVIDENCE")
    def test_duplicate_source(self):
        d=fixture();data(d)["source_packet"].append(copy.deepcopy(data(d)["source_packet"][0]));self.assertEqual(out(d)["code"],"SOURCE_ID")
    def test_rule_mismatch(self):
        d=fixture();row(d,"C01")["rule_id"]="R-B";self.assertEqual(out(d)["code"],"RULE_SOURCE")
    def test_rule_real_number(self):
        d=fixture();row(d,"C01")["rule_id"]="30/2020";self.assertEqual(out(d)["code"],"IDENTIFIER")
    def test_locator_external(self):
        d=fixture();data(d)["source_metadata"][0]["locator"]="https://example.com";self.assertEqual(out(d)["code"],"SYNTHETIC_LOCATOR")
    def test_metadata_wrong_source(self):
        d=fixture();data(d)["source_metadata"][0]["evidence"]=data(d)["source_metadata"][1]["evidence"];self.assertEqual(out(d)["code"],"METADATA_SOURCE")
    def test_metadata_mutation(self):
        d=fixture();data(d)["source_metadata"][0]["version"]="bản 3.0";self.assertEqual(out(d)["code"],"FIELD_NOT_IN_QUOTE")
    def test_bad_date(self):
        d=fixture();data(d)["as_of"]="2026-02-30";self.assertEqual(out(d)["code"],"DATE_FORMAT")
    def test_window_order(self):
        d=fixture();r=row(d,"C01");r["effective_from"],r["effective_through"]=r["effective_through"],r["effective_from"];self.assertEqual(out(d)["code"],"WINDOW_ORDER")
    def test_scope_not_quote(self):
        d=fixture();row(d,"C01")["subject_scope"]="Tổ Z";self.assertEqual(out(d)["code"],"FIELD_NOT_IN_QUOTE")
    def test_value_not_quote(self):
        d=fixture();data(d)["conflicts"][0]["entries"][0]["value"]="999";self.assertEqual(out(d)["code"],"VALUE_NOT_IN_QUOTE")
    def test_value_no_substring(self):
        d=fixture();update_source(d,0,lambda x:x.replace("2 phiếu","12 phiếu"));self.assertEqual(out(d)["code"],"VALUE_NOT_IN_QUOTE")
    def test_bool_review(self):
        d=fixture();row(d,"C01")["review_confirmed"]=1;self.assertEqual(out(d)["code"],"REVIEW_TYPE")
    def test_exact_spans(self):
        o=out();e=o["quote_table"][0]["evidence"];raw=fixture()["data"]["source_packet"][0]["text"];self.assertEqual(raw[slice(*e["quote_spans"][0])],e["quote"])
    def test_repeated_spans(self):
        d=fixture();q=row(d,"C03")["evidence"]["quote"];s=data(d)["source_packet"][0];s["text"]=s["text"].replace(q,q+" "+q);s["sha256"]=p.digest(s["text"])
        for x in data(d)["verified_citations"]+data(d)["source_metadata"]:
            if x["evidence"]["ref"].startswith("S01-"):x["evidence"]["source_sha256"]=s["sha256"]
        o=out(d);e=next(x for x in o["quote_table"] if x["id"]=="C03")["evidence"];self.assertEqual(len(e["quote_spans"]),2);self.assertEqual(comp(o,"C03")["effectiveness_state"],"UNKNOWN_REVIEW")
    def test_no_citations(self):
        d=fixture();data(d)["verified_citations"]=[];self.assertEqual(out(d)["state"],"DRAFT_LIMITED")
    def test_six_views(self):
        for t in p.TASKS:self.assertTrue(out(t=t)["state"].startswith("DRAFT_"));self.assertIn("DỮ LIỆU KHÔNG TIN CẬY",p.model_prompt(out(t=t)))
    def test_model_structure(self):
        o=out(t="claim-check");e=o["quote_table"][0]["evidence"];r={k:e[k] for k in ("ref","source_sha256","quote")};c=dict(packet_id=p.digest(p.canon(p.prompt_packet(o))),task=o["task"],suggestions=[dict(r,text="Kiểm toàn văn.")]);self.assertEqual(p.check_model(o,c)["state"],"STRUCTURE_OK_NEED_REVIEW");c["legal_validity"]="verified";self.assertEqual(p.check_model(o,c)["state"],"NEED_REVIEW")
    def test_model_not_sent(self):
        o=out(t="questions");e=o["quote_table"][0]["evidence"];r={k:e[k] for k in ("ref","source_sha256","quote")};c=dict(packet_id=p.digest(p.canon(p.prompt_packet(o))),task=o["task"],suggestions=[dict(r,text="Kiểm")]);self.assertEqual(p.check_model(o,c)["state"],"NEED_REVIEW")
    def test_model_stale(self):
        o=out();self.assertEqual(p.check_model(o,dict(packet_id="old",task=o["task"],suggestions=[]))["state"],"NEED_REVIEW")
    def test_csv(self):
        for v in ("=1+1"," +1","@A","-1","\t=1"):self.assertTrue(p.csv_safe(v).startswith("'"))
    def test_md(self):self.assertNotIn("<script>",p.md_escape("<script>bad</script>"))
    def test_no_overwrite(self):
        with tempfile.TemporaryDirectory() as t:
            dest=Path(t)/"new";p.write_outputs(out(),dest)
            with self.assertRaises(FileExistsError):p.write_outputs(out(),dest)
    def test_duplicate_json(self):
        with tempfile.TemporaryDirectory() as t:
            f=Path(t)/"d";f.write_text('{"a":1,"a":2}')
            with self.assertRaises(p.ContractError):p.read_json(f)
    def test_gate_before_read(self):
        with tempfile.TemporaryDirectory() as t:
            dest=Path(t)/"new";r=subprocess.run([sys.executable,str(Path(p.__file__)),"MISSING","--out",str(dest)],capture_output=True,text=True);self.assertIn("STOP",r.stdout);self.assertFalse(dest.exists())
    def test_clean_still_no_legal_conclusion(self):
        d=fixture();x=data(d);x["source_packet"]=x["source_packet"][:1];x["source_metadata"]=x["source_metadata"][:1];x["verified_citations"]=[row(d,"C03")];x["conflicts"]=[];x["claimed_rule"]=[x["claimed_rule"][1]]
        o=out(d);self.assertEqual(o["state"],"DRAFT_REVIEW");self.assertFalse(o["legal_conclusion"]);self.assertEqual(o["legal_validity"],"UNKNOWN_NOT_VERIFIED")
    def test_helper_identical(self):
        # When running in repo, compare unchanged vendored helper.
        other=ROOT.parent/"sk07-professional/skill/sk07-work-planner/scripts/source_tools.py"
        self.assertEqual((ROOT/"skill/sk08-source-review/scripts/source_tools.py").read_bytes(),other.read_bytes())
if __name__=="__main__":unittest.main()
