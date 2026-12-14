# WEB-013E · Bàn giao
Nhánh codex/web-013e-sk04-recovery hướng vào codex/web-013d-sk03-professional tại 3e0ad534703e2905ba9f7aa586a08c068b5e3012. Chặn Git deploy. Không merge chuỗi PR, chưa phục hồi hành vi hoặc mở phân phối.

- [Điều tra](TASK-WEB-013E-audit.md) · [Hồi quy](TASK-WEB-013E-recovery.md) · [Thiết kế](TASK-WEB-013E-design.md) · [QA](TASK-WEB-013E-qa.md)
- [Mẫu](../development/sk04-professional/samples) · [Phiếu](../development/sk04-professional/recovery/runs.csv)
- Từ gốc repo chạy Python UTF-8 với development/sk04-professional/verify.py, test_integrity.py, check_office.py. Cần skills-ref, PyYAML, openpyxl, PyMuPDF. Không dùng python -O.
- Để dựng lại trên bản sao, chạy recover.py từ gốc với đầy đủ lịch sử, chuyển vào development/sk04-professional rồi chạy candidate.py, engine.py, gate.py không đối số, node workbook.mjs với @oai/artifact-tool ngoài dự án, excel.ps1 trong Excel, report.py với python-docx, render.ps1 trong Word. Bỏ log inspect khỏi Git. Metadata Office có thể thay đổi. Chạy lại QA.
- T13 chỉ dùng prompt ghim, ba phiên Free mới và người chấm trước T11. Chưa đủ bằng chứng. Không phát hành dù kiểm tra máy thành công.

Bảo lưu 7/44 SK01, 5/36 trọng điểm, FIX03 NOT RUN. 87 Multi-AI cũ, 42 SK01, sáu biến thể T09, 42 SK02, 108 SK03 và native vẫn NOT RUN.
