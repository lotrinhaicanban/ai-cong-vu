# AI Công Vụ · Trạng thái ngày 02/01/2027 (UTC+7)

Mục tiêu là học và thực hành bằng trình duyệt với mẫu được phép, con người kiểm chứng. Không yêu cầu học viên cài ứng dụng, cung cấp API key hoặc dùng hồ sơ thật. Chỉ TASK-WEB-019A-AUDIT được phép thực hiện trong đợt này.

## 1. Website đào tạo V1.1 Beta đang phát hành

[Production](https://github.com/lotrinhaicanban/ai-cong-vu/commit/eec29436d118983730d12b0cd897947ffd06fc49) tại eec29436d118983730d12b0cd897947ffd06fc49. [PR #61](https://github.com/lotrinhaicanban/ai-cong-vu/pull/61) phát hành riêng giáo trình WEB-019A ngày 21/12/2026. [Beta](https://ai-cong-vu-website.vercel.app/) có 8 bài, 40 bước, 30 ứng dụng, 29 biểu mẫu, 13 tài nguyên tải và Premium 16 slide. Mốc a8b2b54d là bản trước đó. Workspace không công khai.

## 2. Workspace thử nghiệm nội bộ

30/30 tác vụ ứng viên SK06–SK10 chỉ có trong bản bật thử nghiệm, tách khỏi 30 ứng dụng Beta. Sáu alias cũ chưa nối. Ba luồng thử nghiệm, sáu điểm chuyển có phiếu rà, bốn cạnh khác bị chặn. Word/Excel đã kiểm kỹ thuật, PDF trình duyệt đóng. [Bản chạy #59](https://github.com/lotrinhaicanban/ai-cong-vu/commit/2cb21809556896e263f707fd6784d4081b57c01a) và [hồ sơ #60](https://github.com/lotrinhaicanban/ai-cong-vu/pull/60) có vai trò riêng. [Các mốc trung gian](https://github.com/lotrinhaicanban/ai-cong-vu/blob/e90c34f04767eda64fc7643c0f0c41e4a51ddf68/PROJECT-STATUS.md) được bảo lưu tại nhánh gốc.

## 3. Kỹ thuật, nghiệp vụ và người dùng

Thử khô Windows bằng mẫu giao ban hoàn tất trên Chromium. Đã đọc lại hai tệp bằng parser và mở chỉ đọc qua Microsoft Office. Chưa nghiệm thu layout, pháp lý, nghiệp vụ hoặc người dùng. [UAT01](pilot/web-018/uat01-readiness.md) PREPARED_WITH_BLOCKERS, người tham gia và đồng ý PENDING, UAT NOT RUN. Chưa duyệt tổ chức. Giữ 39 lượt Free NEED REVIEW, 384/180/360 NOT RUN độc lập, lịch sử 7/44 và 5/36.

## 4. Nợ và điều kiện chặn phát hành

SK04 BLOCKED_RECOVERY, T13 0/3, T11 0/3 khóa, FIX03 NOT RUN. Chỉ giữ tự đối chiếu MD. DEBT-SK03-001 vẫn sai truy vết D03, không mở FIX03. DEBT-SK05-001 chưa duyệt Word, mẫu và căn cứ. Còn thiếu xác nhận máy thử, kiểm soát mạng, duyệt chuyên môn và G07 Workspace. [Ma trận và nợ](research/TASK-WEB-019A-AUDIT-report.md) · [QA](research/TASK-WEB-019A-AUDIT-qa.md) · [Nhật ký](PROJECT-LOG.md).

## Quản trị
[Nhật ký dự án](PROJECT-LOG.md) · [Audit FIX01](research/TASK-WEB-016C-FIX01-audit.md) · [QA FIX01](research/TASK-WEB-016C-FIX01-qa.md) · [Thiết kế WEB-016D](research/TASK-WEB-016D-design.md) · [QA WEB-016D](research/TASK-WEB-016D-qa.md) · [Bàn giao WEB-016D](research/TASK-WEB-016D-handover.md) · [Thiết kế D2](research/TASK-WEB-016D2-design.md) · [QA D2](research/TASK-WEB-016D2-qa.md) · [Bàn giao D2](research/TASK-WEB-016D2-handover.md) · [Thiết kế D3](research/TASK-WEB-016D3-design.md) · [QA D3](research/TASK-WEB-016D3-qa.md) · [Bàn giao D3](research/TASK-WEB-016D3-handover.md) · [Lộ trình WEB-016B](research/TASK-WEB-016B-roadmap.md).
Đọc trang này trước khi bắt đầu nhiệm vụ, xác minh GitHub HEAD/PR hiện hành, cập nhật sau mỗi checkpoint và trước khi bàn giao. Báo rõ phần chưa đạt; không tự tiến hành release.
