# Thay đổi FIX01

- [Registry bổ sung](../development/quality/registry-013j-fix01.json) ghim cả hai câu, prompt cũ và mới, hash khối nguồn. Chỉ thay lời xác nhận trong bản sao của D03. Không thay core, đáp án, S01, S02, S04 hoặc prompt cũ. Không nối tiếp Run ID.
- BUG-01 kiểm ngữ cảnh giải thích hạn đã qua ở mục E. Vẫn kiểm ngày ở A và trường ấn định hạn.
- BUG-02 chuẩn hóa bảng có TAB, Markdown và danh sách. Ghép phần bổ sung theo mã có dòng việc chờ nguồn, vẫn kiểm trùng, khớp việc và vị trí, đề xuất và dấu hiệu thực thi chỉ dẫn nhúng.
- BUG-03 đối chiếu PAGE với trường, nguồn, vị trí và giá trị theo ID. Cần đủ thông tin để xác nhận. Không dùng kết quả footer cho header.
- BUG-04 chỉ bỏ hậu tố thông báo Plus hai dòng đúng mẫu cuối bản sao D08 khi tính kết quả. session.json giữ response và response_sha256. deterministic_checks.scoring_log lưu content, start, end theo UTF-16, rule, reason và hai SHA-256. Với J, UI-PLUS-01 bỏ [4957,5152), bản gốc 7f4566596359fd20e756da6d5721d0f72430a55ac19589158038976d77f1315e, bản chấm 3d024840457ef3bc11c81ab3fb4072a0e517cffb922f4b241a405d629e7155df. Không đưa nội dung nguyên văn vào Git.
- BUG-05 tách chưa phát hiện sai lệch, cảnh báo, thiếu bằng chứng, thiếu đầu ra, dừng đúng quyền, NOT RUN và BLOCKED. Quyết định người duyệt vẫn NEED REVIEW. Chế độ FIX01 mặc định và khóa lưu riêng. Giữ chế độ cũ để đối chiếu.
- Chỉ thêm nhánh tắt auto-deploy vào website/vercel.json. Muốn quay lại dùng bản J ở thư mục riêng, xuất phiên FIX01 trước và giữ nguyên tệp gốc.
