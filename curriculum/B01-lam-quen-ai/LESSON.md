# B01 — Làm quen với AI
Phiên bản: 0.2 | Trạng thái: draft | 90 phút
Đối tượng: cán bộ, công chức mới bắt đầu | ChatGPT Free, Gemini dự phòng | Chưa dùng Skill.

## 1. Mục tiêu
- Tự mở cuộc trò chuyện, gửi yêu cầu và yêu cầu chỉnh sửa.
- Tạo bản nháp nhắc họp đúng cả 5 nhóm thông tin nguồn, ghi rõ chủ trì chưa có, không thêm thông tin chưa có.
- Phân biệt dữ liệu được dùng trong lớp và dữ liệu phải dừng; kiểm tra kết quả trước khi dùng.
Đầu vào: biết mở trình duyệt, gõ tiếng Việt; tài khoản được phép hoặc phương án học theo cặp; dữ liệu giả lập [B01](../../datasets/B01-meeting.txt).

## 2. Kiến thức (15 phút)
0–5: hỏi học viên đã dùng AI chưa; giải thích AI tạo sinh là công cụ tạo câu trả lời từ yêu cầu và thông tin được cung cấp, không phải cơ quan có thẩm quyền.
5–10: minh họa ba việc: tóm tắt, viết nháp, sắp xếp ý. AI có thể nói rất tự tin nhưng sai; không coi câu trả lời là căn cứ pháp lý.
10–15: quy tắc xanh/vàng/đỏ của lớp: xanh = dữ liệu giả lập/công khai được phép; vàng = nội bộ hoặc cá nhân, không dùng trong V1; đỏ = bí mật, mật khẩu, thông tin không được phép chia sẻ. Nếu không rõ thì dừng. Tắt huấn luyện không thay thế phê duyệt. Nếu gửi nhầm, dừng, không gửi thêm hoặc sao chép dữ liệu vào báo cáo sự cố; báo đầu mối theo quy trình đơn vị. Không giả định xóa chat là thu hồi hoàn toàn.

## 3. Hướng dẫn (20 phút)
Trước giờ học (10–15 phút ngoài 90 phút): giảng viên hỗ trợ kiểm tra trình duyệt, tài khoản được phép và bàn phím tiếng Việt; không yêu cầu mua gói. Nếu không chuẩn bị được, dùng phương án theo cặp hoặc giấy, ghi chưa đánh giá thao tác độc lập.
15–20: mở https://chatgpt.com bằng trình duyệt; kiểm tra đúng tên miền; đăng nhập/đăng ký nếu được phép, không chia sẻ mật khẩu/OTP; nếu chưa có tài khoản, dùng cặp với người thao tác được phép hoặc bản in. Không bắt buộc mua gói.
20–25: mở cuộc trò chuyện mới, tìm ô nhập, gõ “Giải thích AI tạo sinh bằng 3 câu dễ hiểu cho người mới”, gửi bằng nút gửi. Đọc và hỏi lại “Cho một ví dụ giả lập về công việc văn phòng”. Giao diện có thể khác.
25–35: mở dữ liệu B01, sao chép văn bản vào ô nhập cùng prompt bên dưới; đọc kết quả, đối chiếu từng dòng nguồn; gửi yêu cầu sửa trong cùng cuộc trò chuyện. Mở chat mới khi chuyển nhiệm vụ. Trên Windows: bôi đen đoạn dữ liệu, Ctrl+C để sao chép, nhấp ô nhập, Ctrl+V để dán; kiểm tra toàn bộ nội dung trước khi gửi. Trên Mac dùng Command thay Ctrl. Prompt là lời yêu cầu AI; OTP là mã xác thực dùng một lần, không chia sẻ. Không cần tải tệp, web, GPT tùy chỉnh hay tính năng trả phí.

