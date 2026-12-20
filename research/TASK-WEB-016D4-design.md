# WEB-016D4 — Online Skill Bridge · SK07
20/12/2026 (+07) · bản thử nội bộ. Nền: [D3 Draft PR #53](https://github.com/lotrinhaicanban/ai-cong-vu/pull/53), `a4bc60986cf42a58240cd75565962e3c50f60cf7`.

Dùng lại fixture giả lập và engine tham chiếu SK07 v0.1 đã ghim; Worker trong trình duyệt tạo kết quả xác định. Không sửa fixture gốc, registry Python hoặc thuật toán tham chiếu. Người học chỉ chọn ngày đối chiếu mô phỏng, không khai dữ liệu thật. Đọc nguồn trước khi chạy; đổi ngày, đổi mẫu hoặc bỏ xác nhận sẽ xóa bản nháp đang xem.

| Mẫu | Nội dung và giới hạn |
|---|---|
| Kế hoạch tuần | Chỉ việc đã khai báo xác nhận có hạn trong kỳ (tính hai đầu), giữ chủ trì, hạn, điều kiện và trích dẫn; tách việc chưa có hạn/ngoài kỳ/chờ rà; không tự xếp lịch hay xác nhận năng lực. |
| Rà hạn | So ngày đối chiếu, giữ nguyên giờ và điều kiện; “hôm nay” là ngày trong tình huống, không phải đồng hồ thật hay cảnh báo theo giờ. |
| Lịch trùng | Chỉ tính giao dương theo cùng ngày và tài nguyên; chạm giờ hoặc khác phòng không tính trùng; không tự hủy/dời. |
| Phụ thuộc | Hiện cạnh có nguồn, vòng lặp, đầu việc chưa xác nhận/chưa xong, thứ tự tham khảo; không tự phân nhiệm. |
| Báo cáo bàn giao | Tách đếm theo hạn trong kỳ và hoàn thành có nguồn; nêu ngoại lệ; bản nháp chưa gửi hay bàn giao. |

Tracker có sẵn và năm view mới chung một mẫu độc lập; không tự truyền từ SK06 hoặc sang Skill khác. Đếm task theo dữ liệu registry/bridge, bỏ số mẫu lỗi thời trên Lab. Quay lại đúng thẻ ứng dụng được tách sang WEB-017; tự chuyển dữ liệu và Office thuộc WEB-016E, chưa khởi động.

Giữ ràng buộc của [trạng thái dự án](../PROJECT-STATUS.md); branch guard false, pilot opt-in chỉ dùng khi build cục bộ, không bật public. Không gọi AI, không thêm dependency.
