# WEB-016C — Bàn giao nội bộ

Base: WEB-016B PR #48, HEAD 56a148cccbf9d4ea6f83ba9d03657f0926b7a9d8; branch codex/web-016c-workspace-online-mvp. Production baseline a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2. Guard deploymentEnabled=false trước tạo ref.

Đã viết mã route /workspace trực tiếp trong app Next.js, 3 bản port có parity và kiểm hợp đồng dữ liệu, liên kết bài học/ứng dụng/Lab. Không tạo launcher, ZIP cài đặt hay website mới. Chỉ dữ liệu giả lập đã ghim, không API, không gửi/lưu dữ liệu thật, không định dạng tài liệu Office ở giai đoạn C.

- [Thiết kế](TASK-WEB-016C-design.md)
- [QA và hướng dẫn developer](TASK-WEB-016C-qa.md)
- [Trang Workspace](../website/app/workspace/page.tsx)
- [Client](../website/app/workspace/client.tsx)
- [Engine browser](../website/lib/workspace/engine.ts)
- [Golden generator](../development/online-first/generate-web-golden.py)
- [Browser harness](../development/online-first/test-web-browser.cjs)

**Chưa đạt cổng build/browser.** Không có Node 22/dependency cache/Chromium binary trong môi trường hiện tại. Người học không cần thao tác gì lúc này. Bước tiếp theo ưu tiên hoàn tất QA kỹ thuật C trên runner có Node22 và Chromium, không đòi UAT hay API. Sau khi qua cổng và được chủ dự án duyệt mới WEB-016D. Không merge, deploy hay đổi production. SK04 khóa (T13 0/3, T11 0/3 khóa); giữ nợ SK03-D03, 7/44, 5/36, 39 NEED REVIEW và các bản ghi nguồn nguyên vẹn. 
