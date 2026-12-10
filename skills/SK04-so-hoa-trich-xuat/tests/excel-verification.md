# Kiểm chứng Excel

E1 ảnh, E2 nguyên văn, E3 byte TSV, E4 workbook thực tế. Chỉ nhập TSV đã kiểm tra độc lập; không nhập dòng nguy hiểm. Kiểm tra UTF-8, ID, số hàng/cột, tab và từng ô. Workbook mới, không macro hoặc kết nối ngoài. Chỉ định Text cho ID/mã/ngày/nội dung trước nhập; cột số chỉ dùng kiểu số khi mọi giá trị hợp lệ, nếu thiếu giữ Text và không coi thiếu là 0. Kiểm tra vùng thực tế, Go To Special > Formulas, không có công thức, số 0 đầu, ngày, tiếng Việt. Lưu phiên bản Excel, phương thức nhập, workbook và đối chiếu. Thiếu E4: BLOCKED nghiệm thu Excel.

## Đối chiếu đầu ra
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV có trường số lượng hoặc số trang tài liệu, luôn báo hai mục Tổng nghiệp vụ và Tổng phạm vi TSV dù người dùng không yêu cầu tính tổng riêng. Mỗi tổng ghi Chưa xác định nếu thiếu giá trị hoặc không đủ điều kiện cộng. Tổng phụ ghi phạm vi và không thay tổng toàn phần.

Nếu quyền nguồn đã xác nhận và ranh giới rõ, tự động cách ly toàn dòng nguy hiểm khỏi TSV, không xin lại đồng ý cách ly. Giữ dòng đó trong bảng nghiệp vụ và đối chiếu; trả TSV cho các dòng đủ điều kiện ngay trong cùng lượt nếu không có điều kiện EXPORT_BLOCKED.
