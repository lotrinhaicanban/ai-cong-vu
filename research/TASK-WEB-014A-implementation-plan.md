# WEB-014A — Kế hoạch triển khai (chưa được duyệt thực thi)
| Mốc | Phạm vi | Đầu ra đề xuất / cổng |
|---|---|---|
| WEB-014B | SK06 | Core 0.1 draft, prompt theo tác vụ, agenda engine, biên bản giả lập; kiểm phân biệt đề xuất/kết luận và nguồn |
| WEB-014C | SK07 | Tracker, lịch và deadline offline; đầu vào việc được duyệt; không lệ thuộc kết quả D03 |
| WEB-014D | SK08 | Source register, quote/ref, checklist hiệu lực và phạm vi; luật phải duyệt riêng; không đưa kết luận pháp lý tự động |
| WEB-014E | SK09 | Inventory/manifest và bàn giao; không OCR, không thay thế SK04 |
| WEB-014F | SK10 | Trường bảo vệ, draft thông tin nội bộ; không chức năng gửi |
| WEB-015 | Export Office và tích hợp nội bộ | Tái sử dụng renderer sau audit, text integrity, chống formula, QA Word/Excel/PDF thực tế |
| WEB-016 | Acceptance | Sàng lọc phân tầng, review chuyên môn/pháp lý, native riêng, duyệt release riêng |
Mỗi mốc riêng branch từ HEAD đã duyệt, chặn deploy trước push, draft PR; không tự start mốc sau. Chỉ bổ sung dependencies được duyệt. Đánh mã trước prompt, tách oracle. Giữ 8 bài và nội dung công khai V1.1 Beta đến khi có phê duyệt tích hợp.
