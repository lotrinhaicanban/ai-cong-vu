# Nhật ký chuẩn bị phát hành AI Công Vụ
Các mốc thử nội bộ trước đó giữ trong chuỗi nhánh thử, không sao chép hồ sơ thử vào nhánh đề xuất.

### 2026-12-21 09:38 +07 · WEB-019A — Bắt đầu
- Chủ dự án yêu cầu tinh giản giáo trình, triển khai thay đổi và kiểm lại; chỉ đề xuất nếu đạt, anh duyệt phát hành riêng. Base production `a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2`, nhánh riêng `codex/web-019a-course-beta-candidate`.
- Tách cải tiến B01–B08 khỏi chuỗi Workspace thử nghiệm. Chủ dự án đã vận hành bản thử cục bộ trên Windows; chưa có kết quả cụ thể về khôi phục, mở Word/Excel hoặc lượt người mới độc lập. Không nâng thành UAT hoàn tất hoặc căn cứ mở Workspace.
- Giữ giáo trình/đầu ra gốc, 8 bài/40 bước, phòng thực hành hiện tại, V1.1 Beta, mọi khóa và dữ liệu. Không thêm AI API, dependency, mã pilot hoặc tài liệu riêng vào bản xuất. Không sửa main/production, merge, deploy hoặc Preview.
- Rà mạch học và tài liệu về viết rõ, thu gọn chi tiết, reflow. Chuyển sang một chỉ dẫn ngắn mỗi bước, ví dụ nhỏ nhìn thấy ngay, chi tiết nguyên văn mở khi cần; giữ cảnh báo và kiểm chứng ngay trong luồng. Tách CTA vào Tự làm và bộ chọn AI khỏi phần đọc. Không đưa Workspace pilot sang nhánh này.
- Rà giao diện B01 tại 390 px: phát hiện “Bước tiếp” và “Bài tiếp theo” cùng kiểu nút chính dễ nhầm. Hạ điều hướng giữa bài xuống nút phụ; đưa hai mục đọc thêm của phần Tự làm xuống dưới hai nút sao chép. Giữ nguyên mốc và nội dung nguồn. Dựng và chạy lại trên bản sửa cuối.
- 09:44 ICT: ứng viên đạt QA kỹ thuật. Bản cuối 64 lượt giao diện, đủ 8/40, bàn phím, CTA và reflow; so ở 390 px sáng giảm chữ hiện sẵn 7.375 → 2.899, B01 1.428 → 402. Giữ 29 nguồn, 13 toolkit; 252 render/166 link, cả sáu bộ legacy qua. ZIP riêng để người duyệt xem cục bộ khớp bản xuất; Workspace và hai URL SK04 404.
- Chốt đề xuất chỉ cập nhật giáo trình, không mở Workspace; chưa có diễn tập với người mới cho bản này. Bàn giao [QA](research/TASK-WEB-019A-qa.md) và [phương án](research/TASK-WEB-019A-release-proposal.md). Chờ chủ dự án quyết định; không merge, không deploy, không thay production.
