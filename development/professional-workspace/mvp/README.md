# AI Công Vụ Professional Workspace MVP 0.1 — DRAFT
## Bắt đầu (Windows)
1. Giải nén **toàn bộ** gói bàn giao vào thư mục local. Không chạy trực tiếp trong ZIP. Cần Python 3.10+ (khuyến nghị bản có Tk; Python cục bộ đã cài). Không cần API key, npm, pip hoặc tài khoản AI. Không tự cài từ mạng.
2. Mở `START-WORKSPACE.cmd` hoặc mở `WORKSPACE.html` bằng Chrome/Edge hiện đại, có Web Crypto. Chọn SK06–10 và công việc, xác nhận dữ liệu giả lập, sửa các trường có sẵn hoặc dùng mẫu ghim.
3. Bấm **Tạo yêu cầu chạy offline**. JSON yêu cầu được tải về. Giữ tab đang mở để ghim run ID.
4. Mở **RUN-REQUEST.cmd**, xác nhận phạm vi, chọn JSON yêu cầu vừa tải, lưu JSON kết quả bằng tên mặc định. Không chọn tài liệu thật, clipboard, hồ sơ, hoặc file bất kỳ khác. Runner từ chối file trùng tên và request sai schema/pin.
5. Trở lại tab, bấm **Nhập kết quả JSON** và chọn đúng JSON kết quả. Giao diện kiểm SHA, ID, phiên bản, trạng thái, artifact, giá trị trường và diff, rồi hiển thị dự thảo, nguồn, phiếu rà soát. Xuất JSON/MD và CSV theo tác vụ; prompt là tùy chọn, không bắt buộc. Không tự gửi AI.
6. Nếu muốn ghi nhận rà soát, đọc nguồn, xác nhận bốn mục và lưu phiếu. Không phải phê duyệt nghiệp vụ/pháp lý, không tự chuyển workflow. Xóa phiên hoặc đóng tab xóa trạng thái RAM, không xóa các file đã lưu.

**Giới hạn MVP:** 30 tác vụ SK06–SK10 chạy trên mẫu ghim; các trường cho phép là ngày, giờ, phút, phòng giả lập lựa chọn cố định và số lượng nhận. Không nhập tài liệu tự do. SK01–03 và SK05 chỉ hiện sáu route chưa nối; SK04 chỉ metadata khóa. 4 recipe chỉ điều hướng tới bước đầu. Không Office/OCR, cross-skill tự chạy, đánh giá AI thật hoặc công vụ thật. Đầu ra ở trạng thái dự thảo; phiếu rà soát là khai báo, không xác thực danh tính/thẩm quyền.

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
Thư mục QA phải mới, chỉ chứa dữ liệu giả lập. Các lần test là OFFLINE, không ghi vào matrix ChatGPT/Claude/Gemini. Node DOM mock không thay browser thật. Không cập nhật registry pin tự động. `build_registry.py` chỉ dùng khi chuẩn bị phiên bản mới; `generate.py` tạo HTML xác định. Xem hồ sơ WEB-015B trong research.
