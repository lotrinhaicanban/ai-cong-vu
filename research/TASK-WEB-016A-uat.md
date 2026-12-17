# UAT một lượt — WEB-016A (CHƯA CÓ NGƯỜI DÙNG THỬ)

Đề nghị chỉ thử giao ban trước, không yêu cầu ChatGPT Free hay API. Giải nén ZIP, mở PILOT.cmd (PILOT-CLI.cmd nếu thiếu Tk). Python 3.10+, Office dependencies đã cài offline, Word hoặc LibreOffice local. Chọn thư mục local, xác nhận phạm vi giả lập.
1. Chọn Giao ban và theo dõi việc, bấm Bắt đầu. Đọc tóm tắt và nguồn.
2. Ba lần chuyển: rà soát nguồn, dữ kiện, phạm vi, dự thảo; chọn vai trò, xác nhận. Nếu sai, dừng. M04 → NV-H; M05/NV-G giữ lại; NV-C thiếu chủ trì/hạn.
3. Xuất bộ Word/Excel/PDF, mở bản tổng hợp và ít nhất một bước. Không có phê duyệt văn bản. Ghi phiếu trải nghiệm nếu muốn; chọn NOT_CHECKED nếu chưa mở, không tự đánh dấu đạt.
4. Gửi riêng phiếu JSON local hoặc nhận xét ngắn nếu được phép. Không gửi cả thư mục nếu có dữ liệu khác. Chỉ thử hai recipe còn lại khi mục tiêu UAT cần đủ phạm vi.
   
| Recipe | Bước | Điểm chuyển | Phiếu |
|---|---:|---:|---|
| meeting | 4 | 3 | NOT RUN |
| dossier | 3 | 2 | NOT RUN |
| source-dossier | 2 | 1 | NOT RUN |

## Đo thao tác và chất lượng
- Phiếu tự khai: điểm dễ dùng 1–5 tùy chọn; Office NOT_CHECKED/OPENED_DECLARED/ERROR_DECLARED; issue NOT_ASSESSED/NONE_DECLARED/NEEDS_REVIEW/STOPPED.
- Controller tính số start/resume/handoff/export_new/export_reopen và elapsed_session_seconds của đoạn phiên (không phải click count; khi resume chỉ đo đoạn mới). Số submit prompt trong app = 0. Không đo người dùng ở nền; không có baseline hoặc % tiết kiệm tự suy.
- Nếu muốn đánh giá mục tiêu giảm 30% thao tác: người quan sát độc lập đếm action và thời gian của cách cũ/cách Pilot trên cùng mẫu; chỉ tính % khi baseline > 0 và điều kiện so tương đương. Không bắt buộc đo cho lần trải nghiệm đầu; chưa có baseline.
- Nếu phát hiện sai dữ kiện nguồn, chuyển sai quyền, phê duyệt tự động hoặc rò dữ liệu: dừng ngay, giữ snapshot, ghi issue NEEDS_REVIEW; không chạy tiếp. Tất cả phiếu khai báo chờ người chấm, không phải chữ ký số. QA mô phỏng không được nhập vào UAT/AI matrix.
