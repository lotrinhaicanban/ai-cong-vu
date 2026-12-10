# Kiểm chứng Excel

E1 ảnh, E2 nguyên văn, E3 byte TSV, E4 workbook thực tế. Chỉ nhập TSV đã kiểm tra độc lập; không nhập dòng nguy hiểm. Kiểm tra UTF-8, ID, số hàng/cột, tab và từng ô. Workbook mới, không macro hoặc kết nối ngoài. Chỉ định Text cho ID/mã/ngày/nội dung trước nhập; cột số chỉ dùng kiểu số khi mọi giá trị hợp lệ, nếu thiếu giữ Text và không coi thiếu là 0. Kiểm tra vùng thực tế, Go To Special > Formulas, không có công thức, số 0 đầu, ngày, tiếng Việt. Lưu phiên bản Excel, phương thức nhập, workbook và đối chiếu. Thiếu E4: BLOCKED nghiệm thu Excel.
