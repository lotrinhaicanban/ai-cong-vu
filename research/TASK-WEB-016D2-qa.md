# WEB-016D2 — QA kỹ thuật, không nghiệm thu nghiệp vụ
19/12/2026 (+07), base PR #51 / `628c9c825278012d5e970612d494bf15e3bc8d6f`; nhánh `codex/web-016d2-dossier-skill-bridge`, guard false.

Developer: Node 22.24.0, Python, Chromium 158.0.8127.0, Playwright 1.62.1, dependency/lockfile cũ. Tái chạy `python development/online-first/qa-web-local.py --evidence-dir <new-folder-outside-repo>`. Tạo output QA ngoài repo. Không gọi AI API/shipping, không yêu cầu học viên cài dev tools. Không đưa raw log, ảnh, ZIP vào GitHub.

## Kết quả
| Nhóm | Kết quả thực |
|---|---|
| Python/TS reference | 33 full core + input SHA + replay (13 thêm: 8 date variant SK09, 5 count/date variant SK10) |
| Contract | 62 negative (17 mới), gồm integer/range/type, field/path lạ, sửa fixture, sai task, blocked |
| Dossier compare | 5 dự kiến/7 nhận khai báo/4 tên có đối ứng, thiếu E002, ngoài dự kiến D006/D007; 3 tín hiệu trùng/alias; 5 hash checks đúng |
| Dossier handover | 1 khai báo kiểm chưa duyệt, 6 chưa kiểm, 0 duyệt, DRAFT_NOT_ACCEPTED; no file access/acceptance, không dispatch |
| SK10 acknowledge | Số 0/1/2/7/1000 đúng kiểu, ngày hợp lệ, approval not_reviewed; chưa duyệt/chấp nhận, không dispatch |
| Source invariant | 8 task, 36 metadata state, 10 related links, 13 pin, guard false; không network/storage |
| Worker Threads | 5 checks + termination |
| Python unittest | 77 |
| lint/typecheck | qua |
| Default build | 83 file, 0 engine/bridge marker; 13 toolkit đúng SHA, no SK04 quickstart |
| Browser default | 6/6 (390/768/1440 px × light/dark) |
| Course / Lab / Library | 8 bài, 40 bước; 40 cặp Lab, 7 malformed; 30 ứng dụng, 6 search, 5 filter |
| Toolkit / Multi-AI | 13 tải keyboard khớp SHA, 2 HTTP 404, 29 × 3 copy, UD04 manual; persistence/blocked storage/no external/chrome responsive |

Wrapper lần 1: ca negative phân số gọi canonical trước validate, matcher mong FIELD_VALUE nhưng nhận NUMBER. Sửa bộ test gửi request malformed trực tiếp vào validator; lượt 2 62/62 negative, không nới cổng. 

Beta regression thực: 252 render, 166 distinct links, max HTML 111865 byte; 404 OK. Build content check 29 pinned sources, 8 lessons, 8 exercises, 8 synthetic datasets, 5 verbatim quickstarts; không sửa source pin.

| Nhóm QA pilot cuối | Kết quả thực |
|---|---|
| Pilot build | 85 file được scan, 2 engine marker, bridge marker hiện diện, 13 Toolkit đúng hash; giữ khóa SK04 |
| Browser pilot (rerun trên cùng static export) | 48/48 = 8 task × 3 viewport × 2 theme; kiểm cổng quyền, nguồn, kết quả, reset, điều hướng, count ngoài range, không tràn ngang trang, không network ngoài |
| Real-browser fault injection | 4/4 timeout/revoke/switch/dossier-switch; không chấp nhận message cũ, retry thành công |
| Quan sát Chromium | compare desktop dark, handover mobile light, acknowledge mobile dark; bảng mobile cần cuộn có chủ đích, kết quả dài (nợ UX WEB-017) |

Wrapper lần 2 dừng ở locator exact text trong ô bảng hash có thêm nguồn/details. Sửa locator theo row chứa cảnh báo, không sửa source sản phẩm sau build. Pilot/race chạy lại trực tiếp trên cùng static export, 48/48 và 4/4; kiểm tra script test bằng Node. Kết quả tổng hợp **TECHNICAL_OK_SCOPE**: 54 browser (6 default + 48 pilot) và 4 fault, 252 render legacy/166 links; không gộp thành ca AI. Không có AI API request hoặc phí AI API, native/Office/UAT/chuyên môn/pháp lý NOT RUN. Pilot nội bộ chưa triển khai; không xác minh hồ sơ thật, trang hay byte thực; đầu vào chỉ metadata mẫu đã ghim và 3 bước độc lập. Không tuyên bố PASS nghiệp vụ hoặc release.
