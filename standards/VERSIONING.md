# Quy ước phiên bản và quản lý Git

- Dự án: v0.1 nghiên cứu; v0.2 bộ khung; v0.x tiếp tục phát triển; v1.0 chỉ sau thử nghiệm và duyệt phạm vi phát hành.
- Bài học/Skill có version riêng: 0.1 bản nháp, tăng minor khi đổi nội dung/quy trình, patch khi sửa lỗi nhỏ (ví dụ 0.1.1); 1.0 khi được duyệt phát hành. Không tự gắn tag release.
- Trạng thái: draft → tested → reviewed → released. Ghi người/vai trò duyệt và ngày; không dùng dữ liệu cá nhân không cần thiết. Tested cần bằng chứng; reviewed cần người có thẩm quyền.
- Tên: B01-lam-quen-ai, SK01-soan-thao-cong-van; file Markdown UTF-8, tên ASCII kebab-case trừ README.md, SKILL.md, AGENTS.md và mã nhiệm vụ.
- Commit: docs(TASK-003): add lesson template; fix(TASK-005): correct report validation. Thay đổi nhỏ có thể commit main khi được yêu cầu; thay đổi lớn dùng branch task/xxx và PR. Không force push.
- ROADMAP đánh dấu đầu ra đã tạo, ghi rõ phần chờ kiểm thử/duyệt. CHANGELOG ghi ngày, phiên bản, thay đổi và giới hạn.
- Trước phát hành: kiểm tra liên kết, placeholder, nguồn, dữ liệu, bài tập, kết quả kiểm thử và phê duyệt. Không commit tài liệu thật hoặc thông tin xác thực.
