"""Office projection from a replay-verified engine result. No inference or AI."""
import datetime as dt
import re
import runner as r

SCHEMA="AICV-015C-REPORT-1"
DRAFT="DỰ THẢO ĐÀO TẠO · CHƯA DUYỆT"
MISSING="(chưa có dữ kiện)"
EMPTY="(rỗng)"
# Column identity is a JSON pointer relative to the record. Labels are presentation only.
def columns(s):return [tuple(q.split("|",1)) for q in s.split(";")]
def spec(path,title,col):return (path,title,columns(col))
AGENDA=spec("view/agenda/items","Chương trình họp","label|Nội dung;minutes|Phút;start|Bắt đầu;end|Kết thúc")
NOTE_COL="id|Mã;quote|Nguyên văn;ref|Đoạn nguồn"
ACTION_COL="id|Mã;quote|Nhiệm vụ ghi nhận;owner|Chủ trì;due_text|Hạn khai báo;ref|Nguồn"
HELD6=spec("view/held","Việc chưa đủ điều kiện bàn giao","id|Mã;reasons|Lý do;ref|Nguồn")
QUEST6=spec("view/questions","Câu hỏi cần xác nhận","id|Mã;question|Câu hỏi;ref|Nguồn")
PLAN=spec("view/plan","Danh sách việc theo phạm vi tác vụ","id|Mã;title|Công việc;owner|Chủ trì;due_text|Hạn khai báo;status|Trạng thái")
PLAN_DETAIL=spec("view/plan","Điều kiện và nguồn công việc","id|Mã;coordinator|Phối hợp;condition_text|Điều kiện;evidence/ref|Nguồn")
INVENTORY=spec("view/inventory","Danh mục nhận khai báo","id|Mã;name|Tên tài liệu;page_count|Số trang;category|Nhóm;review_state|Tình trạng rà soát")
EXPECTED=spec("view/expected","Danh mục dự kiến","id|Mã;name|Tên tài liệu;sha256|SHA khai báo")
MISSING9=spec("view/missing","Thiếu theo đối chiếu","id|Mã;name|Tên dự kiến;evidence/ref|Nguồn")
UNEXPECTED9=spec("view/unexpected","Ngoài danh mục dự kiến","id|Mã;name|Tên nhận;review_state|Tình trạng")
TABLES={
"SK06:agenda":[AGENDA],
"SK06:questions":[QUEST6],
"SK06:minutes":[AGENDA,spec("view/statements","Ý kiến và ghi nhận",NOTE_COL),spec("view/proposals","Đề xuất chưa thành kết luận",NOTE_COL),
 spec("view/confirmed_decisions","Kết luận người vận hành xác nhận",NOTE_COL),spec("view/unresolved","Còn chưa xác nhận",NOTE_COL),spec("view/action_inputs","Nhiệm vụ đầu vào, chưa bàn giao",ACTION_COL)],
"SK06:decision-log":[spec("view/confirmed_decisions","Kết luận người vận hành xác nhận",NOTE_COL),spec("view/proposals","Đề xuất chưa thành kết luận",NOTE_COL),spec("view/unresolved","Còn chưa xác nhận",NOTE_COL)],
"SK06:action-handoff":[spec("view/review_ready","Đủ trường đầu vào, chờ rà soát bàn giao",ACTION_COL),HELD6],
"SK06:follow-up":[HELD6,spec("view/proposals","Đề xuất chưa duyệt",NOTE_COL),QUEST6,spec("view/unresolved","Nội dung còn mở",NOTE_COL)],
"SK07:week-plan":[PLAN,PLAN_DETAIL],
"SK07:tracker":[PLAN,PLAN_DETAIL,spec("view/held","Công việc tạm giữ","id|Mã;reason|Lý do;evidence/ref|Nguồn")],
"SK07:deadline-check":[spec("view/deadline_flags","Đối chiếu hạn khai báo","id|Mã;due_date|Ngày hạn;due_time|Giờ hạn;status|Trạng thái;flag|Cờ cần rà")],
"SK07:overlap":[spec("view/events","Lịch khai báo","id|Mã;resource|Nguồn lực;date|Ngày;start|Bắt đầu;end|Kết thúc"),
 spec("view/schedule_conflicts","Trùng lịch cần rà","a|Lịch A;b|Lịch B;resource|Nguồn lực;date|Ngày;overlap_minutes|Phút trùng")],
"SK07:dependency":[spec("view/dependency/edges","Quan hệ phụ thuộc khai báo","task|Công việc;requires|Cần trước;evidence/ref|Nguồn"),spec("view/dependency/unresolved_edges","Quan hệ chưa giải quyết","task|Công việc;requires|Cần trước;reason|Lý do")],
"SK07:handoff-report":[],
"SK08:source-list":[spec("view/source_register","Danh mục nguồn khai báo","source_id|Mã;title|Tên nguồn;version|Phiên bản;checked_at|Ngày đối chiếu;source_state|Trạng thái")],
"SK08:scope-check":[spec("view/scope_comparison","Đối chiếu phạm vi mô phỏng","citation_id|Mã;declared_scope|Phạm vi khai báo;requested_scope|Phạm vi hỏi;scope_state|Trạng thái;applicability|Khả năng áp dụng")],
"SK08:effectiveness":[spec("view/effectiveness","Đối chiếu khoảng ngày mô phỏng","citation_id|Mã;effective_from|Từ ngày;effective_through|Đến ngày;effectiveness_state|Trạng thái;applicability|Khả năng áp dụng")],
"SK08:claim-check":[spec("view/claims","Nội dung cần xác minh","id|Mã;text|Nội dung;citation_ids|Mã trích dẫn;state|Trạng thái"),
 spec("view/quote_table","Trích dẫn và vị trí","id|Mã;evidence/quote|Nguyên văn;evidence/ref|Nguồn;citation_state|Trạng thái")],
"SK08:conflict":[spec("view/conflicts","Nhóm khác biệt cần xác minh","id|Mã;issue|Nội dung;preferred_citation|Nguồn ưu tiên;state|Trạng thái")],
"SK08:questions":[spec("view/questions","Câu hỏi kiểm chứng","target|Đối tượng;code|Nhóm kiểm;question|Câu hỏi")],
"SK09:inventory":[EXPECTED,INVENTORY],
"SK09:compare":[spec("view/reconciliation/hash_checks","Đối chiếu SHA khai báo","expected_id|Mã dự kiến;name|Tên;receipt_id|Mã nhận;state|Trạng thái"),
 spec("view/reconciliation/missing","Thiếu theo đối chiếu","id|Mã;name|Tên dự kiến;evidence/ref|Nguồn"),
 spec("view/reconciliation/unexpected","Ngoài danh mục dự kiến","id|Mã;name|Tên nhận;review_state|Tình trạng"),
 spec("view/reconciliation/name_alias_signals","Tên gần giống cần rà","expected_name|Tên dự kiến;received_name|Tên nhận;state|Trạng thái")],
"SK09:versions":[spec("view/version_questions/groups","Nhóm phiên bản","series_id|Nhóm;preferred_receipt|Bản ưu tiên;flags|Cờ cần rà;question|Câu hỏi")],
"SK09:toc":[spec("view/toc/entries","Mục lục trang khai báo","receipt_id|Mã nhận;heading|Đề mục;start_page|Trang đầu;end_page|Trang cuối;flags|Cờ cần rà"),spec("view/toc/declared_overlaps","Khoảng trang trùng","receipt_id|Mã nhận;a|Mục A;b|Mục B;declared_overlap_pages|Trang trùng;state|Trạng thái")],
"SK09:duplicate":[spec("view/duplicate_signals","Dấu hiệu trùng cần rà","receipt_ids|Mã nhận;names|Tên tài liệu;kind|Loại dấu hiệu;action|Xử lý")],
"SK09:handover":[INVENTORY,MISSING9,UNEXPECTED9],
**{f"SK10:{t}":[] for t in ("invite","reschedule","acknowledge","clarify","rewrite","faq")}
}
COMMON={
"SK06":columns("meeting_id|Mã cuộc họp;context|Bối cảnh;purpose|Mục đích;participant_labels|Thành phần khai báo"),
"SK07":columns("plan_id|Mã kế hoạch;scope|Phạm vi;as_of|Ngày đối chiếu"),
"SK08":columns("question|Câu hỏi;declared_scope|Phạm vi;as_of|Ngày đối chiếu;legal_validity|Hiệu lực pháp lý;legal_conclusion|Kết luận pháp lý"),
"SK09":columns("dossier_id|Mã hồ sơ;scope|Phạm vi;actual_file_integrity_verified|Đã xác minh toàn vẹn file thực;dossier_accepted|Đã chấp nhận hồ sơ"),
"SK10":columns("audience|Đối tượng;purpose|Mục đích;tone|Giọng điệu;missing_fields|Trường còn thiếu;approved|Đã duyệt;dispatch|Đã gửi")
}
MORE={
"SK06:agenda":"view/agenda/date|Ngày họp;view/agenda/available_minutes|Phút có thể dùng;view/agenda/allocated_minutes|Phút đã phân;view/agenda/unallocated_minutes|Phút chưa phân;view/agenda/status|Tình trạng",
"SK07:week-plan":"view/capacity_verified|Đã xác minh khả năng thực hiện;view/excluded_outside|Ngoài kỳ;view/excluded_unknown_due|Chưa rõ hạn",
"SK07:tracker":"view/unassigned|Chưa rõ chủ trì",
"SK07:deadline-check":"view/held_ids|Mã việc tạm giữ;view/precision|Độ chính xác mốc",
"SK07:overlap":"view/coverage|Phạm vi lịch",
"SK07:dependency":"view/dependency/suggested_order|Thứ tự gợi ý;view/dependency/blocked_order|Việc bị chặn;view/dependency/cycle_members|Chu trình;view/dependency/not_authorized_schedule|Chưa được phép xếp lịch",
"SK07:handoff-report":"view/handoff_counts/period/start|Từ ngày;view/handoff_counts/period/end|Đến ngày;view/handoff_counts/total|Tổng trong kỳ;view/handoff_counts/by_status/done|Hoàn thành;view/handoff_counts/by_status/in_progress|Đang thực hiện;view/handoff_counts/by_status/blocked|Bị chặn;view/handoff_counts/by_status/not_started|Chưa bắt đầu;view/handoff_counts/by_status/unknown|Chưa rõ;view/handoff_counts/included_ids|Mã tính vào kỳ;view/handoff_counts/excluded_outside|Ngoài kỳ;view/handoff_counts/excluded_unknown_due|Chưa rõ hạn;view/handoff_counts/held_ids|Tạm giữ;view/handoff_counts/not_dispatched|Chưa bàn giao",
"SK09:compare":"view/reconciliation/expected_count|Số dự kiến;view/reconciliation/received_count|Số nhận khai báo;view/reconciliation/matched_unique_names|Tên khớp duy nhất;view/reconciliation/completeness_verified|Đã xác minh đầy đủ",
"SK09:versions":"view/version_questions/unlabelled_receipt_ids|Chưa gắn nhãn;view/version_questions/official_version_verified|Đã xác minh bản chính thức",
"SK09:toc":"view/toc/unindexed_receipt_ids|Chưa lập mục lục;view/toc/pages_verified|Đã xác minh trang",
"SK09:handover":"view/handover_draft/declared_transfer_date|Ngày bàn giao khai báo;view/handover_draft/handover_status|Tình trạng;view/handover_draft/received_declared_ids|Đã nhận khai báo;view/handover_draft/unchecked_ids|Chưa kiểm;view/handover_draft/approved_ids|Đã duyệt;view/handover_draft/missing_expected_ids|Thiếu;view/handover_draft/unexpected_receipt_ids|Ngoài danh mục"
}
MORE["SK06:minutes"]=MORE["SK06:agenda"]
FIELD_LABELS={"sender":"Người gửi khai báo","recipient":"Người nhận","document":"Tài liệu","received":"Số lượng khai báo","date":"Ngày","time":"Giờ","room":"Phòng","topic":"Chủ đề","old_time":"Giờ cũ","new_time":"Giờ mới","approval":"Tình trạng duyệt","request_level":"Mức đề nghị","requested_fields":"Trường cần bổ sung","original_text":"Nội dung gốc","source_status":"Trạng thái nguồn"}

