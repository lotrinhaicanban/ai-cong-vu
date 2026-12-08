# B05 — Tổng hợp số liệu và báo cáo
Phiên bản: 0.1 | Trạng thái: draft | 90 phút
Đối tượng: cán bộ mới | ChatGPT Free, Gemini dự phòng | Liên quan SK02.

## 1. Mục tiêu
- Tự giao nhiệm vụ theo năm thành phần B02 và tạo đầu ra theo yêu cầu bên dưới.
- Đối chiếu nguồn, phát hiện và sửa sai trong tình huống biến thể.
- Nêu giới hạn an toàn của nghiệp vụ và lưu bản nháp đã kiểm tra.
Đầu vào: B02, B04; [dữ liệu giả lập](../../datasets/B05-bao-cao-so-lieu.txt); trình duyệt, trình soạn thảo được phép, máy tính tay khi cần.

## 2. Kiến thức (15 phút)
0–5: ôn phân loại dữ liệu và câu nhớ AI hỗ trợ, tôi kiểm tra.
5–15: Bảng tính là công cụ đối chiếu độc lập; phân biệt số lượng và tỷ lệ, kỳ và đơn vị. Không lấy trung bình tỷ lệ tổ.

## 3. Hướng dẫn (20 phút)
15–20: mở chat mới tại https://chatgpt.com, mở dữ liệu, bôi đen và Ctrl+C, dán bằng Ctrl+V; kiểm tra trước khi gửi.
20–35: Dán ba dòng vào Excel hoặc bảng tính được phép, mỗi giá trị một ô; A1=Tổ, B1=Kế hoạch, C1=Hoàn thành, D1=Còn lại, E1=Tỷ lệ. Nhập D2 =B2-C2, E2 =C2/B2, sao chép xuống dòng 4; B5 =SUM(B2:B4), C5 =SUM(C2:C4), D5 =B5-C5, E5 =C5/B5; định dạng E2:E5 phần trăm. Chỉ dùng công thức này khi đủ dữ liệu hợp lệ và mẫu số dương. Dán nguồn vào AI, so sánh với bảng tính; nếu không có Excel dùng máy tính tay. Dùng prompt mẫu bên dưới, đọc kết quả và yêu cầu sửa nếu sai.

## 4. Ví dụ demo
Prompt mẫu: Tạo bảng và nhận xét tối đa ba câu, còn lại = kế hoạch - hoàn thành, tỷ lệ = hoàn thành/kế hoạch; tổng tỷ lệ tính từ tổng số. Báo thiếu, số âm, vượt kế hoạch; không tự thêm nguyên nhân. Ghi DỰ THẢO.
Dán dữ liệu giả lập ngay sau yêu cầu.
Đầu ra minh họa do người soạn chuẩn bị, không phải kết quả chạy AI: A: 10 còn lại, 80%; B: 9, 70%; C: 5, 75%; tổng 100 kế hoạch, 76 hoàn thành, 24 còn lại, 76%. Chưa biết số bản quét mờ.
Đối chiếu từng thông tin với nguồn; nếu thiếu, ghi chưa xác định. Không gửi bảng thật, không coi ô trống là 0, không tự sửa số nguồn.

## 5. Thực hành (35 phút)
35–40: phân loại dữ liệu, viết yêu cầu.
40–55: tự thực hiện [bài tập](EXERCISE.md), kiểm tra đầu ra.
55–65: thử biến thể, sửa và đối chiếu lại.
65–70: lưu bản nháp, prompt, bằng chứng kiểm tra và thời gian gồm kiểm duyệt.

## 6. Kiểm tra (15 phút)
70–80: chấm theo [phiếu](../../pilot/templates/ASSESSMENT.md) và [đáp án riêng](ANSWER-KEY.md).
80–85: học viên giải thích lỗi đã sửa và giới hạn an toàn; nếu chưa đạt, hướng dẫn lại.

## Bài tập về nhà (5 phút)
85–90: giao nhiệm vụ tạo một biến thể giả lập khác và viết yêu cầu kiểm tra; không bắt buộc làm ngoài giờ.

## Ghi chú giảng viên
Chuẩn bị trước 10–15 phút, kiểm tra tài khoản Free được phép, bản in, đáp án giữ riêng; chiếu chữ lớn, không hiện thông tin tài khoản. Không bắt buộc mua gói hoặc tải tệp. Nếu hết lượt, dùng Gemini được phép hoặc mô phỏng giấy; ghi chưa quan sát thao tác trực tiếp. Nguồn: [TASK-001](../../research/TASK-001-ai-platforms.md), [TASK-002](../../research/TASK-002-legal-framework.md) (chưa thẩm định), https://chatgpt.com/pricing/ (kiểm tra trước lớp).

## Tài liệu học viên
Tạo bảng và nhận xét tối đa ba câu, còn lại = kế hoạch - hoàn thành, tỷ lệ = hoàn thành/kế hoạch; tổng tỷ lệ tính từ tổng số. Báo thiếu, số âm, vượt kế hoạch; không tự thêm nguyên nhân. Ghi DỰ THẢO.
Checklist: đúng nguồn, đúng yêu cầu, báo thiếu, sửa lỗi, ghi dự thảo. Không gửi bảng thật, không coi ô trống là 0, không tự sửa số nguồn.

## Kiểm duyệt
08/12/2026: bản nháp, chưa chạy Free, chưa dạy thử, chưa duyệt chuyên môn.
