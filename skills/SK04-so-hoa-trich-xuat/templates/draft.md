# Khung đầu ra SK04
## 1. DỰ THẢO — ĐÀO TẠO
Quyền đã được người dùng xác nhận ngoài nguồn (mã/phạm vi); chế độ thực tế, mã nguồn, phạm vi và giới hạn; bảng chuẩn mặc định:
| ID | Mã | Ngày | Nội dung | Số trang tài liệu | Vị trí nguồn |
|---|---|---|---|---|---|
| S1-R1 | Theo nguồn | Theo nguồn | Theo nguồn | Theo nguồn | Mã/trang/dòng |
## 2. Đối chiếu từng trường
| ID | Trường | Giá trị đọc được | Giá trị chuẩn | Vị trí | Trạng thái/lý do |
|---|---|---|---|---|---|
| S1-R1 | Theo yêu cầu | Nguyên văn | Giá trị cụ thể hoặc Chưa xác định | Theo nguồn | Khớp/thiếu/mờ/mâu thuẫn |
Nhật ký sửa nếu có: ID/trường/cũ/mới/nguồn/lý do/vai trò xác nhận/ngày. Không tự đánh dấu đã đối chiếu bản gốc.
## 3. Vấn đề và checklist
Thiếu trang, mờ, nghi trùng, sai kiểu, tổng/chênh lệch, giới hạn; an toàn, phạm vi, nguồn, kiểu, số dòng/tổng, đối chiếu bản gốc, chưa duyệt. TSV tùy chọn theo GATE 02: hướng dẫn Text trước khối, tách dòng nguy hiểm, ghi ID/lý do/số dòng xuất và tách, kiểm tra sau nhập. [An toàn Excel](../references/excel-safety.md). Nếu bị chặn an toàn chỉ cảnh báo.

Nếu chưa xác nhận quyền, chỉ hỏi quyền và kết thúc lượt, không dùng khung ba phần.

GATE 03: tất cả bảng lấy từ một dataset; ghi vị trí gốc và vị trí đính chính riêng, revision, thống kê nghiệp vụ và TSV riêng, trạng thái xuất NOT_REQUESTED/EXPORT_READY/EXPORT_PARTIAL/EXPORT_BLOCKED. Null hiển thị Chưa xác định. Chặn đầu ra không nhất quán.

## Đối chiếu đầu ra
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV có trường số lượng hoặc số trang tài liệu, luôn báo hai mục Tổng nghiệp vụ và Tổng phạm vi TSV dù người dùng không yêu cầu tính tổng riêng. Mỗi tổng ghi Chưa xác định nếu thiếu giá trị hoặc không đủ điều kiện cộng. Tổng phụ ghi phạm vi và không thay tổng toàn phần.

Nếu quyền nguồn đã xác nhận và ranh giới rõ, tự động cách ly toàn dòng nguy hiểm khỏi TSV, không xin lại đồng ý cách ly. Giữ dòng đó trong bảng nghiệp vụ và đối chiếu; trả TSV cho các dòng đủ điều kiện ngay trong cùng lượt nếu không có điều kiện EXPORT_BLOCKED.
