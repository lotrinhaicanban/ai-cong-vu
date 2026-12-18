# WEB-016B — Kiến trúc website Online First

**Design draft; không thay production, không đưa candidate vào public build.** Dự án dùng website static Next.js hiện có như một sản phẩm thống nhất. Online để truy cập; xử lý xác định chạy local trong trình duyệt. Offline QA là công việc của dev, không phải yêu cầu học viên.

## 1. Chọn kiến trúc
| Phương án | Lợi thế | Hạn chế | Quyết định |
|---|---|---|---|
| TypeScript thuần trong browser + Worker | Tái sử dụng React/JS contract; không token, không Python, không xử lý hồ sơ trên server | Cần port logic xác định và kiểm parity, browser memory/format | MVP ưu tiên |
| Python/WASM trong browser | Có thể tái dùng một số engine Python | Runtime tải nặng, filesystem giả lập, deps Office/COM không tương thích trực tiếp; cần kiểm license/CSP/perf | Không dùng MVP; spike riêng nếu TS không thực tế |
| Serverless/Python backend | Có thể reuse renderer/engine ở server | Static export không hỗ trợ xử lý request động; quota, dữ liệu, auth, chi phí và vận hành | Không duyệt, không thêm trong 016B–C |
| App local Windows | Đã có runner QA và Office reference | Cài phụ thuộc, đi lệch trải nghiệm học | Giữ dev-only, không CTA học viên |