## 4. Ví dụ demo
Prompt: “Chỉ dùng thông tin giả lập sau để viết lời nhắc họp nội bộ ngắn, ghi DỰ THẢO. Không tự thêm người chủ trì hoặc căn cứ pháp luật. Nếu thiếu thông tin, ghi chưa có.” Sau đó dán dữ liệu B01.
Đầu ra minh họa (do người soạn viết, không phải kết quả chạy AI):
DỰ THẢO — Nhắc họp rà soát tiến độ số hóa lúc 09:00 ngày 15/12/2026, phòng họp A. Đại diện tổ A và B chuẩn bị bảng tiến độ và danh sách khó khăn. Người chủ trì: chưa có thông tin.
Yêu cầu tiếp: “Rút gọn thành 3 dòng, giữ nguyên thời gian, địa điểm, thành phần và việc chuẩn bị.”
Đối chiếu: mục đích, giờ/ngày, phòng, thành phần, chuẩn bị; không thêm chủ trì. Nếu AI thêm tên hoặc thay giờ, chỉ rõ lỗi và yêu cầu sửa rồi kiểm lại. Đây không phải văn bản hành chính đã ban hành.

## 5. Thực hành (35 phút)
35–40: phân loại dữ liệu trong [EXERCISE](EXERCISE.md).
40–55: tự tạo lời nhắc từ dữ liệu giả lập, không nhìn đáp án.
55–65: yêu cầu rút gọn và sửa lỗi từ bản nháp cố ý sai.
65–70: lưu kết quả bằng cách sao chép vào trình soạn thảo cục bộ được phép, ghi thời gian gồm kiểm duyệt.

## 6. Kiểm tra (15 phút)
70–80: đổi bài theo cặp, đối chiếu nguồn; giảng viên chấm theo [phiếu](../../pilot/templates/ASSESSMENT.md) và [đáp án riêng](ANSWER-KEY.md).
80–85: hỏi lại “Nếu AI trả lời sai hoặc gặp hồ sơ thật thì làm gì?”. Sửa lỗi ngay; chưa đạt thì làm lại với hướng dẫn.
Lỗi thường gặp: gửi thiếu dữ liệu, tin AI tuyệt đối, thêm người chủ trì, nhầm giờ, đưa hồ sơ thật. Không yêu cầu AI tự xác nhận đúng thay cho kiểm tra nguồn.

## Bài tập về nhà (5 phút)
85–90: giao nhiệm vụ viết 3 dòng nhắc chuẩn bị tài liệu cho một buổi họp hư cấu; tự tạo dữ liệu không định danh và kiểm tra. Không bắt buộc làm ngoài giờ nếu không có điều kiện.

## Ghi chú giảng viên
Chuẩn bị bản in dữ liệu, bài tập (chỉ phát phần yêu cầu và gợi ý), đáp án giữ riêng; che thông tin tài khoản khi chiếu màn hình. kiểm tra đăng nhập và gói miễn phí trước lớp. Dạy chậm, chiếu thao tác, dùng chữ lớn, cho học viên tự gõ; hỗ trợ theo cặp nhưng ghi rõ mức hỗ trợ. Khi hết lượt, thử Gemini nếu được phép; nếu không, dùng bản in mô phỏng và ghi chưa kiểm tra thao tác trực tiếp. Không thu mật khẩu, không dùng tài khoản chung. Nguồn tham chiếu: [TASK-001](../../research/TASK-001-ai-platforms.md), [TASK-002](../../research/TASK-002-legal-framework.md), https://chatgpt.com/pricing/ (cần kiểm tra trước lớp; không cam kết hạn mức).

## Tài liệu học viên
Mở AI → kiểm tra dữ liệu → gõ yêu cầu → đọc → yêu cầu sửa → đối chiếu nguồn → lưu bản nháp. Câu nhớ: “AI hỗ trợ, tôi kiểm tra.” Không gửi hồ sơ thật.

## Kiểm duyệt
08/12/2026: bản nháp 0.2 đã rà soát tài liệu; chưa chạy thử trên tài khoản Free, chưa dạy thử, chưa được chuyên môn duyệt. Ví dụ do người soạn tạo.
