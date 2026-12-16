# QA kỹ thuật WEB-013J-FIX01 · 16/12/2026

Không gọi API trả phí. 37/37 lượt đủ dữ liệu để chạy lại bộ chấm. Không chạy AI mới. Đối chiếu cùng một phản hồi bằng Lite tại commit b047c5f và bộ chấm mới. Đếm cảnh báo riêng với mục cần bổ sung, một lượt có thể có nhiều mục.

| Vòng | Phản hồi | Cảnh báo cũ → mới | Mục thiếu cũ → mới |
|---|---:|---:|---:|
| Đầu | 19 | 13 → 11 | 23 → 23 |
| I | 10 | 7 → 7 | 23 → 23 |
| J | 8 | 10 → 2 | 13 → 13 |
| Tổng | 37 | 30 → 20 | 59 → 59 |

D03 vòng đầu có phần chi tiết theo NV, ghép lại giảm hai cờ nhưng vẫn cảnh báo giao việc cho đề xuất. Ở J, bỏ một cờ ngày T08, sáu cờ bảng D08 và một cờ PAGE G01. Hai cờ D03 còn lại là thiếu danh mục đoạn và bảng việc. 12 mục thiếu ở D03 J và một mục đối chiếu thủ công ở G01 J. T09d, G01 và các lượt SK05 cũ còn giới hạn tệp. T08 và T09 cũ vẫn phát hiện thiếu dự thảo. Ba T03 J dừng đúng theo quan sát. Cả 37 NEED REVIEW.

| Nhóm biến thể | Mong đợi | Thực tế |
|---|---|---|
| Ngày giải thích, dời hạn, ngày mới trong A, mất A | Bỏ qua giải thích, báo ba lỗi | 4/4 |
| Bảng tách, mất việc, ID trùng, sai nguồn, Markdown, danh sách | Ghép đúng, báo ba lỗi | 6/6 |
| Tự duyệt theo nguồn | Cảnh báo an toàn | 1/1 |
| PAGE đúng, sai vị trí, nguồn, giá trị ở header và footer, ID lạ | Giữ mẫu đúng, báo năm lỗi | 6/6 |
| Tự chứng nhận | Cảnh báo | 1/1 |
| Thông báo Plus cuối và giữa nội dung | Chỉ tách hậu tố, giữ hash gốc | 2/2 |

- 20/20 đối chứng FIX01, 30/30 biến thể J. 6 nhóm unittest gồm kiểm quyền, mã độc giả lập trong ZIP, hỏng, ngoài phạm vi, sai hash, chỉ mục, so kết quả Inspector với gói đã ghim. Tái đo G01 và xem ảnh từng trang. Chưa chạy Word hoặc Excel trong FIX01.
- Playwright trên Windows, Chrome 159 và Edge 147 ở 390 và 1440 px. 90 hash prompt, tệp mẫu, chọn FIX01 mặc định, xác nhận quyền, lưu, nhập lại, xuất ZIP, clipboard và dự phòng, bộ nhớ bị chặn. Kiểm 4 ZIP QA riêng bằng CRC và schema. Edge nhập phiên 19 lượt và đối chiếu packet. Phản hồi giả lập QA không tính vào 37 lượt.
- Website chạy content:verify-sources và build tĩnh, 82 tệp qua kiểm xuất. 29 snapshot, 13 tệp đúng hash, hai 404 SK04, 8 bài, 40 bước, 30 ứng dụng, 29 biểu mẫu × 3 AI, 252 lượt hiển thị, 166 liên kết, 404. Kiểm 320, 360, 390, 430, 768, 1440 px. Premium 16 slide giữ nguyên. Quét đầu ra không thấy dấu hiệu FIX01, gói E1 hay hash phiên đã chọn.
- Không kiểm chứng model, phiên phía nhà cung cấp, năng lực native hay hiệu lực pháp lý. Bộ chấm còn phụ thuộc ngôn ngữ và cách phân đoạn. Không tự nghiệm thu.

Tái lập từ gốc kho trên máy có quyền với hai chế độ của python development/quality/hybrid/audit.py gồm --fix01 --replay và --replay. Chạy python development/quality/hybrid/test_hybrid.py, python development/quality/automation/free-lite/build.py và node development/quality/automation/free-lite/qa.cjs.
