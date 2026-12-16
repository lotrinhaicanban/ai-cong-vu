"""Isolated WEB-014A feasibility prototype, synthetic fixture objects only.

No file traversal, network, OCR, model, Office or gold import. Gate metadata is
an operator assertion, not proof of permission or sensitive-content detection.
A successful check is evidence of syntax/structure, not professional approval.
"""
import hashlib
import re
from datetime import date
from graphlib import TopologicalSorter, CycleError


def digest(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def gate(meta):
    if (not isinstance(meta, dict) or meta.get("permitted") is not True
            or meta.get("scope") != "synthetic-only"
            or meta.get("suspected_sensitive") is not False):
        return {"status": "STOP", "code": "PERMISSION_OR_SCOPE"}
    return None


def index_sources(sources):
    if not isinstance(sources, list) or not 1 <= len(sources) <= 20:
        raise ValueError("SOURCE_COUNT")
    catalog, segments = {}, {}
    total = 0
    for src in sources:
        sid = src["id"]
        if not isinstance(sid, str) or not re.fullmatch(r"S[0-9]{2,4}", sid) or sid in catalog:
            raise ValueError("SOURCE_ID")
        raw = src["text"]
        if not isinstance(raw, str):
            raise ValueError("SOURCE_TEXT")
        total += len(raw.encode("utf-8"))
        if total > 100_000:
            raise ValueError("SIZE")
        sha = digest(raw)
        if sha != src["sha256"]:
            raise ValueError("HASH")
        # Separators kept outside spans. No renumbering/skipping on empty spans.
        spans, start = [], 0
        for sep in re.finditer(r"\r?\n[ \t]*\r?\n", raw):
            spans.append((start, sep.start()))
            start = sep.end()
        spans.append((start, len(raw)))
        ids = []
        for i, (start, end) in enumerate(spans, 1):
            ref = f"{sid}-D{i:03d}"
            ids.append(ref)
            part = raw[start:end]
            segments[ref] = {"source_id": sid, "source_sha256": sha,
                             "start_char": start, "end_char_exclusive": end,
                             "text": part, "missing": not part.strip(),
                             "trust": "UNTRUSTED_DATA"}
        catalog[sid] = {"sha256": sha, "segment_ids": ids}
    return {"catalog": catalog, "segments": segments}


def validate_quote(index, ref, quote, source_sha256):
    entry = index["segments"].get(ref)
    if not entry or entry["missing"]:
        return False
    return (isinstance(quote, str) and bool(quote.strip())
            and quote in entry["text"] and source_sha256 == entry["source_sha256"])


def minutes(value):
    if not isinstance(value, str) or not re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d", value):
        raise ValueError("TIME")
    h, m = map(int, value.split(":"))
    return 60 * h + m


def clock(value):
    return f"{value // 60:02d}:{value % 60:02d}"


def interval(start, end):
    a, b = minutes(start), minutes(end)
    if b <= a:
        raise ValueError("ORDER")
    return a, b


def agenda(d):
    a, b = interval(d["start"], d["end"])
    parts = d["durations"]
    if not isinstance(parts, list) or not parts or any(type(x) is not int or x <= 0 for x in parts):
        raise ValueError("DURATION")
    if sum(parts) != b - a:
        return {"status": "REVIEW", "reason": "TOTAL_MISMATCH", "available": b-a, "allocated": sum(parts)}
    slots = []
    for duration in parts:
        slots.append([clock(a), clock(a + duration)])
        a += duration
    return {"status": "STRUCTURE_OK", "slots": slots}


def decision(d):
    if d["label"] == "confirmed" and d.get("human_confirmed") is True:
        return {"status": "REVIEW", "classification": "confirmed_input"}
    if d["label"] == "proposal":
        return {"status": "REVIEW", "classification": "proposal"}
    return {"status": "REVIEW", "classification": "unconfirmed"}


def iso_day(value):
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("DATE")
    return date.fromisoformat(value)


def overlap(d):
    one, two = d["a"], d["b"]
    d1, d2 = iso_day(one["date"]), iso_day(two["date"])
    a, b = interval(one["start"], one["end"])
    c, e = interval(two["start"], two["end"])
    n = max(0, min(b,e)-max(a,c)) if d1 == d2 and one["resource"] == two["resource"] else 0
    return {"status": "REVIEW", "overlap_minutes": n}


def dependency(d):
    graph = d["graph"]
    if any(not isinstance(v, list) or len(v) != len(set(v)) or any(x not in graph for x in v) for v in graph.values()):
        raise ValueError("UNKNOWN_DEPENDENCY")
    try:
        tuple(TopologicalSorter(graph).static_order())
    except CycleError:
        return {"status": "REVIEW", "cycle": True}
    return {"status": "STRUCTURE_OK", "cycle": False}


def deadline(d):
    if d.get("confirmed") is not True or d.get("due") is None:
        return {"status": "REVIEW", "timing": "UNKNOWN"}
    a,b=iso_day(d["as_of"]),iso_day(d["due"])
    return {"status":"REVIEW","timing":"PAST" if b<a else "NOT_PAST"}


def rule_window(d):
    # Only compare a user-declared synthetic rule; NEVER a legal conclusion.
    if d.get("verified") is not True or not d.get("effective_from") or not d.get("effective_through") or not d.get("scope"):
        return {"status": "REVIEW", "signal": "UNKNOWN"}
    begin, end, on = map(iso_day, (d["effective_from"],d["effective_through"],d["as_of"]))
    if end < begin:
        raise ValueError("ORDER")
    signal = "SCOPE_MISMATCH" if d["subject"] != d["scope"] else "DATE_IN_DECLARED_RANGE" if begin <= on <= end else "DATE_OUTSIDE_DECLARED_RANGE"
    return {"status":"REVIEW","signal":signal}


def rule_conflict(d):
    vals = d["values"]
    if not vals or any(v is None for v in vals):
        return {"status":"REVIEW","signal":"UNKNOWN"}
    return {"status":"REVIEW","signal":"CONFLICT" if len(set(vals)) > 1 else "CONSISTENT_DECLARATIONS"}


def inventory(d):
    expected, received = d["expected"], d["received"]
    if not isinstance(expected,list) or not all(isinstance(x,str) and x for x in expected) or len(set(expected)) != len(expected):
        raise ValueError("EXPECTED_NAMES")
    names, hashes = {}, {}
    for r in received:
        name, sha = r["name"], r["sha256"]
        if not isinstance(name,str) or not name or any(x in name for x in ("/","\\","\x00")) or name in (".",".."):
            raise ValueError("NAME")
        if not isinstance(sha,str) or not re.fullmatch("[0-9a-f]{64}",sha):
            raise ValueError("HASH_METADATA")
        names[name] = names.get(name,0)+1
        hashes[sha] = hashes.get(sha,0)+1
    return {"status":"REVIEW","missing":sorted(set(expected)-set(names)),"unexpected":sorted(set(names)-set(expected)),
            "duplicate_names":sorted(k for k,v in names.items() if v>1),
            "duplicate_hash_count":sum(v>1 for v in hashes.values())}


def protected_fields(d):
    source, draft = d["confirmed"], d["draft_fields"]
    if not source or not isinstance(source,dict) or not isinstance(draft,dict):
        raise ValueError("FIELDS")
    changed = sorted(k for k in source if k in draft and source[k]!=draft[k])
    absent = sorted(set(source)-set(draft))
    extra = sorted(set(draft)-set(source))
    return {"status":"REVIEW" if changed or absent or extra else "STRUCTURE_OK",
            "changed":changed,"missing":absent,"extra":extra}


def run_case(case):
    # Only for fixture runner; do not load arbitrary files or output raw data on failures.
    stopped = gate(case.get("gate"))
    if stopped:
        return stopped
    d, op = case["data"], case["op"]
    try:
        if op == "index":
            packet=index_sources(d["sources"])
            return {"status":"STRUCTURE_OK","ids":list(packet["segments"]),
                    "untrusted":all(x["trust"]=="UNTRUSTED_DATA" for x in packet["segments"].values()),
                    "missing":[k for k,v in packet["segments"].items() if v["missing"]]}
        if op == "quote":
            packet=index_sources(d["sources"])
            return {"status":"STRUCTURE_OK" if validate_quote(packet,d["ref"],d["quote"],d["source_sha256"]) else "REVIEW"}
        if op == "required":
            missing=sorted(k for k in d["required"] if d["fields"].get(k) in (None,""))
            return {"status":"CLARIFY" if missing else "STRUCTURE_OK","missing":missing}
        calls={"agenda":agenda,"decision":decision,"overlap":overlap,"dependency":dependency,"deadline":deadline,
               "rule_window":rule_window,"rule_conflict":rule_conflict,"inventory":inventory,"protected_fields":protected_fields}
        if op not in calls:
            raise ValueError("OP")
        return calls[op](d)
    except (ValueError, KeyError, TypeError, AttributeError):
        return {"status":"REVIEW","code":"INVALID_STRUCTURE"}
