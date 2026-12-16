# WEB-014F · Bằng chứng QA thực tế
16/12/2026 · SK10 v0.1 DRAFT
## Unit tests ngoài mạng
| Suite | Chạy | Thành công |
|---|---:|---:|
| WEB-014A prototype | 64 | 64 |
| SK06 | 42 | 42 |
| SK07 | 53 | 53 |
| SK08 | 52 | 52 |
| SK09 | 53 | 53 |
| SK10 | 54 | 54 |
| Tổng | 318 | 318 |

SK10 24 logic (12 ca ánh xạ D01–D12 + 12 mới), 30 engineering. Lệnh `python -B -m unittest discover -s tests -p 'test_*.py'` thực chạy. Gate CLI trước read mock, sai scope, nghi nhạy cảm không echo, quote/ref/hash, same-field type diff, dấu tiếng Việt, timezone không suy, count bool/negative/zero, lịch đảo/mâu thuẫn, thiếu deadline, no official route, missing/add/changed, no approval/policy, no overwrite, schema và source pin. D03 nguồn lệnh nhúng không thực thi hoặc gửi đoạn không chọn. Test đối chứng: candidate prose tự thêm mệnh lệnh/phê duyệt nhưng structured fields đúng, checker vẫn STRUCTURE_OK_NEED_REVIEW với semantic_verified=false/authoritative_draft_changed=false; đây là giới hạn chứ không phải PASS nghiệp vụ.
## Mẫu và phát sinh
- CLI chạy đủ 6 fixture: invite/reschedule/acknowledge/rewrite/faq DRAFT_REVIEW, clarify DRAFT_LIMITED vì thiếu hạn. Lịch cũ 08:00 mới 10:00 cùng 18/12/2026, P3; nhận khai báo 2, chưa duyệt; FAQ bản nháp. Chỉ fixture fake.
- 25 tệp generate lặp lại byte identical: 18 JSON/MD/CSV, 6 prompt, 1 HTML. Đối chiếu mọi output CLI (6 × 5 gồm manifest) với mẫu/hash; không ghi đè.
- Local YAML metadata, JSON Schema Draft 2020-12 và 6 fixtures, registry hashes, 72 rows NOT RUN kiểm thực tế. Source Tools nguyên byte SK09. ZIP 6 entries khớp source, CRC, hai lần tái sinh SHA-256 5076634384cecd99513286f8c04d437b8a3dd9fbdcf03009b01067fab9f8a253.
- HTML kiểm parser 6 anchors/6 prompt textarea nguyên byte, không href/src ngoài; Node syntax và clipboard/fallback mock thành công. Chromium wrapper tồn tại nhưng /usr/lib/chromium/chromium không có, **browser thực NOT RUN**. Không kiểm Windows/Office/native/upstream validator.
## Trạng thái
72 AI tổ hợp riêng (24 logic × ChatGPT/Claude/Gemini) NOT RUN. Các candidate B–F mỗi 72 (360 tổ hợp NOT RUN; không cộng 180 design A như lần chạy). 0 API request, chi phí 0 USD. Không chạy lại full website/Playwright/Office, không có chuyên môn/pháp lý hoặc cho phép dùng công vụ thật. Không xác minh nghĩa hoặc tone bằng engine. SK04 khóa, không đổi historical evidence/debt/production.
