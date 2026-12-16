"""Design route catalog. No engine import or execution."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent
I=json.loads((ROOT/'inventory.json').read_text())
DATA=[
("SK01","letter","Soạn công văn đề nghị / phối hợp","DOCX mẫu, phiếu dữ kiện","UD02"),
("SK02","report","Lập báo cáo tiến độ","JSON số liệu đối chiếu, DOCX/XLSX mẫu","UD03, UD05"),
("SK02","period-compare","So sánh hai kỳ và tổng","JSON kiểm số, chờ adapter","UD15, UD16, UD17"),
("SK03","summary","Tóm tắt nguồn đã ghim","Danh mục nguồn, dự thảo","UD06"),
("SK03","tasks","Trích nhiệm vụ từ nguồn","Bảng việc, dẫn đoạn; nợ D03","UD06"),
("SK05","inspect","Kiểm tra Word/PDF mẫu đã ghim","Phiếu bằng chứng, giới hạn hiển thị","UD09"),
("SK06","agenda","Lập chương trình họp","JSON, MD, CSV","UD26"),
("SK06","questions","Chuẩn bị câu hỏi giao ban","JSON, MD, CSV","UD30"),
("SK06","minutes","Biên bản họp dự thảo","JSON, MD, CSV","UD27"),
("SK06","decision-log","Theo dõi kết luận và đề xuất","JSON, MD, CSV","UD27"),
("SK06","action-handoff","Danh sách việc được giao","JSON, MD, CSV","UD28"),
("SK06","follow-up","Nhắc việc sau họp","JSON, MD, CSV","UD28"),
("SK07","week-plan","Kế hoạch tuần","JSON, MD, CSV","UD22"),
("SK07","tracker","Theo dõi công việc","JSON, MD, CSV","UD28"),
("SK07","deadline-check","Rà hạn công việc","JSON, MD, CSV","UD22"),
("SK07","overlap","Phát hiện lịch trùng","JSON, MD, CSV","UD29"),
("SK07","dependency","Kiểm tra phụ thuộc","JSON, MD, CSV","UD28"),
("SK07","handoff-report","Tổng hợp tiến độ bàn giao","JSON, MD, CSV","UD28"),
("SK08","source-list","Danh mục nguồn tham khảo","JSON, MD, CSV","UD07"),
("SK08","scope-check","Đối chiếu phạm vi khai báo","JSON, MD, CSV","UD24, UD25"),
("SK08","effectiveness","Kiểm khoảng ngày mô phỏng","JSON, MD, CSV","UD25"),
("SK08","claim-check","Đối chiếu trích dẫn mô phỏng","JSON, MD, CSV","UD24"),
("SK08","conflict","Nhóm nội dung khác biệt","JSON, MD, CSV","UD07"),
("SK08","questions","Câu hỏi cần xác minh","JSON, MD, CSV","UD25"),
("SK09","inventory","Lập danh mục hồ sơ","JSON, MD, CSV","UD21"),
("SK09","compare","Đối chiếu dự kiến và nhận","JSON, MD, CSV","UD23"),
("SK09","versions","Đối chiếu phiên bản","JSON, MD, CSV","UD19"),
("SK09","toc","Lập mục lục tài liệu","JSON, MD, CSV","UD18"),
("SK09","duplicate","Cảnh báo dấu hiệu trùng","JSON, MD, CSV","UD21"),
("SK09","handover","Dự thảo bàn giao","JSON, MD, CSV","UD23"),
("SK10","invite","Thư mời nội bộ","JSON, MD, CSV","UD01, UD10"),
("SK10","reschedule","Thông báo đổi lịch","JSON, MD, CSV","UD11"),
("SK10","acknowledge","Xác nhận tiếp nhận","JSON, MD, CSV","UD12"),
("SK10","clarify","Yêu cầu bổ sung thông tin","JSON, MD, CSV","UD14"),
("SK10","rewrite","Biên tập nội bộ","JSON, MD, CSV","UD13"),
("SK10","faq","FAQ hướng dẫn từ nguồn","JSON, MD, CSV","")
]
S={x['id']:x for x in I['skills']}
tasks=[dict(id=sk+':'+t,skill=sk,task=t,title=name,outputs=out,applications=[x.strip() for x in ud.split(',') if x.strip()], mode=S[sk]['route_mode'],version=S[sk]['candidate'],limit=S[sk]['limit'],stage='PROPOSED_ADAPTER') for sk,t,name,out,ud in DATA]
recipes=[
 dict(id="meeting",title="Giao ban → theo dõi việc",description="Ghi biên bản, chọn việc đã giao, đưa vào tracker và hỏi bổ sung.",steps=["SK06:minutes","SK06:action-handoff","SK07:tracker","SK10:clarify"],edges=["REVIEW_AND_MAP","EXISTING_PINNED_ADAPTER","REVIEW_AND_MAP"]),
 dict(id="report",title="Số liệu → báo cáo → công văn",description="Chốt số liệu mẫu, soạn văn bản dự thảo, kiểm thể thức mẫu.",steps=["SK02:report","SK01:letter","SK05:inspect"],edges=["REVIEW_AND_MAP","FIXTURE_ONLY_NO_DYNAMIC_EXPORT"]),
 dict(id="dossier",title="Nhận hồ sơ → đối chiếu → xác nhận",description="Đối chiếu danh mục khai báo, lập bàn giao nháp, soạn xác nhận nhận.",steps=["SK09:compare","SK09:handover","SK10:acknowledge"],edges=["REVIEW_AND_MAP","REVIEW_AND_MAP"]),
 dict(id="source",title="Đối chiếu nguồn → tóm tắt → hỏi lại",description="Giữ đúng đoạn, không chuyển nhiệm vụ D03 chưa duyệt.",steps=["SK08:claim-check","SK03:summary","SK10:clarify"],edges=["REVIEW_AND_MAP","REVIEW_AND_MAP"])
]
assert len(tasks)==36 and len({x['id'] for x in tasks})==36
cat=dict(schema="AICV-015A-CATALOG-1",state="DESIGN_DRAFT",release_authorized=False,skills=[{k:s[k] for k in ('id','title','candidate','route_mode','limit')} for s in I['skills']],tasks=tasks,recipes=recipes)
(ROOT/'catalog.json').write_text(json.dumps(cat,ensure_ascii=False,indent=2)+'\n')
