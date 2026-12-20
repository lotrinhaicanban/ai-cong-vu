# WEB-016D7 — Ba mẫu còn lại của SK10
D7 nối đúng ba tác vụ cuối của Online Skill Bridge vào Workspace thử nghiệm. Kiểm quyền dữ liệu giả lập trước khi xem nguồn và tạo bản nháp. Không thu văn bản tự do, tệp, API key hay hồ sơ thật. Không cài gì cho người học.

| Mẫu | Hành động cho người học | Phần không tự làm |
|---|---|---|
| Thông báo đổi lịch | Đổi ngày/phòng chung và hai giờ theo mẫu. Đối chiếu dòng lịch cũ, lịch mới và người nhận. Hai giờ giống nhau thì dừng, không hiện nháp. | Không suy ngày hôm sau khi đổi qua 00:00, lý do, phòng khác hoặc trạng thái duyệt. Không đặt lịch/gửi. |
| Biên tập nội bộ | Xem câu gốc, trích dẫn và mức độ đề nghị. Dùng bảng bảo toàn để tự kiểm khi sửa câu chữ. | Engine không viết lại câu, không thêm nghĩa vụ, không tự xác minh sắc thái hoặc thẩm quyền. |
| FAQ từ nguồn | Ghép từng câu hỏi với câu trả lời nguyên văn và mã đoạn nguồn. Mở phần nguồn để kiểm lại. | Không suy câu trả lời mới, không coi nguồn nháp là quy định, không gửi/phát hành. |

Giữ registry, Python, fixture gốc và các route cũ. TypeScript so khớp câu gốc hoặc câu trả lời với đoạn đã ghim; khớp literal không chứng minh ý nghĩa. Dữ liệu nguồn được hiển thị như văn bản, không thành chỉ dẫn. Chỉ dẫn từ UD11/UD13 là bài tập liên quan, không chuyển dữ liệu. FAQ tìm từ danh sách tác vụ Workspace. Không liên Skill/Office, Vercel guard nhánh D7 tắt trước khi tạo ref, không merge/deploy.
