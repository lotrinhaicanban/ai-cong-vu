# WEB-016E — Luồng thực hành và tệp dự thảo trên trình duyệt
Base: WEB-016D7, [Draft PR #57](https://github.com/lotrinhaicanban/ai-cong-vu/pull/57). Chỉ trên Workspace opt-in. Mặc định và production không có engine, tệp mẫu luồng hoặc nút xuất mới. Không phí AI API, không tải hồ sơ lên, không xử lý dữ liệu thật.

## Phạm vi đã duyệt
| Luồng | Điểm chuyển và cổng |
|---|---|
| Giao ban | Biên bản → lọc việc bàn giao → theo dõi → hỏi phần thiếu. M04 có đối chiếu nguồn, chủ trì và mốc 16:00 20/12/2026 mới đi thành NV-H; M05 và việc còn nợ SK03 giữ lại. Hỏi đúng hai trường còn thiếu của NV-C. |
| Hồ sơ | Đối chiếu → bàn giao → xác nhận nhận khai báo. Đếm 7 dòng kể cả tên trùng. Không lấy ngày bàn giao thành ngày nhận. Không ghi đã kiểm hoặc đã duyệt. |
| Danh mục nguồn | Danh mục nguồn → danh mục hồ sơ dự kiến. Chỉ chuyển tên hai nguồn có đoạn khớp và metadata đủ để rà, không đưa S03; 0 tệp nhận và không sao chép hash đoạn thành hash tệp. |
| Chặn | Hai cạnh số liệu → công văn → thể thức; hai cạnh đối chiếu nguồn → tóm tắt → hỏi lại. Không có nút chạy các luồng bị khóa. SK04 khóa riêng. |

## Trạng thái và bằng chứng
- Trước mỗi lần chuyển, người học phải rà đủ bốn mục: nguồn, dữ kiện, phạm vi và dự thảo. Phiếu là khai báo học tập, không xác minh danh tính/thẩm quyền. Không gửi/ký/giao nhiệm vụ.
- Lưu trong phiên tab đúng mã luồng, khóa registry, ID ngẫu nhiên, dấu kiểm toàn vẹn, và danh sách phiếu đã rà. Không lưu văn bản, tệp Office hoặc toàn bộ kết quả. Khi làm mới trang, cần xác nhận quyền lại và bấm khôi phục; Worker dựng lại mọi bước từ fixture ghim. Không đồng bộ tab/thiết bị; cấm form tải dữ liệu. Bỏ xác nhận hoặc xóa phiên thì hủy bước đang chạy và xóa capsule. Hash không phải chữ ký.
- Xuất Word/Excel chỉ khi bản nháp đủ bước và replay qua kiểm. Tệp tóm lược các bước, SHA, dữ kiện chuyển, điểm giữ lại và đoạn nguồn cần rà. Excel giữ số ở kiểu số và chỉ ghi chuỗi tĩnh cho phần còn lại; không formula/macro/liên kết ngoài. UI trả SHA-256 tệp đối chiếu SHA phiên. PDF tắt riêng vì chưa có renderer browser đủ kiểm chứng văn bản/font; không đổi đuôi hay coi chức năng in là export. Không phải bộ Office nghiệp vụ đã nghiệm thu.
