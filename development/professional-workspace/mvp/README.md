# AI Công Vụ Professional Workspace Hybrid MVP 0.3 — DRAFT
## WEB-016A — Pilot 0.4 DRAFT (khuyến nghị thử trước)

**Một lần mở, một thư mục làm việc, không nhập prompt AI.** Giải nén toàn bộ ZIP, kiểm điều kiện Python và Office ở dưới, mở **PILOT.cmd**. Nếu thiếu Tk, mở **PILOT-CLI.cmd** (hoặc chạy `python -B pilot_cli.py` trong thư mục MVP). Không cần trình duyệt, tài khoản AI hay kết nối mạng.
1. Xác nhận chỉ mẫu giả lập được phép, không nghi nhạy cảm. Chọn một thư mục local đã tồn tại; chọn **Giao ban và theo dõi việc** rồi bấm Bắt đầu.
2. Đọc dự thảo, nguồn, dữ kiện chuyển và hàng đợi. Chọn vai trò một lần trong phiên, đánh dấu đủ 4 mục kiểm tra cho từng điểm chuyển, rồi bấm Xác nhận & sang bước tiếp. Không tự duyệt. Đổi quy trình giữ thư mục đã chọn và toàn bộ các snapshot trước.
3. Khi hoàn tất kỹ thuật, bấm **Xuất bộ tài liệu**. Mỗi phiên có thư mục riêng; xuất một bộ tổng hợp và một bộ cho mỗi bước (Word/Excel/PDF, report/manifest). Mở tệp trong Office local. Nếu đã xuất, dùng cùng nút để kiểm lại bộ có sẵn, không ghi đè. Thiếu renderer thì dừng Office, giữ JSON.
4. Nếu cần ngừng giữa chừng: mở Pilot, xác nhận phạm vi, chọn lại thư mục, bấm Tiếp tục phiên đã lưu; chọn snapshot `aicv-job-...-NN.json` mới nhất trong thư mục phiên `pilot-...`. Không mở job QA hoặc file lịch sử ngoài Pilot.
5. Tùy chọn: Ghi nhận trải nghiệm, mức dễ sử dụng, tự khai đã mở Word/Excel/PDF hoặc chưa kiểm, và tình trạng vướng mắc. Phiếu local NEED_REVIEW, không gửi đi. Không chứa nội dung hồ sơ hoặc thông tin cá nhân.

Ba mẫu đã nối đủ: giao ban (4 bước), tiếp nhận/đối chiếu hồ sơ (3 bước), danh mục nguồn (2 bước). Không mở quy trình đang chặn hoặc SK04. Chỉ preset ghim; không nhập hồ sơ thật, không xác nhận căn cứ hoặc phê duyệt pháp lý. Pilot 0.4 là phiên bản giao diện/controller; schema và engine WEB-015D 0.3 giữ nguyên. Phần còn lại của MVP 0.3 vẫn dùng như dưới đây.

Kiểm thử kỹ thuật (chỉ mẫu, không sinh bằng chứng người dùng thật):
```shell
python -B tests/qa_pilot.py --confirm-synthetic --out ./pilot-qa-new.json --renderer libreoffice
```
Xem [hồ sơ Pilot](../../../research/TASK-WEB-016A-handover.md).

## Bắt đầu (Windows)
1. Giải nén **toàn bộ** gói bàn giao vào thư mục local. Không chạy trực tiếp trong ZIP. Cần Python 3.10+ (khuyến nghị bản có Tk; Python cục bộ đã cài). Không cần API key, npm, pip hoặc tài khoản AI. Không tự cài từ mạng.
2. Mở `START-WORKSPACE.cmd` hoặc mở `WORKSPACE.html` bằng Chrome/Edge hiện đại, có Web Crypto. Chọn SK06–10 và công việc, xác nhận dữ liệu giả lập, sửa các trường có sẵn hoặc dùng mẫu ghim.
3. Bấm **Tạo yêu cầu chạy offline**. JSON yêu cầu được tải về. Giữ tab đang mở để ghim run ID.
4. Mở **RUN-REQUEST.cmd**, xác nhận phạm vi, chọn JSON yêu cầu vừa tải, lưu JSON kết quả bằng tên mặc định. Không chọn tài liệu thật, clipboard, hồ sơ, hoặc file bất kỳ khác. Runner từ chối file trùng tên và request sai schema/pin.
5. Chọn **Có** khi launcher hỏi xuất Office để tạo ba định dạng ngay, cùng thư mục với JSON (thư mục con aicv-office-RUNID mới). Nếu đã lưu JSON từ trước, mở **EXPORT-OFFICE.cmd**; xác nhận quyền rồi chọn kết quả.
6. Trở lại tab, bấm **Nhập kết quả JSON** và chọn đúng JSON kết quả. Giao diện kiểm SHA, ID, phiên bản, trạng thái, artifact, giá trị trường và diff, rồi hiển thị dự thảo, nguồn, phiếu rà soát. Xuất JSON/MD và CSV theo tác vụ; prompt là tùy chọn, không bắt buộc. Không tự gửi AI.
7. Nếu muốn ghi nhận rà soát, đọc nguồn, xác nhận bốn mục và lưu phiếu. Không phải phê duyệt nghiệp vụ/pháp lý, không tự chuyển workflow. Xóa phiên hoặc đóng tab xóa trạng thái RAM, không xóa các file đã lưu.

