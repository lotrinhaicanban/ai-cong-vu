# Bàn giao WEB-013J-FIX01 · 16/12/2026

Nhánh codex/web-013j-fix01-final-stabilization tách từ b047c5f của PR #33. Dùng Draft PR vào nhánh J, chặn deploy. Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2 giữ nguyên.

- [Đối soát 37 lượt](TASK-WEB-013J-FIX01-audit.md) và [tám nhận xét, kiểm tra G01](TASK-WEB-013J-FIX01-findings.md).
- [Thay đổi](TASK-WEB-013J-FIX01-changes.md), [hồi quy](TASK-WEB-013J-FIX01-regression.md), [QA](TASK-WEB-013J-FIX01-qa.md) và [điều kiện WEB-014](TASK-WEB-014-readiness.md).
- Không thay phiên bản, core hoặc ZIP. SK01 0.6, SK02 0.3, SK03 0.5, SK04 0.4 nội bộ, SK05 0.5. Giữ 7/44, 5/36, FIX03 NOT RUN, T13 0/3, T11 0/3 khóa. Đổi duy nhất revision fixture D03.
- [Lite](../development/quality/automation/free-lite/FREE-TEST-LITE.html) mặc định một ca NOT RUN. [Hướng dẫn](../development/quality/automation/free-lite/HUONG-DAN.md). Không chạy thêm G01. Không đưa bộ công cụ lên website.
- Gói AI-Cong-Vu-WEB-013J-FIX01.zip gồm 15 tệp, SHA-256 87533dc86be04922372d79dadbcf3b8d8ca4013f0a9b287bca4457ba1ca7b506. Đã kiểm CRC và từng byte, mở bản bàn giao bằng Edge ở 390 px. Tái tạo bằng python development/quality/hybrid/delivery.py với đường dẫn thư mục riêng. Gói có trích xuất và ảnh G01 để người kiểm đối chiếu, không đính kèm vào D03.
- Chi phí API 0. Chưa duyệt nghiệp vụ, chưa đủ điều kiện bắt đầu WEB-014 hoặc phát hành. Cần quyết định người chấm và chủ dự án.
