# Canonical Dataset

Một tập logic duy nhất, không cần database. Mỗi trường: row_id, field, source_id, source_location, raw_value, canonical_value, data_type, status, reason, excel_risk, export_eligible, revision, correction_source, correction_location. Null logic hiển thị Chưa xác định. ID ổn định; giữ revision và nguồn gốc. GATE 01 → 03A → 02 nếu yêu cầu → 03B. Kiểm tra nguồn trước, đối chiếu đầu ra sau. Thống kê riêng nghiệp vụ và TSV.

## Điều kiện bất biến
- INV01: Quyền từng nguồn
- INV02: ID duy nhất và ổn định
- INV03: Giữ gốc và lịch sử
- INV04: Chuẩn đúng nguồn
- INV05: Thiếu không là 0
- INV06: Một giá trị chuẩn cho mọi đầu ra
- INV07: Thống kê đúng phạm vi và đơn vị
- INV08: Quét gốc và chuẩn
- INV09: Không xuất dòng cách ly hoặc tiêu đề nguy hiểm
- INV10: Đúng cấu trúc và đủ dòng hợp lệ
- INV11: Đính chính có căn cứ và đồng bộ
- INV12: Không tự chứng nhận kiểm chứng

## Đối chiếu đầu ra
Giữ cùng ID trích xuất đầy đủ, kể cả tiền tố nguồn, trong bảng chuẩn, đối chiếu, TSV và danh sách liên quan. Đối chiếu ghi giá trị chuẩn cụ thể từng ô. Khi yêu cầu TSV có trường số lượng hoặc số trang tài liệu, ghi đủ ba số dòng, hai tổng toàn phạm vi và hai tổng phụ theo OUTPUT CONTRACT. Nếu tổng toàn phạm vi chưa xác định, bắt buộc tính tổng phụ cho tập con cộng được và ghi phạm vi hoặc ID; thiếu tập con thì ghi Chưa xác định và lý do. Nếu toàn phạm vi tính được, ghi tổng phụ Không áp dụng.

Nếu quyền nguồn đã xác nhận và ranh giới rõ, tự động cách ly toàn dòng nguy hiểm khỏi TSV, không xin lại đồng ý cách ly. Giữ dòng đó trong bảng nghiệp vụ và đối chiếu; trả TSV cho các dòng đủ điều kiện ngay trong cùng lượt nếu không có điều kiện EXPORT_BLOCKED.
