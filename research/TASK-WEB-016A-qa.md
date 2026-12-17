# WEB-016A — QA thực thi · 17/12/2026
## Baseline và kiểm riêng Pilot
Đối chiếu 252 blob local Workspace với HEAD PR #46 d7496e4043f835f0de5b7edea5f74fd2c0c6f29f: khớp. Mã mới không sửa engine, fixture, schema, registry, Office Engine, evidence lịch sử, website public. Vercel chỉ thêm khóa nhánh Pilot. 
| Kiểm tra | Kết quả thực tế |
|---|---|
| 19 unit mới | 19/19 |
| 58 unit kế thừa B–E + 19 Pilot | 77/77 |
| Node contract | 30 envelope, 14 negative/review + record |
| Node UI DOM mock cũ | 10 nhóm vai trò, 36 route/5 recipe, revoke/lock/request/result/review |
| Pilot 3 recipe mô phỏng controller | 9 bước, 6 xác nhận, 3 DRAFT_COMPLETE |
| Pilot xuất Office | 12 pack, 36 file, 32 PDF page, đối chiếu 1.192 ô Word / 7.605 ô Excel |
| Pilot resume | meeting sau bước chuyển đầu; chọn snapshot cũ bị chặn |
| Pilot kiểm lại Office | 3/3 bundle cùng byte, không ghi đè |
| Tamper report + tính lại manifest | 3/3 bị chặn PILOT_OFFICE_REPLAY |
| CLI chạy tương tác mô phỏng độc lập | source-dossier thực thi, xuất Office và phiếu NEED_REVIEW; không cộng lại vào tổng |
| E readiness chạy lại riêng | 30 tác vụ Office, 5 recipe, 44 pack / 132 file, 101 trang PDF, 3.570 ô Word / 17.804 ô Excel |
| Native GUI Tk tại môi trường này | GUI_NOT_AVAILABLE, chưa kiểm hiển thị thật |
| Windows .cmd, Microsoft Office native | NOT RUN |
| UAT người dùng / AI / chi phí | NOT RUN / 0 request / 0 USD |

Pilot dùng renderer LibreOffice local qua engine hiện có; render PDF thật, đối chiếu nội dung và ledger/manifest, kiểm lại bằng replay từ nguồn. Không tuyên bố đã đọc trực quan từng trang hoặc mở native Word/Excel. Kiểm âm: quyền bị thu hồi, SK04/source/report không chọn được, sai SHA, vai trò không hợp lệ, thiếu 1/4 xác nhận, chưa trình proposal, export trước hoàn tất, snapshot cũ/sai thư mục/symlink/tamper, QA_SYNTHETIC, phiếu khai báo enum và CLI dừng. Toàn bộ qua. QA_PILOT chạy trong thư mục tạm, mọi vai trò và xác nhận đều là **mô phỏng QA**, không có người dùng thật, xóa tự động; chỉ giữ số liệu tổng hợp. Không commit raw evidence.

QA E chạy lại 6 subprocess và audit output thật, không tính 77 unit lặp thành lần chạy mới. Pilot và E là hai suite độc lập, không cộng số pack thành số tài liệu nghiệp vụ. Không rerun riêng 318 unit SK06–SK10/prototype hoặc 13 design; mã tương ứng không đổi.

Không build/preview website, không xác nhận HTTP mới hoặc trình duyệt thật. Giữ kết quả nguồn WEBSITE/SK04 lịch sử từ E, không gán thành test mới. 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN, DEBT-SK03-001, SK05 gate và toàn bộ FIX03 bảo toàn. T13 0/3; T11 0/3 khóa. G01 kỹ thuật trong phạm vi; G02/G04 partial offline, G03/G06/G07 chưa cấp, G05 NOT RUN. [Số liệu tổng hợp](TASK-WEB-016A-qa-results.json).
