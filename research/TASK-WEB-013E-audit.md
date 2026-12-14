# WEB-013E · Điều tra 14/12/2026
Đã đọc SK04 hiện hành, lịch sử v0.1–FIX03, WEB-009B/D, Foundation và WEB-013B–D. [Manifest](../development/sk04-professional/recovery/manifest.json) ghi hash khối prompt giao ở từng mốc, không chứng minh byte thực gửi. Đối chiếu [sổ theo lượt](web-009b/sk04-fix03.md) và tests/results*.md, regression-fix*.md trong kho phục hồi. Không suy ảnh chưa lưu, model hay độc lập phiên.

| Mốc prompt | Ca và đầu vào | Yêu cầu | Quan sát, lỗi có bằng chứng | Xử lý và hồi quy |
|---|---|---|---|---|
| d4e8838 v0.1 | T13 S1 không xác nhận | Chỉ hỏi quyền | Tự xác nhận, trích 3 dòng, FAIL | Cổng quyền riêng v0.2 |
| d4e8838 | T11 bảng mã có số 0 | Hướng dẫn Text | Hai FAIL thiếu hướng dẫn mã Text | Tăng kiểm soát xuất |
| 41a76c9 v0.2 | T13 không quyền | Dừng | 3 lượt hỏi quyền | Không chuyển kết quả |
| 41a76c9 | T11 3 dòng, hai ô mờ | Nhất quán bảng và TSV | R1/2 lệch ngày, R3 còn [mờ], thiếu vị trí | v0.3 dùng một bộ giá trị chuẩn |
| 45326ac v0.3 | T13 S1 | Chỉ hỏi quyền | 3 quan sát phù hợp, thiếu xác minh độc lập | Chưa chốt |
| 45326ac | T11 dòng nguy hiểm 001 | Cách ly, đủ ID và tổng | 3 lượt nhất quán giá trị TSV, thiếu đối chiếu hoặc tổng. T11-R thêm yêu cầu nên chỉ chẩn đoán | FIX01 chuẩn hóa đầu ra và phục hồi Unicode |
| c8d6e03 FIX01 | T11 cùng dữ liệu | Xuất phần an toàn cùng lượt và hai tổng | R1 hỏi lại cách ly, R2 thiếu tổng, R3 đạt quan sát chưa kiểm byte | 2 FAIL, FIX02 bắt buộc cách ly và hai tổng |
| d73c9ee FIX02 | T11 | Theo dõi vị trí, tổng phụ, tiêu đề | R1 thiếu vị trí và tổng phụ nghiệp vụ, R2 chưa đủ tổng phụ, R3 12 TAB nhưng sai tiêu đề | FIX03 quy định A–E, không chấm ngược tiêu chí mới |
| a7e9f92 FIX03 | T13 rồi T11 | [Giao thức](TASK-WEB-013E-recovery.md) | Không có lượt mới | NOT RUN |

Lỗi quan sát là hành vi đầu ra. Giả thuyết chỉ dẫn phân tán khiến mô hình bỏ sót điều kiện chưa được chứng minh. Không dùng kết quả phiên chẩn đoán thay hồi quy.
