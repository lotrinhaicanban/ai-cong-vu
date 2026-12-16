# WEB-015C — QA thực thi ngoại tuyến · 16/12/2026
## Kết quả cuối
| Skill | Ca | Ô Word đối chiếu | Ô Excel đối chiếu | Trang PDF | Giá trị chính kiểm trong PDF |
|---|---:|---:|---:|---:|---:|
| SK06 | 6 | 416 | 1220 | 13 | 329 |
| SK07 | 6 | 484 | 1642 | 12 | 412 |
| SK08 | 6 | 439 | 2512 | 13 | 379 |
| SK09 | 6 | 531 | 2665 | 15 | 451 |
| SK10 | 6 | 352 | 1115 | 12 | 313 |
| Tổng | 30 | 2222 | 9154 | 65 | 1884 |

30/30 task real runner + replay + export, 90 file Office + 60 JSON metadata/manifest. Mọi gói TECHNICAL_OK không phải PASS nghiệp vụ. Mỗi manifest hash 4 file. Đối chiếu exact cell Word và Excel; dữ kiện chính PDF sau chuẩn hóa whitespace bố cục, không kiểm exact tần suất xuất hiện. PDF 65 trang được render bằng LibreOffice Writer và PyMuPDF, kiểm header, text bounds và giá trị; kiểm trực quan 12 trang PDF 5 mẫu giao, pixel final trùng bản xem, và 6 trang in từ workbook SK07 tracker trong Calc sau sửa layout.
- 5/5 workbook mẫu re-open/save bằng LibreOffice Calc thực, 2624 ô đối chiếu theo kiểu/giá trị, không công thức/link. SK06 minutes 416; SK07 tracker 498; SK08 claim-check 816; SK09 handover 707; SK10 acknowledge 187. Ledger kiểm đúng kiểu JSON và text gốc.
- Python/Office unit 32/32 (14 mới +18 B). Gate, khóa, pins, replay với hash tính lại, duplicate/noncanonical, macro/formula/link/DTD/path, không ghi đè, mock lỗi phụ thuộc và renderer, literal formula-looking text, số 0, null, tamper manifest.
- 30 Python→JS envelope thật; 14 kịch bản âm/review và DOM mock + real CLI (Office button tải đúng envelope; khóa/revoke; không đổi B contract). Registry và engine nguyên bản. Rebuild HTML khớp byte.
- WEB-014A–F: 64+42+53+52+53+54 = 318 unit regression; WEB-015A: 13 Python +20 JS +1 UI mock. 0 AI API request, 0 USD phí AI API.
- [Số liệu từng run/manifest](TASK-WEB-015C-qa-results.json).
## Lỗi phát hiện và sửa
1. Hai lỗi import/khởi tạo khi chạy 4 threads; chuyển runner QA sang tuần tự. Rerun đủ 30/30.
2. LibreOffice khi lưu XLSX tự đổi native bool thành công thức TRUE()/FALSE(); chuyển bool trình bày thành Text, ledger giữ boolean gốc. Reopen/save lại 5/5. Một lượt Calc song song bị thiếu 3 đầu ra, chạy lại tuần tự đủ 5.
3. Tiêu đề sheet dài ở cột mã bị xuống nhiều dòng khi in; gộp riêng hàng tiêu đề/cảnh báo (không gộp dữ liệu), render in lại SK07 tracker và kiểm trực quan. 
## Giới hạn
- LibreOfficeDev 26.8.0.0.alpha0, python-docx 1.2.0/openpyxl 3.1.5/PyMuPDF 1.26.6. Font DOCX Times New Roman; LibreOffice máy test dùng Liberation Serif thay thế, không tương đương xác nhận Word native. XLSX Arial khai báo. DOCX→PDF thực, không có Microsoft Office native. Word COM/Windows/Tk, browser visual ở các viewport, bản in giấy, chuẩn pháp lý/thể thức và nghiệm thu chuyên môn NOT RUN. Không test file thật, OCR, Free/NATIVE AI, 6 alias/route chưa nối. Không phí API, nhưng cần dependencies và renderer local đã cài.
- Không build lại website/Playwright do chỉ thay deployment guard, không thay public app. Không suy kết quả mock là kiểm UI thật.
- Không cập nhật kết quả AI/acceptance: SK04 khóa T13 0/3, T11 0/3 khóa; 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN, DEBT-SK03-001 D03 và DEBT-SK05-001 G01 giữ nguyên.

## Bàn giao độc lập
Gói runtime 61 entry (60 SHA + manifest); testzip và toàn bộ hash đạt. Giải nén sạch, chạy lại 32 unit, 30 envelope/14 kịch bản âm/review, UI mock + CLI, xuất thực SK10 acknowledge đủ Word/Excel/PDF. Gói 5 sample 31 entry (5 bộ Office + report/manifest, 5 JSON nguồn, đọc trước), testzip và 20 hash artifact đạt. HTML standalone chỉ giao diện; runtime cần giải nén ZIP.
