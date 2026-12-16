# WEB-015D — QA ngoại tuyến · 16/12/2026
## Kết quả thực tế (dữ liệu giả lập)
| Recipe | Bước chạy | Cạnh qua | Mục rà soát | Pack Office | Ô Word | Ô Excel | Trang PDF |
|---|---:|---:|---:|---:|---:|---:|---:|
| meeting | 4 | 3 | 9 | 5 | 496 | 3092 | 13 |
| dossier | 3 | 2 | 21 | 4 | 472 | 3421 | 12 |
| source-dossier | 2 | 1 | 5 | 3 | 224 | 1092 | 7 |
| source (dừng) | 1 | 0 | 3 | 2 | 156 | 1045 | 4 |
| report (chặn) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Tổng | 10 | 6 | 38 | 14 | 1348 | 8650 | 36 |

3 DRAFT_COMPLETE; source và report BLOCKED_ROUTE. 38 dòng hàng đợi theo bước, có thể lặp, không phải 38 ca AI độc lập hay lượt đã duyệt. 14 pack = 42 tệp Office + 28 report/manifest; 4 bundle replay và kiểm hash, thử sửa artifact phải bị từ chối. Phiếu tự động gắn QA_SYNTHETIC, không phải phiếu người duyệt.
- 53 Python unit (21 D + 32 B/C). Kiểm 10 cạnh gồm 6 được phép với phiếu/4 chặn, SK04/route lạ, quyền trước đọc, sửa hash lại, stale source, fixture/pin sai, bỏ qua/vai trò/trùng phiếu, lỗi xuất, không ghi đè, QA read-only, B/C từ chối schema D.
- JS contract: 30 envelope B thực, 14 kịch bản âm/review; UI DOM mock 10 nhóm (36 route, 5 thẻ). WEB-014A–F hồi quy 318 unit (64+42+53+52+53+54); WEB-015A 13 Python +20 JS +1 UI mock. Rebuild HTML xác định.
- Rerun WEB-015C: đủ 30/30 task, 90 tệp Office, 65 trang PDF, không đổi engine. 36 trang D render thực và kiểm giá trị/header/bounds bằng PyMuPDF; đã xem montage 36 trang, một số trang cuối ít nội dung (không trắng). Không kiểm bản in giấy. 6 XLSX mẫu mở/lưu lại bằng LibreOffice Calc, đối chiếu 4375 ô (tổng 464+1414+387+1282+299+529), giữ kiểu/giá trị. [Dữ liệu chi tiết](TASK-WEB-015D-qa-results.json).
- Môi trường Python 3.12.16, Node 24.24, LibreOfficeDev 26.8.0.0.alpha0, python-docx 1.2.0, openpyxl 3.1.5, PyMuPDF 1.26.6. DOCX TNR, render dùng Liberation Serif thay thế. Windows/Tk UI native (GUI_NOT_AVAILABLE), browser visual (không có Chromium), Microsoft Word/Excel native, bản in, phê duyệt nghiệp vụ/pháp lý: NOT RUN. Không coi DOM mock hay Calc/Writer là Microsoft Office thật.
- Không chạy AI thật (0 request, 0 USD AI API); không thêm nghĩa vụ test prompt thủ công. Giữ nguyên 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN, DEBT-SK03-001 D03, DEBT-SK05-001 G01. SK04 T13 0/3, T11 0/3 khóa. Không rebuild website/Playwright vì chỉ sửa deployment guard, không sửa public app.

## Gói bàn giao độc lập
Runtime 76 entry (75 SHA + manifest); testzip và toàn bộ hash đạt, không gói SK04. Giải nén sạch: chạy lại đủ 53 unit, 30 envelope/14 kịch bản âm/review, 10 nhóm DOM mock. CLI source-dossier thật: start, inspect, từ chối xác nhận (exit 2, không ghi snapshot), xác nhận mô phỏng qua stdin cho QA kỹ thuật, inspect DRAFT_COMPLETE và xuất 3 pack Office bằng LibreOffice. Không dùng phiếu CLI thử này làm bằng chứng nghiệp vụ và không giao nó trong mẫu QA. Sample ZIP 79 entry: 4 bundle, 14 pack, 56 SHA tệp trong pack + 4 hash job kiểm đúng, testzip đạt.
