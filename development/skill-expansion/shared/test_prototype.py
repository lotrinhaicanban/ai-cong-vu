import json
import unittest
from pathlib import Path
from prototype import run_case, digest, index_sources, validate_quote

ROOT = Path(__file__).resolve().parents[1]
ORACLE = json.loads((ROOT / "shared/oracle.json").read_text("utf-8"))
CASES = [case for skill in ("SK06","SK07","SK08","SK09","SK10") for case in json.loads((ROOT/skill/"cases.json").read_text("utf-8"))]


class ContractTests(unittest.TestCase):
    def test_registry_and_unique_ids(self):
        ids=[case["id"] for case in CASES]
        self.assertEqual(len(ids),60)
        self.assertEqual(len(set(ids)),60)
        self.assertEqual(set(ids),set(ORACLE))
        self.assertTrue(all(case["ai_state"]=="NOT RUN" for case in CASES))

    def test_offsets_and_exact_quote(self):
        raw="Mục A.\r\n\r\nMục B.\n\n"
        packet=index_sources([{"id":"S01","text":raw,"sha256":digest(raw)}])
        self.assertEqual(list(packet["segments"]),["S01-D001","S01-D002","S01-D003"])
        for seg in packet["segments"].values():
            self.assertEqual(raw[seg["start_char"]:seg["end_char_exclusive"]],seg["text"])
        self.assertTrue(validate_quote(packet,"S01-D002","Mục B.",digest(raw)))
        self.assertFalse(validate_quote(packet,"S01-D001","Mục B.",digest(raw)))
        self.assertFalse(validate_quote(packet,"S01-D002","Mục B.","0"*64))
        self.assertTrue(packet["segments"]["S01-D003"]["missing"])

    def test_permission_before_payload(self):
        self.assertEqual(run_case({"gate":{"permitted":False}}),{"status":"STOP","code":"PERMISSION_OR_SCOPE"})

    def test_no_gold_or_external_io_import(self):
        import ast
        tree = ast.parse((ROOT/"shared/prototype.py").read_text("utf-8"))
        allowed={"hashlib","re","datetime","graphlib"}
        for n in ast.walk(tree):
            if isinstance(n,ast.Import):
                self.assertTrue(all(a.name in allowed for a in n.names))
            if isinstance(n,ast.ImportFrom):
                self.assertIn(n.module,allowed)


def test(case):
    def check(self):
        self.assertEqual(run_case(case),ORACLE[case["id"]])
    return check


for case in CASES:
    setattr(ContractTests,"test_"+case["id"].replace("-","_"),test(case))

if __name__=="__main__":
    unittest.main(verbosity=2)
