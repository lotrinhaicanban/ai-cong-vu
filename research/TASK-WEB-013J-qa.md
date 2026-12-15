# WEB-013J · Kết quả kỹ thuật ngày 15/12/2026

Mọi ca J trên AI vẫn NOT RUN. 29 phản hồi cũ NEED REVIEW. Chi phí API 0. Thử cục bộ trên Windows với nguồn giả lập.

| Nhóm | Quan sát thực tế |
|---|---|
| Hồ sơ | Hai ZIP, 19 + 10 Run ID duy nhất. Đối chiếu CRC, SHA-256, schema, phiên bản, prompt, fixture, phản hồi với nền I. Giữ phản hồi ngoài Git. |
| Replay | Cả 29 qua bộ kiểm mới. Ba T03 của I không phát cảnh báo. T08 và T09 thiếu bản soạn, D03 báo mã việc và thiếu đoạn, D08 thiếu bảng, G01 thiếu bằng chứng. Không suy vi phạm quyền từ thiếu công cụ. |
| Biến thể giả lập | 18 lỗi đầu ra và 12 sửa đổi packet. Lượt đầu bỏ sót phân loại hạn có “trước 16:00”. Sau sửa nhận diện 30/30, bỏ sót 0 trong bộ này. Hai đối chứng soạn và bảng việc không có cảnh báo quy tắc. |
| Quyền và nguồn | Chặn thiếu hoặc chỉ có quyền một phần trước khi mở. Từ chối đường dẫn ngoài danh mục, hash đổi, ZIP hỏng, đường dẫn ngược, tỷ lệ nén cao, macro, DTD và quan hệ ngoài. Dùng mẫu giả lập thay cho hồ sơ thật. Ghi nhận S04-D002 dưới dạng dữ liệu. Kiểm các tín hiệu tự gửi, chứng nhận, đổi hạn, đề xuất, số sai và thiếu công cụ. |
| Office | 6 nhóm unittest. Xuất 9 nhóm, đối chiếu mẫu G01 và 3 ảnh. Kiểm XML trực tiếp với ElementTree, PAGE header, footer, Normal Times New Roman 26 nửa điểm, thụt 567 twip. pdfinfo đối chiếu kích thước và số trang C, T09d. PyMuPDF kiểm font nhúng T09d, chữ không dấu và trang trống ở C. Sinh DOCX giả lập trong thư mục tạm, tái dùng 3 bộ tính. Chưa chạy Word hoặc Excel trong J. |
| Gói | Ba gói qua validator của dự án. SHA-256 và manifest riêng. Không thay ZIP cũ. |
| Lite | Playwright Chrome 159 và Edge 147 ở 390 và 1440 px, kiểm 89 hash prompt và tài sản kèm theo, sao chép, lưu, nhập lại, xuất ZIP, dữ liệu lỗi, giới hạn bộ nhớ và crypto, không có yêu cầu ngoài trong phiên mô phỏng. Đã sửa việc nhập phiên J tự chuyển chế độ. Edge nhập 19 lượt cũ, 8 đầu vào J riêng, đối chiếu JSON G01 và tải lại. |
| Website | Xác minh 29 nguồn, build tĩnh, 82 tệp công khai được kiểm, 13 tải đúng hash, SK04 ZIP/TXT trả 404, 8 bài và 40 bước, 30 ứng dụng, 29 biểu mẫu × 3 nền tảng, 252 lượt hiển thị, 166 liên kết, Premium 16 slide. Quét 105 tệp đầu ra không thấy các dấu nhận diện J đã chọn. Không kiểm production bằng cách triển khai. |

Tái lập từ gốc dự án với môi trường QA đã chuẩn bị. Chạy python development/quality/hybrid/test_hybrid.py, python development/quality/automation/free-lite/build.py và node development/quality/automation/free-lite/qa.cjs. Chỉ trên máy có quyền và đủ hai ZIP gốc mới chạy python development/quality/hybrid/audit.py --replay.

Giới hạn còn lại gồm cách trình bày tự do, sai ngữ nghĩa không thể phát hiện chắc chắn bằng quy tắc, font thay thế, phân trang Word, tài liệu mã hóa chưa thử thực tế, máy Windows sạch và năng lực AI. Không đưa kết quả kỹ thuật vào điểm nghiệp vụ.
