# WEB-016A — Professional Workspace Pilot · 17/12/2026

## Phạm vi được duyệt
Chủ dự án kết thúc WEB-015, mở pilot trải nghiệm mẫu nội bộ. Base Draft PR #46 tại d7496e4043f835f0de5b7edea5f74fd2c0c6f29f. Không phát hành. Giữ engine SK06–10, registry pin, schema 0.3, Office B/C/D, QA E; Pilot 0.4 DRAFT chỉ là lớp điều phối trải nghiệm.

| Điều người dùng cần | Pilot |
|---|---|
| Giảm chuyển ứng dụng và nhập lại | Một launcher desktop + CLI tương tác dự phòng; chọn thư mục một lần, 3 tình huống ghim; không export/import request/result thủ công |
| Rà soát dễ hiểu | Dự thảo, giá trị chuyển theo hợp đồng và các nguồn/ID giữ lại; hàng đợi; tiến độ theo bước |
| Giữ trách nhiệm người dùng | Quyền giả lập trước ghi/đọc; xác nhận 4 mục tại mỗi cạnh, vai trò khai báo rõ; không mặc định chọn vai trò/checkbox; khóa nếu chưa đủ |
| Office | Một lần xuất tổng hợp và theo bước; chỉ hoàn tất kỹ thuật; nếu có sẵn, verify/replay toàn bộ bundle + kiểm DOCX/XLSX/PDF, không ghi đè |
| Tiếp tục | Từng snapshot immutable theo app, chọn đúng snapshot mới nhất của thư mục phiên do Pilot tạo, không tự chọn nguồn |
| Phản hồi | Phiếu JSON local tùy chọn: điểm, tình trạng mở native tự khai, vấn đề enum, thao tác controller, thời gian đoạn phiên; NEED_REVIEW |

## Quy trình
- meeting: SK06 minutes → action-handoff → SK07 tracker → SK10 clarify. Chỉ M04→NV-H; M05/NV-G không chuyển; NV-C còn thiếu chủ trì/hạn.
- dossier: SK09 compare → handover → SK10 acknowledge. 7 lượt nhận khai báo có tên trùng; không suy nhận thật/chấp nhận/ngày nhận.
- source-dossier: SK08 source-list → SK09 inventory. 2 nguồn dự kiến, 0 nhận thật, hash tệp null, giữ S03.
- Không chọn source/report hay SK04. Giữ DEBT-SK03-001 và cổng SK05. Không thêm workflow ngoài phạm vi.

## Data boundary
Không file input tùy ý, AI API, local listener, cloud sync, shell bridge hoặc cài phụ thuộc từ mạng. Dùng engine subprocess đã ghim và Office renderer tin cậy cài local. Không hỗ trợ dữ liệu thật. Chặn UNC rõ ràng/symlink; không thể bảo đảm mapped drive là local bằng kiểm tra portable, người dùng phải chọn thư mục local. CLI/GUI lỗi dừng, không tự cấp quyền. Không thay Office engine; manifest hash không thay chữ ký, replay gốc và kiểm actual output khi reopen. Snapshot hoàn tất không chứng minh người ký hoặc duyệt nghiệp vụ. Chỉ thu nội dung enum; không thu PII hoặc dữ liệu công vụ.
