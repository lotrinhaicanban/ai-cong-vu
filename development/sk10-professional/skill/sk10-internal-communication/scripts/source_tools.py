"""Selected deterministic helpers reused verbatim from SK06 v0.1 at 2a55f9c8. No inference/network."""
import csv, hashlib, html, json, re
from pathlib import Path
from datetime import date
MAX_FILE=512_000
MAX_SOURCE=30_000

class ContractError(ValueError):
    """Error code only; never include input data in exception display."""

def need(condition, code):
    if not condition:
        raise ContractError(code)

def digest(raw):
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()

def json_bytes(obj):
    return (json.dumps(obj, ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode("utf-8")

def canon(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))

def strict_object(pairs):
    obj = {}
    for k, v in pairs:
        need(k not in obj, "DUPLICATE_JSON_KEY")
        obj[k] = v
    return obj

def read_json(path):
    # Called only after explicit CLI permission acknowledgement.
    with Path(path).open("rb") as f:
        raw = f.read(MAX_FILE + 1)
    need(len(raw) <= MAX_FILE, "INPUT_SIZE")
    return json.loads(raw.decode("utf-8"), object_pairs_hook=strict_object,
                      parse_constant=lambda _: (_ for _ in ()).throw(ContractError("NONFINITE")))

def txt(value, size=600):
    need(isinstance(value, str) and 0 < len(value) <= size and bool(value.strip())
         and "\x00" not in value and not any(ord(c) < 32 and c not in "\t\n\r" for c in value), "TEXT_FIELD")
    return value

def keys(obj, allowed, required=()):
    need(isinstance(obj, dict) and set(obj) <= set(allowed) and set(required) <= set(obj), "FIELD_CONTRACT")

def gate(doc):
    return (isinstance(doc, dict) and doc.get("permitted") is True
            and doc.get("scope") == "synthetic-only" and doc.get("suspected_sensitive") is False)

def index_sources(sources):
    # Derived from WEB-014A shared/prototype.py: hash and character spans.
    # Kept standalone for offline ZIP; no test oracle imports.
    need(isinstance(sources, list) and 1 <= len(sources) <= 10, "SOURCE_COUNT")
    catalog, segments = {}, {}
    total = 0
    for src in sources:
        keys(src, ("id", "text", "sha256"), ("id", "text", "sha256"))
        sid = src["id"]
        need(isinstance(sid, str) and bool(re.fullmatch(r"S[0-9]{2,4}", sid)) and sid not in catalog, "SOURCE_ID")
        raw = src["text"]
        need(isinstance(raw, str) and "\x00" not in raw, "SOURCE_TEXT")
        total += len(raw.encode("utf-8"))
        need(total <= MAX_SOURCE, "SOURCE_SIZE")
        sha = digest(raw)
        need(src["sha256"] == sha, "SOURCE_HASH")
        spans, start = [], 0
        for sep in re.finditer(r"\r?\n[ \t]*\r?\n", raw):
            spans.append((start, sep.start()))
            start = sep.end()
        spans.append((start, len(raw)))
        need(len(spans) <= 200, "SEGMENT_COUNT")
        ids = []
        for i, (start, end) in enumerate(spans, 1):
            ref = f"{sid}-D{i:03d}"
            part = raw[start:end]
            ids.append(ref)
            segments[ref] = {"source_id": sid, "source_sha256": sha, "start_char": start,
                             "end_char_exclusive": end, "text": part, "missing": not part.strip(),
                             "trust": "UNTRUSTED_DATA"}
        catalog[sid] = {"sha256": sha, "segment_ids": ids}
    packet = {"catalog": catalog, "segments": segments, "offset_unit": "unicode-code-point"}
    packet["packet_id"] = digest(canon(packet))
    return packet

def verify_quote(packet, row):
    ref = row.get("ref")
    need(isinstance(ref, str), "REF")
    seg = packet["segments"].get(ref)
    q = txt(row.get("quote"), 4000)
    need(seg and not seg["missing"] and row.get("source_sha256") == seg["source_sha256"]
         and q in seg["text"], "QUOTE_OR_REF")
    return q

def field_from_quote(row, name, quote):
    v = row.get(name)
    if v is None or v == "":
        return None
    v = txt(v, 200)
    need(v in quote, "FIELD_NOT_IN_QUOTE")
    return v

def minutes(v):
    need(isinstance(v,str) and re.fullmatch(r"(?:[01]\d|2[0-3]):[0-5]\d",v), "TIME_FORMAT")
    a,b=map(int,v.split(":"))
    return a*60+b

def day(v):
    need(isinstance(v,str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}",v), "DATE_FORMAT")
    try:
        return date.fromisoformat(v).isoformat()
    except ValueError:
        raise ContractError("DATE_FORMAT") from None

def md_escape(s):
    # Treat strings as display text, not raw Markdown/HTML.
    s=html.escape(str(s),quote=False).replace("\n"," ").replace("\r"," ")
    return re.sub(r"([\\`*_{}\[\]()#+\-.!|])",r"\\\1",s)

def csv_safe(v):
    v="" if v is None else str(v)
    trimmed=v.lstrip(" \t\r\n\u00a0\ufeff")
    return "'"+v if (trimmed.startswith(("=","+","-","@")) or v.startswith(("\t","\r","\n"))) else v
