# AI Công Vụ Professional Workspace · DESIGN_DRAFT
WEB-015A · 16/12/2026 · Nội bộ đào tạo giả lập. Chưa thực thi nghiệp vụ, không API.
- Mở WORKSPACE-DESIGN.html bằng trình duyệt ngoại tuyến để chọn 36 tác vụ đề xuất hoặc 4 quy trình. Xác nhận phạm vi, xem kế hoạch, có thể lưu JSON phương án. Đây là nguyên mẫu tương tác: không kết nối engine, AI, Office, không nhận hồ sơ. SK04 chỉ hiện khóa.
- [inventory](inventory.json): pin metadata 10 candidate, lịch sử, khác biệt snapshot công khai. [catalog](catalog.json): 36 route (30 task engine cũ SK06–10, 6 alias thiết kế SK01–03/SK05), 4 recipe dạng kế hoạch.
- Tái sinh: Python 3.9+ `python -B build_catalog.py`, `python -B generate.py`. Test Node: `node tests/test_planner.cjs`, `node tests/test_ui.cjs`. Không tải dependencies.
- Đọc [kiến trúc](../../research/TASK-WEB-015A-architecture.md), [UX](../../research/TASK-WEB-015A-ux.md), [bảo mật](../../research/TASK-WEB-015A-security.md), [lộ trình](../../research/TASK-WEB-015A-plan.md), [QA](../../research/TASK-WEB-015A-qa.md).
Không thay core, fixture, release, website public; chỉ thay cấu hình chặn deployment. Không merge/deploy; WEB-015B–E cần duyệt riêng.
