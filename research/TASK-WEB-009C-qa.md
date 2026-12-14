# TASK-WEB-009C · SK01 v0.3 và nguyên mẫu công văn DOCX

14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

SK01 v0.3 độc lập giữ nguyên đầu vào và tiêu chí v0.2. T09 nêu rõ đối chiếu mẫu và mở bản thực tế. Không đưa ứng viên lên website. Giữ hai FAIL cũ.

[Hướng dẫn](../development/README.md) · [Gói](../development/candidates/SK01/v0.3/skill.zip) · [DOCX](../development/cong-van.docx).

Đã chạy build.py, skills-ref trên thư mục giải nén, so CRC, byte, liên kết, 14 khối core và thay ngược để phục hồi nguyên bộ prompt. Kiểm T09 ở cả core và tiêu chí. Chạy check.py của WEB-009B gồm hash fixture. office.py đọc lại OOXML kiểm sáu kích thước, phông, nhãn, năm trường và chặn ba đầu vào sai. Chọn python-docx để ghi định dạng có cấu trúc và giữ bảng nguồn, không dùng HTML đổi đuôi. Tham số thử theo [profile](../standards/van-thu/layout-profiles.md), chưa kiểm ngắt trang bằng Word, không xác nhận phù hợp pháp lý.
