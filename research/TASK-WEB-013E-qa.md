# WEB-013E · QA ngày 14/12/2026
| Kiểm tra thực tế | Kết quả |
|---|---|
| Bảo toàn | Đọc blob ở 6 mốc, 54 tệp FIX03 giải nén đúng byte, 2 prompt trùng WEB-009B, 6 phiếu trống NOT RUN |
| Ứng viên | skills-ref validate, YAML, 7 tệp ZIP, hash core, quickstart, liên kết và tái sinh giống byte. Đã sửa điểm cắt nhầm từ OUTPUT CONTRACT trong câu dẫn sang đúng tiêu đề |
| Python | 3 nhóm unittest. Từ chối thiếu quyền, sai hash, vị trí, nguồn, trường, thứ tự và dữ liệu. Kiểm phạm vi một phần, trang thiếu, 0, trống, mờ, thiếu trường, trùng, ngày, mâu thuẫn, lệnh mẫu |
| TSV | Từ chối sai TAB, cột, BOM, UTF-16, khoảng trắng, xuống dòng, mã, ô rỗng, ký tự mờ, công thức, Unicode đổi dạng, dòng thừa. Mẫu chuẩn tay T11 kiểm 12 TAB, không phải phản hồi AI |
| Office | Excel 16.0 mở và lưu 3 tệp, 21 sheet có lọc và cố định C6. Đọc lại giá trị Text, hash, từng ô gốc an toàn, chuẩn và truy vết. Không công thức, macro, lỗi ô hoặc liên kết ngoài. Word 16.0 mở DOCX, xuất và xem hai trang PDF có nhãn nháp, không thấy tràn bảng |
| Website | 29 nguồn ghim, static build 82 tệp, 13 tải xuống khớp SHA, SK04 ZIP/TXT 404, không chữ ký quickstart hoặc dấu ứng viên. Premium 16 section slide. course, toolkit, library, multi-ai, beta trả 0. 8 bài, 40 bước, 30 ứng dụng, 29 × 3 thao tác sao chép, 252 lượt hiển thị và 166 liên kết |

| Mẫu | Dòng nguồn | Dòng TSV | Byte | TAB |
|---|---:|---:|---:|---:|
| A | 2 | 2 | 156 | 12 |
| B | 5 | 4 | 318 | 20 |
| C | 3 | 3 | 216 | 16 |

Lần đầu so sau lưu phát hiện C2-P1-L3 mất hai khoảng trắng mỗi đầu. Sửa bằng ghi lại giá trị Text từ JSON đã kiểm trước lưu, dựng lại cả ba tệp và so lại thành công. 40 vị trí nghiệp vụ theo schema, 36 vị trí chuyển Excel. Không dùng dữ liệu Excel mẫu thay E4.

[20 ca × 3](../development/sk04-professional/matrix.md) NOT RUN. Ca ảnh chỉ kiểm giới hạn bằng mô tả, không đo OCR. Tách sáu lượt FIX03, native, chấm nghiệp vụ, duyệt chuyên môn. Không chạy AI.
