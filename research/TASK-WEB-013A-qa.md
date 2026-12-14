# WEB-013A · Kiểm tra kỹ thuật 14/12/2026

Windows, Python ngoài website, skills-ref 0.1.0, PyYAML, Node 22 và Chromium Playwright. Không thêm dependency dự án. Mốc và giới hạn bằng chứng xem [audit](TASK-WEB-013A-audit.md).

## Tái lập

1. Có đủ hai đối tượng Git a8b2b54 và a7e9f92. Checkout nhánh nhiệm vụ với byte gốc, không tự đổi LF. Đặt skills-ref trên PATH. Từ gốc chạy `python research/web-013a/check.py` với assertions bật. [Mã kiểm tra](web-013a/check.py) ghi SHA-256 từng SKILL.md.
2. Trong website dùng môi trường đã cài, chạy npm run content:verify-sources và npm run build. Phục vụ out kèm HTTP 404 thật, chạy node scripts/course-qa.mjs, toolkit-qa.mjs và beta-qa.mjs lần lượt với đối số http://127.0.0.1:3334. Playwright ngoài dự án.
3. Kiểm git diff và trạng thái. Chỉ cấu hình chặn nhánh được phép thay đổi dưới website.

## Kết quả

- Kiểm kê 143 đường dẫn nền và 46 đường dẫn SK04 FIX03, băm từng tệp. SHA-256 danh mục JSON sắp khóa theo script là `60f655490ab0fd04d5b5f429fb3f9e29edee309c43d04a7613c5b107fba47b22`. Băm byte khác với băm khối core. Nhật ký và roadmap trong danh mục lấy ở mốc nền.
- 14 lần skills-ref validate thành công trên thư mục lowercase tạm, gồm 5 nguồn, 1 FIX03, 4 ZIP ứng viên và 4 ZIP đào tạo đã giải nén. Đọc YAML, phiên bản và draft, UTF-8 văn bản, kiểm CRC gói và hash manifest ứng viên. Không sửa thư mục nguồn. Không cấp phép phân phối FIX03.
- Lần đầu thử coi nguồn như gói độc lập gặp liên kết tests/TEST-CASES.md và references/legal.md trỏ ra tài liệu dự án. Đã kiểm nguồn trong đúng cây Git từng bản và kiểm liên kết ZIP khép kín riêng. Kiểm đích tệp Markdown tương đối, không xác nhận mọi fragment hay URL ngoài. Trang GitHub của skills-ref không truy cập được qua công cụ web, dùng bản cài cục bộ, chưa xác minh là bản mới nhất.
- 29 nguồn ghim, 8 bài, 8 bài tập, 8 bộ dữ liệu, 5 quickstart nguồn. Static build hoàn tất, postbuild kiểm 82 tệp, 13 tài nguyên, không phát hiện chữ ký quickstart SK04. Snapshot riêng vẫn giữ nguyên. Quét bổ sung các tệp chữ web và nội dung ZIP theo dấu hiệu khóa riêng, token thông dụng và email không thấy kết quả. Không coi quét mẫu là bảo đảm phát hiện mọi dữ liệu nhạy cảm.
- Bộ course kiểm 8 bài, 40 bước và tiến độ. Toolkit kiểm 13 lượt tải đúng SHA-256, MD SK04 còn tải được, ZIP và TXT trả 404. Beta kiểm 252 lượt hiển thị, 166 liên kết, 404, bộ đếm Premium 1/16 và chuyển slide. Không đánh giá từng slide bằng mắt.
- Chưa chạy AI thật, native, thử nghiệm phép tính mới, Excel, Word, OCR hoặc nghiệm thu chuyên môn. Không chuyển kết quả QA giao diện sang 87 ca AI. Giữ 7/44, 5/36 và FIX03 NOT RUN.
