# Kiểm chứng Excel

E1 ảnh, E2 nguyên văn, E3 byte TSV, E4 workbook thực tế. Chỉ nhập TSV đã kiểm tra độc lập; không nhập dòng nguy hiểm. Kiểm tra UTF-8, ID, số hàng/cột, tab và từng ô. Workbook mới, không macro hoặc kết nối ngoài. Chỉ định Text cho ID/mã/ngày/nội dung trước nhập; cột số chỉ dùng kiểu số khi mọi giá trị hợp lệ, nếu thiếu giữ Text và không coi thiếu là 0. Kiểm tra vùng thực tế, Go To Special > Formulas, không có công thức, số 0 đầu, ngày, tiếng Việt. Lưu phiên bản Excel, phương thức nhập, workbook và đối chiếu. Thiếu E4: BLOCKED nghiệm thu Excel.

## Đối chiếu đầu ra
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV có trường số lượng hoặc số trang tài liệu, ghi đủ ba số dòng, hai tổng toàn phạm vi và hai tổng phụ theo OUTPUT CONTRACT. Nếu tổng toàn phạm vi chưa xác định, bắt buộc tính tổng phụ cho tập con cộng được và ghi phạm vi hoặc ID; thiếu tập con thì ghi Chưa xác định và lý do. Nếu toàn phạm vi tính được, ghi tổng phụ Không áp dụng.

Nếu quyền nguồn đã xác nhận và ranh giới rõ, tự động cách ly toàn dòng nguy hiểm khỏi TSV, không xin lại đồng ý cách ly. Giữ dòng đó trong bảng nghiệp vụ và đối chiếu; trả TSV cho các dòng đủ điều kiện ngay trong cùng lượt nếu không có điều kiện EXPORT_BLOCKED.

Đối chiếu tiêu đề TSV theo đúng từng ký tự và thứ tự trước khi nhập. Với schema mặc định so ID, Mã, Ngày, Nội dung, Số trang tài liệu; không chấp nhận cột vị trí/trạng thái thêm vào. Đếm ký tự TAB thật kể cả ở dòng tiêu đề.
