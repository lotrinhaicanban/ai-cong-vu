# WEB-015B — QA kỹ thuật (16/12/2026)
## Bằng chứng
- PR #42 đúng HEAD/base tree; đối chiếu 196 file local với Git blob SHA, không lệch. 999 blob baseline.
- Python 3.12.16 / Node 24.24.0. 18 unittest mới (gồm 30 task real engine subprocess; 5 tình huống sửa scalar; gate trước read, bool, lock/legacy, path/command, pins, wrong fields, duplicate JSON, bytes, symlink, timeout mock, manifest, no overwrite, schedule invalid, CSP, reproduce).
- 30/30 task chạy thành công trên mẫu ghim: 25 DRAFT_LIMITED, 5 DRAFT_REVIEW; 127 artifact được kiểm hash/size, gồm 30 JSON, 30 Markdown, 30 prompt, 37 CSV. Không tính là PASS nghiệp vụ. 5 case biến thể: agenda sửa 10→9, 15→16 phút; tracker as_of; effectiveness as_of; handover ngày; acknowledge nhận 0 (bảo toàn số 0).
- 30 envelope thật độc lập Python → JS Web Crypto trong Node; hash request/input/result/artifact, tên, state, version, source refs. 14 kịch bản âm/review: wrong method/release/ID, SK04, tên path traversal, artifact/input hash, diff, canonical bytes, gate, legacy, review thiếu/approved; 1 record review ghim.
- DOM mock 10/10 nhóm, 36 route, 4 recipe; cả 6 alias không chạy, SK04 lock/quyền reset, request JSON thật chạy CLI, sai run từ chối, import đúng, review riêng, revoke xóa phiên. Không phải visual/UAT. 
- Regression WEB-014A–F: 64+42+53+52+53+54 = 318 unit test. WEB-015A: 13 Python + 20 JS + 1 UI mock; đều thành công. Không cập nhật AI matrix.
- Standalone ZIP 45 entry (44 tệp hash + manifest), testzip/đối chiếu toàn bộ thành công; giải nén sạch, 18 unittest + 30 JS envelope + UI mock/CLI chạy lại thành công. Lỗi đường dẫn tới thư mục QA tạm khi chạy lại Node đã sửa ở lệnh kiểm thử, không phải lỗi runtime.
- Registry rebuild khớp byte và HTML build khớp SHA/CSP; không tài nguyên ngoài, không fetch/XHR trong UI. Các ca âm timeout dùng mock rõ ràng. Chi phí AI API 0 USD; 0 request AI.
## Cổng chưa chạy
Chromium wrapper hiện có nhưng executable thực thiếu; chưa kiểm render tại 390/768/1440px, Edge/Chrome thực, thao tác bàn phím hoặc Windows launcher/Tk actual. Không giả kết quả; UI mock và CSS breakpoint không thay kiểm trình duyệt. Chưa đo giảm thao tác UAT; luồng deterministic 0 AI prompt, còn bridge file. Không Office DOM/Word/Excel/PDF, OCR, native AI, Free response semantic, duyệt chuyên môn/pháp lý hoặc cross-skill handoff. Website static không sửa trừ deployment config; không chạy lại website build/Playwright trong B. 
## Trạng thái release
SK04 khóa; T13 0/3 T11 0/3 khóa; giữ các lịch sử và nợ kỹ thuật. Không nghiệm thu, không merge/deploy.
