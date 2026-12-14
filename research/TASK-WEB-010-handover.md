# Bàn giao phát triển · 14/12/2026

Production đã kiểm trước khi làm 81dc080ef8311a832d4e1bbbda0f6f7311dbe69b. Các bản mới chỉ phục vụ rà soát mã. Không phát hành hay tự động tích hợp. Hoãn UAT, Free, Excel thủ công. Không thay bằng chứng 7/44 và 5/36.

## Thứ tự rà PR

- [WEB-009C #16](https://github.com/lotrinhaicanban/ai-cong-vu/pull/16) · 3b47f5e54c9155576c79872a6d2f7714918e43e6 · SK01 v0.3 và nguyên mẫu công văn DOCX
- [WEB-009D #17](https://github.com/lotrinhaicanban/ai-cong-vu/pull/17) · 10bbfdd409a84e76874a2c8d93397eb39b30fce5 · Khóa hồi quy SK04 FIX03 và kiểm tra tĩnh
- [WEB-009E #18](https://github.com/lotrinhaicanban/ai-cong-vu/pull/18) · 0b51375fa8b6b450d8cbefed087a8f61cc403388 · SK02, SK03 và xuất báo cáo XLSX, DOCX
- [WEB-009F #19](https://github.com/lotrinhaicanban/ai-cong-vu/pull/19) · 218deae2f8913b086789c37d2d741ff6e9d4bddc · SK05 và đối chiếu bản trình bày
- [WEB-009G #20](https://github.com/lotrinhaicanban/ai-cong-vu/pull/20) · 1273253d907cb9714a7810522b8faf5ec07adf91 · Bộ tải 5 Skill đào tạo

C và D cùng xuất phát từ production. D đứng riêng, không nằm trong bản web. E dựa trên C, F trên E, G trên F, WEB-010 trên G. Khi được phép tích hợp, kiểm lại nhánh đích của PR kế tiếp sau mỗi lần hợp nhất. Tránh xóa nhánh nền khi còn PR phụ thuộc. Kiểm lại cấu hình chặn theo nhánh và chạy QA lại trên cây tích hợp. Production vẫn bật auto-deploy, cần duyệt riêng trước bất kỳ merge nào vào production.

## Vận hành bản đào tạo

Mở Giáo trình để bắt đầu hoặc học tiếp. Tiến độ tự đánh dấu lưu tại trình duyệt nếu được phép, không chứng nhận năng lực. Thư viện ứng dụng dẫn đến bài học và nhiệm vụ. Chỉ xác nhận quyền với dữ liệu giả lập đã xem. Không đưa dữ liệu nghiệp vụ thật vào chat. Từ AI Skills chọn nghiệp vụ, tải TXT cho Free, MD để chuẩn bị thông tin, ZIP cho nền tảng hỗ trợ. Không cấp quyền công cụ. Đối chiếu thủ công, không dùng để ban hành.

Xem [hướng dẫn Office và ứng viên](../development/README.md), [bộ nghiệm thu](TASK-WEB-010-acceptance.md), [báo cáo QA](TASK-WEB-010-qa.md). Nhánh website không chứa bản sửa FIX03 trong tài nguyên công khai. Giữ khóa HTML Premium ở hai đường dẫn media và public. Không thay hash allowlist khi chưa kiểm nội dung.
