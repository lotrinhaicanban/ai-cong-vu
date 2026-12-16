# WEB-015A · QA thực tế và giới hạn
16/12/2026 · DESIGN_DRAFT · không API/merge/deploy
## Kiểm kê
- 979 base Git blobs recursive không truncated; 206 development blob độc lập cục bộ đối chiếu Git SHA, không lệch. 5 manifest đọc từ GitHub, registry engine/matrix pins xác nhận theo tree; không đo lại archive nhị phân SK01–05.
- 10 candidate, 5 snapshot metadata cũ, 4 FIXTURE_ONLY, 5 OFFLINE_CANDIDATE, 1 BLOCKED_RECOVERY. 36 route đề xuất (30 task cũ +6 alias), 4 recipes, 13 step occurrences và 9 edge. 360 candidate rows B–F đều NOT RUN, không trộn 384/180 và 39 NEED REVIEW.
## Thực chạy
| Suite | Pass | Phạm vi |
|---|---:|---|
| WEB-014A | 64/64 | prototype Python |
| SK06 | 42/42 | unit/integration đã ghim |
| SK07 | 53/53 | unit/integration đã ghim |
| SK08 | 52/52 | unit/integration đã ghim |
| SK09 | 53/53 | unit/integration đã ghim |
| SK10 | 54/54 | unit/integration đã ghim |
| Hồi quy | 318/318 | chạy lại thật ngoại tuyến |
| WEB-015A Python | 13/13 | inventory, modes, versions, source pin shape, graph, HTML reproducible |
| WEB-015A Node | 20/20 | router/gate, 36 task, 4 recipe, direct/indirect/alias SK04 block, handoff conditions |
| UI mock | 1/1 | 10 Skill, 4 recipe, chọn, reset confirmation, stop sensitive, lock, lưu plan metadata |
Không cộng 318 với phiên AI. 33 unit thiết kế + 1 UI mock là kiểm code prototype, không chứng minh engine tích hợp. HTML hash 92f6fc8f490bd325a415227c98a419f3a5f9d0500d1c3bdbe30d5faf0766d7f6; generate/catalog tái sinh byte identical, không href/src/action ngoài, không form, Node syntax pass. Prototype chỉ tạo plan, không nhập thực/dispatch/Office.
Đã phát hiện và sửa lỗi code mock truy cập ID task-select bằng dot notation; kiểm lại pass. Đổi lựa chọn đặt lại xác nhận quyền; cờ nhạy cảm giữ đến khi người dùng chủ động reset/chỉnh.
## NOT RUN
Chromium wrapper có nhưng binary /usr/lib/chromium/chromium thiếu; browser thực, mobile visual, keyboard real, Windows launcher, full website build, Office/native, AI, cross-skill runtime và UAT chưa chạy. Chưa có full B implementation, chưa xác minh pháp lý/chuyên môn. Không ép chủ dự án chạy thủ công. Không có request model, 0 USD.
