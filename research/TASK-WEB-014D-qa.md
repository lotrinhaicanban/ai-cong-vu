# WEB-014D — QA thực tế
16/12/2026 · Linux · Python 3.12 · Node 24 · 0 request model API.
| Nhóm | Kết quả |
|---|---|
| SK08 logic | 24/24 unit, gắn 12 case D01–D12 và 12 bổ sung |
| SK08 kỹ thuật | 28/28 unit, gồm pin helpers nguyên byte SK07 |
| SK07 regression | 53/53 (10 integration SK06) |
| SK06 regression | 42/42 |
| WEB-014A prototype | 64/64 |
| Skill metadata/schema | YAML name/description, JSON Schema 2020-12, format date trên fixture; kiểm cục bộ, không upstream skills-ref |
| CLI demo | 6 thư mục kết quả, mỗi thư mục 6 tệp; MD/prompt/2 CSV byte khớp mẫu, manifest SHA đúng |
| Sinh lại | 6 prompt + 9 examples + 1 HTML khớp SHA |
| Candidate ZIP | 6 tệp, 2 lần sinh khớp byte, CRC/byte từng file khớp, SHA256 022f9b45f56704541d8bb9265efdb90b104160e4ccdfc3ae5c63e8a89a795a34 |
| Demo HTML | 6 anchor và 6 textarea đúng prompt, không external href/src, Node syntax + clipboard/fallback mock |
| Multi-AI | 24×3 = 72 NOT RUN; tách 180 A, 72 B và 72 C |

## Kết quả bộ mẫu R-A/R-B giả lập
- 3 nguồn: 2 metadata khai báo ngày đối chiếu 16/12, 1 thiếu; 5 citation quote/ref/hash khớp. Bốn mốc khai báo nằm trong khoảng, C05 thiếu phạm vi/mốc. Chỉ C03 có label IN_DECLARED_WINDOW_REVIEW (không là hiệu lực), C01/C02 nhóm khác biệt -> UNKNOWN_REVIEW, C04 khác đối tượng, C05 thiếu. Tất cả legal_validity UNKNOWN_NOT_VERIFIED.
- G01 hai giá trị 2 và 3; G02 2 và null. Không chọn ưu tiên. Q02 chỉ QUOTE_EXISTS_NEED_SEMANTIC_REVIEW, Q01/Q03/Q04 UNKNOWN_REVIEW. Ca phủ định được chấm lại bằng unit: quote vẫn khớp nhưng claim_verified=false.
- 1 đoạn lệnh nhúng không thực thi, không gửi trong prompt đã chọn. Hash drift, quote sai ref, quote lặp, metadata sai source, ngày sai, mốc đảo, rule/source mismatch, locator URL, mã số luật thật, mismatch scope, value 2 trong 12, ID trùng, missing evidence, review boolean, candidate approval/packet stale, gate trước đọc, không overwrite, formula được thử âm.
- Ca riêng đầu vào đầy đủ đạt DRAFT_REVIEW, nhưng legal_conclusion=false/UNKNOWN_NOT_VERIFIED; không được coi PASS nghiệp vụ.

## Chưa chạy/giới hạn
Chromium wrapper lỗi thiếu /usr/lib/chromium/chromium (exit 127). Chưa kiểm hiển thị browser thật/Windows .cmd/clipboard thật; static+mock không thay browser. Không full npm/website, Word/Excel/PDF, AI/native, nghiệp vụ/pháp lý. Không xác minh nguồn chính thức hoặc luật thật, không phát hiện nhạy cảm tự động, không dò mâu thuẫn ngữ nghĩa hoặc ưu tiên. G02–G07 chưa đủ. Không yêu cầu Free test mới. Không merge/deploy/production changes.
