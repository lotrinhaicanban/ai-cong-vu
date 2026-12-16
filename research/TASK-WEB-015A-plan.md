# WEB-015 · Kế hoạch đề xuất B–E, không tự bắt đầu
## B — Professional Workspace MVP
- Registry machine readable ghim từng version; chỉ dùng 9 candidate trong whitelist, SK04 khóa. 36 route đề xuất, ưu tiên 30 task engine SK06–10. Nhập typed forms + synthetic fixture preset, phương án, run/import evidence, review, xuất JSON/MD/CSV; sau mới nối 6 alias SK01–03/SK05 khi adapter exact fixture. Không giả vờ chạy Python browser.
- Xác minh launcher Windows cài một lần/không cần API, offline, gate trước read, route deny, timeout, no arbitrary shell/file, manifest và input diff. Cấm cloud/auto model.
- QA tối thiểu: 30 task SK06–10 trên mẫu ghim, 6 route alias theo trạng thái fixture hoặc chưa sẵn sàng, không bypass SK04, 10/10 role UI; 390/768/1440 px thực, keyboard/focus, Unicode, no network. Nếu môi trường thiếu browser, ghi NOT RUN; không nhờ user nhập hàng loạt.
- Deliver: repo Draft PR, local workspace pack, README start one-click nếu thực chứng minh; các adapter không đủ thì disable/export plan only. Chưa thay website public.
## C — Office Professional
- Reuse builders hiện có (python-docx / workbook / PyMuPDF, Word/Excel COM nếu có). Một schema canonical làm nguồn duy nhất; template theo nhóm công văn, báo cáo, biên bản, bảng nhiệm vụ, hồ sơ bàn giao, phiếu đối chiếu và nội dung nội bộ.
- Ưu tiên Word: SK01,03,06,08,09,10; Excel: SK02,07,09; PDF từ render Word/Excel hoặc report có layout kiểm. SK05 phiếu kiểm và workbook findings trên mẫu đã ghim. SK04 không exporter. Không cấp số/ký/ban hành.
- Cổng byte/cross-field: JSON↔DOCX/XLSX text/number/whitespace/date/zero/null, formula safe, OOXML guard, hash manifest, render từng trang; mở/lưu lại Word/Excel, đúng phiên bản thực, PDF render không trắng/tràn. Nếu thiếu Office, ghi giới hạn; không thay bằng suy luận XML. Không tự coi đúng NĐ30.
## D — Orchestration và QA
- 4 recipe ở catalog. SK06→07 dùng adapter hiện có và review/hash ghim; các nối khác viết mapper có contract, chọn trường, review trước chuyển. Không chuyển D03 chưa duyệt, không đọc SK04, SK05 chỉ pin.
- Cổng review/pin, job ID, output artifact validation, immutable export, provenance và replay độc lập. Regression runner offline chạy suite cũ và mới, không API, không ghi kết quả vào matrix AI. Replay là replay. Auto flag/triage, một queue review, không yêu cầu chạy đủ 360 phiên.
- Ưu tiên ca âm quyền, SK04 lock, nguồn sai, duplicate, missing fixture, mismatched method, office injection, false approval, cross-skill unknown; test ít nhất 1 case đúng và 1 case cấm ở mỗi edge (9 edge theo bốn recipe hiện tại).
## E — Tổng kiểm định, chuẩn bị nghiệm thu
- Rà prototype, local launcher, UI keyboard/mobile, 8 bài / 40 bước / 30 ứng dụng / 29 biểu mẫu / 13 toolkit / premium 16 slides; snapshot nguyên vẹn, full website build+static guard khi có.
- Chạy sàng lọc Free tối thiểu theo risk chỉ sau xác nhận nền tảng và scope; không ép 360 lượt; chọn 1–2 ca đại diện mỗi nhóm lỗi chưa chứng minh bằng offline, ưu tiên an toàn và semantic. G02–G07 giữ nguyên, không tự PASS. Chỉ trình duyệt chuyên môn/pháp lý và release decision cho người có quyền; trạng thái release chưa cấp.
- UAT 3 workflow mẫu; đo thao tác và thời gian, mục tiêu giảm ≥30% thao tác, no-prompt cho deterministic; nếu không đo ghi NOT RUN. Không dùng API.
## Gating chung
Mỗi nhiệm vụ nhánh nối từ HEAD được duyệt, disable deployment trước tạo branch; không merge/deploy, verify Git tree và production READY SHA a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2. SK04 T13 0/3 T11 0/3 khóa. Nợ DEBT-SK03-001, DEBT-SK05-001 giữ; không mở rộng nghiệp vụ/AI tự động. Chủ dự án duyệt riêng từng B–E, phát hành duyệt riêng.
