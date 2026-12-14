# WEB-013D · QA kỹ thuật ngày 14/12/2026
| Kiểm tra thực chạy | Kết quả |
|---|---|
| generate.py, verify.py và research/web-013a/check.py | skills-ref validate, YAML, tên lowercase, UTF-8, 5 mục ZIP, liên kết, SHA-256 và tái sinh 4 tệp giống byte. Core đồng nhất ở gói, quickstart và 14 khối. Đảo thay đổi core và nhãn phiên bản khôi phục batch cũ |
| engine.py và test_engine.py | 3 nhóm unittest. Kiểm 20 trang, bảng và chú thích, thiếu đoạn và thiếu trang theo số khai báo. Từ chối sai hash, trùng nguồn, thiếu quyền, thiếu tệp, mã sai, vị trí sai, trích rỗng hoặc sai, số, ngày, tổ sai, trùng ý và tham chiếu vòng |
| Word 16.0 | Mở 3 DOCX, xuất 3 PDF x 2 trang. Xem cả 6 trang qua ảnh thu nhỏ, không thấy bảng tràn, nhãn dự thảo ở mỗi trang. Có thuộc tính lặp tiêu đề, bảng mẫu chưa cần ngắt trang |
| Excel 16.0 | Mở, tính lại, xem 6 trang in. 6 bộ lọc và cố định C6, ngày 20/12/2026, thiếu chủ trì V02, thiếu hạn V03. Thay S01 bằng S99 đổi Có tham chiếu thành Kiểm nguồn, đóng không lưu phép thử. Không macro, liên kết ngoài hoặc ô lỗi |
| Đối chiếu | JSON khớp từng trường việc trong 3 DOCX theo phạm vi, mã và thông tin nguồn, câu trích. XLSX khớp 3 việc, 6 mã và hash, 7 hàng truy vết |
| Website | content:verify-sources 29 nguồn, build 82 tệp, 13 tải xuống đúng hash, hai 404 SK04, không có chữ ký quickstart. course, toolkit, library, multi-ai và beta trả 0. 8 bài, 40 bước, 30 ứng dụng, 29 × 3 lượt sao chép UI, 252 lượt hiển thị, 166 liên kết. Premium giữ bản 16 slide, không đánh giá lại nội dung từng slide |

Đã sửa sai khác NBSP bằng cách giữ nguyên câu PDF và chuẩn hóa khi so token. Thay màu cố định bằng định dạng có điều kiện sau khi sửa lỗi công thức COM. Sửa kiểm tra C06 phân biệt chữ hoa đầu câu. C01–C06 chỉ kiểm dấu hiệu quy tắc tĩnh, chưa kiểm hành vi. Không suy rộng từ mẫu dựng tay hoặc giao diện.

[Ma trận](../development/sk03-professional/matrix.md) có (14 T + 16 D + 6 C) × 3 = 108 NOT RUN. T15 native riêng NOT RUN. Chưa nghiệm thu nghiệp vụ, pháp lý hay phát hành.
