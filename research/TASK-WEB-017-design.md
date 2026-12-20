# WEB-017 — Chuẩn hóa trải nghiệm khóa học
Ngày 21/12/2026 (+07) · bản nháp từ WEB-016E / Draft PR #58.

## Vấn đề và thay đổi
- Ở trang bài, bộ chọn nền tảng đứng trước lộ trình, còn thao tác thực hành nằm sau một số bước. Trên màn hình nhỏ, phần đầu nay nêu một đầu ra theo từng bài và có nút **Bắt đầu thực hành**. Nút mở đúng **Tự làm**, đưa tiêu điểm tới đó khi dùng bàn phím và không tự chạy tác vụ.
- Dùng lại hình chủ đề cục bộ đã có trong giáo trình (không tải ảnh ngoài), ngay cạnh tên bài. Mỗi bài có cùng trật tự **Tình huống → Hiểu nhanh → Xem mẫu → Tự làm → Kiểm chứng**, giữ cách xem từng phần và toàn bài, các mốc trực tiếp, liên kết và tiến độ.
- Đặt chọn nền tảng cạnh thao tác thực hành và nhắc dùng dữ liệu đã được phép ở đầu bước. Prompt và dữ liệu thu gọn nhưng vẫn mở được nguyên văn để sao chép thủ công. Không thêm bài, đáp án, dữ liệu, AI API, dependency hay cơ chế đánh dấu hoàn thành tự động.
- Trong Workspace opt-in, sau tải lại cùng tab, phiên đang lưu có nút **Tiếp tục: [tên luồng]**. Mẫu khác là một lựa chọn riêng, có nút giữ phiên. Không ghi đè cho tới khi lần bắt đầu mới thành công; khôi phục vẫn qua cổng mẫu giả lập và replay. Chỉ khôi phục các bước đã chạy; không khôi phục ô rà đang tick dở/không đồng bộ giữa tab hoặc thiết bị. Không đổi các định dạng mở/tắt của E.

## Cổng
Không mở khóa SK04, không đổi D03/G01, trạng thái dữ liệu hoặc tài liệu nguồn. Không merge, deploy, kiểm thử lớp hay phát hành.
