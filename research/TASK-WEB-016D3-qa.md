# WEB-016D3 — QA kỹ thuật, không nghiệm thu nghiệp vụ
19/12/2026 (+07), base PR #52, `b96de9ea6afcf6d9f5aa7a3f08e18e5d62f62250`. Nhánh riêng guard false. Local dev QA Node 22.24.0/Playwright 1.62.1/Chromium, Python; dependency website và lockfile không đổi. Dùng `python development/online-first/qa-web-local.py --evidence-dir <new-folder-outside-repo>`; Chromium/Playwright dành cho developer, không yêu cầu học viên.

| Nhóm | Kết quả thực |
|---|---|
| Reference | 58 full-core parity + input SHA + deterministic replay (33 cũ, 21 SK08, 4 SK09 inventory) |
| Contract | 83 negative; 21 thêm gồm ngày lỗi, sửa metadata/nguồn/phạm vi, task blocked, sai pin, permission |
| SK08 source-list | S01/S02 đủ metadata khai báo ngày 16/12, S03 thiếu; mọi official_source_verified false |
| SK08 scope-check | 3 khớp literal, 1 khác, 1 chưa rõ; mọi applicability & legal_validity UNKNOWN_NOT_VERIFIED |
| SK08 claim-check | 4 claim (3 UNKNOWN_REVIEW, 1 QUOTE_EXISTS_NEED_SEMANTIC_REVIEW); 5 citation, 2 nhóm khác biệt, 14 câu hỏi ngày 16/12; không claim verified, không ưu tiên hay kết luận pháp lý |
| SK09 inventory | 5 mục dự kiến, 7 nhận khai báo; 0 mở file, 0 approved, không chấp nhận |
| Source | 12 task/36 metadata state/12 link liên quan/13 toolkit; no network/storage; guard false |
| Worker | 5 checks + termination |
| Python unittest | 77/77 |
| Lint/typecheck | qua |

Lần QA 1: makeRequest chặn task ở PERMISSION_OR_SCOPE trước validateRequest; matcher mới kỳ vọng TASK_BLOCKED. Sửa test gọi trực tiếp validator để kiểm đúng tầng, không nới điều kiện. Lần QA 2: parity/negative qua. Các trạng thái so sánh chỉ trên fixture đã ghim, không kiểm hồ sơ thật, không tìm nguồn trực tuyến, không đánh giá pháp lý. Test ngày gồm trước/trong/sau khoảng, biên 01/01/0001 và 31/12/9999. Không AI API, 0 phí AI API. Không raw QA/ảnh/ZIP trong commit.

| Hồi quy/default | Kết quả thực |
|---|---|
| Default build | 83 file scan, 0 engine/bridge marker, no SK04 quickstart, 13 toolkit hash |
| Browser default | 6/6 (390/768/1440 px × light/dark) |
| Legacy course/lab/library/toolkit/multi-AI/Beta | 252 render, 166 distinct links, max HTML 111865 byte, 404 đúng, 8 bài/40 bước/30 ứng dụng, 29 nguồn/13 toolkit; 16 slide Premium |
| Pilot build | 85 file scan, 2 engine marker, marker bridge hiện diện, 13 toolkit đúng hash, không SK04 signatures |
| Quan sát trực quan | 4 ảnh viewport Chromium 158.0.8127.0: source-list desktop dark, scope-check mobile light, claim-check mobile dark, inventory mobile light; không tràn ngang. Nội dung chi tiết vẫn dài trên điện thoại, một số tên metadata kỹ thuật, ghi nợ WEB-017. |
| Pilot browser | 72/72 = 12 task × 3 width × 2 theme; kiểm permission, source, date, result, reset, link, trạng thái chặn, no external/no overflow/no pageerror |
| Fault injection real browser | 5/5 timeout/revoke/switch/dossier-switch/source-switch và retry, không nhận message cũ |

**TECHNICAL_OK_SCOPE**: wrapper lượt 2 hoàn tất toàn bộ (exit 0); 78/78 browser (6 default + 72 pilot) và 5/5 fault injection, 252 legacy renders/166 links. 58 parity, 83 negative, 77 unittest; không cộng thành AI PASS. Chưa nghiệm thu người học, chuyên môn, hiệu lực pháp luật, native, Office, AI; chỉ sử dụng ngày và tên nguồn mô phỏng. Không phát hành. Không merge/deploy, không API, production/SK04 giữ nguyên; kiểm đối soát ref/deployment sau PR.
