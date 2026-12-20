# AI Công Vụ — Trạng thái hiện hành
Cập nhật 21/12/2026 (+07) · WEB-018 (chuẩn bị) · **Internal draft, không phát hành**.

## Mục tiêu duy nhất
Website đào tạo trực tuyến cho cán bộ/công chức, dễ học, dễ thực hành, sát nghiệp vụ. Học viên vào website bằng trình duyệt; không cài Workspace/Python/Office để học, không API key hoặc phí AI API bắt buộc. Hybrid = xử lý xác định tại trình duyệt, AI Free chỉ tùy chọn khi phù hợp, con người kiểm chứng. Không xử lý hồ sơ thật trong pilot.

## Trạng thái theo bề mặt
| Phần | Thực tế | Tiếp theo |
|---|---|---|
| Production V1.1 Beta | a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2; 8 bài/40 bước, 30 ứng dụng, 29 biểu mẫu, 13 toolkit, 16 slide Premium | Giữ nguyên; chưa phát hành V2 |
| WEB-013–016A | Core/fixture/validator, 10 Skill ứng viên, 36 task/6 alias chưa nối, 5 recipe và engine Office nội bộ | Tham chiếu dev/QA; không giao app cài đặt |
| WEB-016B | Online First design, PR #48 draft | Lộ trình được duyệt |
| WEB-016C | PR #49 draft: 3 route browser | FIX01: TECHNICAL_OK_SCOPE; chủ dự án duyệt chuyển D (không phải nghiệm thu nghiệp vụ) |
| WEB-016D | Lát giao ban: 5/30 task pilot (thêm action-handoff, clarify), 25 chưa nối, 6 legacy alias chặn; TECHNICAL_OK_SCOPE (20 parity, 45 negative, 36 browser, 3 fault, 252 render) | Đã duyệt lát hồ sơ D2; không tự nối dữ liệu |
| WEB-016D2 | Lát quản lý hồ sơ: 8/30 task pilot (thêm compare/handover/acknowledge), 22 chưa nối, 6 alias chặn; TECHNICAL_OK_SCOPE (33 parity, 62 negative, 54 browser, 4 fault, 252 render) | Đã duyệt D3; mẫu độc lập, chưa liên Skill |
| WEB-016D3 | Lát nghiên cứu nguồn: 12/30 candidate pilot (SK08 source-list/scope-check/claim-check + SK09 inventory), 18 chưa nối, 6 alias chặn; TECHNICAL_OK_SCOPE (58 parity, 83 negative, 78 browser, 5 fault, 252 render) | Đã duyệt D4; không kết luận pháp lý |
| WEB-016D4 | SK07: 6/6 mẫu, thêm kế hoạch tuần/rà hạn/lịch trùng/phụ thuộc/báo cáo bàn giao; 17/30 tác vụ ứng viên tích hợp, 13 chưa nối, 6 alias chặn | Đã duyệt D5, không chuyển dữ liệu tự động; [QA](research/TASK-WEB-016D4-qa.md) |
| WEB-016D5 | SK06: 6/6 mẫu; thêm chương trình họp, câu hỏi, sổ kết luận/đề xuất và nhắc việc; 21/30 tác vụ ứng viên tích hợp, 9 chưa nối, 6 alias chặn | Đã duyệt D6; các mẫu độc lập; [QA](research/TASK-WEB-016D5-qa.md) |
| WEB-016D6 | SK08 và SK09 đủ 6/6 mỗi nhóm; 27/30 tác vụ ứng viên tích hợp, 3 SK10 chưa nối, 6 alias chặn riêng | Đã duyệt D7; không kết luận pháp lý hay mở tệp thật; [QA](research/TASK-WEB-016D6-qa.md) |
| WEB-016D7 | SK10 đủ 6/6 mẫu, tổng 30/30 ứng viên trong Workspace thử nghiệm; 6 alias chặn riêng, SK04 giữ khóa | Đã duyệt chuyển E; D7 không gửi/phát hành; [QA](research/TASK-WEB-016D7-qa.md) |
| WEB-016E | 3 luồng thử nghiệm, 6 điểm chuyển có phiếu rà, 4 cạnh chặn; Word/Excel bản nháp, PDF chưa mở | Đã duyệt sang WEB-017; chưa nghiệm thu nghiệp vụ/Office desktop/UAT; [QA](research/TASK-WEB-016E-qa.md) |
| WEB-017 | B01–B08: nêu đầu ra và vào nhanh Tự làm; khôi phục phiên theo tên ở Workspace opt-in | [QA](research/TASK-WEB-017-qa.md) · [Bàn giao](research/TASK-WEB-017-handover.md) · Đã duyệt chuẩn bị WEB-018, không phát hành |
| WEB-018 | PREPARED: một lượt 12 phút cho luồng Giao ban; [hướng dẫn](pilot/web-018/facilitator-guide.md) · [phiếu trống](pilot/web-018/observation-form.md) | UAT NOT RUN; cần máy chạy bản thử và đồng ý của người tham gia; không deploy |
| WEB-019 | Readiness/release | NOT_GRANTED, chọn lọc file public-safe từ production sau phép riêng |

## Cổng bất biến
- SK04 BLOCKED_RECOVERY; T13 0/3, T11 0/3 khóa, ZIP/TXT không công khai; giữ MD self-check.
- SK03-D03 DEBT-SK03-001; SK05-G01 DEBT-SK05-001; không suy PASS hay chuyển nhiệm vụ chưa duyệt.
- Giữ 7/44 và 5/36 lịch sử, 39 NEED REVIEW, ma trận 384/180/360 NOT RUN độc lập; không cộng thành PASS.
- QA kỹ thuật ≠ nghiệm thu chuyên môn/AI/UAT/Office/native/pháp lý; mọi đầu ra DỰ THẢO. Không sửa production, merge, deploy hoặc dùng ngân sách API.

## Quản trị
[Nhật ký dự án](PROJECT-LOG.md) · [Audit FIX01](research/TASK-WEB-016C-FIX01-audit.md) · [QA FIX01](research/TASK-WEB-016C-FIX01-qa.md) · [Thiết kế WEB-016D](research/TASK-WEB-016D-design.md) · [QA WEB-016D](research/TASK-WEB-016D-qa.md) · [Bàn giao WEB-016D](research/TASK-WEB-016D-handover.md) · [Thiết kế D2](research/TASK-WEB-016D2-design.md) · [QA D2](research/TASK-WEB-016D2-qa.md) · [Bàn giao D2](research/TASK-WEB-016D2-handover.md) · [Thiết kế D3](research/TASK-WEB-016D3-design.md) · [QA D3](research/TASK-WEB-016D3-qa.md) · [Bàn giao D3](research/TASK-WEB-016D3-handover.md) · [Lộ trình WEB-016B](research/TASK-WEB-016B-roadmap.md).
Đọc trang này trước khi bắt đầu nhiệm vụ, xác minh GitHub HEAD/PR hiện hành, cập nhật sau mỗi checkpoint và trước khi bàn giao. Báo rõ phần chưa đạt; không tự tiến hành release.
