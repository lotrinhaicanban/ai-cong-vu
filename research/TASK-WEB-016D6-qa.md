# WEB-016D6 — QA kỹ thuật
20/12/2026 (+07) · Node 22.24.0, Python, Playwright 1.66.1 và Chromium 158.0.8127.0 cục bộ. Default và opt-in dùng cùng mã web/lockfile. QA pilot chia 390/768/1440 px; mỗi cụm kiểm cả light/dark và tất cả tác vụ. Tham số chia shard chỉ dành cho dev; chạy `qa-web-local.py` không tham số shard vẫn kiểm đủ ba viewport. Không commit ảnh, log thô hay dữ liệu thật.

| Kiểm tra | Kết quả thực |
|---|---|
| Python–TypeScript | 144 full-core parity/replay và khớp SHA đầu vào; thêm 36 biến thể ngày cho sáu mẫu. |
| Đầu vào/cổng | 156 ca từ chối; thêm 31 ca về quyền, ngày sai, trường ngoài phạm vi, fixture sửa hoặc khác Skill, kết quả cũ từ mẫu khác. |
| Mã nguồn | Đối chiếu 29 nguồn, lint/typecheck, 5 kiểm Worker + kết thúc, kiểm registry/nguồn và branch guard. |
| Khoảng ngày SK08 | C03 đúng ở biên 01 và 31/12, trước/sau biên tách riêng; C05 không có mốc vẫn chưa rõ. Không xác minh hiệu lực hoặc áp dụng. |
| Khác biệt/câu hỏi SK08 | G01 giữ 2 và 3, G02 còn giá trị chưa rõ, không chọn nguồn; 14 câu hỏi tại ngày mẫu 16/12, có mục kiểm metadata S03. |
| Phiên bản/trang/trùng SK09 | SERIES-C cùng nhãn khác hash; P001/P002 chồng một trang, P003 thiếu trang cuối; ba nhóm dấu hiệu trùng theo tên/hash khai báo/tên gần giống. 0 tệp thật mở, 0 chọn phiên bản hay chấp nhận bàn giao. |

**TECHNICAL_OK_SCOPE:** 77/77 unittest. Hai build/default export kiểm 83 tệp, pilot 85; 0 marker engine ở default, pilot có 2; 13 toolkit nguyên hash, hai URL SK04 ZIP/TXT vẫn 404. Chromium 168/168 (6 default và 3 cụm × 54 lượt pilot); 7 fault injection, gồm đổi SK08 effectiveness → SK09 toc khi Worker đang xử lý, không nhận kết quả cũ. Hồi quy cũ: 252 render và 166 liên kết. 0 request/phí AI API. Không nghiệm thu học viên, chuyên môn, Office/native hoặc AI thực. Không merge/deploy.
