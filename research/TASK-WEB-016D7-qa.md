# WEB-016D7 — QA kỹ thuật
20/12/2026 (+07). Node 22.24.0, Playwright 1.66.1, Chromium 158.0.8127.0, Python; chỉ dùng localhost và dữ liệu giả lập. Giữ lockfile, không cài gì cho người học.

| Phần đã kiểm | Kết quả |
|---|---|
| Python–TypeScript | 154 lượt full-core, hash đầu vào và replay; thêm 8 biến thể lịch và 2 lượt ghim rewrite/FAQ. |
| Đầu vào | 184 ca từ chối, gồm quyền dữ liệu, input ngoài allowlist, giờ/ngày/phòng sai, hai giờ giống nhau, sửa fixture/nguồn, nguồn FAQ bị đổi trạng thái và kết quả từ tác vụ khác. |
| Kiểm Python bổ sung | Mẫu thử sửa trong bộ nhớ: hai giờ giống nhau → UNCHANGED_SCHEDULE; rewrite thiếu nguồn → REWRITE_SOURCE_REQUIRED; FAQ tự gắn nguồn chính thức → NO_POLICY_CLAIM. Cả ba không tạo nháp, không gửi. |
| Contract/build | 5 kiểm Worker + termination, 77/77 unit test, lint/typecheck, 29 nguồn snapshot. Hai build qua; default 83 tệp kiểm, 0 marker engine; pilot 85 tệp, 2 marker engine; giữ 13 toolkit. |
| Smoke trực tiếp SK10 | 6/6 ở 390 dark và 1440 light: ngăn hai giờ giống nhau, giữ lịch cũ/mới, mở lại trích dẫn gốc và FAQ, không request ngoài/không tràn ngang; bỏ quyền xóa nháp. |
| Chromium | 186/186: 6 default và 180 pilot (30 tác vụ × 3 độ rộng 390/768/1440 × light/dark). 8 lỗi Worker giả lập; khi chuyển từ rewrite sang FAQ không nhận phản hồi cũ và phải xác nhận lại dữ liệu mẫu. |
| Hồi quy mặc định | Sáu bộ course/lab/library/toolkit/multi-AI/Beta qua; 252 lượt render, 166 liên kết; cả URL SK04 ZIP/TXT vẫn HTTP 404. |

**TECHNICAL_OK_SCOPE** · 30/30 tác vụ ứng viên trong Workspace opt-in, 6 alias vẫn chặn và SK04 khóa riêng. 0 request/phí AI API. Chưa nghiệm thu người học, chuyên môn, Office/native hoặc AI thực. Giữ SK04 (T13/T11 0/3), nợ D03/G01, 39 NEED REVIEW và bằng chứng cũ. Không merge/deploy.
