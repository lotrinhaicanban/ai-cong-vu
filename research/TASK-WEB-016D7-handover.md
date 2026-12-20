# WEB-016D7 — Bàn giao bản nháp
- Nhánh `codex/web-016d7-communication-completion-bridge`, tiếp nối D6 / [Draft PR #56](https://github.com/lotrinhaicanban/ai-cong-vu/pull/56). [Thiết kế](TASK-WEB-016D7-design.md) · [QA](TASK-WEB-016D7-qa.md) · [Nhật ký](../PROJECT-LOG.md).
- Dành cho dev: chạy `python development/online-first/qa-web-local.py --evidence-dir <thư-mục-mới-ngoài-repo>` với Node 22, Python, Chromium/Playwright. Người học không cần cài công cụ.
- Mẫu thử nhanh: mở Thông báo đổi lịch và chọn hai giờ giống nhau để thấy hệ thống dừng. Đặt giờ khác, kiểm đúng hai dòng lịch và nhãn chưa duyệt. Trong FAQ, mở Nguồn S01-D001 và so câu trả lời với trích dẫn. Mẫu biên tập chỉ giữ câu gốc, để người học tự sửa và rà lại ý nghĩa.
- 30/30 là phạm vi tác vụ **ứng viên** chạy trong Workspace opt-in; 6 alias legacy và SK04 vẫn khóa riêng. Chưa nghiệm thu người học, Office hoặc chuyên môn.
- WEB-016E là cổng riêng cho luồng nối tác vụ và Office trên trình duyệt; chưa triển khai. Không merge, deploy hay sửa production.