def at(obj,path):
    for key in path.split("/"):
        obj=obj[int(key)] if isinstance(obj,list) else obj[key]
    return obj
def cell(obj,path,label=None):
    v=at(obj,path)
    r.need(v is None or type(v) in (str,int,bool) or (isinstance(v,list) and all(type(x) in (str,int,bool) or x is None for x in v)),"PROJECTION_TYPE")
    return dict(path=path,label=label,value=v)
def disp(v):
    if v is None:return MISSING
    if type(v) is bool:return "true" if v else "false"
    if v=="":return "(chuỗi rỗng)"
    if isinstance(v,list):return ", ".join(disp(x) for x in v) if v else EMPTY
    return str(v)
def flatten(v,path):
    if isinstance(v,dict) and v:
        for k,x in sorted(v.items()):
            yield from flatten(x,path+"/"+k.replace("~","~0").replace("/","~1"))
    elif isinstance(v,list) and v:
        for i,x in enumerate(v):yield from flatten(x,path+"/"+str(i))
    else:
        kind="null" if v is None else "boolean" if type(v) is bool else "integer" if type(v) is int else "string" if type(v) is str else "array" if type(v) is list else "object"
        yield dict(path="/"+path,kind=kind,value=v)
def build(env,route):
    obj=r.parse(next(a["text"].encode() for a in env["artifacts"] if a["name"]=="result.json"))
    tid=env["request"]["task_id"];sid=route["skill"]
    r.need(tid in TABLES and route["id"]==tid,"OFFICE_ROUTE")
    summary=[cell(obj,k,l) for k,l in COMMON[sid]+columns(MORE[tid]) if k] if tid in MORE else [cell(obj,k,l) for k,l in COMMON[sid]]
    tables=[]
    for path,title,cols in TABLES[tid]:
        rows=at(obj,path);r.need(isinstance(rows,list),"PROJECTION_ROWS")
        tables.append(dict(title=title,headers=[l for k,l in cols],rows=[[cell(obj,f"{path}/{i}/{k}",l) for k,l in cols] for i in range(len(rows))]))
    message=None
    if sid=="SK10":
        message=cell(obj,"draft_message","Nội dung dự thảo")
        summary += [cell(obj,"protected_fields/"+k,FIELD_LABELS.get(k,k)) for k in sorted(obj["protected_fields"]) if k!="items"]
        if "items" in obj["protected_fields"]:
            path="protected_fields/items"; cols=columns("question|Câu hỏi;answer|Trích nguồn;evidence/ref|Đoạn nguồn")
            tables.append(dict(title="Hỏi đáp tham khảo",headers=[l for k,l in cols],rows=[[cell(obj,f"{path}/{i}/{k}",l) for k,l in cols] for i in range(len(at(obj,path)))]))
    paths=["view"] if sid!="SK10" else ["protected_fields","draft_message","missing_fields","changes","evidence"]
    # Preserve every leaf and empty container of the selected view, including zeros/nulls.
    ledger=[row for p in paths for row in flatten(at(obj,p),p)]
    limits_key="limits" if sid=="SK10" else "limitations"
    return dict(schema=SCHEMA,task_id=tid,title=route["title"],version=route["version"],state=env["state"],run_id=env["request"]["run_id"],
       input_sha256=env["input_sha256"],result_sha256=env["result_sha256"],method="OFFLINE",release_authorized=False,review_required=True,
       summary=summary,tables=tables,message=message,source_refs=env["source_refs"],ledger=ledger,
       limitations=[cell(obj,f"{limits_key}/{i}") for i in range(len(obj[limits_key]))]+[dict(path="workspace",label=None,value=x) for x in env["limits"]],
       checklist=[cell(obj,f"review_checklist/{i}") for i in range(len(obj["review_checklist"]))])