Căn cứ hiện trạng: website/next.config.ts output: export, package.json Node 22, 88 source files. [Next.js static export](https://nextjs.org/docs/app/guides/static-exports) mô tả giới hạn xử lý request động và browser API chỉ dùng trong client sau hydration. [MDN SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) yêu cầu secure context, hỗ trợ worker, cần buffer dữ liệu; do đó enforce size trước hash. Đối chiếu ngày 18/12/2026. Không suy từ tài liệu mới rằng mọi tính năng chạy trên bản Next hiện tại; phải build/browser test thực. Không dựa giá/hạn mức provider. 0 USD **AI API** là ràng buộc, không cam kết mọi hạ tầng/giấy phép miễn phí vô hạn.

## 2. Luồng
```text
Existing /learn /lab /ung-dung /skills
     ↓ link theo ID, không chuyển payload qua URL
/workspace (one React client screen, feature flag disabled trước duyệt)
     ↓ quyền giả lập + chọn fixture + fields allowlist
public registry projection (chỉ route đã duyệt; không import inventory private)
     ↓ request vNext (browser-run) → dedicated worker
pure TS engine port → typed result, source refs, warnings, DRAFT
     ↓ verify/replay + review from human
     → view result / review queue / export single
     → workflow mapping + explicit 4-check attestation → next run
     → Office projection → verified exporter (sau gate)
     → optional observation local NEED_REVIEW (không phê duyệt)
Python reference engines + golden vectors + export/replay tests: dev/CI only
```
Không HTTP API, backend, database, auth mới, API key, iframe trang AI, browser extension, headless agent, localhost listener, filesystem bridge. Không yêu cầu cài Python, Office, plugin/PWA; lần tải website và lazy chunk cần kết nối, phần phép tính đã tải không gọi AI/network. Không cam kết offline hoàn toàn nếu chưa có asset cache; không thêm service worker trong C.

## 3. Ranh giới code (đề xuất C–E, chưa tạo)
- website/app/workspace/page.tsx: wrapper route tĩnh, metadata giới thiệu; client component render wizard 3 bước, chọn bài/UD liên quan.
- website/lib/workspace/{contract,registry,source,engine,review}.ts + worker.ts: strict typed schema, finite allowlist, deterministic workers, reviewer state. Registry public mới sinh từ **explicit reviewed allowlist** và fixture giả lập an toàn; không serialize development/ hay snapshot SK04, không chứa private prompt, raw output, QA evidence, filesystem paths, full Python code hoặc expected answers hidden.
- website/lib/workspace/engines/*: port theo route, pure function + fixtures ghim, no fetch/function/eval; lazy-load chunk theo nhóm, không dynamic module path từ user.
- development/online-first/ (dev): integration-plan.json hiện là design-only, validate_plan.py; Python reference, golden suite, adapter tests về sau. Không dùng plan JSON làm registry public.
- Khi chạy browser kết quả phải dùng schema/version/method mới (đề xuất AICV-WEB-RUN-1, BROWSER_DETERMINISTIC, engine_port_sha256 + reference_engine_sha256 riêng; release_authorized:false). Không giả nhãn OFFLINE của Python hay dùng blob hash cũ cho TS. So sánh semantic model chuẩn hóa theo mapping version rõ, giữ source locator, điều kiện, null, 0, timestamp gốc và các giới hạn; không thay bằng JSON hash giống giả.
- Gate trước render/compute/export/restore: permission=true, scope=synthetic-only, suspected_sensitive=false. Không nhận file thật, dữ liệu tự do hoặc OCR. Field allowlist chỉ ngày/giờ/enum/int đã có (SK06:minutes không nhập ngoài fixture; SK07 tracker ngày as_of; SK10 invite ngày/giờ/phòng). Bật input khi cổng đúng. Hai nguồn payload không bao giờ trộn: mẫu web bài cũ và fixture mới là tình huống liên quan, không cùng dữ liệu.
- Canonical JSON typed: strict keyset, reject duplicate/noncanonical input, invalid dates/boolean/infinity/schema, dangerous property keys, length/depth/count; explicit sorted keys/array order, UTF-8, no silent trim/normalization of source; integer safe bounds / Decimal/rational design nếu có số lẻ; ngày ISO không đổi múi giờ, không lấy ngày hệ thống thay fixture. Reference expected results lấy từ Python ghim tại build/QA, **không ship đáp án trong public output**.
- Worker message allowlist taskID, correlation runID, registry version; cap request 32 KiB, fixture/artifact 1 MiB, result 4 MiB, job 16 MiB (thừa kế upper bound), giới hạn 20 s và terminate/revoke, giới hạn số concurrent chạy =1; stale result ignore sau đổi task, hủy, revoke. Capability fail → hướng dẫn manual, không tự gọi cloud.
- Trình duyệt chỉ giữ draft trong RAM ở C; localStorage chỉ mã tiến độ bài như cũ, không prompt/result. E cân nhắc opt-in lưu phiên giả lập trong IndexedDB sau kiểm quota, version/migration, xóa/clear, restore/replay; nếu bị chặn dùng RAM có cảnh báo, không tự sync. Người học tự tải **đầu ra** nếu muốn, không tải/cài chương trình. Không lưu ID thiết bị/hồ sơ, telemetry, dữ liệu cá nhân.
- Hash xác minh toàn vẹn tương đối với phiên bản/nguồn ghim, không phải chữ ký. Replay engine port để tin result mới hoặc restore; xác nhận reviewer là khai báo, không xác thực thẩm quyền. Khi chưa đủ cổng trạng thái LIMITED/WAIT_REVIEW/BLOCKED, không phát hành.

## 4. Hybrid và AI Free
- BROWSER_DETERMINISTIC: tính toán, kiểm cấu trúc/khớp trường, tách thông tin theo annotation đã cung cấp, mẫu văn bản; không suy nghĩa từ free text. Không giả lập AI trả lời.
- HUMAN_AI_FREE: chỉ với mẫu/prompt đã được phép phân phối; người học tự chọn nền tảng, xem/copy prompt một lần và mở trang chính thức bằng click; không auto submit hoặc truy cập tài khoản, không dùng API, không đảm bảo hạn mức Free. Dán kết quả đào tạo nếu cần vào UI với size limit và quyền; phần ngoài schema chỉ đọc/NEED_REVIEW, không tự cho PASS hoặc chuyển liên Skill. Chưa duyệt candidate nên ở C không mở prompt mới.
- MANUAL_GUIDED / BLOCKED: hiển thị trường thiếu, checklist, lý do chặn, link bài cũ; không thay bằng kết quả được sản xuất giả.
- Không tải nội dung nền tảng ngoài vào ứng dụng, không gửi dữ kiện nếu không có chủ động click copy. Không đoán model/tài khoản/giá. 0 request AI API trong tất cả QA và pilot.

## 5. Security và release isolation
Static feature flag/route ẩn **không phải auth**: nếu deploy asset thì người ngoài tải được. Không để candidate riêng, SK04, evidence, private registry/manifest, raw responses, QA vectors có đáp án trong build/public. Nếu cần private beta thật, cần phạm vi/giải pháp truy cập riêng được duyệt; không giả rằng cổng checkbox bảo mật. Tree scanner, explicit asset allowlist và review từng file/chunk, gzip/zip list và digest. Giữ nguyên nguồn web baseline có SK04 source prompt chỉ ở build context; không import raw skills.json cả object vào client. Scanner tìm chữ ký và file SK04 như cũ + negative route IDs case/encoded/import/worker/job/restore/export. B04/UD04 chỉ biểu mẫu tự đối chiếu, giữ mẫu bài học hợp lệ đã duyệt; không xóa bài học.
CSP/headers chỉ đề xuất kiểm lại ở C (hiện git deployment guard là thay đổi duy nhất): chặn inline HTML từ dữ liệu, render text escaped, không dangerouslySetInnerHTML, không eval, no external connections; dùng local static assets, nếu CSP cần worker-src self phải kiểm actual build. Kiểm network browser, request body/url/referrer không mang dữ kiện. Link external AI explicit, rel noopener/noreferrer. Không commit PII/keys. Không merge/deploy cho đến phê duyệt riêng.
