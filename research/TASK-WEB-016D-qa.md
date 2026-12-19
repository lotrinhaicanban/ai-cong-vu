# WEB-016D — QA kỹ thuật (không phải nghiệm thu nghiệp vụ)
Ngày 19/12/2026 (+07). Branch `codex/web-016d-meeting-skill-bridge`, base PR #50 / `8cd1bcb8439f9f514025baf04b7fbbd365bedfba`. Chỉ dùng dữ liệu giả lập và local static export.

## Phạm vi và cách tái chạy
Developer: Node v22.24.0, npm lockfile cũ, Python, Playwright 1.62.1, Chromium 158.0.8127.0. Chạy `python development/online-first/qa-web-local.py --evidence-dir <new-folder-outside-repo>` (thiết lập CHROMIUM_PATH nếu cần). Không yêu cầu học viên cài phần mềm. Không gửi raw evidence/logs, không API, không deploy.

Kiểm core đầy đủ và input_sha256 từ Python thực chạy, không so với bản output viết tay. Replay deterministic, result integrity, worker gate, 45 ca âm bao gồm 9 ca mới (extra fields/fixture trái phép/legacy+candidate chưa nối), kiểm nội dung action-handoff/clarify, metadata 36 task. Snapshot nguyên byte theo Git tree, không thay đổi lịch sử.

## Kết quả đã ghi
| Hạng mục | Kết quả thực |
|---|---|
| Python reference + TS | 20 parity full core + input SHA, replay; 2 ca mới |
| Contract negatives | 45 bị từ chối như thiết kế |
| SK06 | M04 đủ đầu vào rà soát, dispatch false, bảo toàn điều kiện; M05 giữ lại, 4 lý do |
| SK10 | 2 requested_fields nguyên, thiếu deadline_date, DRAFT_LIMITED, không tự đặt hạn/gửi |
| Source invariants | 5 task, 36 metadata state, 8 related links, 13 pinned assets, guard false |
| Node worker_threads | 5 checks + termination (không tính browser) |
| Python unittest kế thừa | 77 qua |
| Lint, typecheck | qua |
| Default export | Build qua; 83 file, zero engine/bridge markers, 13 toolkit đúng hash, không SK04 quickstart |
| Browser default | 6 ca (3 viewport × 2 theme) |
| Regression course / lab / library | 8 bài, 40 bước; 40 cặp lab / 7 malformed; 30 ứng dụng, 6 truy vấn, 5 bộ lọc |
| Toolkit / Multi-AI | 13 tải đúng SHA; hai HTTP 404 SK04; 29 × 3 copy, UD04 manual |
| Beta regression | 252 lượt render, 166 link, kiểm 404 |
| Pilot export | 85 file, 2 engine marker, bridge marker có, 13 toolkit; build và lint/typecheck pilot qua |

Lần chạy wrapper đầu: tất cả giai đoạn đến build-pilot qua; browser-pilot FAIL tại locator role=alert (trùng Next route announcer). Sửa locator lọc nội dung, không thay cổng/không bỏ test. Race selector giới hạn đúng nav (tránh link trùng do bridge). Kiểm lại cùng static pilot export. Đã xem 2 ảnh render thực trên mobile light và desktop dark; phần review dài trên mobile, chuỗi draft hiển thị `deadline_date` theo core tham chiếu, UI đã ghi rõ “Hạn”; đánh dấu cải tiến trình bày WEB-017, không sửa kết quả chuẩn.

| Kiểm tra bổ sung | Kết quả chạy lại |
|---|---|
| Browser pilot | 30/30 (5 task × 3 viewport × 2 theme) · cổng quyền/source preview và revoke/reset, SK04/alias/route chưa nối chặn; liên kết B08/UD14 và cũ; chuyển bước reset |
| Browser fault injection | 3/3 timeout/revoke/switch và retry; thông báo lỗi trễ không thay phiên |
| Lint sau thu gọn UI | qua |

Tất cả kiểm tra là QA kỹ thuật, không tính PROMPT_AI/NATIVE/OFFICE/UAT. Không có request AI API, chi phí 0 USD; không thêm dependency; không PASS nghiệp vụ mới, giữ 39 NEED REVIEW, 7/44 và 5/36, nợ D03/G01, SK04 T13 0/3, T11 0/3 khóa.

**13:23 final default rerun:** npm run build qua, 83 file, 0 engine marker/0 bridge marker (scanner assert), 13 toolkit đúng SHA, no SK04 signatures; 6/6 browser mặc định qua. Kết luận kỹ thuật: TECHNICAL_OK_SCOPE (wrapper giai đoạn đầu + chạy lại test sửa selector + final default); không gọi lượt wrapper fail là PASS. Bảo lưu core/reference/pins, các nợ và cổng. Chưa phê duyệt phân phối.
