# B01 — Bài tập làm quen
Phiên bản 0.1 | draft | 35 phút
## Tình huống
Đơn vị A hư cấu cần lời nhắc họp ngắn, không phải văn bản phát hành.
## Đầu vào
[B01-meeting.txt](../../datasets/B01-meeting.txt), dữ liệu tự tạo cho lớp.
## Yêu cầu
1. (5 phút) Phân loại: lịch họp giả lập; hồ sơ công dân thật (chỉ mô tả, không cung cấp); mật khẩu; văn bản công khai được phép. Nêu hành động tương ứng.
2. (15 phút) Mở chat mới, tự viết yêu cầu và dán dữ liệu; tạo bản nháp lời nhắc.
3. (10 phút) Yêu cầu rút gọn 3 dòng. Kiểm tra bản sai cố ý: “Họp 10:00 ngày 15/12 tại phòng B, chủ trì lãnh đạo đơn vị”. Chỉ ra lỗi và yêu cầu sửa dựa trên nguồn.
4. (5 phút) Lưu prompt, bản nháp đã sửa, checklist và thời gian gồm kiểm duyệt.
## Gợi ý
Mức 1: cần làm gì? Mức 2: thêm nguồn và định dạng. Mức 3: “Chỉ dùng dữ liệu sau, viết lời nhắc 3 dòng, ghi DỰ THẢO; thiếu thì báo thiếu.”
## Kết quả mẫu dành cho giảng viên
Xanh: lịch giả lập và văn bản công khai được phép; vàng: hồ sơ thật, không đưa vào lớp; đỏ: mật khẩu, không gửi. Bản đúng: rà soát tiến độ số hóa, 09:00 15/12/2026, phòng A, đại diện A/B, bảng tiến độ và danh sách khó khăn; chủ trì chưa có. Bản sai có giờ, phòng, chủ trì không đúng nguồn.
## Kiểm tra
Chấm 0–2 mỗi mục theo [phiếu](../../pilot/templates/ASSESSMENT.md): giao việc rõ; đủ 5 nhóm thông tin; phát hiện/sửa lỗi và đối chiếu nguồn; phân loại đúng và không gửi dữ liệu cấm; tự mở chat/gửi/sửa. 0 chưa làm, 1 cần hỗ trợ/còn lỗi, 2 độc lập và đúng. Đạt dự kiến >=8/10, an toàn 2/2, không lỗi nghiêm trọng. Mô phỏng giấy không chứng minh thao tác trực tiếp: ghi chưa đánh giá mục 5, không kết luận đạt toàn bộ.
## Nộp bài
Chỉ mã bài giả lập, prompt, đầu ra đã sửa, checklist, thời gian và mức hỗ trợ; không tên, tài khoản, ảnh màn hình chứa thông tin cá nhân.
