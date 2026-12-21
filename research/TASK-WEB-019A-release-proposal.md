# WEB-019A — Phương án phát hành để duyệt
**Chỉ giáo trình. Chưa duyệt merge/deploy.** Không thay cấu hình production, không mở Workspace hoặc thay khóa SK04.

- Bản hiện tại và mốc rollback: production `a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2`. Nhánh đề xuất `codex/web-019a-course-beta-candidate`, base trực tiếp production, không đưa stack #59/#60 vào. Giữ V1.1 Beta, route và dữ liệu cũ, không công bố version mới từ nhánh nháp.
- [Thiết kế](TASK-WEB-019A-design.md) · [QA](TASK-WEB-019A-qa.md) · [Nhật ký](../PROJECT-LOG.md).
- Trước phát hành: chờ chủ dự án duyệt đúng commit; xác minh candidate/base SHA, diff allowlist, trạng thái production và rollback, các cổng nguồn, render, link, dữ liệu giả lập và SK04. Nếu production hoặc candidate đổi, dựng và kiểm lại trước khi quyết định; không phát hành nhờ kết quả của một commit khác.
- Chỉ sau duyệt riêng: cập nhật nhánh production từ đúng candidate đã kiểm và xác minh Vercel READY thuộc commit được duyệt; smoke homepage, /learn, B01–B08, bước Tự làm, /lab, Premium, bộ tải và 404 cho `/workspace/` cùng 2 đường dẫn SK04. Nếu sai commit, cổng dữ liệu, lộ pilot, lỗi học hoặc tải trọng yếu: dừng, ghi lỗi, báo chủ dự án; dùng mốc rollback đã xác minh khi được duyệt.
- Ranh giới bằng chứng: kiểm kỹ thuật và local không chứng minh học viên mới tự học. Lượt Windows với Giao ban không phải kiểm thử tính năng xuất hiện ở bản giáo trình này; giữ riêng WEB-018. Nếu muốn đưa Giao ban lên Beta, cần phê duyệt một candidate riêng, không bật cờ rộng của pilot.
