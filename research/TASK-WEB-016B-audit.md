# WEB-016B — Tổng kiểm kê và điều chỉnh Online First · 18/12/2026

## Quyết định
Chủ dự án xác nhận học trực tuyến, không yêu cầu cài phần mềm. WEB-016A là công cụ dev/QA nội bộ, không phải ứng dụng phân phối cho học viên. Dừng hướng đóng gói launcher Windows cho học viên; giữ toàn bộ mã, bằng chứng và hợp đồng để tái sử dụng. WEB-016B là **thiết kế, chưa triển khai runtime website**, chưa phát hành.

## GitHub / production
- Repo lotrinhaicanban/ai-cong-vu, base Draft PR #47 HEAD 39c3555e46992c645b50cc0960da40fcce134e51, tree 17875a7159aac428b04d7744e58304ee786d0e91.
- Vercel production READY ở a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2, main f64fff29e58fcf7233789881864afa50258d50bd. Không ghi production.
- Đọc metadata trực tiếp tất cả 47 PR (#1–47). #23–47 là 25 Draft PR mở, unmerged, nối đúng base SHA liên tiếp từ production. #1–22 gồm lịch sử website, Skill, V1.1 Beta (#22 merged), một số PR khác vẫn mở. Không đóng, retarget, merge hoặc đổi trạng thái các PR này.
- Tree production 325 blob; base 1.067 blob. 322 giống byte, 742 thêm, 0 xóa, 3 thay: ROADMAP, CHANGELOG, website/vercel.json. 88 tệp website trên cả hai; 87/88 identical, guard deploy là khác biệt duy nhất. **Không có bản tích hợp Skill mới chạy online**.
- Đối chiếu byte local 442 tệp với Git blob trong tree base (88/88 website, 274 development, 43 research, 7 skills, 16 curriculum, 8 datasets, 1 media, 5 root/standards). Các blob còn lại kiểm kê theo path/SHA, không tuyên bố đọc từng dòng 1.067 tệp. [JSON kiểm kê và từng PR](TASK-WEB-016B-audit-results.json).

## Website này thực sự có gì?
| Bề mặt | Source hiện tại | Tác động thiết kế |
|---|---|---|
| Trang chủ / | app/page.tsx, layout.tsx, style.css | Giữ thương hiệu/điều hướng; dẫn tiếp tục học, không đẩy công cụ tải về |
| /learn, /learn/[slug] | content/lessons.json, components/lesson-flow.tsx, progress.tsx | 8 bài, 40 bước, tiến độ mã bài local; đặt bài thực hành ngay trong hành trình |
| /lab | app/lab/tasks.ts, workspace.tsx | Các bài ghim, cặp Skill/dataset, cổng quyền, copy prompt; mở Workspace theo bài khi route đủ gate |
| /ung-dung | catalog.ts, guides.ts, fields.ts, workbench.tsx | 30 mục, 29 form; UD04 self-check. Liên kết bài liên quan nhưng không coi mẫu cũ giống fixture mới |
| /skills | content/skills.json, app/skills/[slug]/page.tsx | 5 snapshot cũ; 4 prompt công khai, SK04 metadata/biểu mẫu tự đối chiếu, không prompt |
| /resources, /safety, /gioi-thieu | routes hiện tại | Bảo toàn thư viện nguồn, an toàn, Premium 16 slide |
| Build | Next.js 15.5.29, React 19, TS, output: export | Giữ static export; không thêm route server/API/DB |
| Snapshot/toolkit | content/allowlist, scripts/content.mjs, check-export.mjs | 29 nguồn, 13 file hash, archive Premium nguyên byte; build scanner chống lộ SK04 |

## Thành quả giữ và chuyển
| Mốc | Có thể tái sử dụng | Không chuyển nguyên dạng lên web |
|---|---|---|
| 013A–J/FIX02 (PR #23–35) | Core prompt, rubric, kỹ thuật kiểm dữ kiện, registry/version, cổng an toàn | Raw phản hồi, evidence, Auto Test Runner có API, draft package; không biến NEED REVIEW thành PASS |
| 014A–F (PR #36–41) | 5 Skill mới, fixture giả lập, Python pure rule/validator/format, truy vết và test | Launcher, shell, đọc đường dẫn tùy ý; không OCR/tài liệu thật, không trực tiếp nhúng Python filesystem |
| 015A/B (PR #42–43) | Inventory 10 Skill, 36 task; JS contract canonical/hash, allowlist scalar, test vectors | File request/result trao tay, HTML độc lập; Python subprocess không chạy trong browser |
| 015C (PR #44) | Projection/ledger, quy tắc Word/Excel/PDF, manifest/replay, test fixtures | Word COM/LibreOffice CLI/PyMuPDF không thể gọi từ static web; browser exporter phải viết/kiểm riêng |
| 015D (PR #45) | 5 recipe, 6 cạnh nối/4 cạnh chặn, xác nhận mỗi cạnh, state/replay, queue | Snapshot path, local directory, generic adapters; không auto duyệt |
| 015E/016A (PR #46–47) | QA 1 lượt, 3 preset pilot, hướng dẫn đơn giản, observation NEED_REVIEW | Tk/CLI/.cmd, yêu cầu cài Python/Office, raw ZIP QA; không coi đây là trải nghiệm học online |

## Phiên bản
| Skill | Public snapshot hiện tại | Candidate DRAFT | Đường nối |
|---|---|---|---|
| SK01 | 0.2 | 0.6 | Alias letter chưa nối; giữ bài cũ |
| SK02 | 0.1 | 0.3 | report / period-compare chưa nối |
| SK03 | 0.1 | 0.5 | summary / tasks chưa nối, DEBT-SK03-001 |
| SK04 | 0.1 metadata | 0.4 private | LOCKED, không runner/prompt/ZIP/TXT/export |
| SK05 | 0.1 | 0.5 | inspect chưa nối, DEBT-SK05-001, Word native/pháp lý |
| SK06–10 | Chưa có | 0.1 mỗi Skill | 6 tác vụ xác định mỗi Skill tại local, 30 ứng viên chuyển browser |

10 registry Git blob +9 engine Git blob khớp inventory; 30 route engine/fixture SHA-256 khớp local bytes. Trạng thái browser toàn bộ NOT_IMPLEMENTED. Kết quả nguồn 7/44, 5/36; 39 Free NEED REVIEW, 384/180/360 NOT RUN (các ma trận khác nhau), FIX03 T13 0/3 và T11 0/3 khóa; giữ nguyên. 016A 77 unittest và 3 pilot QA là kiểm kỹ thuật, không nghiệm thu.
