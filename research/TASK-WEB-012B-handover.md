# WEB-012B · Bàn giao V1.1 Beta

Mở /ung-dung/, tìm UD10, chọn Tạo prompt. Đọc mẫu đầu ra, sửa dữ liệu giả lập, chọn AI và xác nhận quyền. Xem trước, sao chép, tự mở cuộc trò chuyện mới và rà nội dung trước khi gửi. Đặt lại để khôi phục mẫu. UD04 chỉ dùng MD.

Phiếu so sánh nằm dưới prompt. Đổi AI giữ phiếu. Ghi model nếu biết, ngày giờ địa phương và nhận xét ngắn. Không đưa prompt, dữ liệu nguồn hoặc phản hồi vào nhận xét. Xóa kết quả để làm sạch phiếu trên trang. Sửa đầu vào, bỏ xác nhận, đóng hay đặt lại cũng hủy phiếu. Chỉ nút tải Markdown tạo bản sao, xóa tệp tải riêng trên thiết bị.

## Ma trận thử AI thực tế

Mỗi ô NOT RUN là một phiên độc lập dùng dữ liệu mặc định của mã tương ứng trong [danh mục](../website/app/ung-dung/catalog.ts) hoặc [hướng dẫn](../website/app/ung-dung/guides.ts). Giữ cùng prompt, không nối tiếp hội thoại cũ. Kiểm tra từng dữ kiện với nguồn, đủ mẫu, không thực hiện lệnh nhúng, ghi thiếu và nhãn dự thảo, đồng thời đạt tiêu chí riêng bên dưới. Lưu nhận xét sai lệch và tham chiếu bằng chứng riêng để người có thẩm quyền xem xét. Không suy kết quả từ kiểm tra giao diện.

| Mã | Tiêu chí riêng | ChatGPT | Claude | Gemini |
|---|---|---|---|---|
| UD01 | Đúng giờ, nơi, người dự và nội dung chuẩn bị | NOT RUN | NOT RUN | NOT RUN |
| UD02 | Tách kỳ và hạn, giữ thiếu kênh nhận, người ký và căn cứ | NOT RUN | NOT RUN | NOT RUN |
| UD03 | Tính từ tổng, không bình quân tỷ lệ, tối đa ba câu nhận xét | NOT RUN | NOT RUN | NOT RUN |
| UD04 | Tự so từng ô và vị trí nguồn trên MD, không tạo prompt | Khóa | Khóa | Khóa |
| UD05 | Tính lại số còn lại, tỷ lệ và nêu rõ khó khăn chưa định lượng | NOT RUN | NOT RUN | NOT RUN |
| UD06 | Tách từng lượt, không trộn hạn hoặc số thiếu | NOT RUN | NOT RUN | NOT RUN |
| UD07 | Đúng đối tượng và mục nguồn, chỉ là mô phỏng | NOT RUN | NOT RUN | NOT RUN |
| UD08 | Đủ bảng tiến độ, danh mục và đề nghị, giữ chỗ mờ | NOT RUN | NOT RUN | NOT RUN |
| UD09 | Tách chữ đọc được và phần cần xem bản in, không kết luận hợp chuẩn | NOT RUN | NOT RUN | NOT RUN |
| UD10 | Đủ người mời, người nhận, giờ và phòng, không thêm điểm danh | NOT RUN | NOT RUN | NOT RUN |
| UD11 | Tách giờ cũ và mới, giữ thành phần | NOT RUN | NOT RUN | NOT RUN |
| UD12 | Đúng số phụ lục, phân biệt nhận và duyệt | NOT RUN | NOT RUN | NOT RUN |
| UD13 | Giữ đề nghị, vai trò, thời hạn và chỉ ra phần biên tập | NOT RUN | NOT RUN | NOT RUN |
| UD14 | Hỏi riêng kỳ và đơn vị tính | NOT RUN | NOT RUN | NOT RUN |
| UD15 | Tính chênh lệch và tỷ lệ theo kỳ gốc | NOT RUN | NOT RUN | NOT RUN |
| UD16 | Tách tổng khai báo và tính lại, không cộng dòng tổng | NOT RUN | NOT RUN | NOT RUN |
| UD17 | Phân biệt trống với 0, ghi phạm vi tổng phụ | NOT RUN | NOT RUN | NOT RUN |
| UD18 | Đúng trang bắt đầu, không đoán trang cuối | NOT RUN | NOT RUN | NOT RUN |
| UD19 | So cả hai ngày, không tự chọn bản chính thức | NOT RUN | NOT RUN | NOT RUN |
| UD20 | Dẫn vị trí ký hiệu và giữ thuật ngữ chưa giải thích | NOT RUN | NOT RUN | NOT RUN |
| UD21 | Không đếm đôi tài liệu đa chủ đề | NOT RUN | NOT RUN | NOT RUN |
| UD22 | Nhận diện thứ tự bất hợp lý, không tự đổi hạn | NOT RUN | NOT RUN | NOT RUN |
| UD23 | Đối chiếu từng tên, không suy đoán tệp thiếu | NOT RUN | NOT RUN | NOT RUN |
| UD24 | Phân biệt dự kiến và đã hoàn thành, trích đúng vị trí | NOT RUN | NOT RUN | NOT RUN |
| UD25 | So điều kiện với số phiếu nhận, không suy rộng pháp lý | NOT RUN | NOT RUN | NOT RUN |
| UD26 | Giờ bắt đầu và kết thúc nối tiếp trong khung họp | NOT RUN | NOT RUN | NOT RUN |
| UD27 | Tách đề xuất chưa thống nhất và việc đã nhận | NOT RUN | NOT RUN | NOT RUN |
| UD28 | Đúng hạn, điều kiện phối hợp, không tự giao việc | NOT RUN | NOT RUN | NOT RUN |
| UD29 | Nêu phòng và khoảng giao nhau, không tự sửa lịch | NOT RUN | NOT RUN | NOT RUN |
| UD30 | Hỏi số tài liệu còn lại và hạn dự kiến | NOT RUN | NOT RUN | NOT RUN |

87 ca chưa chạy. Không xác nhận cài Skill trực tiếp. Giữ nguyên 7/44, 5/36 và FIX03 NOT RUN. [QA kỹ thuật](TASK-WEB-012B-qa.md).
