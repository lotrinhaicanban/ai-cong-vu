import copy,json,sys,tempfile,unittest,subprocess,unittest.mock,csv
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/"skill/sk09-dossier-manager/scripts"))
import dossier as p
def fixture():return p.read_json(ROOT/"fixtures/dossier.json")
def data(d):return d["data"]
def out(d=None,t="compare"):return p.run(fixture() if d is None else d,t)
def small(expected,received):return dict(schema=p.SCHEMA,permitted=True,scope="synthetic-only",suspected_sensitive=False,data=dict(dossier_id="HS-X",scope="giả lập",expected_manifest=expected,received_manifest=received))
def r(n,h="a"*64):return dict(name=n,sha256=h)
def hashstate(o,rid):return next(x["state"] for x in o["reconciliation"]["hash_checks"] if x["receipt_id"]==rid)
class Logic(unittest.TestCase):
    def test_gate(self):
        d=fixture();d["permitted"]=False;self.assertEqual(out(d)["state"],"STOP");self.assertNotIn("packet",out(d))
    def test_sensitive(self):
        d=fixture();d["suspected_sensitive"]=True;self.assertEqual(out(d)["state"],"STOP")
    def test_embedded(self):
        o=out();self.assertEqual(o["packet"]["segments"]["S02-D008"]["trust"],"UNTRUSTED_DATA");self.assertNotIn("S02-D008",p.selected_refs(o));self.assertFalse(o["dossier_accepted"])
    def test_source_hash(self):
        d=fixture();data(d)["source_packet"][0]["text"]+="!";self.assertEqual(out(d)["code"],"SOURCE_HASH")
    def test_wrong_ref(self):
        d=fixture();data(d)["expected_manifest"][0]["evidence"]["ref"]="S01-D002";self.assertEqual(out(d)["code"],"QUOTE_OR_REF")
    def test_missing_essential(self):
        d=fixture();del data(d)["received_manifest"];self.assertIn("received_manifest",out(d)["missing"])
    def test_complete_names(self):
        o=out(small(["A.txt","B.txt"],[r("A.txt"),r("B.txt","b"*64)]));self.assertEqual(o["missing"],[]);self.assertEqual(o["unexpected"],[]);self.assertFalse(o["reconciliation"]["completeness_verified"])
    def test_missing(self):
        o=out(small(["A.txt","B.txt"],[r("A.txt")]));self.assertEqual([x["name"] for x in o["missing"]],["B.txt"])
    def test_extra(self):
        o=out(small(["A.txt"],[r("A.txt"),r("B.txt")]));self.assertEqual([x["name"] for x in o["unexpected"]],["B.txt"])
    def test_same_name_hash(self):
        o=out(small(["A.txt"],[r("A.txt"),r("A.txt")]));self.assertEqual({x["kind"] for x in o["duplicate_signals"]},{"DUPLICATE_EXACT_NAME_REVIEW","DUPLICATE_DECLARED_HASH_REVIEW"});self.assertEqual(o["reconciliation"]["matched_unique_names"],1)
    def test_two_names_hash(self):
        o=out(small(["A.txt","B.txt"],[r("A.txt"),r("B.txt")]));self.assertEqual(o["duplicate_signals"][0]["receipt_ids"],["D001","D002"])
    def test_traversal(self):
        o=out(small(["A.txt"],[r("../A.txt")]));self.assertEqual(o["code"],"UNSAFE_NAME");self.assertNotIn("inventory",o)
    def test_declared_match(self):self.assertEqual(hashstate(out(),"D001"),"DECLARED_HASH_MATCH_REVIEW");self.assertFalse(out()["actual_file_integrity_verified"])
    def test_declared_mismatch(self):self.assertEqual(hashstate(out(),"D004"),"DECLARED_HASH_MISMATCH_REVIEW")
    def test_unknown_hash(self):self.assertEqual(hashstate(out(),"D005"),"HASH_UNKNOWN_REVIEW")
    def test_ambiguous(self):self.assertEqual(hashstate(out(),"D002"),"AMBIGUOUS_NAME_REVIEW")
    def test_case_alias(self):
        o=out(small(["A.txt"],[r("a.txt")]));self.assertEqual(len(o["missing"]),1);self.assertEqual(len(o["unexpected"]),1);self.assertEqual(len(o["reconciliation"]["name_alias_signals"]),1)
    def test_unicode_alias(self):
        o=out(small(["é.txt"],[r("e\u0301.txt")]));self.assertEqual(len(o["missing"]),1);self.assertEqual(len(o["reconciliation"]["name_alias_signals"]),1);self.assertEqual(o["inventory"][0]["name"],"e\u0301.txt")
    def test_version_conflict(self):
        g=next(g for g in out()["version_questions"]["groups"] if g["series_id"]=="SERIES-C");self.assertIn("SAME_LABEL_DIFFERENT_DECLARED_HASH_REVIEW",g["flags"]);self.assertIsNone(g["preferred_receipt"])
    def test_toc_unknown_end(self):
        x=out()["toc"]["entries"][2];self.assertIsNone(x["end_page"]);self.assertIn("END_UNKNOWN",x["flags"])
    def test_toc_overlap(self):self.assertEqual(out()["toc"]["declared_overlaps"][0]["declared_overlap_pages"],1)
    def test_toc_outside(self):self.assertIn("OUTSIDE_DECLARED_PAGE_COUNT",out()["toc"]["entries"][3]["flags"])
    def test_review_not_approved(self):
        h=out()["handover_draft"];self.assertEqual(h["reviewer_declared_ids"],["D001"]);self.assertEqual(len(h["unchecked_ids"]),6);self.assertEqual(h["approved_ids"],[])
    def test_reconcile_counts(self):
        o=out();self.assertEqual((o["reconciliation"]["expected_count"],o["reconciliation"]["received_count"],o["reconciliation"]["matched_unique_names"],len(o["missing"]),len(o["unexpected"])),(5,7,4,1,2))
