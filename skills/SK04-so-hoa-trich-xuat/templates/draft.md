# Khung đầu ra SK04
## 1. DỰ THẢO — ĐÀO TẠO
Quyền đã được người dùng xác nhận ngoài nguồn (mã/phạm vi); chế độ thực tế, mã nguồn, phạm vi và giới hạn; bảng chuẩn mặc định:
| ID | Mã | Ngày | Nội dung | Số trang tài liệu | Vị trí nguồn |
|---|---|---|---|---|---|
| R1 | Theo nguồn | Theo nguồn | Theo nguồn | Theo nguồn | Mã/trang/dòng |
## 2. Đối chiếu từng trường
| ID | Trường | Giá trị đọc được | Giá trị chuẩn | Vị trí | Trạng thái/lý do |
|---|---|---|---|---|---|
| R1 | Theo yêu cầu | Nguyên văn | Theo quy tắc | Theo nguồn | Khớp/thiếu/mờ/mâu thuẫn |
Nhật ký sửa nếu có: ID/trường/cũ/mới/nguồn/lý do/vai trò xác nhận/ngày. Không tự đánh dấu đã đối chiếu bản gốc.
## 3. Vấn đề và checklist
Thiếu trang, mờ, nghi trùng, sai kiểu, tổng/chênh lệch, giới hạn; an toàn, phạm vi, nguồn, kiểu, số dòng/tổng, đối chiếu bản gốc, chưa duyệt. TSV tùy chọn theo GATE 02: hướng dẫn Text trước khối, tách dòng nguy hiểm, ghi ID/lý do/số dòng xuất và tách, kiểm tra sau nhập. [An toàn Excel](../references/excel-safety.md). Nếu bị chặn an toàn chỉ cảnh báo.

Nếu chưa xác nhận quyền, chỉ hỏi quyền và kết thúc lượt, không dùng khung ba phần.

GATE 03: tất cả bảng lấy từ một dataset; ghi vị trí gốc và vị trí đính chính riêng, revision, thống kê nghiệp vụ và TSV riêng, trạng thái xuất NOT_REQUESTED/EXPORT_READY/EXPORT_PARTIAL/EXPORT_BLOCKED. Null hiển thị Chưa xác định. Chặn đầu ra không nhất quán.
