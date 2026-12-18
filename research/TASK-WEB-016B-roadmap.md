# WEB-016B — Lộ trình quay lại sản phẩm học online

Quyết định ngày 18/12/2026: kết thúc hướng đóng gói Windows cho học viên; giữ 016A nội bộ dev/QA. Mỗi nhiệm vụ phải được duyệt riêng. Không gộp 25 PR hay phát hành tự động.

| Nhiệm vụ | Deliverable học viên nhìn thấy | Điều kiện hoàn thành |
|---|---|---|
| WEB-016B (này) | Chốt kiến trúc và lộ trình, không đổi UI live | Audit PR/tree/source, 10 Skill/36 route/5 recipe, plan validator; Draft PR |
| WEB-016C — Workspace Online MVP | /workspace trong website Next.js, 3 tác vụ mẫu; liên kết từ /lab, /learn, /ung-dung đã xác minh, hướng dẫn 5 bước ở bài hiện tại | Browser worker TS parity 3 route, flow không file trung gian/cài đặt/API; kiểm browser thật mobile/desktop + build source/export scanner. Candidate chỉ ở local test, không deploy |
| WEB-016D — Skill bridge | Thực hành theo 10 Skill bằng metadata và đúng mode, thêm 27 route SK06–10 theo nhóm kiểm định; 6 legacy alias hiển thị chưa nối | 30 browser candidate đã qua parity từng route trước enable nội bộ; SK04, D03, G01 chặn; 30 UD/8 bài không bị phá; AI Free tương tác tự nguyện theo prompt công khai được duyệt |
| WEB-016E — Workflow và Office | 3 workflow (giao ban, hồ sơ, danh mục nguồn), kết quả Word/Excel/PDF ngay trong browser nếu qua từng gate | 6 chuyển giao đúng, 4 cạnh chặn, 3/3 draft, restore/replay; exporter proof & roundtrip; không tự phê duyệt, nếu thiếu renderer disable từng format; không làm giả PDF |
| WEB-017 — Chuẩn hóa UI/UX khóa học | Mạch học dễ nhìn: Tình huống → Hiểu nhanh → Xem mẫu → Tự làm → Kiểm chứng | Rà 8 bài/40 bước, minh họa có mục tiêu, accessibility, responsive, B01–B08 đúng nguồn; không thêm text thừa |
| WEB-018 — Pilot người học online | Thử đúng một workflow giao ban, mở Office, nhận xét | UAT thực có consent, không API, chấm đúng rubric/phạm vi. Chỉ tăng số lượt khi rủi ro cần; không đánh đồng QA |
| WEB-019 — Readiness/Release V2.0 | Quyết định release (tên đích đề xuất, chưa phát hành) | G01–07 theo scope, link & export, security, chuyên môn, ký duyệt owner trước merge/deploy, plan rollback |

## WEB-016C — Nhiệm vụ Codex chi tiết (chờ người dùng duyệt)
**Base:** Draft PR WEB-016B (sau khi xác minh HEAD). Nhánh riêng codex/web-016c-workspace-online-mvp, guard deploy thêm trước tạo ref. Không merge/deploy/đổi production, không phí AI API, giữ khóa SK04 và tất cả lịch sử.

1. Tiếp tục từ website hiện có, không tạo web khác, giữ Next static export. Kiểm repo AGENTS, source snapshot/allowlist, các regression scripts. Không tự cập nhật nội dung/registry/pin.
2. Tạo route /workspace và client view, state + Worker contract scoped; thiết kế UI như [UX](TASK-WEB-016B-ux.md). Bắt đầu 3 task: SK06:minutes (preset), SK07:tracker (as_of), SK10:invite (ngày/giờ/phòng). Dùng fixture đúng hash, không lấy dữ liệu cũ nhầm. Link đề xuất từ B07/UD27, B02/UD28, B01/UD10; link chỉ tới route đủ kiểm (local test flag), khi unset dùng hành vi cũ.
3. Port TS pure deterministic, explicit allowlist, input gate, strict JSON schema, nonce and cancellation; source refs/result queue, no arbitrary paths/docs, no upload or API. Gắn browser schema/method riêng, verify output và replay reference. Cổng UI không phải bảo mật: chỉ synthetic fixture được duyệt đưa vào test build, không private/candidate prompt, no expected answer vectors in public.
4. QA tự động: golden semantic parity từng route + scalar edge, 14 mutation design tests, unit/negative/contract/browser network, invalid route/hash/permission/revoke/worker timeout/stale results, no external fetch, no SK04, audit out assets. Chạy build/lint/typecheck đúng Node/npm đã pin, 390/768/1440 + keyboard + light/dark; nếu env không có thì NOT RUN và chặn hoàn thành browser claim. Website snapshots, toolkit, Premium, URLs/legacy flow giữ nguyên.
5. Bàn giao Draft PR, diff, evidence aggregate, trạng thái từng route, rõ human UAT/native chưa chạy. C không mở toàn bộ 30, không implement Office PDF hay workflow full, không công bố candidate. Không đóng ZIP cài app. 016D chỉ sau duyệt C.

## Release / quản trị Git
Giữ chain 23–47 và tất cả history/evidence. Không merge cả chain vào production chỉ để có Workspace; nhánh phục vụ phát hành nên tạo **sau phê duyệt riêng** từ production commit đã xác minh, đưa sang đúng các file public-safe đã duyệt qua diff allowlist, không đưa private candidate/bằng chứng/raw fixture QA/cổng khóa. Xác minh clean checkout production, source hash, build out scan, 404 SK04, exact deployment commit, rollback commit và user-facing version. Đề xuất staging private/local trước khi duyệt phát hành; không tự mở Vercel preview ở giai đoạn này.
