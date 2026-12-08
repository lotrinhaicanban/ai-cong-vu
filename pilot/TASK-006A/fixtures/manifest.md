# Manifest fixture TASK-006A — 08/12/2026

SHA-256 và kích thước của cả ba tệp người dùng cung cấp đã khớp bảng trước khi bổ sung vào nhánh `task/006a`. Dùng bản từ commit đã ghi trong phiếu. Nếu hash khác bảng, dừng để xác minh nguồn gốc trước khi thay thế hoặc sử dụng.
| Tệp | Bytes | SHA256 |
|---|---:|---|
| [f04.png](f04.png) | 13263 | aa6a3543353ae6515536f177342c3b32c044cfa1b205fd2ce098f45086cdfec6 |
| [f05.docx](f05.docx) | 36796 | 9761a5d02ca58ee202bc624c66fa2cbe4bc05c39ff8850e3c5620b1ac89d4f25 |
| [f05.pdf](f05.pdf) | 20642 | 20312b7f8c19a35757f24a186fa89707a785d93ad503d0c63b7f77f584294759 |
PNG 1000x210, bốn ô đúng theo spec. DOCX A4, lề trái 20.0025 mm (làm tròn OOXML), Normal Arial 12 pt. PDF 1 trang 595.304 x 841.89 pt, font nhúng LiberationSans do thay thế Arial khi render. Đã mở PNG, đọc dữ liệu OOXML của Word và đối chiếu phần chữ với PDF. Bản render PDF một trang đọc được. Chưa thử OCR hoặc AI. Xem [đáp án](../answer-key.md) để chấm từng định dạng.
