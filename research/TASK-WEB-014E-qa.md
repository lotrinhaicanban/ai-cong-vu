# WEB-014E — QA thực tế
16/12/2026 · Linux · Python 3.12 · Node 24 · 0 API request model.
| Nhóm | Kết quả |
|---|---|
| SK09 logic | 24/24 unit, map 12 design D01–D12 +12 bổ sung |
| SK09 kỹ thuật | 29/29 unit, gồm pin helper SK08, no-open mock |
| SK08 regression | 52/52 |
| SK07 regression | 53/53 (10 integration SK06) |
| SK06 regression | 42/42 |
| WEB-014A prototype | 64/64 |
| Metadata/schema | YAML name/description; JSON Schema 2020-12 và format checker trên fixture; cục bộ, không upstream skills-ref |
| CLI | 6 thư mục demo, 6 tệp mỗi thư mục; MD, prompt và 2 CSV byte khớp mẫu, manifest SHA đúng |
| Reproduce | 6 prompt + 9 examples +1 HTML khớp SHA |
| Candidate ZIP | 6 tệp, 2 lần khớp byte, CRC & bytes khớp, SHA256 f6c6947fa8256c1cfad229b2afe05802c7b3e7c00588e4e82b9d0f71f2282784 |
| HTML | 6 anchors, 6 textareas đúng prompt, không external href/src, Node syntax và clipboard success/fallback mock |
| Multi-AI | 24×3 = 72 NOT RUN; 180 A, 72 B, 72 C, 72 D riêng |

## Fixture
- 5 tên dự kiến, 7 hàng nhận khai báo; 4 tên dự kiến xuất hiện, B.txt thiếu; X.txt và a.txt thừa. D001 A.txt hash khai báo khớp; D002/D003 C.txt cùng tên khác hash (ambiguous); D004 D.txt hash khai báo khác; D005 E.txt thiếu hash.
- Ba nhóm duplicate_signals: C.txt cùng tên khác hash; A.txt và X.txt cùng hash; A.txt/a.txt alias hoa/thường; nhóm có thể giao nhau. Alias cũng cảnh báo giữa expected/received, không tự ghép. SERIES-C cùng nhãn v1 khác hash, không chọn bản chính thức.
- Mục lục: D001 hai mục cùng trang 2 giao 1 trang; D002 thiếu trang cuối; D004 khoảng 1–5 vượt 4 trang khai báo, không tự sửa. 
- 7 nhận khai báo, 6 chưa kiểm, 1 người vận hành khai báo đã kiểm, 0 phê duyệt; DRAFT_NOT_ACCEPTED. Không có tài liệu thực được mở/đo, hash fixture không phải file bytes.
- Kiểm âm đường dẫn ../, absolute, colon/ADS, backslash, Windows device, bidi/control, tên space/dot cuối; quote sai, drift, duplicate ID/expected, hash sai, int bool/âm, ngày sai, review thiếu chứng cứ, version/page ref và range, candidate sửa approval/stale packet/unsent ref, CSV formula giữ JSON gốc, không overwrite, STOP trước đọc metadata. Mock builtins.open/Path.open chứng minh run() không gọi open ở ca fixture nhỏ; CLI chỉ mở JSON và tạo output. Ca nháp đầy đủ vẫn không accept hồ sơ.

## Giới hạn
Chromium wrapper lỗi thiếu /usr/lib/chromium/chromium (exit 127). Static/JS mock không thay browser thật, chưa kiểm Windows/clipboard/Office/native/chuyên môn, full website build/QA, AI thực. Không kiểm byte tài liệu, hiện trạng hồ sơ, OCR, lưu trữ pháp lý, phân loại độ mật; không tự xác minh nhạy cảm/quyền. G02–G07 chưa đủ. Không yêu cầu Free test mới. 0 phí API, không merge/deploy/production changes.
