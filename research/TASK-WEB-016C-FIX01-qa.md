# WEB-016C-FIX01 — QA kỹ thuật sau tổng rà soát
19/12/2026, +07 · Base PR #49 at a2b7f392f64b52afab1cb4d1f341518cf39dd0b8 · INTERNAL DRAFT.

**Kết luận:** phạm vi kỹ thuật WEB-016C (3 route, 3 viewport × 2 theme, build mặc định/pilot, hồi quy nguồn và website) đạt sau sửa và chạy lại. Không nghiệm thu nghiệp vụ/UAT/Office/native/pháp lý và không cấp quyền phát hành. Chờ duyệt chủ dự án trước WEB-016D. Không dùng kết quả này thay ca AI thực hoặc mở SK04.

## Môi trường đã chạy
- Npm ci từ lockfile thực (403 package), lần này registry truy cập được; Node 22.24.0, npm 11.21.3, Next 15.5.29. Không đổi lockfile/package.json. Node 24 ban đầu cảnh báo pin; đã dùng Node22 cho QA.
- Playwright 1.62.1, Chromium thật 158.0.8127.0 từ @sparticuz/chromium 158.0.1 cài dev-only riêng tại thư mục tạm; Playwright CDN không tải được, browser hệ thống thiếu. Không dùng đúng bundled Chromium 151 của Playwright, không tuyên bố kiểm Edge/Firefox/Safari/thiết bị thật.
- Chỉ localhost static export; không Vercel preview, không API/AI, không chép dữ liệu thực hoặc tải bằng chứng lên public.

## Kết quả thực
| Hạng mục | Kết quả cuối |
|---|---|
| npm ci | 403 package thành công |
| npm run lint / typecheck | PASS exit 0 |
| Build default + postbuild scanner | PASS, 83 text assets xét, 0 pilot marker, 3 fixture pin không hiện, 13 Toolkit đúng hash, SK04 signature không lộ |
| Build pilot + postbuild scanner | PASS, 84 text assets xét, 2 pilot engine markers, 13 Toolkit đúng hash |
| Browser Workspace default | 6/6 (390/768/1440 × sáng/tối); không nút chạy, không link Lab |
| Browser Workspace pilot | 18/18 (3 task × 390/768/1440 × sáng/tối), kiểm quyền, xem nguồn trước run, thay dữ kiện, chạy Web Worker thật, review/nguồn, revoke, liên kết, không tràn document, không external request/pageerror; SK04 và target sai chặn |
| Browser fault injection riêng | 3/3 timeout, revoke, switch + retry; mô phỏng worker bỏ first message / late error, không giả kết quả thành công |
| Reference replay | 18/18 full JSON core + input hash vs Python, deterministic replay |
| Negative contract | 36/36; worker_threads 5 checks + terminate |
| Source/inherited | 29 pinned source content, 13 Toolkit, 77 unittest. Plan validator 016B vẫn dùng snapshot lịch sử, không sửa pin |
| Course | 8 bài, 40 bước; progress/review/reset/cancel, storage blocked |
| Lab | 40 cặp, 7 malformed, 13 link, 26 clipboard, 12 expanded, SK04 form only |
| Library | 30 thẻ, 6 search, 5 filter, keyboard, 26 đích, 13 gate quyền |
| Toolkit | 13 download từ bàn phím đúng SHA, 2 HTTP 404 (SK04 ZIP/TXT), mobile widths |
| Multi-AI | 30 app, 3 trạng thái, 29×3 copy, gate/reset/comparison/UD04 manual, persistence/blocked storage/no external |
| Beta toàn website | **252 render / 166 liên kết**, 6 viewport 320/360/390/430/768/1440, 404 custom, max HTML 111865 bytes |
| Premium | 16 slide từ HTML byte nguyên, chuyển slide kiểm trong beta |
| Visual QA | 3 ảnh thực (desktop source, desktop tracker, mobile dark invite) quan sát local; bảng cuộn riêng, dấu tiếng Việt rõ. Native date/time trình bày theo locale browser, không ép dd/mm trên mọi browser. |
| API/nền tảng AI, Office/native, human/authority/Legal | 0 AI API; NOT RUN/NOT_GRANTED, giữ sổ cũ |

## Lỗi phát hiện và sửa
1. Default build tại HEAD C: compile/typecheck pass rồi postbuild assertion fail `Disabled pilot payload in _next/static/chunks/861.c3dd7a17e791cb04.js`. RSC resolution theo tsconfig mặc dù webpack alias stub. Sửa hai tsconfig và config Next; 2 build cuối thực đều pass, default không chứa marker/pin, pilot có worker. Scanner không bị giảm tiêu chí.
2. Pilot browser harness v0 ban đầu locator role=alert trùng Next route announcer. Sửa chỉ chọn thông báo lỗi task; chạy lại 18 lượt thật.
3. UX: thêm accordion nguồn từ đúng 3 fixture ghim, hiện sau consent, ẩn khi revoke. Không lấy đáp án/golden, không upload/card mới. Kiểm trên pilot browser và ảnh thực.
4. Beta regression lần đầu qua các viewport và link nhưng check `main` ở 404 thất bại do Python SimpleHTTPRequestHandler trả 404 generic (không phải Next). Local QA server trả đúng output 404.html status 404, không chỉnh sản phẩm để hợp test. Chạy lại đầy đủ 252 render và 166 link, PASS. SDK Browser runner hỗ trợ CHROMIUM_PATH opt-in; không thay assertion.
5. Triển khai nhật ký và current-state bắt buộc, không xóa QA cũ.

## Chạy lại dành riêng cho developer
```sh
# Node 22, Python và Playwright/Chromium đã có; CHROMIUM_PATH tùy chọn.
python development/online-first/qa-web-local.py --evidence-dir /tmp/aicv-qa-next
# Thêm --install nếu developer cần npm ci; không bắt học viên chạy.
```
Runner một lệnh gọi lần lượt đúng các nhóm đã chạy trong turn này, phục vụ các nhiệm vụ tiếp theo; wrapper mới chỉ kiểm CLI/help và source, chưa chạy lại toàn bộ lần thứ ba bằng chính wrapper. Ghi log theo checkpoint vào thư mục mới ngoài repository. Hai bản build thực và test nêu trên đã chạy riêng bằng các lệnh tương đương. Local 404 server đã chạy beta thật. Không lưu output/golden/screenshots thô trong Git. Xem [audit](TASK-WEB-016C-FIX01-audit.md), [PROJECT-LOG](../PROJECT-LOG.md), [PROJECT-STATUS](../PROJECT-STATUS.md).
