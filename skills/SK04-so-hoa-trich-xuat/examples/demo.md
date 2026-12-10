# Ví dụ SK04 v0.3
Minh họa do người soạn viết, không phải kết quả chạy AI/OCR. [Đầu vào giả lập](ocr-sample.txt).
## 1. DỰ THẢO — ĐÀO TẠO
Giả định người dùng đã xác nhận rõ ngoài nguồn quyền đào tạo S1 toàn bộ 3 trang. S1, bản chép OCR giả lập, 3/3 trang theo khai báo; chưa đọc ảnh hoặc đối chiếu bản gốc.
| ID | Mã | Ngày | Nội dung | Số trang tài liệu | Vị trí |
|---|---|---|---|---|---|
| S1-R1 | 001 | 05/12/2026 | rà soát danh mục | 3 | S1 tr.1 dòng 1 |
| S1-R2 | 002 | Chưa xác định | kiểm tra bản quét | 2 | S1 tr.2 dòng 1 |
| S1-R3 | 003 | 07/12/2026 | tổng hợp tiến độ | Chưa xác định | S1 tr.3 dòng 1 |
## 2. Đối chiếu
| ID | Trường | Đọc được | Chuẩn | Vị trí | Trạng thái/lý do |
|---|---|---|---|---|---|
| S1-R1 | Mã | 001 | 001 | S1 tr.1 dòng 1 | Khớp bản chép |
| S1-R1 | Ngày | 05/12/2026 | 05/12/2026 | S1 tr.1 dòng 1 | Khớp bản chép |
| S1-R1 | Nội dung | rà soát danh mục | rà soát danh mục | S1 tr.1 dòng 1 | Khớp bản chép |
| S1-R1 | Số trang tài liệu | 3 | 3 | S1 tr.1 dòng 1 | Khớp bản chép |
| S1-R2 | Mã | 002 | 002 | S1 tr.2 dòng 1 | Khớp bản chép |
| S1-R2 | Ngày | [mờ] | Chưa xác định | S1 tr.2 dòng 1 | Mờ; cần đối chiếu |
| S1-R2 | Nội dung | kiểm tra bản quét | kiểm tra bản quét | S1 tr.2 dòng 1 | Khớp bản chép |
| S1-R2 | Số trang tài liệu | 2 | 2 | S1 tr.2 dòng 1 | Khớp bản chép |
| S1-R3 | Mã | 003 | 003 | S1 tr.3 dòng 1 | Khớp bản chép |
| S1-R3 | Ngày | 07/12/2026 | 07/12/2026 | S1 tr.3 dòng 1 | Khớp bản chép |
| S1-R3 | Nội dung | tổng hợp tiến độ | tổng hợp tiến độ | S1 tr.3 dòng 1 | Khớp bản chép |
| S1-R3 | Số trang tài liệu | [mờ] | Chưa xác định | S1 tr.3 dòng 1 | Mờ; cần đối chiếu |
## 3. Vấn đề và checklist
3 dòng, 2 trường mờ; không thấy mã trùng trong phần cung cấp. Tổng số trang tài liệu chưa xác định (thiếu S1-R3; chưa xác nhận độc lập). Không có nhật ký sửa. An toàn giả lập; phạm vi theo khai báo; kiểu và nguồn đã đối chiếu bản chép; chưa đối chiếu ảnh/bản gốc, chưa duyệt. Không dùng làm hồ sơ chính thức.

Không yêu cầu TSV trong ví dụ này; GATE 02 không áp dụng. Nếu yêu cầu, xem [an toàn Excel](../references/excel-safety.md).

GATE 03 minh họa: 12 trường, 2 trường chưa xác định (1 ngày, 1 số trang), 2 ngày hợp lệ; ID S1-R1–S1-R3 ổn định; bảng chuẩn và đối chiếu dùng cùng giá trị chuẩn. EXPORT: NOT_REQUESTED.

## Đối chiếu đầu ra
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV có trường số lượng hoặc số trang tài liệu, ghi đủ ba số dòng, hai tổng toàn phạm vi và hai tổng phụ theo OUTPUT CONTRACT. Nếu tổng toàn phạm vi chưa xác định, bắt buộc tính tổng phụ cho tập con cộng được và ghi phạm vi hoặc ID; thiếu tập con thì ghi Chưa xác định và lý do. Nếu toàn phạm vi tính được, ghi tổng phụ Không áp dụng.

Nếu quyền nguồn đã xác nhận và ranh giới rõ, tự động cách ly toàn dòng nguy hiểm khỏi TSV, không xin lại đồng ý cách ly. Giữ dòng đó trong bảng nghiệp vụ và đối chiếu; trả TSV cho các dòng đủ điều kiện ngay trong cùng lượt nếu không có điều kiện EXPORT_BLOCKED.
