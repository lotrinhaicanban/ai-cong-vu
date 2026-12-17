# WEB-016A — Tích hợp website: ranh giới pilot

Không tạo route public, không đưa gói draft vào toolkit, không triển khai server/API. Pilot chỉ chạy trong ZIP nội bộ. Không thêm endpoint localhost hoặc browser bridge truy cập file. Không đăng dữ liệu, phiếu hoặc raw evidence lên GitHub; chỉ mã nguồn và hồ sơ QA giả lập tổng hợp.
   
Bước sau khi chủ dự án duyệt UAT và chuyên môn: thiết kế trang hướng dẫn / tải bản nội bộ đã được duyệt, xác minh hash và version, tải riêng theo quyền; không tự chạy phần mềm khi click. Nếu cần mở nguồn thật hoặc dữ liệu nhạy cảm, phải có quyết định quyền, threat model và kiến trúc sandbox riêng, không dùng prototype mẫu. Phát hành phải được cấp phép riêng và chỉ triển khai sau phê duyệt. Website hiện có giữ 8 bài/40 bước/30 ứng dụng/29 biểu mẫu, không thêm Skill public. SK04 không được mở lại ở pilot; T13 0/3, T11 0/3 khóa.
