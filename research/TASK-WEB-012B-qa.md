# WEB-012B · QA kỹ thuật 14/12/2026

Nền 08f9908 trên PR #22, production 133c0a4. Windows, Node 22, Chromium Playwright qua NODE_PATH ngoài dự án, static export phục vụ ở 127.0.0.1 cổng 3311.

## Rà soát nội dung

Giữ UD01–30 và 5 nhóm. So mục tiêu, nguồn, cách làm, mẫu đầu ra và điều kiện kiểm chứng theo từng hàng trong [ma trận](TASK-WEB-012B-handover.md). Giữ nguồn gốc và các bước trong catalog.ts và guides.ts. Tách phần dữ liệu ở fields.ts theo công việc, ví dụ tách kỳ và hạn khỏi kênh nhận, tách dự thảo A và B khỏi trạng thái lựa chọn. UD04 chỉ tự đối chiếu. UD09 chỉ hướng dẫn. Không thêm cặp Skill hoặc ứng dụng.

## Kết quả chạy

- npm ci cài 402 gói, cảnh báo eslint 9.39.5 cũ. Lint, typecheck, content:verify-sources và build thoát 0. 29 nguồn khớp, 82 tệp xuất, 13 tài nguyên đúng hash, không phát hiện chữ ký quickstart SK04.
- Chạy node scripts/<tên>-qa.mjs http://127.0.0.1:3311 từ website cho sáu bộ dưới đây. QA_DIR trỏ tới thư mục có sẵn để lưu ảnh.
- library kiểm tra 30 thẻ, 6 cụm tìm kiếm, 5 nhóm, trạng thái rỗng, bàn phím, 26 đích và 13 cổng quyền.
- multi-ai kiểm tra 29 biểu mẫu × 3 lựa chọn với clipboard mô phỏng, cùng nội dung cho mỗi bộ ba, nguồn Unicode, xóa từng trường, khoảng trắng, xác nhận lại, đặt lại, khóa UD04, URL, lỗi sao chép và chặn lưu trữ. Không thấy yêu cầu ngoài máy trong phiên. Kiểm tra tràn ngang hộp thoại ở 6 chiều rộng sáng và tối.
- UD01 tải tệp .md thử với tên model bắt đầu bằng =, dòng mới, tab, +, @, dấu trừ, HTML và chuỗi đóng khối. Tệp giữ đúng hai hàng rào Markdown, không kèm trường nguồn, mỗi giá trị nằm sau nhãn. Chỉ cung cấp Markdown, không tạo CSV và không thử mở bằng Excel. Không nhập dữ liệu thật. Ghi chú tự do vẫn cần người dùng rà trước khi tải.
- lab kiểm tra 40 cặp, 7 truy vấn sai, 13 liên kết, 26 lần đọc clipboard trình duyệt, lỗi từ chối, bàn phím, 12 bố cục. course đi qua 8 bài, 40 bước, tiến độ và chặn lưu trữ.
- toolkit tải 13 tệp bằng bàn phím khớp SHA-256 gồm MD SK04, hai URL ZIP/TXT trả 404. beta kiểm tra 21 trang × 320/360/390/430/768/1440 px × sáng/tối, tổng 252 lượt, 166 liên kết, font tiếng Việt, giảm chuyển động, 404 và chuyển slide Premium từ bộ đếm 1/16.

## Lỗi và giới hạn

Xóa phiếu trước đây còn giữ giá trị do trùng khóa React giữa thông báo và bảng. Tách khóa, build lại, kiểm đủ 12 lựa chọn về Chưa thử và 9 trường trống. Sửa bộ kiểm thử dùng đúng vai trò nút Đặt lại vì hướng dẫn cũng chứa cụm này. Chạy lại multi-ai và beta thành công.

Kiểm tra đầu vào phát hiện trống, thiếu ký tự và yêu cầu chữ số ở một số trường định lượng. Chưa xác minh tính đúng của ngày, phép tính và ý nghĩa dữ liệu người nhập. Mốc tách trường phụ thuộc nội dung mẫu, cần chạy lại khi thay mẫu. Chưa thử thiết bị thật, trình duyệt khác hoặc năng lực AI. 87 ca thực tế NOT RUN. Không nghiệm thu nghiệp vụ.
