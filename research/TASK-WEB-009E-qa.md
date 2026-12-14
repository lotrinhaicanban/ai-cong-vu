# TASK-WEB-009E · SK02, SK03 và xuất báo cáo XLSX, DOCX

14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

SK02 và SK03 v0.2 tách khỏi v0.1. Chuẩn hóa bảng tổng, trường thiếu, mã nguồn và vị trí trích. Không chấp nhận suy diễn lịch dự kiến thành hạn hoặc tự điền nguồn mất.

Chạy python development/report.py với [môi trường](../development/README.md). Mẫu cố định tuần 08–14/12, S1 ba tổ A/B/C độc lập, số phát sinh giả lập. Không dùng mẫu cho kỳ khác. [XLSX](../development/tien-do.xlsx) ghi giá trị không công thức, [DOCX](../development/bao-cao.docx) dùng chung bảng. Đọc lại từng ô, kiểm không có công thức. Ba CSV lần lượt cho 76/100, thiếu số B (phụ 55/70), B 0/0 (55/70). Kiểm làm tròn 1/16, từ chối trùng, thiếu tổ, âm, vượt kế hoạch, nhãn không hợp lệ. Chưa kiểm hiển thị trong Office.

build.py kiểm 42 khối và validator ba gói, check.py WEB-009B kiểm bộ nền. SK03 yêu cầu dẫn từng ý và kiểm nguồn đính chính, chưa đánh giá chất lượng AI. Không dùng số liệu giả lập thay kết quả người học.
