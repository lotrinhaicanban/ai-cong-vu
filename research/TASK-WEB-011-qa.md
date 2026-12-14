# TASK-WEB-011 đến WEB-012A · QA kỹ thuật 14/12/2026

Bản cục bộ trên Windows, Node 22.24.0, Chromium Playwright bên ngoài dự án. Thử bản xuất tĩnh tại 127.0.0.1 cổng 3311. [Hướng dẫn bàn giao](TASK-WEB-011-handover.md).

Nền do chủ dự án cung cấp `133c0a42642ab0d401f303010492b86eabb76516`. Bản sao 315 tệp có cây Git `234b6ca29db34b8ee7fbc89778e844a0f9d388b8` khớp hồ sơ tích hợp. GitHub yêu cầu xác thực lại. Chưa xác minh HEAD từ xa hay hiệu lực cấu hình chặn deploy trên Vercel.

| Kiểm tra đã chạy | Kết quả quan sát |
|---|---|
| npm ci --no-audit --no-fund | Cài 402 gói, có cảnh báo gói cũ. Không thêm dependency. |
| npm run lint, typecheck, content:verify-sources, build | Mã thoát 0. 29 nguồn, 8 bài, 8 bài tập, 8 tập giả lập, 5 quickstart nguồn. 82 tệp xuất, 13 tài nguyên tải, không có chữ ký quickstart SK04. |
| library-qa | 30 thẻ, 6 cụm tìm có dấu, không dấu và Unicode tách, 5 nhóm mỗi nhóm 6, trạng thái rỗng, bàn phím, 26 đích, 13 cổng quyền. |
| multi-ai-qa | 4 ứng dụng có Skill, 25 hướng dẫn, 1 đang phát triển. Tìm theo 30 mã. 29 × 3 lượt ghi clipboard mô phỏng cùng nội dung giữa các nền tảng, liên kết cố định, không phát sinh yêu cầu ra ngoài trong phiên kiểm tra. Xác nhận lại sau khi sửa, chặn dữ liệu trắng, đặt lại, 12 ô đánh giá, lỗi clipboard, lưu và chặn lưu lựa chọn, UD04 khóa trên cả ba. |
| lab-qa | 40 cặp, 7 truy vấn sai, 13 liên kết, 26 lượt đọc clipboard trình duyệt, từ chối sao chép, đặt lại, bàn phím, 12 bố cục mở rộng. |
| course-qa | Lần đầu hết thời gian do selector a.btn cũ. Đổi sang đúng href bài học. Chạy lại đủ 8 bài, 40 bước, tiến độ, ôn lại, đặt lại, chặn đọc và ghi. |
| toolkit-qa | 13/13 tải bằng bàn phím khớp SHA-256, /toolkit/sk04.zip và /toolkit/sk04-prompt.txt trả 404 cục bộ. |
| beta-qa | 21 trang × 6 chiều rộng (320, 360, 390, 430, 768, 1440 px) × sáng/tối = 252 lượt. Font tiếng Việt, giảm chuyển động, không tràn ngang, 166 liên kết phân biệt, 404. Showcase có bộ đếm 1/16 và chuyển slide bằng phím. |
| git diff | Không đổi website/content, public, skills, pilot, media, curriculum, datasets, development. |

Chạy lại từng bộ từ website bằng `node scripts/<tên-bộ>.mjs http://127.0.0.1:3311` với Playwright trên NODE_PATH, máy chủ phục vụ out và HTTP 404 đúng mã. Đặt QA_DIR trỏ đến thư mục có sẵn để multi-ai-qa ghi ảnh.

Không gửi prompt cho AI. Không kiểm thử năng lực ChatGPT, Claude, Gemini, Excel thủ công, thiết bị thật, Safari, Firefox hay nghiệm thu học viên. Cổng xác nhận không tự phân loại dữ liệu nhạy cảm. Giữ nguyên 7/44, 5/36 và FIX03 NOT RUN. Chưa có kết luận nghiệp vụ hoặc pháp lý.
