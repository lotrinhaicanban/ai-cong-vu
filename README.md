# AI Công Vụ

Đào tạo và ứng dụng AI cho cán bộ, công chức nhà nước.

## Phạm vi V1
- 1 giáo trình cơ bản (8 buổi)
- 5 AI Skills nghiệp vụ
- 1 lớp học thử nghiệm

## Tài liệu
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [TASK-001: Nền tảng AI](research/TASK-001-ai-platforms.md)
- [TASK-002: Khung pháp lý](research/TASK-002-legal-framework.md)

- [TASK-003: Bộ khung chuẩn](research/TASK-003-templates.md)
- [Hướng dẫn Agent](AGENTS.md)
- [Quy ước phiên bản](standards/VERSIONING.md)

## An toàn
Chỉ lưu tài liệu công khai được phép sử dụng và dữ liệu giả lập. Không lưu hồ sơ thật, bí mật nhà nước, dữ liệu cá nhân, mật khẩu hoặc API key. AI hỗ trợ dự thảo; con người kiểm duyệt.

Website [AI Công Vụ Beta](https://ai-cong-vu-website.vercel.app/) phục vụ học tập và thực hành với dữ liệu giả lập. Chủ dự án đã duyệt [lộ trình WEB-004–WEB-010](ROADMAP.md#lộ-trình-website-đã-duyệt), ưu tiên trải nghiệm khóa học trước khi tiếp tục [kiểm thử Skill chuyên sâu](pilot/teaching-priority-tests.md).

## Định hướng Online First — 18/12/2026

Chủ dự án duyệt WEB-016B: website đào tạo trực tuyến là sản phẩm chính; Professional Workspace là chức năng trong website, không yêu cầu học viên cài Python hay phần mềm. Engine/Office/launcher ngoại tuyến WEB-013–016A giữ cho dev/QA tham chiếu. [Thiết kế Online First](research/TASK-WEB-016B-architecture.md) · [Lộ trình](research/TASK-WEB-016B-roadmap.md). Đây là thiết kế, chưa triển khai lên production. SK04 khóa và không phí AI API; phát hành phải được duyệt riêng.

## WEB-016C — Workspace Online MVP (DRAFT)

Đã viết mã tích hợp trực tiếp vào website: /workspace (local pilot flag), SK06 biên bản, SK07 theo dõi, SK10 thư mời. 18 parity so engine Python, 36 negative, 77 unittest kế thừa. Chưa đủ môi trường build/browser; không mở public, không yêu cầu học viên cài đặt. [Bàn giao](research/TASK-WEB-016C-handover.md).

## Điểm bắt đầu khi tiếp tục dự án (19/12/2026)
Đọc [PROJECT-STATUS.md](PROJECT-STATUS.md) (hiện trạng, cổng, bước tiếp theo) và [PROJECT-LOG.md](PROJECT-LOG.md) (nhật ký bắt buộc). [WEB-016C-FIX01 tổng rà soát](research/TASK-WEB-016C-FIX01-audit.md) · [QA](research/TASK-WEB-016C-FIX01-qa.md). Hồ sơ cũ giữ nguyên; không suy tiến độ production từ số commit/PR.
