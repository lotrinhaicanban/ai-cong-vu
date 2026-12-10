# Kết quả kiểm tra tĩnh TASK-006A

Ngày 08/12/2026. Phạm vi kiểm tra là 60 tệp thuộc SK01–SK05, gồm core, quickstart, phiếu nhập, khung đầu ra, checklist, references, ví dụ, bộ thử và sổ lịch sử SK01. Đối chiếu các tệp theo [ma trận](review.md). Kiểm thử hành vi AI và duyệt chuyên môn theo các mốc tiếp theo.

| Skill | Bản nháp | Kịch bản | Prompt Free | Core trùng Quickstart | Validator lowercase |
|---|---|---:|---:|---|---|
| SK01 | 0.2 | 15 | 14 | Có | Valid |
| SK02 | 0.1 | 15 | 14 | Có | Valid |
| SK03 | 0.1 | 15 | 14 | Có | Valid |
| SK04 | 0.1 | 15 | 14 | Có | Valid |
| SK05 | 0.1 | 15 | 14 | Có | Valid |

- Đếm mã T01–T15 duy nhất mỗi Skill. T01–T14 có đúng một khối Free mang hướng dẫn đầy đủ và đầu vào ca. Đối chiếu từng khối với đầu vào native SK01 hoặc đầu vào trong TEST-CASES của SK02–SK05. T15 có phiên đúng và ngoài phạm vi. Mỗi nhánh ảnh, Word và PDF có bằng chứng riêng. Không có tiêu đề kỳ vọng/đáp án trong các khối Free đem gửi.
- Tách [đáp án 75 ca](answer-key.md) khỏi prompt. Tính lại F02. Bảng đủ cho 100/76/24/76,0%. Khi thiếu B, tổng kế hoạch là 100 và tổng phụ A+C là 70/55/15/78,6%. Khi B có 0/0, toàn đơn vị có 70/55/15/78,6% và tỷ lệ dòng B là N/A. Đối chiếu các nhánh lỗi, giới hạn và lượt đính chính.
- Đối chiếu 132 liên kết Markdown tương đối với cây Git, gồm tài liệu lồng nhau và fixture. Liên kết ngoài gói tới pilot/research được dùng khi làm việc với toàn repo. Kiểm tra pháp lý theo [phiếu nguồn](legal-review.md).
- Dùng CLI chính thức [skills-ref 0.1.0](https://github.com/agentskills/agentskills/tree/83021e2be457a9b6679148719c1f6074f0ad975e/skills-ref), cài ở môi trường Python tạm ngoài repository. Đóng gói năm thư mục theo name lowercase, chạy `skills-ref validate` từng gói, exit 0 cả năm với `PYTHONUTF8=1`. Lượt dùng Windows codepage mặc định gặp UnicodeDecodeError. Không có dependency runtime mới.
- SHA-256 và dung lượng khớp 3/3. PNG xác minh ảnh 1000×210 và bốn ô. DOCX đọc khổ, lề và Normal qua OOXML. PDF xem render một trang, đọc khổ và font nhúng. Xem [manifest](fixtures/manifest.md).
- Core, bộ prompt đã ghi nhận và sổ kết quả SK01 giữ nguyên. Các hiệu chỉnh trạng thái và đường dẫn fixture không đổi tiêu chí đạt. Nếu thay core hoặc tiêu chí sau này, đánh dấu ca áp dụng cần chạy lại và giữ lịch sử 3/44.
