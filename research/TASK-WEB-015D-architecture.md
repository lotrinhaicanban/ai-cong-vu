# WEB-015D — Workflow Orchestration · MVP 0.3 DRAFT
## Phạm vi
Kế thừa WEB-015A thiết kế, WEB-015B registry và runner (30 task, 6 alias chưa nối), WEB-015C Office Engine. Giữ nguyên toàn bộ core, engine, fixture, registry pin và bằng chứng. Bổ sung recipe thứ năm để khai thác SK08–SK09 an toàn, không coi danh mục nguồn là tệp nhận thật.
## Recipe và hợp đồng chuyển giao
| Recipe | Bước | Ánh xạ |
|---|---|---|
| meeting | SK06 minutes → SK06 action-handoff | SAME_MEETING: cùng dữ liệu họp ghim, giữ nguyên dữ kiện |
| meeting | SK06 action-handoff → SK07 tracker | PINNED_SK06_SK07: adapter cũ nguyên byte, chỉ M04 vào NV-H, Tổ A, 20/12/2026 16:00, điều kiện nếu đủ nhãn, unknown; giữ M05 và NV-G SK03-D03 |
| meeting | SK07 tracker → SK10 clarify | MISSING_FIELDS_ONLY: chỉ chủ trì/hạn còn thiếu của NV-C, vai trò mẫu SK10 khai báo |
| dossier | SK09 compare → SK09 handover | SAME_DOSSIER: cùng metadata, ngày bàn giao nguyên nguồn |
| dossier | SK09 handover → SK10 acknowledge | DECLARED_RECEIPT_COUNT: 7 lượt nhận khai báo, kể cả trùng tên, không suy tệp thật hay phê duyệt; không chuyển ngày bàn giao thành ngày nhận |
| source-dossier | SK08 source-list → SK09 inventory | REFERENCE_EXPECTED_ONLY: hai tên nguồn khai báo dự kiến, nguồn/trích dẫn độc nhất giữ đúng; hash tệp null, không nhận tệp, giữ S03 |
| report | SK02 report → SK01 letter | BLOCKED_LEGACY |
| report | SK01 letter → SK05 inspect | BLOCKED_FIXTURE_ONLY |
| source | SK08 claim-check → SK03 summary | BLOCKED_SK03_DEBT |
| source | SK03 summary → SK10 clarify | BLOCKED_SK03_DEBT |
6 cạnh nối thực, 4 cạnh chặn. Ba recipe hoàn tất dự thảo, source chạy bước đầu rồi dừng, report kế hoạch mà thôi. SK04 không có recipe và mọi cạnh đến/từ SK04 đều khóa.
## Cơ chế
- WORKSPACE.html giữ chức năng B/C, 5 thẻ recipe; WORKFLOW.cmd mở UI Tk local thống nhất để chạy mẫu ghim, xem dự thảo/nguồn/ánh xạ/hàng đợi, mở snapshot, xuất Office; không cần copy-paste prompt hoặc tải qua AI, không bridge browser.
- workflow.py tách job, step, review schema AICV-015D; replay tuần tự từ fixture ghim, adapter pin và các phiếu; hash bước trước, input/output, proposal, dữ kiện giữ lại và job. Mọi chuyển bước phải xem nguồn, dữ kiện, phạm vi và dự thảo rồi xác nhận. Job ID ổn định, snapshot mới từng bước; B/C không nhận schema D.
- Trạng thái DRAFT_COMPLETE chỉ hết các bước kỹ thuật; BLOCKED_ROUTE dừng; hàng đợi NEED_REVIEW vẫn còn. Hai loại review OPERATOR_DECLARATION và QA_SYNTHETIC; không dùng mẫu QA để tiếp tục như phiếu người dùng.
- workflow_office.py tái sử dụng projection, renderer và guard C: một bản tổng hợp + một pack mỗi bước đã chạy, kèm job/manifest tổng. Mỗi pack DOCX, XLSX, PDF, report, manifest; bind input/result hash, task/run ID, job SHA. Bản tổng hợp có bảng nguồn, dữ kiện chuyển, phiếu và mục chưa duyệt. PDF render đúng DOCX. Không xuất các bước chưa chạy.
- Job chỉ dự thảo giả lập; không OCR, không tích hợp hồ sơ thật/AI API; UI preset cố định, CLI preset, API Python nội bộ scalar allowlist. Không làm trình thiết kế workflow động.
