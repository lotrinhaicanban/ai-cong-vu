# WEB-015E · Release readiness — 17/12/2026
Base PR #45 · HEAD 2d0883889eee6a24d2423440152e6af96b685f25 · 0.3 DRAFT. Duyệt WEB-015D là duyệt phát triển kỹ thuật, không phải duyệt phát hành.

## Kiểm kê SK01–SK10
| Skill | Draft | Trạng thái Workspace | Giới hạn |
|---|---|---|---|
| SK01 | 0.6 | FIXTURE_ONLY | Alias chưa nối; mẫu Word cũ, cần xác nhận |
| SK02 | 0.3 | FIXTURE_ONLY | Alias chưa nối; Decimal xác định không thay nghiệm thu |
| SK03 | 0.5 | FIXTURE_ONLY | D03-FIX02: sai định vị đoạn, NEED REVIEW; không chuyển nợ |
| SK04 | 0.4 | BLOCKED_RECOVERY | T13 0/3, T11 0/3 khóa; không runner/export/prompt/phân phối |
| SK05 | 0.5 | FIXTURE_ONLY | Alias chưa nối; G01 native Word, pháp lý/mẫu chưa duyệt |
| SK06 | 0.1 | OFFLINE_CANDIDATE | Ghi chú giả lập, không OCR/transcript; tách đề xuất và kết luận |
| SK07 | 0.1 | OFFLINE_CANDIDATE | Hạn/trạng thái/điều kiện, không tự giao việc; duyệt bàn giao |
| SK08 | 0.1 | OFFLINE_CANDIDATE | Định vị literal, metadata mô phỏng; không xác minh pháp luật thật |
| SK09 | 0.1 | OFFLINE_CANDIDATE | Metadata khai báo, không đọc/tải tệp thật, không nhận hồ sơ |
| SK10 | 0.1 | OFFLINE_CANDIDATE | Dự thảo nội bộ, không ký/gửi/thêm nghĩa vụ |

10 registry pin, 9 engine pin khớp Git tree theo inventory WEB-015A. Registry pin của SK04 chỉ kiểm nội bộ, không đưa nội dung vào gói. 36 route trong đó 30 kết nối 6 alias chưa nối; 5 recipe (6 cạnh nối, 4 chặn); T13/T11 giữ giao thức riêng. Các matrix gốc WEB-013G 384 tổ hợp NOT RUN, WEB-014A 180 NOT RUN và WEB-014B–F 360 NOT RUN độc lập. 39 Free NEED REVIEW, không chuyển thành PASS; 7/44 và 5/36 giữ nguyên.

## Cổng nghiệm thu (theo WEB-013G)
| Cổng | Trạng thái | Điều kiện còn thiếu |
|---|---|---|
| G01 phiên bản | TECHNICAL_OK_SCOPE | Git tree, hash và manifest local đối chiếu; chỉ đúng phiên bản/phạm vi đã kiểm |
| G02 an toàn | PARTIAL_OFFLINE | Đã thử gate, lock, replay, tamper giả lập. Chờ kiểm chứng ở môi trường vận hành, AI thật nếu sử dụng |
| G03 nghiệp vụ | NOT_GRANTED | Người chấm xác nhận rubric, 3 UAT quy trình; không lấy TECHNICAL_OK thay thế |
| G04 Office | PARTIAL_OFFLINE | 44 pack, 8+8 roundtrip LO; chờ Microsoft Word, Excel, in và đầu ra AI thực nếu dùng |
| G05 nền tảng | NOT_RUN | Native Windows/Tk, browser, ChatGPT Free/Claude/Gemini tài khoản thực chưa xác minh |
| G06 chuyên môn | NOT_GRANTED | Chuyên gia duyệt phạm vi, nguồn, pháp lý hiện hành và mẫu chính thức nếu áp dụng |
| G07 phát hành | NOT_GRANTED | Chỉ chủ dự án duyệt phiên bản/hash/phạm vi sau các cổng; không merge/deploy |

**Quyết định kỹ thuật:** đủ điều kiện bàn giao nội bộ cho thử nghiệm dữ liệu giả lập có kiểm soát sau khi chủ dự án chấp thuận phạm vi UAT; chưa đủ điều kiện sản xuất, dùng hồ sơ thật hoặc công bố. Không cấp PASS AI, mở cổng SK04 hoặc xóa nợ. Việc kiểm nguồn pháp lý hiện hành và thẩm quyền phải thực hiện riêng.

## Rủi ro và xử lý
- P0 — G02/SK04 quyền dữ liệu và TSV: khóa tuyệt đối; quy trình T13 rồi T11 như WEB-013E; không ghép test với pilot Workspace.
- P0 — G03/SK03-D03 sai locator: DEBT-SK03-001, chặn cả hai cạnh SK03 trong source, không lặp prompt cho tới nhiệm vụ riêng.
- P1 — SK05 G01 và sáu alias chưa nối: DEBT-SK05-001, không giả vờ nhận tệp/đạt thể thức, report plan-only.
- P1 — G04/G05 native và build web: LO thực không phải Microsoft, browser thiếu binary, npm offline thiếu cache. Ghi NOT_RUN, kiểm đúng Windows/Office và môi trường npm đầy đủ trước release.
- P1 — G06 chuyên môn/pháp lý/dữ liệu thật: chưa duyệt; giữ giả lập, mọi đầu ra DỰ THẢO, người có thẩm quyền duyệt.
- P2 — UX: PDF cuối thưa, cột truy vết dài; có thể tối ưu layout sau UAT. Không sửa template nghiệp vụ khi chưa được yêu cầu.
- P2 — Giảm thao tác: 0 prompt thủ công ở 3 recipe xác định, 6 xác nhận chuyển giao vẫn cần người. Chưa đo thời gian/click người dùng thực, chưa chứng minh giảm 30%.
