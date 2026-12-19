# WEB-016D2 — Online Skill Bridge: quản lý hồ sơ
19/12/2026 (+07) · DRAFT, không phát hành.

## Mục tiêu và phạm vi được duyệt
Kế thừa lát giao ban PR #51 / HEAD `628c9c825278012d5e970612d494bf15e3bc8d6f`. Dùng website hiện hành làm sản phẩm học trực tuyến; không launcher, cài phần mềm, tải hồ sơ thật, API, gửi dữ liệu ra ngoài, hay lưu kết quả trên máy chủ. Registry và engine Python WEB-015B giữ làm chuẩn ghim. Chỉ demo fixture.

Chuỗi mẫu độc lập: SK09 compare → SK09 handover → SK10 acknowledge. Chuyển bước hủy worker và kết quả trước, xác nhận quyền mới. Không tự truyền dữ liệu; SK10 mẫu Bảng tiến độ riêng, không mặc định nhận số 7 từ SK09. Tự động hóa liên Skill thật thuộc WEB-016E và phải có cổng xác nhận riêng.

## Hợp đồng và giao diện
| Tác vụ | Input được chỉnh | Kết quả và cổng |
|---|---|---|
| SK09 compare | Ngày bàn giao khai báo | 5 dự kiến, 7 dòng nhận khai báo, 4 tên có đối ứng; thiếu B.txt, dư X.txt/a.txt, trùng tên/hash khai báo; chưa kiểm file/byte, không suy đủ |
| SK09 handover | Ngày bàn giao khai báo | 7 mục nhận khai báo, 6 chưa kiểm, 1 khai báo kiểm chưa duyệt, 0 đã duyệt; DRAFT_NOT_ACCEPTED |
| SK10 acknowledge | Số lượng nguyên 0–1000; ngày nhận | Bản ghi nhận dự thảo; approval=not_reviewed, semantic_verified=false, dispatch=false, approved=false |

SK09 port exact core: nguồn/ref/hash, tên nguyên bản, đối chiếu và tín hiệu alias, trạng thái trùng, phiên bản, trang, hạn chế và checklist; không dùng tên làm đường dẫn, không mở tệp. Chỉ fixture ASCII basename đã ghim, không tuyên bố hỗ trợ Unicode casefold tổng quát hoặc input tự do. SK10 count truyền kiểu number nguyên, không ép kiểu từ JSON string; UI giữ chuỗi nhập rồi chuyển đúng cú pháp, kiểm range ở contract. SHA-256 fixture và engine giữ nguyên, mở rộng danh sách task, không đổi request schema/version; dữ liệu nháp không ký/gửi/phát hành. 8/30 candidate pilot, 22 chưa nối, 6 alias chặn; SK04 khóa riêng.

UI: chuỗi riêng theo nhóm nghiệp vụ, thanh chọn tác vụ gọn, B08 vẫn giữ link clarify cũ, thêm UD23 compare và UD12 acknowledge. Handover đi từ chuỗi, không gán ứng dụng/lesson tương đương không có trong plan. Link quay lại B08 chỉ liên quan; không thay đổi nội dung bài học/snapshot. Gắn cảnh báo khai báo, bảng cuộn, nguồn và mã phiên bản mở rộng; mọi phiếu chỉ là dự thảo. Default build không chứa engine, fixture pin hoặc marker bridge, không link pilot.

## Tiếp theo
22 task candidate chưa kết nối. Đề xuất lát nguồn SK08 source-list, scope-check, claim-check và SK09 inventory theo phê duyệt; không tự nối nợ SK03/05. WEB-016E workflow/Office browser theo quy tắc chuyển dữ liệu ghi trong 016B. WEB-017 cải thiện UX mobile và độ dài review. Nghiệm thu nghiệp vụ/UAT/pháp lý chưa chạy.