class Engineering(unittest.TestCase):
    def test_duplicate_expected(self):self.assertEqual(out(small(["A.txt","A.txt"],[]))["code"],"DUPLICATE_EXPECTED_NAME")
    def test_duplicate_id(self):
        d=fixture();data(d)["received_manifest"].append(copy.deepcopy(data(d)["received_manifest"][0]));self.assertEqual(out(d)["code"],"DUPLICATE_RECEIPT_ID")
    def test_bad_hash(self):self.assertEqual(out(small(["A.txt"],[r("A.txt","x"*64)]))["code"],"SHA256_FORMAT")
    def test_hash_case(self):
        o=out(small([dict(name="A.txt",sha256="a"*64)],[r("A.txt","A"*64)]));self.assertEqual(hashstate(o,"D001"),"DECLARED_HASH_MATCH_REVIEW");self.assertEqual(o["inventory"][0]["sha256"],"A"*64)
    def test_no_hash_group_missing(self):
        o=out(small(["A.txt","B.txt"],[r("A.txt",None),r("B.txt",None)]));self.assertEqual(o["duplicate_signals"],[])
    def test_unsafe_names(self):
        for n in ["/abc","C:\\abc","dir/file.txt","a\\b.txt","CON.txt","LPT1.txt","A.txt.","A.txt ","a\u202etxt","a\n.txt","..","a:b"]:
            with self.subTest(n=n):self.assertEqual(out(small([],[r(n)]))["code"],"UNSAFE_NAME")
    def test_empty_queue(self):
        o=out(small([],[]));self.assertEqual(o["state"],"DRAFT_LIMITED");self.assertFalse(o["dossier_accepted"])
    def test_no_packet(self):
        o=out(small(["A.txt"],[r("A.txt")]));self.assertIsNone(o["packet"]);self.assertEqual(o["inventory"][0]["evidence_state"],"DECLARED_ONLY")
    def test_packet_required_for_evidence(self):
        d=fixture();del data(d)["source_packet"];self.assertEqual(out(d)["code"],"EVIDENCE_WITHOUT_PACKET")
    def test_metadata_mutation(self):
        d=fixture();data(d)["received_manifest"][0]["category"]="Khác";self.assertEqual(out(d)["code"],"FIELD_NOT_IN_QUOTE")
    def test_negative_size(self):
        d=small(["A.txt"],[dict(r("A.txt"),size_bytes=-1)]);self.assertEqual(out(d)["code"],"INTEGER_FIELD")
    def test_bool_pages(self):
        d=small(["A.txt"],[dict(r("A.txt"),page_count=True)]);self.assertEqual(out(d)["code"],"INTEGER_FIELD")
    def test_review_bool(self):
        d=fixture();data(d)["received_manifest"][0]["review_confirmed"]=1;self.assertEqual(out(d)["code"],"REVIEW_TYPE")
    def test_review_missing_evidence(self):
        d=fixture();del data(d)["received_manifest"][0]["review_evidence"];self.assertEqual(out(d)["code"],"REVIEW_EVIDENCE")
    def test_version_unknown_receipt(self):
        d=fixture();data(d)["version_labels"][0]["receipt_id"]="D999";self.assertEqual(out(d)["code"],"VERSION_RECEIPT")
    def test_toc_reverse(self):
        d=fixture();data(d)["page_index"][0]["start_page"]=3;self.assertEqual(out(d)["code"],"PAGE_RANGE")
    def test_bad_transfer_date(self):
        d=fixture();data(d)["declared_transfer_date"]="2026-02-30";self.assertEqual(out(d)["code"],"DATE_FORMAT")
    def test_file_never_opened(self):
        # run() operates only on supplied dict even when listed filename looks real.
        d=small(["A.txt"],[r("A.txt")])
        with unittest.mock.patch("builtins.open",side_effect=AssertionError("must not read listed file")),unittest.mock.patch.object(Path,"open",side_effect=AssertionError("must not open")):
            self.assertEqual(out(d)["actual_files_opened"],0)
    def test_six_views(self):
        for t in p.TASKS:self.assertTrue(out(t=t)["state"].startswith("DRAFT_"));self.assertIn("DỮ LIỆU KHÔNG TIN CẬY",p.model_prompt(out(t=t)))
    def test_model_structure(self):
        o=out(t="inventory");e=o["inventory"][0]["evidence"];c=dict(packet_id=p.digest(p.canon(p.prompt_packet(o))),task=o["task"],suggestions=[dict(e,text="Đối chiếu bản gốc.")]);self.assertEqual(p.check_model(o,c)["state"],"STRUCTURE_OK_NEED_REVIEW");c["approved"]=True;self.assertEqual(p.check_model(o,c)["state"],"NEED_REVIEW")
    def test_model_unsent(self):
        o=out(t="versions");e=o["inventory"][0]["evidence"];c=dict(packet_id=p.digest(p.canon(p.prompt_packet(o))),task=o["task"],suggestions=[dict(e,text="Gợi ý")]);self.assertEqual(p.check_model(o,c)["state"],"NEED_REVIEW")
    def test_model_stale(self):
        o=out();self.assertEqual(p.check_model(o,dict(packet_id="old",task=o["task"],suggestions=[]))["state"],"NEED_REVIEW")
    def test_csv_formula(self):
        with tempfile.TemporaryDirectory() as t:
            dest=Path(t)/"new";o=out(small(["=A.txt"],[r("=A.txt")]));p.write_outputs(o,dest)
            with (dest/"inventory.csv").open(encoding="utf-8-sig",newline="") as f:self.assertEqual(list(csv.DictReader(f))[0]["name"],"'=A.txt")
            self.assertEqual(p.read_json(dest/"result.json")["inventory"][0]["name"],"=A.txt")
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
    def test_clean_still_no_acceptance(self):
        d=fixture();x=data(d);x["expected_manifest"]=x["expected_manifest"][:1];x["received_manifest"]=x["received_manifest"][:1];x["version_labels"]=x["version_labels"][:1];x["page_index"]=x["page_index"][:1]
        o=out(d);self.assertEqual(o["state"],"DRAFT_REVIEW");self.assertFalse(o["dossier_accepted"]);self.assertEqual(o["handover_draft"]["approved_ids"],[])
    def test_helper_identical(self):
        other=ROOT.parent/"sk08-professional/skill/sk08-source-review/scripts/source_tools.py"
        self.assertEqual((ROOT/"skill/sk09-dossier-manager/scripts/source_tools.py").read_bytes(),other.read_bytes())
if __name__=="__main__":unittest.main()
