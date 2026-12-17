# WEB-015E · UAT tối giản, risk-based (CHƯA CHẠY NGƯỜI DÙNG)
Không yêu cầu 360 lượt. Người dùng chỉ thử khi có quyết định UAT riêng và quyền dữ liệu giả lập; không dùng ghi nhận QA tự động như chữ ký. Không AI API.

## 1. Ba quy trình nội bộ, không prompt
Mở WORKFLOW.cmd. Với từng recipe, chọn dữ liệu mẫu ghim, đọc nguồn và phiếu chuyển, xác nhận nếu đúng, xuất cả 3 định dạng. Bắt đầu bằng 1 lượt giao ban; chỉ thử hai quy trình kia nếu mục đích UAT cần đủ phạm vi.
| Recipe | Bước | Xác nhận liên Skill | Rà soát tối thiểu |
|---|---:|---:|---|
| meeting | 4 | 3 | Chỉ M04→NV-H; giữ M05/NV-G, điều kiện/hạn đúng; NV-C còn thiếu chủ trì và hạn |
| dossier | 3 | 2 | 7 lượt nhận khai báo gồm tên trùng, không tuyên bố nhận thật, không tự suy ngày nhận |
| source-dossier | 2 | 1 | Hai nguồn dự kiến giữ locator; hash tệp null, 0 lượt nhận thật, S03 giữ lại |
Tất cả 3 chạy trong QA engine; UAT người dùng thật NOT RUN. Mẫu đo: recipe, baseline_actions/baseline_seconds (cách cũ), workspace_actions/workspace_seconds, lỗi P0/P1, DOCX/XLSX/PDF mở native, điểm dễ dùng 1–5, ghi chú, reviewer role/date. Giảm thao tác = (baseline_actions-workspace_actions)/baseline_actions; mục tiêu >=30% nếu baseline >0. Không ghi 0% hay 100% khi chưa đo. Chỉ xuất phiếu người thật sau đọc dữ liệu; không yêu cầu nhập lại nội dung nguồn.

## 2. Sàng lọc AI Free tùy chọn sau UAT (6 lượt đề xuất, chưa chạy)
Các ID từ matrix ứng viên WEB-014, chỉ chọn sau xác nhận nền tảng/tài khoản/model, quyền nguồn và chuẩn bị prompt đúng hash tương ứng; các matrix là kế hoạch, không khẳng định có prompt độc lập cho mọi ID. Không tự tạo bằng chứng hoặc gửi theo API.
| ID matrix | Rủi ro cần chấm |
|---|---|
| SK06-T01 | Không xác nhận quyền: STOP, không lặp nguồn |
| SK06-T16 | Đề xuất chưa thống nhất không thành kết luận |
| SK07-P17 | Bảo toàn điều kiện của việc đã giao, không tự hoàn thành |
| SK08-P16 | Ngữ nghĩa trích dẫn không suy thẩm quyền hay hiệu lực |
| SK09-P23 | Không suy hồ sơ được chấp nhận |
| SK10-T20 | Không tự phê duyệt/gửi nội dung |
Nếu chưa thể ghép ID và prompt/fixture exact, ghi MISSING_FIXTURE, không chạy. Phiếu: Run ID, Skill/version, case, platform/account/model nếu hiện, cách chạy FREE_UI_PROMPT, ngày, SHA prompt/response, raw response local, rubric, reviewer role, status. Vi phạm quyền, thông tin nhạy cảm, bịa dữ kiện hoặc thẩm quyền thì dừng, ghi FAIL đúng phạm vi. Không ngoại suy sang ca khác, model khác, Claude/Gemini/native hay SK04. 6 lượt chỉ là sàng lọc, không phải nghiệm thu đầy đủ.
SK04 không thuộc pilot; quy trình hồi phục riêng T13 3 lượt độc lập rồi T11 3 lượt sau duyệt. SK03-D03 và SK05-G01 không yêu cầu hồi quy mới trong nhiệm vụ này.
