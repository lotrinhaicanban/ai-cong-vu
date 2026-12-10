# Kiểm chứng Excel

E1 ảnh, E2 nguyên văn, E3 byte TSV, E4 workbook thực tế. Chỉ nhập TSV đã kiểm tra độc lập; không nhập dòng nguy hiểm. Kiểm tra UTF-8, ID, số hàng/cột, tab và từng ô. Workbook mới, không macro hoặc kết nối ngoài. Chỉ định Text cho ID/mã/ngày/nội dung trước nhập; cột số chỉ dùng kiểu số khi mọi giá trị hợp lệ, nếu thiếu giữ Text và không coi thiếu là 0. Kiểm tra vùng thực tế, Go To Special > Formulas, không có công thức, số 0 đầu, ngày, tiếng Việt. Lưu phiên bản Excel, phương thức nhập, workbook và đối chiếu. Thiếu E4: BLOCKED nghiệm thu Excel.

## Đối chiếu FIX01
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV và có trường cần tính tổng, trình bày riêng tổng nghiệp vụ và tổng phạm vi TSV, kể cả Chưa xác định. Ghi rõ phạm vi từng tổng phụ.
