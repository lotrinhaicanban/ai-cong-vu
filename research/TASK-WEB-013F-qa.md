# WEB-013F · QA kỹ thuật 14/12/2026
| Phép kiểm | Kết quả thực tế |
|---|---|
| Ứng viên | skills-ref validate, YAML, UTF-8, ZIP 6 mục, SHA-256, tái tạo 4 tệp giống byte, 14 khối chung core, 10 dòng R giữ nguyên |
| Foundation | C01–06 kiểm tĩnh từ khóa, quyền và giới hạn. C04 phát hiện thiếu hướng dẫn lệch giữa bản Word và PDF, đã bổ sung và chạy lại. Chưa có phản hồi AI |
| DOCX | 6 bản Word mới, 10 bản cũ. Mẫu đối chứng A1/A2 và after không báo sai phông kế thừa Normal. B có 10 mục, B2 có 2. Sau sửa 0 cảnh báo trong các phép kiểm đã chạy |
| PDF | Xem ảnh thu nhỏ đủ 10 trang fixture, 15 trang liên Skill và 5 trang báo cáo cuối. C có khung tràn vùng mẫu, ngắt tiêu đề, ký tách, trang trắng, dấu thay đổi và thiếu chữ. D không có lớp chữ nên chưa kiểm chứng |
| Word 16.0 | Mở và xuất 3 báo cáo. Sửa ngắt trang làm phát sinh một trang chỉ có đầu và chân trang. Bản cuối 1, 2, 2 trang |
| Excel 16.0 | 8 sheet lọc và cố định C6, tính lại COUNTIF và công thức kiểm tra. Thử mã không tồn tại, xóa căn cứ và bằng chứng trên phiên không lưu nhận Sai mã, Thiếu, Thiếu. Sửa thiết lập chiều cao in COM. Không macro hay quan hệ ngoài |
| Đối chiếu | Đủ 24 mã duy nhất khớp JSON, bảng Word và workbook, xuất hiện trên PDF. 12 KHÔNG ĐẠT, 7 CẦN XÁC NHẬN, 4 CHƯA KIỂM CHỨNG, 1 KHÔNG ÁP DỤNG. Không phải tỷ lệ đạt của Skill |
| Website | 29 snapshot, build 82 tệp, 13 tải xuống đúng hash, hai 404 SK04 và không có chữ ký quickstart. course, toolkit, library, multi-ai, beta trả 0. 8 bài/40 bước, 30 ứng dụng, 29 × 3 lượt sao chép, 252 lượt hiển thị, 166 liên kết, Premium không đổi |

[Giá trị chuẩn thủ công](../development/sk05-professional/gold.json) độc lập mã trích xuất, cùng người xây dựng, chưa có người chấm thứ hai. Các tình huống D là đối chứng phạm vi, không kiểm hành vi AI. Không xác nhận tính hợp pháp, hiệu lực hiện hành, bản in giấy, OCR, khả năng native hoặc phản hồi thực. [Ma trận](../development/sk05-professional/matrix.md) 14 + 24 + 6 = 44 ca × 3 nền tảng = 132 NOT RUN. T15 native riêng NOT RUN.
