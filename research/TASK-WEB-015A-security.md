# WEB-015A · Cổng an toàn, dữ liệu và phát hành
Chỉ phân tích nội bộ; pháp lý và quy chế cơ quan chưa thẩm định lại, không tư vấn xác nhận. Dữ liệu giả lập được phép. Cổng quyền là khai báo operator, không phải PII detector.
| Rủi ro | Kiểm soát đề xuất | QA cần |
|---|---|---|
| Chưa quyền / nghi nhạy cảm | Stop trước read, không echo, log code-only; người dùng báo đầu mối | Mock read không gọi; malformed flag, revoke |
| SK04 lộ qua route/alias/recipe/pkg | Hard lock cả local runner/import/export + positive allowlist, chỉ metadata; không T11/T13 thay bằng mock | mutation trực tiếp/gián tiếp, stale registry, scan output/build, 404 ZIP/TXT |
| Prompt injection | source bất tín, quote/ref/hash pin, không shell/eval, data boundary | lệnh nhúng không chạy; sai ref/quote; cả Unicode |
| File path/ZIP/XML | pin chính xác, canonical path under allowed root, symlink reject, size/entry limits, ZIP path traversal, macro/relationship external, XML no DTD, PDF read-only | bad bytes, zip bomb, formula, reserved path, special filenames |
| Response giả/sai model | không trust import; strict schema/type + run identity, method, sha; không overwrite; native/API/Free/mock tách riêng | replay sai hash/ID/version, duplicate, wrong method, blank |
| Chuyển giao sai | explicit review record exact version/evidence, fields whitelist; SK03 D03 vẫn NEED REVIEW; receipt≠approval | review mismatch, change after review, wrong target, no auto-handoff |
| Dữ liệu cục bộ | session RAM mặc định; lưu chỉ khi explicit export, thư mục mới, no telemetry, no secrets/storage/auto upload; clear session | refresh, cancel, clear, offline network denied, storage unavailable |
| Office sai hiển thị | ghi font/lề/cơ sở đo, Word/Excel mở lại, PDF render và kiểm người; công thức không tin raw AI | cross-field exact, formula safety, whitespace/date/0/null, visual pages |
| Local bridge (nếu nghiên cứu B) | không shell; loopback-only, random session token, no permissive CORS, strict Origin/CSRF/limits, stop process; ưu tiên launcher không listener | port exposure/auth bypass/timeout/cleanup; chưa triển khai |
| Deployment | config branch=false trước tạo ref, không merge/deploy, pin prod; no public asset changes | Git tree compare, check Vercel deploys=0, production SHA |
Cổng release độc lập; không phân phối ứng viên, chưa pháp lý nghiệp vụ; không thay 7/44, 5/36, 39 NEED REVIEW, 384/180/360 NOT RUN (mỗi phạm vi riêng). T13 0/3, T11 0/3 khóa. SK05 G01 chưa kiểm bản trình bày Word, nợ D03 giữ. Không tạo dữ liệu tài khoản/API key hoặc credential.
