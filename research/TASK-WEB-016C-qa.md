# WEB-016C — QA thực tế 19/12/2026

Trạng thái: CODE DRAFT · đạt parity/contract trong Node và Python; **BLOCKED — browser/build/typecheck/lint**. Không tuyên bố đã hoàn thành cổng C hoặc đã chạy browser. Thiết bị kiểm thử hiện có Node 24.24.0, Python, playwright package, không bộ phụ thuộc website/binary Chromium. Website pin Node 22; không sửa lockfile hoặc engine để né yêu cầu.

| Kiểm thử | Bằng chứng thực tế |
|---|---|
| Rerun Python pinned runner | 18 ca (SK06 1, SK07 9, SK10 8), chạy engine gốc qua runner riêng |
| JS/TS port so toàn bộ core + SHA đầu vào | 18/18 khớp, replay deterministic và verify result |
| Negative contract | 36/36 bị từ chối: scope, quyền, trường, route ngoài allowlist/SK04, hash, nonce, date/time/room, dữ liệu sửa, stale result |
| Worker message handler | 5 checks + terminate bằng Node worker_threads, không phải Web Worker trên trình duyệt |
| Python Workspace kế thừa | 77 unittest OK |
| WEB-016B plan | 10 skill, 36 route, 5 recipe, 8 bài/30 ứng dụng, 14 mutation chặn trên **base snapshot**; plan source pin chủ đích ghim trước C, không cập nhật giả để chạy trên source đã đổi |
| Source content/verify-sources | 29 nguồn, 8 bài, 8 bài tập, 8 dataset, 5 quickstart nguyên văn |
| 13 toolkit pinned | 13/13 đúng SHA-256; ZIP/TXT SK04 không có trong thư mục public, giữ sk04-form.md |
| Premium | HTML nguồn không đổi, 16 slide |
| Liên kết | Đã đối chiếu 6 mã/slug catalog nguồn; chưa xác minh render/điều hướng thực |
| Syntax script | node --check test-web-browser.cjs, check-export.mjs |
| Npm CI | BLOCKED: npm ci --offline --ignore-scripts ENOTCACHED zwitch-2.0.4.tgz; không có Node 22 |
| Build/lint/typecheck | BLOCKED: thử npm run build/lint/typecheck đều exit 127 next/eslint not found; prebuild content OK |
| Static export, SK04 HTTP 404 | NOT RUN: chỉ kiểm nguồn và tài nguyên; scanner được cập nhật nhưng chưa scan out |
| Browser thật 390/768/1440 sáng/tối, keyboard, worker, network, overflow | NOT RUN: Playwright launch thiếu chromium_headless_shell; chưa có out |
| Office/native/UAT/chuyên môn/AI | NOT RUN; không nằm trong phạm vi parity của 3 task |
| Paid AI/API | 0 request / 0 USD |

## Lỗi thật đã sửa
- Port tracker lúc đầu chỉ nhận literal ISO; fixture có dd/mm/yyyy, đã sửa so date literal với biên chữ số. Chạy lại cả 18 ca.
- JavaScript regex $ có thể chấp nhận newline cuối; ép độ dài ngày/giờ/run id.
- Test nguồn lúc đầu chặn cả SK04 form đã duyệt; sửa đúng hai tài nguyên distribution bị khóa, giữ mẫu form.

## Tự động hóa dev/QA (không phải hướng dẫn học viên cài phần mềm)
Từ root:
```sh
GOLD=$(mktemp /tmp/aicv-016c-golden.XXXXXX.json)
python development/online-first/generate-web-golden.py "$GOLD"
node --experimental-strip-types development/online-first/test-web-engine.mjs "$GOLD"
node --experimental-strip-types development/online-first/test-worker.mjs
python development/online-first/test-web-source.py
python -m unittest discover -s development/professional-workspace/mvp/tests -p 'test_*.py' -q
rm "$GOLD"
```
Developer QA bổ sung bắt buộc, trên clean checkout Node 22 và browser đúng version: npm ci, npm run lint, npm run typecheck, npm run build (flag mặc định) rồi serve out local, chạy test-web-browser.cjs URL local mode default; build lại với NEXT_PUBLIC_AICV_WORKSPACE_PILOT=1, serve out local, chạy mode pilot. Browser harness kiểm 6 viewport/theme cho 3 route, từ chối SK04, 404, recheck fields, revoke, đường vào và overflow; cần thêm QA timeout/stale thật (Node đã kiểm nonce/terminate). Không auto deploy. Chỉ khi hai build + scanner + browser qua mới có thể xác nhận C đạt kỹ thuật. Không tự phát hành ngay cả khi đạt.

Golden output chỉ sinh trong /tmp, không commit raw artifacts/expected vectors. Kết quả tổng hợp không phải PASS AI/nghiệp vụ và không sửa lịch sử.
