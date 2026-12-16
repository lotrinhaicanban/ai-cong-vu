# AI Công Vụ Professional Workspace Office MVP 0.2 — DRAFT
## Bắt đầu (Windows)
1. Giải nén **toàn bộ** gói bàn giao vào thư mục local. Không chạy trực tiếp trong ZIP. Cần Python 3.10+ (khuyến nghị bản có Tk; Python cục bộ đã cài). Không cần API key, npm, pip hoặc tài khoản AI. Không tự cài từ mạng.
2. Mở `START-WORKSPACE.cmd` hoặc mở `WORKSPACE.html` bằng Chrome/Edge hiện đại, có Web Crypto. Chọn SK06–10 và công việc, xác nhận dữ liệu giả lập, sửa các trường có sẵn hoặc dùng mẫu ghim.
3. Bấm **Tạo yêu cầu chạy offline**. JSON yêu cầu được tải về. Giữ tab đang mở để ghim run ID.
4. Mở **RUN-REQUEST.cmd**, xác nhận phạm vi, chọn JSON yêu cầu vừa tải, lưu JSON kết quả bằng tên mặc định. Không chọn tài liệu thật, clipboard, hồ sơ, hoặc file bất kỳ khác. Runner từ chối file trùng tên và request sai schema/pin.
5. Chọn **Có** khi launcher hỏi xuất Office để tạo ba định dạng ngay, cùng thư mục với JSON (thư mục con aicv-office-RUNID mới). Nếu đã lưu JSON từ trước, mở **EXPORT-OFFICE.cmd**; xác nhận quyền rồi chọn kết quả.
6. Trở lại tab, bấm **Nhập kết quả JSON** và chọn đúng JSON kết quả. Giao diện kiểm SHA, ID, phiên bản, trạng thái, artifact, giá trị trường và diff, rồi hiển thị dự thảo, nguồn, phiếu rà soát. Xuất JSON/MD và CSV theo tác vụ; prompt là tùy chọn, không bắt buộc. Không tự gửi AI.
7. Nếu muốn ghi nhận rà soát, đọc nguồn, xác nhận bốn mục và lưu phiếu. Không phải phê duyệt nghiệp vụ/pháp lý, không tự chuyển workflow. Xóa phiên hoặc đóng tab xóa trạng thái RAM, không xóa các file đã lưu.

**Giới hạn MVP:** 30 tác vụ SK06–SK10 chạy trên mẫu ghim; các trường cho phép là ngày, giờ, phút, phòng giả lập lựa chọn cố định và số lượng nhận. Không nhập tài liệu tự do. SK01–03 và SK05 chỉ hiện sáu route chưa nối; SK04 chỉ metadata khóa. 4 recipe chỉ điều hướng tới bước đầu. Đã nối Office cho 30 tác vụ; không OCR, cross-skill tự chạy, đánh giá AI thật hoặc công vụ thật. Đầu ra ở trạng thái dự thảo; phiếu rà soát là khai báo, không xác thực danh tính/thẩm quyền.

## CLI nếu không có Tk/Windows
Từ thư mục chứa runner, chọn tệp local do chính Workspace sinh. Tệp đích phải chưa tồn tại:
```shell
python -B runner.py --confirm-synthetic --request "/path/aicv-request-ID.json" --out "/path/aicv-result-ID.json"
```
Tùy chọn --confirm-synthetic là một xác nhận thực sự của người vận hành, không dùng nếu quyền không rõ/nghi nhạy cảm. Trình chạy không đọc đường dẫn do envelope cung cấp; không listener, không shell, không request API. Giới hạn kích thước request 32 KiB, từng artifact 1 MiB, result 4 MiB, timeout 20 giây. Không gọi mạng trong mã; không phải sandbox mạng cấp hệ điều hành. Lỗi chỉ mã, không lặp dữ liệu.

## QA phát triển (Python, Node tùy chọn)
Từ thư mục MVP trong repo hoặc bundle đầy đủ:
```shell
python -B -m unittest discover -s tests -p "test_*.py" -v
python -B tests/make_cases.py ./qa-cases-new
node tests/test_contract.cjs ./qa-cases-new
node tests/test_ui.cjs ./qa-cases-new
```
Thư mục QA phải mới, chỉ chứa dữ liệu giả lập. Các lần test là OFFLINE, không ghi vào matrix ChatGPT/Claude/Gemini. Node DOM mock không thay browser thật. Không cập nhật registry pin tự động. `build_registry.py` chỉ dùng khi chuẩn bị phiên bản mới; `generate.py` tạo HTML xác định. Xem hồ sơ WEB-015B/C trong research.

## Office Professional (một lần xuất 3 định dạng)
- Trước tiên: Python 3.10+, các thư viện trong `requirements-office.txt`, Microsoft Word desktop hoặc LibreOffice cài local. Kiểm tra `python -c "import docx,openpyxl,fitz"`; nếu thiếu, người quản trị cài từ bộ wheels tin cậy đã tải sẵn (`python -m pip install --no-index --find-links WHEELS -r requirements-office.txt`). Không tự tải/cài phụ thuộc. Word/Excel có thể cần giấy phép riêng; không phí AI API. Windows Word COM chưa kiểm thực.
- **du-thao.docx**: bảng nội dung chính theo tác vụ, A4, Times New Roman, header dự thảo; chưa phải mẫu ban hành. **so-lieu.xlsx**: Tổng quan, các tab tác vụ, Nguon, Du-lieu; bộ lọc/cố định hàng, kiểu số/ngày và Text boolean, không công thức. Ledger giữ kiểu JSON, số 0, null, chuỗi rỗng và đường dẫn. **du-thao.pdf**: render từ đúng DOCX, không đổi nội dung. **report.json** và **manifest.json**: projection có đường dẫn, SHA và kết quả kiểm tra.
- Nếu Word không có hoặc bị chính sách chặn, dùng LibreOffice local với CLI dưới đây, không thay chính sách Windows. Renderer auto trên Windows ưu tiên PowerShell/Word; không thử fallback ngầm. PDF không tự làm giả; thiếu renderer thì dừng cả gói Office. File JSON kết quả vẫn giữ nguyên. Không ghi đè thư mục đích.
- Ngày ISO trong bảng chính là Excel date; chuỗi ngày khác vẫn là Text. Boolean bảng chính là Text true/false (tránh Calc tự viết công thức); ledger giữ kiểu boolean gốc. Ledger là biểu diễn JSON nguyên gốc; null ở Word/PDF là (chưa có dữ kiện), ở bảng Excel chính là ô trống. Không chấp nhận file Office nhập vào. Không có xác nhận pháp lý, OCR, duyệt hoặc phát hành.
- Chỉ kết quả nguyên văn canonical do runner hiện tại tạo, cùng môi trường/pin. Trình xuất chạy lại engine và yêu cầu toàn bộ envelope khớp. Nếu khác môi trường xuống dòng, tạo lại JSON bằng runner local. Không dùng dữ liệu công vụ thật.
```shell
python -B office_export.py --confirm-synthetic --result "/path/aicv-result-ID.json" --out-dir "/path/NEW-office-dir" --renderer libreoffice
python -B tests/qa_office.py --out "/path/NEW-qa" --renderer libreoffice
```
Xem `research/TASK-WEB-015C-handover.md`. Việc tải HTML riêng chỉ là UI; cần ZIP đầy đủ để chạy local.
