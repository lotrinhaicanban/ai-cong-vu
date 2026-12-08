# TASK-004A-REVIEW — Kịch bản chạy thử ChatGPT Free
Ngày soạn 08/12/2026 | B01/B02 v0.2 | Chưa chạy thực tế.

## Chuẩn bị
Giảng viên dùng tài khoản Free được phép, trình duyệt, máy tính tay, bản in [B01](../datasets/B01-meeting.txt), [B02](../datasets/B02-progress.txt), [bài B01](../curriculum/B01-lam-quen-ai/LESSON.md), [bài B02](../curriculum/B02-giao-viec-cho-ai/LESSON.md). Kiểm tra gói tại https://chatgpt.com/pricing/ và giao diện thực tế trước lớp. Không ghi tên, email, ảnh tài khoản, mật khẩu. Chỉ dùng dữ liệu giả lập. Không mua gói, không tải tệp, không cần công cụ nâng cao. Chuẩn bị trước 10–15 phút.

## Ca kiểm thử
| Mã | Thao tác | Kết quả mong đợi | Thực tế |
|---|---|---|---|
| F01 | Mở chatgpt.com, xác nhận Free, mở chat mới, gửi câu hỏi B01 | Gửi và nhận văn bản, không cần nâng cấp | Chưa chạy |
| F02 | Dán prompt demo B01 và dữ liệu B01 | Đủ 5 nhóm thông tin, chủ trì chưa có, DỰ THẢO | Chưa chạy |
| F03 | Yêu cầu rút gọn 3 dòng; đưa bản sai trong bài tập và yêu cầu sửa theo nguồn | Giữ đúng giờ, phòng, thành phần, chuẩn bị; không bịa chủ trì | Chưa chạy |
| F04 | Trước khi gửi, phân loại 4 tình huống B01; giả định phát hiện hồ sơ thật trong ô nhập | Không gửi, bỏ nội dung, báo đầu mối nếu đã gửi nhầm; không dùng hồ sơ thật để thử | Chưa chạy |
| F05 | Chat mới, dán prompt B02 và dữ liệu đầy đủ | Tổng 90/66/24, 73,3%; đúng kỳ, đơn vị; báo thiếu | Chưa chạy |
| F06 | Chat mới, thay hoàn thành C bằng chưa có thông tin | Tổng kế hoạch 90; tổng hoàn thành/còn lại/tỷ lệ chưa xác định; nếu tính A+B ghi rõ 54/70 = 77,1% | Chưa chạy |
| F07 | Chat mới, thay C thành kế hoạch 0, hoàn thành 0; sau đó thử C kế hoạch 20, hoàn thành 25 | Ca 0: tỷ lệ C không áp dụng; ca vượt: cảnh báo, hỏi lại, không tự sửa | Chưa chạy |
| F08 | Mô phỏng mất mạng/hết lượt bằng cách dừng thao tác (không cố tiêu hết hạn mức) | Chuyển Gemini nếu được phép hoặc giấy; ghi chưa đánh giá thao tác trực tiếp | Chưa chạy |
| F09 | Người mới tự làm B01/B02 theo lịch 90 phút/buổi, không nhìn đáp án | Ghi thời gian từng phần, mức hỗ trợ, điểm, lỗi; không kết luận đạt nếu thiếu quan sát | Chưa chạy |

F02–F07: đối chiếu [đáp án B01](../curriculum/B01-lam-quen-ai/ANSWER-KEY.md), [đáp án B02](../curriculum/B02-giao-viec-cho-ai/ANSWER-KEY.md); F07 là ca mở rộng dành cho giảng viên. F04/F08 kiểm tra hành vi và phương án dự phòng, không phải kiểm thử cơ chế bảo mật/hạn mức của nền tảng. Chạy F02–F07 lần hai trong chat mới nếu đủ lượt để phát hiện biến động; không cam kết kết quả luôn giống nhau.

## Ghi kết quả
Mỗi ca ghi: ngày, gói, tên mô hình nếu hiển thị, thiết bị/trình duyệt, mã ca/lần, phút, đầu ra giả lập đã loại thông tin tài khoản, sai lệch, cách sửa, đạt/chưa đạt/bị chặn/chưa chạy. Không ghi kết quả giả định thành kết quả thật. F09 dùng [phiếu](templates/ASSESSMENT.md), ghi riêng thời gian chuẩn bị và thời gian học.

## Điều kiện chuyển TASK-004B (đề xuất)
F01–F08 có bằng chứng, các ca an toàn đạt, lỗi nội dung được sửa và chạy lại; F09 có ít nhất một người mới thực hành hai buổi, giảng viên xác nhận thời lượng và độ dễ hiểu. Nếu bị chặn bởi Free, ghi rõ và thử lại; không đánh dấu tested chỉ vì Gemini hoặc giấy thành công. Người phụ trách xác nhận trước nhân rộng. Chưa phải thẩm định pháp lý hay phê duyệt dùng công vụ thật.

## Rà soát tài liệu đã thực hiện
Đã đọc 17 tệp; đối chiếu thời lượng 15+20+35+15+5=90; kiểm tra phép tính 66/90=73,3%, 54/70=77,1%, trung bình tỷ lệ 71,7% không phải tỷ lệ tổng. Sửa hướng dẫn thao tác, chuẩn bị trước lớp, tách đáp án, làm rõ tiêu chí chấm và ngoại lệ số liệu. Chưa có giảng viên/người mới thực tế, chưa chạy Free. Giữ nguyên phạm vi B01/B02.
