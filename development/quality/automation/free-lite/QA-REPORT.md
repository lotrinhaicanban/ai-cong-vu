# WEB-013J-FIX02 · D03

[QA và hash FIX02](../../../../research/TASK-WEB-013J-FIX02-qa.md). Một lượt mới NOT RUN. Giữ kết quả FIX01 riêng.

# WEB-013J-FIX01 · 16/12/2026

[QA FIX01](../../../../research/TASK-WEB-013J-FIX01-qa.md). 37 phản hồi NEED REVIEW. Chỉ revision D03 mới đang chờ chạy trong gói này.

## WEB-013J · Free Test Lite 2

Xem [QA WEB-013J](../../../../research/TASK-WEB-013J-qa.md). Ba ca quyền và năm ca nghiệp vụ đã có phản hồi, xem đối soát FIX01.

## WEB-013I · QA bổ sung ngày 15/12/2026

Xem [báo cáo hiện tại](../../../../research/TASK-WEB-013I-qa.md). Chế độ mới có 10 ca DRAFT, NOT RUN. Số liệu bên dưới chỉ áp dụng FIX01.

# TASK-WEB-013H-FIX01 · QA ngày 15/12/2026

Nền WEB-013H 47737585ceb510699d0b6602475d1b9449abd315, tree ff5a72afb0b8f7b8e79996c48203ee15b68c8323. Bản nội bộ chờ duyệt. API Runner giữ nguyên trong thư mục cha, tách khỏi giao diện Lite.

## Kiểm kê và cách đếm

- build.py gọi planner.verify, kiểm registry và matrix.json, priority.json, manual/input, dùng checks của evidence.py và trường schema 2 trong từng phiếu. Ưu tiên theo đúng 22 mục. T01 và T02/R01 chờ bản gốc, điểm tham khảo 8,4 và 9, NEED REVIEW. Không có phản hồi hay hash giả.
- Sàng lọc có 14 mục chữ, 6 mục dùng tệp, 2 mục SK04 khóa. Không đồng nhất 22 mục với số phiên. T09d và G01 ngoài ma trận. SK03 đã có trích đoạn trong prompt. Sáu mục đính kèm cần người thử kiểm khả năng đọc đúng tệp, có thể chặn riêng.
- Ma trận 128 ca × 3 nền tảng giữ nguyên NOT RUN gốc. 65 ca có đường thử Free gồm 57 ca một lượt thuần chữ, 4 ca hai lượt, 4 ca cần tệp. 63 BLOCKED trong Lite, gồm 20 SK04. So với H, dùng bổ sung F01, F06, F22 từ G theo hash, yêu cầu D.txt cho F20. Cả hai chế độ có 67 ca khả dụng riêng biệt, 71 đoạn prompt. Không cộng trùng hai chế độ.
- T13 FIX03 0/3 chỉ xử lý theo hồ sơ riêng, không cung cấp prompt. T11 khóa, cần phê duyệt sau ba lượt T13 liên tiếp được duyệt, TSV nguyên byte và Excel E1–E4. Không dùng kết quả Free thay cho API, native hoặc ngược lại. Lịch sử 7/44, 5/36 giữ nguyên.

## Kiểm thử kỹ thuật

- Windows, Playwright chạy kênh Chrome 159 và Edge 147 headless qua file://, mỗi kênh 390 và 1440 px. Không tràn ngang ở màn hình chính. Không có yêu cầu HTTP(S) từ trang. Chặn thao tác mở cửa sổ trong bài thử và kiểm URL chính thức. Không gửi ChatGPT thật.
- Đã thử ghi clipboard thật trên trình duyệt thử và mô phỏng lỗi ghi. Khôi phục nháp qua chuyển ca, lưu phiên, đóng và mở lại hồ sơ thử, nhập JSON, từ chối hash sai, Run ID trùng, phiếu SK04, phản hồi trống. Thử tắt lưu trữ và Web Crypto. Kiểm hash 71 đoạn và mọi tệp nhúng. Thử lượt kép, hồi quy, bổ sung hai R01 giả lập trong hồ sơ QA tách biệt, dừng nhóm và chặn ca cần công cụ.
- Thử Unicode, phản hồi có mã HTML/script, đầu ô CSV là dấu bằng. Dữ liệu báo cáo được hiển thị dạng văn bản, CSV có BOM và tiền tố bảo vệ. Bốn ZIP thử đọc bằng zipfile, mỗi ZIP có bốn tệp, kiểm schema phiếu qua validate_record. Không đưa kết quả giả lập vào gói. Chưa kiểm mở CSV trên Excel thật.
- Hồi quy H gồm 7 nhóm unittest và verify.py. Website kiểm 29 nguồn, build 82 tệp, course 8 bài/40 bước, toolkit 13 hash và hai 404, library 30 ứng dụng, multi-ai 29 × 3, beta 252 lượt hiển thị và 166 liên kết, Premium 16 slide. Lần đầu máy chủ thử trả trang lỗi Python, đã chạy lại beta với out/404.html và HTTP 404. Website chỉ bổ sung chặn deployment cho nhánh này.
- Chạy lại cho người bảo trì từ thư mục nguồn bằng python build.py và node qa.cjs với môi trường H cùng Playwright, Chrome và Edge có sẵn. Giao diện hằng ngày chỉ cần HTML.

## Giới hạn

Kiểm tra xác định gắn cờ để đối chiếu, có thể báo thừa hoặc bỏ sót. SK02 tính tỷ lệ từ tổng với một chữ số thập phân theo prompt, giữ phép kiểm H riêng. Chưa đọc thuộc tính Word hay trang PDF tự động. Không xác thực danh tính, model hoặc việc thực gửi. Hash đối chiếu nội dung, không ký xác thực. Chặn một số mẫu bí mật phổ biến không thay được rà soát thủ công. Lưu cục bộ phụ thuộc trình duyệt và hạn mức, không mã hóa. Không dùng dữ liệu thật. Không kiểm thử năng lực AI, không nghiệm thu. Chi phí API của FIX01 bằng 0 USD.
