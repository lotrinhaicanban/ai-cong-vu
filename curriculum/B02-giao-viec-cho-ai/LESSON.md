# B02 — Kỹ năng giao việc cho AI
Phiên bản: 0.2 | Trạng thái: draft | 90 phút
Đối tượng: người mới | ChatGPT Free, Gemini dự phòng | Chuẩn bị cho SK02, chưa dùng Skill.

## 1. Mục tiêu
- Viết prompt có 5 thành phần: nhiệm vụ, bối cảnh, dữ liệu, đầu ra, kiểm soát.
- Tạo bản nháp tổng hợp tiến độ với tổng và tỷ lệ đúng, báo thiếu thay vì suy đoán.
- Tự chỉnh prompt và kiểm duyệt kết quả.
Đầu vào: thao tác B01; [dữ liệu B02](../../datasets/B02-progress.txt); trình duyệt và máy tính tay hoặc giấy.

## 2. Kiến thức (15 phút)
0–5: ôn B01, hỏi khi nào không gửi dữ liệu.
5–10: Prompt là lời giao việc. Năm thành phần: nhiệm vụ (làm gì), bối cảnh (cho ai, kỳ nào), dữ liệu (nguồn được phép), đầu ra (bảng/đoạn, độ dài), kiểm soát (không bịa, báo thiếu, kiểm tra).
10–15: so sánh “Viết báo cáo giúp tôi” với yêu cầu có cấu trúc. AI có thể tính sai; phải cộng và chia độc lập. Không cần thuật ngữ tiếng Anh hay câu lệnh phức tạp.

## 3. Hướng dẫn (20 phút)
15–20: giảng viên mở chat mới, gửi “Viết báo cáo tiến độ số hóa” không kèm dữ liệu; quan sát AI hỏi lại hoặc tạo nội dung chung. Không dùng kết quả đó làm báo cáo.
20–30: mở chat mới để tránh ảnh hưởng của câu trả lời trước; dán prompt mẫu và dữ liệu B02. Kiểm tra tổng kế hoạch, hoàn thành, còn lại, tỷ lệ. Dùng máy tính tay, làm tròn một chữ số thập phân.
30–35: yêu cầu “Kiểm tra lại từng phép tính, giữ nguyên dữ liệu nguồn, tách phần chưa có thông tin”; tự đối chiếu, không tin lời tự xác nhận của AI. Nếu sai, nêu phép tính đúng và yêu cầu sửa.

## 4. Ví dụ demo
Prompt mẫu:
Nhiệm vụ: tổng hợp tiến độ số hóa.
Bối cảnh: dự thảo cho đơn vị A hư cấu, kỳ 01–07/12/2026.
Dữ liệu: chỉ dùng đoạn giả lập dán bên dưới.
Đầu ra: bảng tổ, kế hoạch, hoàn thành, còn lại, tỷ lệ; dòng tổng; nhận xét tối đa 3 câu.
Kiểm soát: còn lại = kế hoạch - hoàn thành; tỷ lệ = hoàn thành/kế hoạch × 100, làm tròn 1 chữ số; tỷ lệ tổng tính từ tổng số, không lấy trung bình các tỷ lệ; nếu kế hoạch bằng 0 ghi không áp dụng; nếu thiếu số hoàn thành, ghi chưa xác định ở các phép tính phụ thuộc; nếu số âm hoặc hoàn thành vượt kế hoạch, cảnh báo và hỏi lại, không tự sửa nguồn. Không tự thêm nguyên nhân, thời hạn hoặc căn cứ. Ghi DỰ THẢO và liệt kê thông tin thiếu.
Dán dữ liệu B02 sau prompt.
Đầu ra minh họa do người soạn tính (DỰ THẢO; kỳ 01–07/12/2026; đơn vị: tài liệu):

| Tổ | Kế hoạch | Hoàn thành | Còn lại | Tỷ lệ |
|---|---:|---:|---:|---:|
| A | 40 | 30 | 10 | 75,0% |
| B | 30 | 24 | 6 | 80,0% |
| C | 20 | 12 | 8 | 60,0% |
| Tổng | 90 | 66 | 24 | 73,3% |
DỰ THẢO: hoàn thành 66/90 tài liệu; còn 24. Có một số bản scan mờ, chưa biết số lượng. Chưa có nguyên nhân chậm từng tổ và hạn hoàn thành tiếp theo.
Đối chiếu: 40+30+20=90; 30+24+12=66; 90−66=24; 66/90×100≈73,3%. Không lấy trung bình 75, 80, 60 (71,7%).

## 5. Thực hành (35 phút)
35–45: viết prompt 5 phần theo [bài tập](EXERCISE.md).
45–55: tạo đầu ra, đối chiếu số liệu.
55–65: thử tình huống thiếu dữ liệu, chỉnh prompt; không tự điền.
65–70: lưu prompt, bản nháp, phép tính và thời gian.

## 6. Kiểm tra (15 phút)
70–80: chấm theo [phiếu](../../pilot/templates/ASSESSMENT.md) và [đáp án riêng](ANSWER-KEY.md); học viên giải thích cách tính tỷ lệ tổng.
80–85: sửa lỗi, hỏi “Nếu thiếu số liệu hoặc căn cứ thì làm gì?”. Lỗi thường gặp: prompt mơ hồ, tính trung bình tỷ lệ, coi thiếu là 0, bịa nguyên nhân, không ghi dự thảo.

## Bài tập về nhà (5 phút)
85–90: giao nhiệm vụ viết lại prompt để tóm tắt một đoạn thông tin hư cấu thành 3 ý và danh sách thông tin thiếu. Không dùng hồ sơ thật.

## Ghi chú giảng viên
Chuẩn bị dữ liệu in, máy tính tay, bảng đáp án giữ riêng. Giải thích bản scan là bản quét; tỷ lệ 73,3% nghĩa là khoảng 73 trong 100 phần kế hoạch. Cho học viên chưa quen tính dùng công thức từng bước. Nếu thiếu thời gian, ưu tiên bài đủ dữ liệu và thiếu C; không bỏ kiểm duyệt. Cho học viên viết prompt trên giấy trước nếu khó gõ. Không yêu cầu tải Excel/PDF, phân tích nâng cao hoặc tài khoản trả phí; chỉ dùng chat văn bản. Nếu hết lượt, dùng Gemini được phép hoặc mô phỏng giấy, ghi rõ chưa chạy trực tiếp. Nguồn: [TASK-001](../../research/TASK-001-ai-platforms.md), [TASK-002](../../research/TASK-002-legal-framework.md), https://chatgpt.com/pricing/ (kiểm tra trước lớp).

## Tài liệu học viên
Công thức 5 phần: Làm gì? Cho ai/trong bối cảnh nào? Dữ liệu nào? Đầu ra ra sao? Kiểm soát gì? Sau khi nhận kết quả: đối chiếu nguồn, tính lại, sửa, ghi dự thảo.

## Kiểm duyệt
08/12/2026: bản nháp 0.2 đã rà soát tài liệu; phép tính mẫu kiểm tra độc lập; chưa chạy AI Free, chưa dạy thử, chưa duyệt chuyên môn.
