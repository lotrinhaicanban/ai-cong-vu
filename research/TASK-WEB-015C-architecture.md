# WEB-015C — Office Professional · Thiết kế/triển khai
## Phạm vi
Nhánh từ PR #43, HEAD 5688775d16075b72877f530580dca76279a255ae, tree 1aa20bb2051fe36c9022b5eda679477a368ecc0d. Không đổi B runner/registry/core/fixture. 30 route thực SK06–10, 6 alias SK01–03/05 chưa nối và SK04 không adapter. Mọi đầu ra là DRAFT_LIMITED/DRAFT_REVIEW; không thêm PASS, không thay kết quả AI cũ.
## Luồng Hybrid
UI file local (CSP, không kết nối) → request JSON → runner B với fixture/pin → kết quả JSON → chọn Office → gateway: quyền, schema, canonical bytes, pin và replay toàn bộ → projection theo từng tác vụ → tạo DOCX/XLSX/render PDF từ đúng DOCX → kiểm nghiệm tự động → thư mục mới kèm SHA. Cùng run ID, input/result SHA. Luồng không AI prompt bắt buộc; AI diễn đạt chỉ là tùy chọn thủ công, không dùng trong Office.
- SK06: chương trình, ý kiến, đề xuất/kết luận, việc chờ xác minh/bàn giao, câu hỏi.
- SK07: kế hoạch, tiến độ, hạn, xung đột, phụ thuộc, thống kê kỳ; không tự giao việc.
- SK08: danh mục nguồn, phạm vi, thời điểm, nguyên văn, trích dẫn, khác biệt và câu hỏi; không xác nhận pháp luật.
- SK09: danh mục/đối chiếu/phiên bản/mục lục/trùng/bàn giao chỉ metadata khai báo; không đọc file thực.
- SK10: dự thảo trao đổi, trường được bảo vệ, FAQ, checklist; không gửi hoặc xác nhận thẩm quyền.
## Output
1. Word: A4, Times New Roman khai báo, giữ header/foot DRAFT, bảng dữ kiện chính theo thiết kế task; reuse pin development/office.py. Không giả nhận chuẩn thể thức hành chính.
2. Excel: Tổng quan, tab dữ kiện, tab Nguon và Du-lieu. Số có kiểu integer, ngày ISO kiểu date, bool dạng Text true/false để tránh Calc lưu thành công thức, null là ô trống, chuỗi rỗng có sentinel hiển thị; ledger tách kiểu + giá trị JSON nguyên bản của view, gồm null/0/empty. Tất cả text cưỡng chế kiểu s và @, không formula; không hyperlink/macro. Freeze/filter, print chính, hai tab audit đọc điện tử. Không tự chỉnh số liệu.
3. PDF: LibreOffice real writer hoặc tùy chọn local Word COM; không tạo PDF mô phỏng khi renderer thiếu. Kiểm header dự thảo từng trang, glyph, bounds, render pixels và chuỗi giá trị chính sau chuẩn hóa whitespace layout; kiểm exact cells riêng trong Word/Excel.
4. report.json chứa projection có đường dẫn từng trường, ledger, nguồn và giới hạn. manifest.json chứa hash input/result/artifacts, renderer/kiểm tra; byte Office/PDF không cam kết tái sinh giống nhau giữa các lần render. Không thay chứng cứ B.
## UX và giới hạn
RUN-REQUEST.cmd có tùy chọn xuất luôn cả 3; EXPORT-OFFICE.cmd xuất lại từ JSON, không cần gửi prompt. UI mở tab local, nút tải JSON xuất Office chỉ trong phiên hợp lệ. Dùng CLI khi thiếu Tk hoặc muốn chỉ định renderer, không tự tải/gửi dữ liệu. Phụ thuộc Python 3.10+, python-docx/openpyxl/PyMuPDF và Word hoặc LibreOffice local; không đóng gói thư viện/phần mềm. Không hứa thực thi Word COM/Windows chưa kiểm thực. Không thay website công khai ngoài guard deployment.
