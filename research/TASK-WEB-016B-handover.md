# WEB-016B — Online First · Bàn giao ngày 18/12/2026

Chủ dự án chấp thuận sửa hướng. Xác định **website là sản phẩm học trực tuyến duy nhất**, Workspace là chức năng bên trong web, Python/offline/ZIP chỉ dùng dev QA. Giữ Next.js static export và toàn bộ lịch sử, không yêu cầu cài ứng dụng, tài khoản AI chỉ khi học viên tự chọn cách AI Free, không API trả phí.
   
Hồ sơ:
- [Tổng kiểm kê](TASK-WEB-016B-audit.md) · [Audit JSON](TASK-WEB-016B-audit-results.json)
- [Kiến trúc](TASK-WEB-016B-architecture.md) · [UX học online](TASK-WEB-016B-ux.md)
- [Workflow và Office](TASK-WEB-016B-office-workflow.md)
- [Lộ trình và nhiệm vụ Codex WEB-016C](TASK-WEB-016B-roadmap.md)
- [Plan machine-readable](../development/online-first/integration-plan.json) · [Validator](../development/online-first/validate_plan.py)
- [QA](TASK-WEB-016B-qa.md)

Base PR #47; 47 PR kiểm kê, 1.067 blob; 87/88 web identical production, chỉ deploy guard. 77 Python unit kế thừa + JS contract/UI mock, 14 mutation plan, source verify actual. Không tạo route, runtime mới hoặc đưa gói ứng viên vào website ở bước này. Human UAT, browser build mới, native Office, AI thật và nghiệp vụ chưa nghiệm thu; chưa đo giảm thao tác. SK04 khóa, D03/G01 nợ, production giữ nguyên. Các hồ sơ thiết kế chỉ để team dev tham chiếu, không phải nội dung phát hành cho học viên.

Bước tiếp theo: duyệt WEB-016C để **mở luồng thực hành trực tiếp trong website hiện có** với 3 tác vụ mẫu, kiểm browser thật. Sau đó mở rộng dần, không chờ đóng gói app khác. Không merge/deploy trước phê duyệt riêng.
