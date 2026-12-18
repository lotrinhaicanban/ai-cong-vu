# WEB-016B — Thiết kế chuyển Workflow và Office sang browser (WEB-016E)

Không chạy Python, Word COM hoặc LibreOffice trên trình duyệt. Reuse projection/reference/replay và kiểm chất lượng; **không thể coi 44 bộ Office local đã chứng minh browser export**. Không server cần phí hoặc cài phần mềm học viên.

## Workflow Contract
| Recipe | Các bước | Baseline | Target web |
|---|---|---|---|
| meeting | SK06 minutes → action-handoff → SK07 tracker → SK10 clarify | 4 bước/3 cạnh | Candidate, tất cả cạnh chờ review |
| dossier | SK09 compare → handover → SK10 acknowledge | 3 bước/2 cạnh | Candidate, chờ review |
| source-dossier | SK08 source-list → SK09 inventory | 2 bước/1 cạnh | Candidate, chờ review |
| source | SK08 claim-check → SK03 summary → SK10 clarify | partial stop trước SK03 | BLOCKED, không tiếp tục |
| report | SK02 report → SK01 letter → SK05 inspect | plan-only | BLOCKED |
   
Nguồn chuẩn workflow.py, workflow_office.py, pilot.py. Port explicit 6 mapping: SAME_MEETING, PINNED_SK06_SK07, MISSING_FIELDS_ONLY, SAME_DOSSIER, DECLARED_RECEIPT_COUNT, REFERENCE_EXPECTED_ONLY. Không generic free-text mapper. 4 cạnh chặn giữ BLOCKED_LEGACY/FIXTURE_ONLY/SK03_DEBT. M04→NV-H; M05/NV-G giữ lại; NV-C chưa đủ chủ trì/hạn. Dossier 7 lượt khai báo kể cả trùng, không biến ngày bàn giao thành ngày nhận. Source-dossier 2 tên dự kiến, 0 nhận thật, hash tệp null, S03 giữ lại.
   
Job browser schema riêng, pin recipe/adapter/engine version, input/result/proposal hashes, review role/checks, event IDs, immutable step chain in memory; optional IndexedDB synthetic-only ask first. Trước advance recompute proposal reference semantics, exact hash, current step/nonce, bốn xác nhận true; no stale approval, no reuse checkboxes, no auto advance. DRAFT_COMPLETE chỉ hoàn tất kỹ thuật, không cấp quyền. Record undo/abort theo snapshot mới, không sửa lịch sử, restore latest version bằng replay, revoke clears RAM. No file import in C; nếu E bổ sung import snapshot thì bounded strict schema, reject duplicates/hash mismatch/old version/QA_SYNTHETIC, replay all steps, không tin hash tái tính.
   
## Office: triển khai theo proof of capability
| Định dạng | Phương án browser | Gate |
|---|---|---|
| JSON/MD/CSV | Projection từ typed model, UTF-8, source ledger, Blob download chủ động | Replay/manifest, CSV chống formula (+-=@, tabs/CR/LF), null/0 giữ đúng kiểu |
| DOCX | Từ projection/layout đã ghim, thư viện OOXML/ZIP JS local được review/license/pin sau spike; không macro, link ngoài, template thật | Mở và parse OOXML, so text/cell/source/type, không external rel/DTD/field, Unicode & A4 page, test Word/LO native do QA |
| XLSX | Typed cell primitives/ledger, sheet/header/filter/width, formula injection guard, không dùng TSV SK04 | Parse XLSX+roundtrip, đúng cell type/date/id, zero/empty/null, no formula/active payload, Excel native do QA |
| PDF | Spike renderer browser tự sinh PDF từ cùng model có font tiếng Việt nhúng được phép, kiểm layout page/Unicode; in trình duyệt có thể là phương án xem/in riêng | Không gắn nút tải PDF nếu mới có print dialog; phải có file PDF thật + kiểm font/text/page bounds/no clipping. Không tuyên bố DOCX→PDF y hệt khi chưa xác minh |
   
Không chọn thư viện/cài thêm dependency trong 016B. E phải so sánh khả thi, giấy phép, bundle size, security/maintenance, khả năng native/renderer. Không dùng CDN động, API trả phí, tự tải font ngoài, không gửi input sang server. Nếu native Office không sẵn, giữ status NOT RUN; người học không cần Office để học trong browser (có preview); mở/tải bản office bằng ứng dụng của họ chỉ tùy chọn. Chuẩn form và pháp lý cần người duyệt riêng; không dùng từ "văn bản hợp lệ".
   
Pipeline: replay result → projection version + source ledger → generate into memory → parse/verify content and security → manifest hash → download files. Gói Office chỉ cấp label "đã kiểm kỹ thuật" nếu tất cả format đã yêu cầu pass; nếu không, hiển thị cụ thể format lỗi/chưa có, không đổi một file HTML thành .docx hoặc PDF giả. Một click yêu cầu xuất (có thể ZIP các tài liệu đầu ra, không phải ứng dụng); ghi số liệu không có PII. Scope 3 recipe, 12 pack reference (36 Office files, 32 pages), không đoán browser pagination count giống local; native visual quality kiểm rõ. 
   
## Acceptance future
- Parity 9 bước/6 cạnh; 4 cạnh chặn; edit role/sha/input/hash, duplicate job, stale event, no permission, SK04 case/path variants, source mutation. Không self-PASS human.
- DOCX/XLSX/PDF verify actual output; mở native trên Windows/LO khi có; đối chiếu JSON—ledger—Word—Excel—PDF, ghi khác renderer; nếu thiếu native gate thì không tuyên bố hoàn chỉnh.
- Phiếu UAT tùy chọn local enum và ô đánh giá, không raw data, đo actual user action không phải controller_calls; riêng QA synthetic chỉ aggregate.
