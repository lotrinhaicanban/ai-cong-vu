# WEB-016E — Bàn giao bản nháp
Nhánh `codex/web-016e-online-workflows-office`, nối [D7 / Draft PR #57](https://github.com/lotrinhaicanban/ai-cong-vu/pull/57). [Thiết kế](TASK-WEB-016E-design.md) · [QA](TASK-WEB-016E-qa.md) · [Nhật ký](../PROJECT-LOG.md).

- Dành cho dev: dùng Node 22, Python, Playwright/Chromium và thư viện đọc `python-docx`, `openpyxl`, `lxml`; chạy `python development/online-first/qa-web-local.py --evidence-dir <đường-dẫn-mới-ngoài-repo>`. Không yêu cầu người học cài đặt.
- Mẫu thử nhanh: chọn **Nhận hồ sơ → đối chiếu → xác nhận** tại mục **Thực hành theo luồng** của Workspace opt-in. Kiểm lần chuyển cuối có 7 lượt nhận khai báo, trường ngày nhận không điền, và trạng thái chưa duyệt. Hoàn tất rồi tải Word/Excel, so mã kiểm tệp trong giao diện. Thử làm mới và khôi phục trong cùng tab.
- PDF chưa mở. Không thử trên Word/Excel desktop của người dùng và chưa nghiệm thu lớp thử. Không sửa nhánh main/production, không merge/deploy. Giữ khóa SK04/D03/G01 và không làm mất bằng chứng. WEB-017 cần duyệt riêng.
