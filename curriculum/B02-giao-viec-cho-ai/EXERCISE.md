# B02 — Bài tập giao việc và kiểm duyệt
Phiên bản 0.1 | draft | 35 phút
## Tình huống
Đơn vị A hư cấu cần bản nháp tổng hợp tiến độ.
## Đầu vào
[B02-progress.txt](../../datasets/B02-progress.txt), dữ liệu tự tạo.
## Yêu cầu
1. (10 phút) Viết prompt đủ 5 phần, yêu cầu bảng và nhận xét, chỉ dùng nguồn.
2. (10 phút) Gửi prompt; tự tính tổng và tỷ lệ, đối chiếu đầu ra.
3. (10 phút) Trong chat mới, thay dòng tổ C bằng “kế hoạch 20, hoàn thành chưa có thông tin”. Yêu cầu xử lý lại. Không coi thiếu là 0; không báo tổng hoàn thành toàn đơn vị khi thiếu. Thử phát hiện tỷ lệ tổng sai 71,7%.
4. (5 phút) Lưu prompt, kết quả đã sửa, phép tính, thời gian gồm kiểm duyệt.
## Gợi ý
Mức 1: năm câu hỏi trong bài. Mức 2: thêm công thức. Mức 3: yêu cầu “Nếu thiếu số liệu, ghi chưa có; chỉ tính tổng đầy đủ khi đủ dữ liệu.”
## Kết quả mẫu dành cho giảng viên
Đủ dữ liệu: A 10 còn lại/75%; B 6/80%; C 8/60%; tổng 90 kế hoạch, 66 hoàn thành, 24 còn lại, 73,3%. Không có số bản mờ, nguyên nhân từng tổ, hạn tiếp theo. Thiếu C: tổng kế hoạch 90; A+B hoàn thành 54/70 (77,1%, chỉ hai tổ); C hoàn thành/còn lại/tỷ lệ chưa xác định; tổng hoàn thành/còn lại/tỷ lệ toàn đơn vị chưa xác định. 71,7% là trung bình tỷ lệ tổ, không phải tỷ lệ tổng.
## Kiểm tra
Chấm theo [phiếu](../../pilot/templates/ASSESSMENT.md): 0 chưa làm, 1 cần hỗ trợ/còn lỗi, 2 độc lập và đúng. Năm mục: đủ 5 phần prompt; bảng/nhận xét đúng yêu cầu; tính đúng và xử lý thiếu; chỉ dữ liệu giả lập, không bịa căn cứ; tự gửi và sửa prompt. Đạt dự kiến >=8/10, an toàn 2/2, không lỗi nghiêm trọng. Mô phỏng giấy ghi chưa đánh giá thao tác trực tiếp, không kết luận đạt toàn bộ.
## Nộp bài
Mã bài giả lập, prompt, đầu ra đã sửa, phép tính, thời gian, mức hỗ trợ. Không thu thông tin định danh.
