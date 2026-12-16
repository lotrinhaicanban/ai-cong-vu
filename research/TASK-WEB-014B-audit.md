# TASK-WEB-014B — Baseline và phạm vi
16/12/2026 · Chủ dự án duyệt WEB-014A, danh mục SK06–SK10 và triển khai riêng B.

- Draft PR #36 mở, chưa merge, mergeable; HEAD nền 19ef27f0177b13b223e32bf2b0b28e332f16bcc0, tree d6dc38e5b32d42ea40ca980722ed796bf83dbce6. Tree recursive 911 mục, 780 blobs, không bị cắt.
- Nhánh dự kiến codex/web-014b-sk06-professional; đích WEB-014A; trước push phải chặn Git deploy đúng tên nhánh. Main và production giữ nguyên. Vercel production READY, a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2.
- [Thiết kế SK06 đã duyệt](../development/skill-expansion/SK06/design.md) và [kiến trúc](TASK-WEB-014A-hybrid-architecture.md) là nguồn phạm vi. UD26/27/30, B01/B02/B08: thêm quy trình chuyên nghiệp, không sửa bài học/ứng dụng công khai.
- SK03-D03 nợ DEBT-SK03-001: định danh đoạn bằng công cụ trước khi đưa AI, không kế thừa kết quả SK03.
- Giữ các file thiết kế SK07–SK10 ở trạng thái DESIGN_DRAFT; không phát triển C–F. Giữ SK01–SK05, SK04 khóa, T13 0/3, T11 0/3 khóa, FIX03 NOT RUN, 7/44 và 5/36, 39 record NEED REVIEW. Không đưa ZIP phiên gốc vào Git.
- Chỉ nguồn giả lập; không thêm dependency runtime, không chạy API. Không phát hành Skill ZIP/TXT công khai, không tích hợp website. Đầu ra MD/JSON/CSV để thử luồng; DOCX/XLSX/PDF và QA Office ở WEB-015.
