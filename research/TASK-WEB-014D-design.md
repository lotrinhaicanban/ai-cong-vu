# WEB-014D — SK08 Professional v0.1 DRAFT
## Kiến trúc
Gate -> Source Indexer (SK06/SK07 nguyên byte) -> kiểm metadata/quote exact -> bảng scope và ngày literal -> nhận định/khác biệt chờ review -> 6 view -> JSON/MD/CSV. AI tùy chọn gợi ý diễn đạt; không tra cứu/đọc URL. DRAFT_REVIEW không phải reviewed/released. No API.
| View | Quy tắc |
|---|---|
| source-list | Danh mục nguồn, mã mô phỏng, title, version, issuer, locator fixture và checked_at; thiếu trường/ngày không trùng as_of/chưa xác nhận -> UNKNOWN_REVIEW |
| scope-check | So khớp nguyên văn đối tượng khai báo; không suy điều kiện áp dụng/ngoại lệ |
| effectiveness | So as_of với hai mốc ISO khai báo, cả hai biên; chưa xác minh hoặc khác đối tượng/có nhóm chưa xử lý -> UNKNOWN_REVIEW. Trong khoảng vẫn không chứng minh hiệu lực |
| claim-check | Quote/ref/hash, cặp offset Unicode, nguyên đoạn ngữ cảnh, missing IDs; giữ nhận định riêng, không khẳng định quote chứng minh nhận định |
| conflict | So giá trị literal từ các citation được người vận hành nhóm; thiếu/khác biệt đưa chờ; không chọn ưu tiên |
| questions | Sinh câu hỏi theo metadata, phạm vi, khoảng ngày, claim và nhóm khác biệt; không cần AI |
## Quyết định bổ sung cho độ tin cậy
- Chỉ locator fixture:SK08/... và mã quy tắc R-...; dùng R-A/R-B hư cấu, không số hiệu thật. Chỉ nguồn được phép, không nhận URL hay file tùy ý ngoài JSON. Cờ quyền là lời khai, không phải kiểm tra quyền hoặc phát hiện nhạy cảm.
- Mỗi citation và metadata có evidence gắn ref + sha + quote; kiểm literal fields, nếu quote lặp lưu toàn bộ offsets, không chọn lần đầu. Đúng kỹ thuật chưa chứng minh ý nghĩa hoặc vai trò.
- Không so ngày hệ thống; as_of do người vận hành khai báo. Ngày kiểm khác as_of đều chờ kiểm, không suy còn hiệu lực. Không tính thời hạn pháp lý; không dò bản sửa, hợp nhất, hiệu lực từng phần.
- Khác biệt khai báo có thể do phạm vi, phiên bản, điều kiện hoặc giá trị; không chứng minh mâu thuẫn pháp lý. Không tự phát hiện ngoài nhóm. Cả hai mã bị đánh dấu review, giữ trạng thái literal tách khỏi kết luận pháp lý.
- Legal validity luôn UNKNOWN_NOT_VERIFIED; legal_conclusion=false; quote_match không khẳng định claim. Review xác nhận là khai báo trong mẫu, không chữ ký. Không tự cấp phép, tư vấn quyết định, phát hành hay chuyển SK01/SK05.
- Chỉ prompt theo view, SHA packet ràng buộc view/as_of/source; không gửi đoạn không chọn. Checker kiểm cấu trúc/quote/ref, không đánh giá ngữ nghĩa. Cổng thực tế mở văn bản gốc và review bởi người có thẩm quyền.
