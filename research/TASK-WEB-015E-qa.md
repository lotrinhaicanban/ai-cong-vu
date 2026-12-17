# WEB-015E — Tổng QA kỹ thuật và release readiness · 17/12/2026
Base PR #45 đúng HEAD/tree, 1.046 blob Git; 244 tệp Workspace local +27 tệp prototype khớp mã blob, 10 registry/9 engine pin đúng. Đã lấy riêng 88/88 tệp website, 29/29 nguồn và 1 bản archive Premium (118 tệp exact) và 13 tệp nghiệp vụ legacy/registry để kiểm nguồn. So production tree: 87/88 tệp website nguyên byte, duy nhất vercel.json có các cổng chặn nhánh. Không đổi code phát hành.

## Kết quả thực thi mới
| Hạng mục | Kết quả |
|---|---:|
| Python MVP (53 kế thừa +5 mới) | 58/58 |
| WEB-014A prototype | 64/64 |
| WEB-014B–F | 254/254 (42+53+52+53+54) |
| WEB-015A | 13/13 Python; 20 JS design +1 UI mock |
| Tổng Python (mỗi suite tính một lần) | 389/389 |
| B/C/D contract | 30 envelope thực, 14 negative/review; 10 nhóm UI DOM mock |
| 30 tác vụ Office riêng | 30 pack · 90 file Office · 65 trang PDF |
| 5 recipe | 3 DRAFT_COMPLETE; 2 BLOCKED_ROUTE |
| Office workflow | 14 pack · 42 file Office · 36 trang PDF |
| Audit tổng | 44 pack · 132 file Office · 101 trang PDF |
| Đối chiếu lại Word / Excel | 3.570 / 17.804 ô |
| Mở/lưu lại LibreOffice Writer | 8/8 DOCX · 885 ô |
| Mở/lưu lại LibreOffice Calc | 8/8 XLSX · 5.849 ô |
| Mẫu PDF 3 bản tổng hợp | 10 trang montage đã xem; cuối trang dossier/source-dossier còn thưa |
| Tamper report và tính lại manifest | verifier hash qua nhưng replay từ nguồn chặn QA_REPORT_REPLAY |
| AI requests / AI API cost | 0 / 0 USD |

QA runner một lần đã thực thi riêng từ stage sau bổ sung 5 kiểm thử mới (58 tổng), 6 subprocess thành công: unit, make-cases, contract, ui-mock, office, workflow. Sau đó audit replay lại toàn bộ 30 result, 10 snapshot và report/manifest/Word/Excel/PDF; tổng đúng 44 pack. QA runner không có quyền phát hành; mọi workflow sample QA_SYNTHETIC. Unit đếm nhóm một lần, không cộng rerun thành ca mới. Queue 38 dòng ở C/D không phải số ca AI. [QA JSON](TASK-WEB-015E-qa-results.json).
LibreOfficeDev 26.8.0.0.alpha0 thực hiện mở/lưu XLSX/DOCX; native Microsoft không có. PDF kiểm header, ký tự lỗi, bounds, dữ liệu chính, render thực; không chứng minh đúng thể thức pháp lý. 
## Website — nguồn, không giả nhận kiểm bản build
- Node scripts/content.mjs --verify-sources và --check chạy thành công: 29 nguồn, 8 bài, 8 bài thực hành, 8 dataset, 5 quickstart, 13 toolkit đúng hash, 10 hình minh họa đúng hash, Premium archive exact. Đếm từ mã nguồn 5 bước/bài =40, 30 mã UD, 29 form (UD04 chỉ tự đối chiếu), 16 slide.
- Không có sk04.zip hoặc sk04-prompt.txt trong public/toolkit; không đưa SK04 vào gói. Chưa kiểm HTTP 404 mới hoặc scanner static export mới.
- npm ci --offline không thành công vì ENOTCACHED (zwitch), Node 24.24 trong khi repo yêu cầu 22.x. Lint/typecheck/build/check-export NOT RUN; không tải phụ thuộc từ mạng. Chromium wrapper không có binary, thử Playwright thất bại. 252 render/166 links của lịch sử không phải kết quả mới. Native Tk: GUI_NOT_AVAILABLE; Windows .cmd và Microsoft Office native chưa chạy. Không thay production để kiểm.
## UAT và giới hạn
Ba workflow QA xác định chạy với số lần submit prompt bằng 0; 3/2/1 phiếu chuyển giao được mô phỏng QA. Thời gian engine + replay riêng được ghi trong JSON, không đo thao tác/thời gian người dùng hay so baseline; không tuyên bố đạt mục tiêu giảm 30%. Phiếu UAT và 6 ca Free ưu tiên chỉ đề xuất khi có duyệt, không bắt buộc nhập ngay. 
Không xác minh nghiệp vụ, pháp lý hoặc account AI thực; SK04 giữ T13 0/3, T11 0/3 khóa, FIX03 NOT RUN. 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN, các nợ giữ nguyên. Không merge, không deploy. G01 Technical_OK_SCOPE, G02/G04 partial offline, G03/G06/G07 not granted, G05 NOT RUN.

## Kiểm gói độc lập
Runtime ZIP 85 entry (84 SHA + manifest), testzip và toàn bộ hash đạt; giải nén sạch và dùng qa_readiness.py audit lại 44 pack hiện có, JSON khớp nguyên giá trị báo cáo lần chạy một lệnh (trừ trường runs là số liệu thời gian thực thi). Evidence ZIP 297 entry (296 SHA + manifest), testzip và toàn bộ hash đạt; có 44 pack, job snapshot, JSON/manifest/hash, log và 16 tài liệu roundtrip. Không chứa hồ sơ thật, AI response mới hoặc tài nguyên phân phối SK04. Windows launcher chưa chạy ở môi trường native.
