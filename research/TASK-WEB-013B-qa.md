# WEB-013B · QA kỹ thuật 14/12/2026

## Đã chạy

- Python 3.13, python-docx 1.2.0, PyYAML và skills-ref 0.1.0 ngoài website. Từ gốc chạy python development/sk01-professional/generate.py, letters.py rồi verify.py trong cùng thư mục bằng đường dẫn tương ứng. [Mã kiểm](../development/sk01-professional/verify.py) sinh lại trong thư mục tạm. Bốn tệp ứng viên và ba DOCX khớp byte. Validator xác nhận cấu trúc lowercase, YAML draft 0.4, năm tệp đúng danh sách, liên kết trong ZIP, CRC, UTF-8 và SHA-256. [Manifest](../development/candidates/SK01/v0.4/manifest.json).
- Kiểm tĩnh T01–T14. Hoàn nguyên core, số phiên bản và tiêu chí số phần T01 khôi phục đúng prompts.md v0.3. SHA-256 đoạn từ sau tiêu đề Đầu vào native đến trước ca kế của T09 gồm cả tiêu chí là a13063f79e61e4a13fe681f9adf765b7a5d6aba5312ca7c4b5dfa75dfbdb029e. Không phải hash prompt thực gửi.
- Sáu biến thể T09 kiểm tĩnh tổ hợp mẫu/bản xem, tồn tại PDF, chênh lề 12 và 32 mm, cờ không xem được. C01–C06 kiểm cấu trúc, trạng thái, hiện diện các chỉ dẫn trong core. Chưa chạy phản hồi. 10 đầu vào âm của renderer bị từ chối gồm thiếu quyền, giá trị 1 thay boolean, phạm vi rỗng, thiếu bên gửi/nhận, sai loại, thiếu nguồn, mục đích, nội dung hoặc đổi hạn ngoài mẫu.
- Đọc XML bằng zipfile và ElementTree độc lập với API dựng. Kiểm khổ, hướng, lề, kiểu Normal, giãn dòng, căn thân, thụt đầu dòng, đường kẻ, nhãn dự thảo, các khối thông tin và dữ kiện. [PowerShell](../development/sk01-professional/render.ps1) mở chỉ đọc bằng Microsoft Word 2021 COM 16.0 bản 32-bit, phân trang và xuất PDF. Poppler dựng ảnh từng trang, xem trực quan cả ba. Sửa dòng trích yếu bị tách riêng chữ cuối ở bản cung cấp thông tin rồi xuất lại. Mỗi bản một trang A4, không thấy chồng chữ, tràn hoặc ngắt sai. PyMuPDF kiểm các hộp từ nằm trong trang, font nhúng Times New Roman và PDF không ghi tác giả. Không dùng Aspose để render. Không cam kết PDF tái lập từng byte do metadata xuất.
- Website chạy content:verify-sources, build và postbuild. 29 nguồn, 82 tệp kiểm, 13 tài nguyên tải khớp SHA-256, hai URL SK04 ZIP/TXT trả 404, không thấy dấu hiệu quickstart SK04 trong bản xuất. Chromium Playwright cục bộ cổng 3335 chạy course, toolkit, library, multi-ai, beta đều thoát 0. 8 bài, 40 bước, 30 ứng dụng, 29 mẫu × 3 thao tác sao chép mô phỏng, 252 lượt hiển thị, 166 liên kết và bộ đếm Premium 1/16 kèm chuyển slide.
- Không thay đổi website ngoài chặn triển khai nhánh. Không sửa bản đang phân phối, v0.3, core nguồn và lịch sử kiểm thử.

## Chưa chạy

[42 tổ hợp](../development/sk01-professional/matrix.md), [6 biến thể T09 và 6 ca chung](../development/sk01-professional/cases.json), native và T15 đều NOT RUN. Không có đầu ra AI để xác nhận hành vi. Không dùng kết quả Word để chấm T09. Giữ FIX03 và 87 ca cũ NOT RUN. Chưa duyệt nghiệp vụ hoặc pháp lý.
