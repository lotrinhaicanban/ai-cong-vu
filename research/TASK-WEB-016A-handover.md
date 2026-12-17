# WEB-016A — Professional Workspace Pilot · Bàn giao ngày 17/12/2026
**Pilot 0.4 DRAFT — đủ QA kỹ thuật trong phạm vi ba mẫu, chờ UAT.** Chủ dự án duyệt kết thúc WEB-015 và triển khai Pilot; chưa duyệt phát hành.

## Bắt đầu
Tải ZIP nội bộ AI-Cong-Vu-WEB-016A.zip, giải nén đầy đủ. Windows: mở PILOT.cmd, nếu thiếu Tk mở PILOT-CLI.cmd. Unix CLI: vào development/professional-workspace/mvp và chạy python -B pilot_cli.py. Cần Python 3.10+; Office dùng thư viện đã cài, Word hoặc LibreOffice local. Không tự cài, không AI API.
1. Xác nhận chỉ mẫu giả lập; chọn thư mục local một lần.
2. Chọn giao ban trước, đọc dự thảo/nguồn/chuyển giao; xác nhận 4 mục và vai trò ở mỗi điểm chuyển.
3. Xuất Office sau hoàn tất kỹ thuật. Mở file tổng hợp và theo bước; nếu chưa kiểm native thì chọn NOT_CHECKED.
4. Tùy chọn lưu phiếu trải nghiệm NEED_REVIEW. Có thể dừng/resume theo snapshot mới nhất. Không nhập prompt hoặc trao đổi file với AI.

## Hồ sơ
- [Thiết kế](TASK-WEB-016A-design.md), [QA](TASK-WEB-016A-qa.md), [JSON tổng hợp](TASK-WEB-016A-qa-results.json)
- [UAT tối giản](TASK-WEB-016A-uat.md), [Ranh giới tích hợp website](TASK-WEB-016A-integration.md)
- Runtime: [README](../development/professional-workspace/mvp/README.md). Gói cũ và launcher cũ giữ nguyên.

Không gửi raw ZIP bằng chứng lên GitHub. Chỉ commit mã nguồn và hồ sơ QA tổng hợp, trên nhánh riêng có khóa Vercel trước khi tạo ref. Không merge hoặc deploy, không thay production hay mở SK04.

## Hạn chế / tiếp theo
Chưa có UI native hoặc UAT người dùng, Microsoft Office native chưa chạy; GUI không khởi tạo trong môi trường headless, CLI thật đã chạy mô phỏng. Chỉ 3 preset và dữ liệu giả lập, không dùng công vụ thật. Không suy % giảm thao tác khi chưa đo baseline. Không bổ sung AI PASS. Đề nghị người dùng thử **một lượt giao ban** trước, không yêu cầu nhập prompt AI. Nếu đạt trải nghiệm, duyệt riêng bước tiếp theo hướng chuẩn hóa cài đặt và nghiệm thu giới hạn; không phát hành tự động.
