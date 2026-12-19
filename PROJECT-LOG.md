# Nhật ký dự án AI Công Vụ
Nhật ký nối tiếp, không ghi đè lịch sử. Giờ Việt Nam (+07). Log tổng hợp chỉ gồm dữ liệu kỹ thuật, không chứa dữ liệu thực/PII/khóa API/raw lời đáp. Cập nhật theo checkpoint và bàn giao mỗi nhiệm vụ. Nếu chưa xác minh ghi NOT RUN/UNKNOWN; nếu sai ghi đính chính riêng.

## Hồi dựng lịch sử trước 19/12/2026 (không giả ngày/giờ từng thao tác)
| Mốc | Kết quả và quyết định đã ghi trong repo |
|---|---|
| TASK-001–006, WEB-001–008 | Mục tiêu web đào tạo cán bộ, 8 buổi/5 Skill nền; giao diện, Lab, thư viện, Premium và lộ trình học. Chỉ một số bản production được duyệt; đánh giá học viên còn cần cải thiện. |
| WEB-009–012B | Đối soát 5 Skill, SK04 khóa, Toolkit, V1.1 Beta, multi-AI; chưa nghiệm thu nghiệp vụ. |
| WEB-013A–J/FIX02 (#23–35) | Nâng chất lượng prompt, registry, thử Auto Runner API (0 request), chuyển Free Test Lite và Hybrid, giữ 39 NEED REVIEW và nợ D03/G01. |
| WEB-014A–F (#36–41) | Chủ dự án duyệt 5 Skill mới SK06–SK10, engine offline, fixture/rubric/QA; chưa công khai. |
| WEB-015A–E (#42–46) | Workspace local, Office và orchestration; hữu ích cho dev/QA nhưng không phải sản phẩm học online. |
| WEB-016A (#47) | Pilot launcher local; chủ dự án nhắc lại mục tiêu web. |
| WEB-016B (#48) | Duyệt Online First: chuyển TS/Worker vào site; dừng yêu cầu học viên cài app. |
| WEB-016C (#49) | 3 task port; 18 parity/36 negative/77 unittest; browser/build còn BLOCKED tại thời điểm bàn giao. |

Nguồn: [audit 016B](research/TASK-WEB-016B-audit.md), [roadmap 016B](research/TASK-WEB-016B-roadmap.md), [QA 016C](research/TASK-WEB-016C-qa.md), [audit FIX01](research/TASK-WEB-016C-FIX01-audit.md). Mọi PR và hash ghi ở JSON audit, không coi hồi dựng là ghi chép đương thời.

## 19/12/2026 — WEB-016C-FIX01 · audit và sửa QA
**Yêu cầu chủ dự án:** đọc lại thiết kế, ghi chú, lịch sử GitHub/code; đánh giá đúng hướng/sai sót, tiếp tục và duy trì nhật ký. Phạm vi: sửa C, không tự khởi động D. Base `codex/web-016c-workspace-online-mvp` / PR #49 / `a2b7f392f64b52afab1cb4d1f341518cf39dd0b8`. Nhánh bàn giao `codex/web-016c-fix01-audit-qa`; guard false. Production và SK04/nợ giữ nguyên.
- 13:06–13:09: đọc thiết kế gốc, audit các giai đoạn; truy vấn 49 PR, 27 Draft chain, đối chiếu 325/1.095 blob production vs C. Xác nhận 28 sửa tổng SK05 132 ở HEAD abbfed1d. Xác định nợ tích hợp, launcher lệch mục tiêu online; không bỏ công trình đã làm.
- 13:07–13:09: npm ci có mạng package registry thành công 403 package; cài Node22.24.0 chỉ cho QA. Chromium binary hệ thống thiếu, Playwright CDN từ chối 403/400; dùng package dev riêng @sparticuz/chromium 158.0.1, executable Chromium 158.0.8127.0. Không thêm dependency sản phẩm, lockfile không đổi, không phí AI API.
- 13:08–13:10: lint/typecheck base qua, default build fail chính xác tại scanner do RSC client chunk chứa pilot. Sửa tsconfig tách entry + typescript.tsconfigPath, default scanner 0 marker, pilot scanner 2 marker, giữ 13 toolkit/no SK04 signatures.
- 13:10–13:11: browser pilot lần đầu lỗi strict locator trùng Next route announcer; fix selector. Browser 18 pilot qua. Bổ sung xem nguồn trước chạy sau consent để khớp triết lý học; giữ nguồn và engine cũ.
- 13:11–13:13: lint, typecheck và 2 build cuối qua, chạy 18 parity/36 negative/77 unit/worker threads, 6 default, 18 pilot và 3 fault-injection browser. Chụp và xem thực tế desktop/mobile, không commit ảnh/raw QA. 
- 13:12–13:14: regression course/lab/library/toolkit/multi-AI qua. Beta 252 lượt render và liên kết qua các viewport nhưng test 404 nội dung fail do Python http.server trả 404 generic; thêm local exporter server trả chính xác file Next 404.html với HTTP 404, chạy lại regression đầy đủ: PASS 252 render, 166 liên kết, 404 đúng, 16 slide.
- Chuẩn hóa QA một lệnh cho developer, thêm quy tắc nhật ký trong AGENTS, trang PROJECT-STATUS, audit JSON và hồ sơ QA. Không yêu cầu học viên thao tác QA hoặc cài đặt.

Kết quả cuối cùng và giới hạn: [QA FIX01](research/TASK-WEB-016C-FIX01-qa.md). Nhánh riêng Draft, không merge/deploy, chưa nghiệm thu nghiệp vụ hoặc UAT.

## 19/12/2026 — WEB-016D · Online Skill Bridge, lát dọc giao ban
**Phạm vi được duyệt:** chủ dự án duyệt sau WEB-016C-FIX01. Base PR #50, `codex/web-016c-fix01-audit-qa`, HEAD `8cd1bcb8439f9f514025baf04b7fbbd365bedfba`. Nhánh `codex/web-016d-meeting-skill-bridge` (guard false). Mục tiêu: thực hành trong website, không cài đặt, không API; chỉ mẫu giả lập ghim. Không merge/deploy/release, giữ SK04 và production.
- Checkpoint 1: đọc AGENTS, trạng thái, log, kế hoạch 016B, registry 015B, engine/hồ sơ 016C-FIX01; xác minh SHA Git của 15 tệp sẽ sửa. Recipe meeting 4 bước; chọn bổ sung action-handoff và clarify; 5 task pilot, 25 candidate chưa nối, 6 alias chặn, SK04 khóa riêng. Không tự thực thi recipe hoặc chuyển dữ liệu qua bước; đó là 016E.
- 13:19–13:20: port hai view từ SK06/SK10 theo registry gốc; thêm trật tự luyện giao ban và trạng thái 10 Skill/36 task, liên kết B08/UD14, giữ 3 tác vụ cũ. 20 reference parity trên full core/hash và replay; 45 ca contract từ chối, source invariants, worker_threads qua. Trình bày rõ M04 đủ đầu vào nhưng chưa giao, M05 bị giữ với bốn lý do; clarify giữ nguyên 2 trường, không đặt hạn, không gửi.
- Checkpoint 2: lint/typecheck, 77 unit, default build 83 file scan/0 marker và 6 browser case mặc định qua; điều chỉnh locator race về nav Chọn tác vụ do trình tự và danh mục có thêm link trùng. Chờ pilot và regression toàn bộ. 
- Điều chỉnh bố cục khi đã chọn task: thanh chuyển task gọn, không lặp mô tả, mobile 2 cột; vẫn giữ trình tự 4 bước và truy vết. Thay đổi trước pilot build, cần kiểm lại lint/typecheck và browser final.
- 13:21: hồi quy website 252 render/166 liên kết, 8 bài/40 bước, 30 app, 29 nguồn/13 toolkit; các suite course/lab/library/toolkit/multi-AI/beta đều qua. Pilot build qua (85 file, 2 engine marker, marker bridge có mặt). Browser pilot lượt đầu fail locator role=alert vì trùng Next route announcer, không phải lỗi engine; sửa selector theo nội dung thông báo, chạy lại pilot/race trên cùng export.
- 13:22: xem screenshot Chromium 390px light (action-handoff) và 1440px dark (clarify), nội dung/truy vết và các warning hiển thị đủ, không tràn ngang. Vẫn nhiều cuộn trên mobile và chuỗi draft giữ tên trường máy (deadline_date) theo engine gốc; ghi nợ UX 017, không bịa sửa nội dung nguồn. Ảnh/log thô chỉ giữ local QA.
- 13:22: browser-pilot rerun PASS 30/30 trên 390/768/1440 px light/dark; kiểm trạng thái chặn, link B08/UD14, revoke/reset, đổi bước không mang kết quả sang bước mới; race 3/3 qua. Lint cuối và build pilot typecheck qua. Chạy lại default build và 6 smoke sau sửa UI nội bộ.
- 13:23: default final build + scanner + 6/6 browser qua; tổng 36 browser cases (6 default, 30 pilot) + 3 fault injection, 252 regression renders/166 links, 20 parity/45 negative/77 unittest. Kết luận TECHNICAL_OK_SCOPE, chưa UAT/AI/Office/nghiệp vụ/pháp lý. Chuẩn bị commit 21 tệp code/metadata/hồ sơ, không artefact build/raw evidence, branch guard false. Kiểm ref main/production trước commit giữ HEAD, Vercel production READY tại a8b2b54d; nhánh D chưa có deployment. Sau tạo Draft PR xác minh lại tree và ref/deploy, ghi hash/bằng chứng trong PR conversation.
- Quyết định bàn giao: giữ nguyên 25 task chưa nối, 6 alias chặn; chỉ đề xuất lát hồ sơ tiếp theo sau duyệt. Giữ 39 NEED REVIEW, D03/G01, 7/44, 5/36, SK04 T13 0/3 và T11 khóa. Không merge/deploy, phí API 0.
