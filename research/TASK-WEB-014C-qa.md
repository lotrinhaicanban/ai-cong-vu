# WEB-014C — QA thực tế
16/12/2026 · Linux · Python 3.12 · Node 24 · 0 API requests.

| Nhóm | Kết quả |
|---|---|
| SK07 logic | 24/24 unit (12 ca thiết kế D01–D12 được triển khai, 12 ca bổ sung) |
| SK07 kỹ thuật | 19/19 unit |
| SK06 -> SK07 integration | 10/10 unit, gọi engine SK06 thật ngoại tuyến |
| SK06 regression | 42/42 unit trên B |
| WEB-014A prototype regression | 64/64 unit trên A |
| Skill metadata/schema | YAML name/description khớp, JSON Schema 2020-12 và format dates trên 2 fixture; kiểm cục bộ, không upstream skills-ref |
| CLI | Adapter trên bản sao, plan.json + import-review.json khớp byte; 6 tác vụ demo sinh đủ 5 tệp mỗi thư mục, draft/prompt và manifest SHA khớp |
| Reproduce | 6 prompt + 8 examples + 1 HTML khớp hash khi tái sinh |
| Candidate ZIP | 6 file, byte-identical qua 2 lần, CRC và từng file bytes khớp; SHA256 ed64a0b3a55457b540d26a2c6287e34ffbff24b194355952e6beaca88100c5d7 |
| HTML | 6 anchor, 6 textarea khớp prompt, không external href/src, Node syntax, clipboard success/fallback mock |
| Multi-AI | 24×3 = 72 NOT RUN, không phải 72 lượt thực tế; tách 180 A và 72 B |

## Kết quả thực tế trên dữ liệu giả lập
- 8 mã trong đầu vào: 6 xác nhận, 2 WAIT_REVIEW (NV-F chưa duyệt, NV-G SK03-D03). NV-C vai trò phối hợp chưa đủ để suy chủ trì và chưa có hạn. NV-H nhập từ M04 sau review riêng, giữ “nếu đủ nhãn”, due_text 16:00 ngày 20/12/2026, status unknown; M05 vẫn chờ tại adapter.
- Kỳ 14–20/12/2026: 4 việc có hạn trong kỳ, 1 đang làm, 1 có nhãn hoàn thành đã xác nhận đầu vào, 1 vướng, 1 chưa rõ. Một việc ngoài kỳ NV-D, một việc chưa hạn NV-C, 2 held. Không đếm việc hoàn thành trong kỳ.
- L1–L2 cùng P1 ngày 18/12 giao 15 phút; L2–L3 nối tiếp, phòng P2 không trùng. NV-A cảnh báo quá hạn 15/12 so ngày 16/12, không đổi mốc. NV-E yêu cầu NV-B, NV-D vướng NV-F; ca vòng A/B thật được mô phỏng trong unit.
- Kiểm âm: gate, thiếu cờ trước đọc, hash drift, ref sai, ngày/hạn sai, vai trò ngoài quote, ID/origin/fact trùng, edge/cycle, held, output không ghi đè, csv escape, model packet/ref sai và field approval. Quote có thể vẫn sai nghĩa; cần người duyệt.
## Chưa đạt/chưa chạy
Chromium wrapper /usr/bin/chromium có nhưng binary /usr/lib/chromium/chromium không có (exit 127 khi gọi). Chỉ static/JS mock, không nghiệm thu desktop/mobile/clipboard thật hoặc Windows .cmd. Chưa chạy full npm website và Office DOCX/XLSX/PDF, native, AI hay chuyên môn/pháp lý. Không tuyên bố G02–G07 đạt. Bảo toàn website/snapshot/core bằng Git blob đối chiếu; không suy từ website QA lịch sử. Không yêu cầu lượt Free mới, 0 USD phí AI.