**Giới hạn MVP:** 30 tác vụ SK06–SK10 chạy trên mẫu ghim; các trường cho phép là ngày, giờ, phút, phòng giả lập lựa chọn cố định và số lượng nhận. Không nhập tài liệu tự do. SK01–03 và SK05 chỉ hiện sáu route chưa nối; SK04 chỉ metadata khóa. HTML có 5 thẻ recipe điều hướng; WORKFLOW.cmd nối 3 quy trình đầy đủ và một quy trình một phần, 1 quy trình plan-only. Đã nối Office cho 30 tác vụ; không OCR, chuyển liên Skill không cần xác nhận, đánh giá AI thật hoặc công vụ thật. Đầu ra ở trạng thái dự thảo; phiếu rà soát là khai báo, không xác thực danh tính/thẩm quyền.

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


## Quy trình liên Skill — WEB-015D
1. Giải nén ZIP toàn bộ. Mở **WORKFLOW.cmd** (Windows, Python có Tk). Không cần mở trình duyệt hoặc nhập prompt AI.
2. Xác nhận phạm vi giả lập; chọn một trong 5 quy trình. Bấm **Bắt đầu từ mẫu ghim**, chọn thư mục local; engine chạy bước đầu và tự lưu job JSON mới.
3. Xem **Dự thảo**, **Nguồn & dữ kiện**, **Chuyển giao**, **Việc cần rà soát**. Bấm **Rà soát & sang bước tiếp**, kiểm 4 nội dung, chọn vai trò khai báo rồi xác nhận. Mỗi bước tạo snapshot mới; không ghi đè. Job ID và SHA ghim cả chuỗi; không tự chuyển khi chưa xác nhận.
4. Bấm **Xuất bộ Office cả quy trình**: một thư mục tổng hợp và một bộ DOCX/XLSX/PDF cho mỗi bước đã chạy, kèm job, report, manifest. Nếu không có renderer/dep local thì dừng Office, giữ JSON. Thư mục đích phải mới; không tự gửi hoặc ký.
5. **Mở phiên đã lưu** để tiếp tục; snapshot được chạy lại từ mẫu ghim trước khi tin. Job QA_SYNTHETIC chỉ đọc/xuất để xem mẫu, không tiếp tục bằng phiếu người vận hành. Bỏ checkbox quyền sẽ xóa phiên RAM.
   
- Giao ban: SK06 minutes → action-handoff → SK07 tracker → SK10 clarify. Đúng M04→NV-H, còn M05 giữ lại; NV-G (SK03-D03) không vào thông tin chuyển.
- Hồ sơ: SK09 compare → handover → SK10 acknowledge; đếm lượt nhận khai báo (kể cả tên trùng), không suy chấp nhận hồ sơ, không biến ngày bàn giao thành ngày nhận.
- Danh mục tham khảo: SK08 source-list → SK09 inventory; tên nguồn/trích dẫn duy nhất chỉ là danh mục dự kiến, hash tệp để trống, 0 lượt nhận thực; không tự xác minh căn cứ.
- Đối chiếu nguồn cũ: SK08 claim-check chạy bước 1, dừng SK03; không chuyển tiếp SK10. Số liệu → công văn → SK05 chỉ kế hoạch (chưa nối các alias). SK04 luôn khóa.
- GUI dùng preset cố định, không nhận nguồn tự do; CLI cũng khởi tạo preset. API Python nội bộ chỉ cho scalar allowlist ở bước đầu. Các quyết định không được nhập thêm ngoài contract.
- CLI dùng khi thiếu Tk (Python, không API). Mọi lệnh cần xác nhận giả lập rõ; review yêu cầu đọc và gõ XAC NHAN, không tự động duyệt.
```shell
python -B workflow.py --confirm-synthetic start meeting --out job-01.json
python -B workflow.py --confirm-synthetic inspect job-01.json
python -B workflow.py --confirm-synthetic review job-01.json --out job-02.json
python -B workflow.py --confirm-synthetic office job-02.json --out-dir office-02 --renderer libreoffice
python -B tests/qa_workflow.py --out qa-new --renderer libreoffice
```
Job là bản snapshot bất biến trong ứng dụng, không chữ ký số; không xác thực danh tính hoặc thẩm quyền. DRAFT_COMPLETE là hết các bước kỹ thuật, không phê duyệt nghiệp vụ. B/C runner và Office riêng không nhận schema D. Không dùng QA_SYNTHETIC làm kết quả nghiệm thu.

## WEB-015E — Chạy tổng QA một lần (tùy chọn)
Phiên bản ứng dụng vẫn là 0.3 DRAFT, không phải bản phát hành. Mở QA-READINESS.cmd trên Windows, xác nhận chỉ dữ liệu giả lập, chờ runner tự chạy Python unit, Node contract/UI mock (nếu Node có sẵn), 30 tác vụ Office, 5 recipe và đối chiếu lại từng pack. Cần Python, Office dependencies và Word hoặc LibreOffice local đã cài. Không tải dependency, không gọi AI API. Thư mục mới có logs, kết quả và readiness-audit.json nếu tất cả phần bắt buộc đạt; lỗi dừng, không cấp phép phát hành. Node không có được ghi NOT RUN, không phải PASS. Không chạy với dữ liệu thật. CLI từ MVP:
```shell
python -B tests/qa_readiness.py --confirm-synthetic --out ./qa-new --renderer libreoffice
```
Hoặc chỉ đối soát đầu ra QA giả lập đã có:
```shell
python -B tests/qa_readiness.py --confirm-synthetic --office-run ./previous/office --workflow-run ./previous/workflow --out ./audit-new
```
Không cần người dùng nhập prompt AI để chạy QA kỹ thuật. Cổng chuyên môn/AI/native/release vẫn phải duyệt riêng. Không sử dụng các mẫu QA_SYNTHETIC như phiếu nghiệm thu. [Hồ sơ](../../../research/TASK-WEB-015E-handover.md).
