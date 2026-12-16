# WEB-015A · Thiết kế trải nghiệm
Đối tượng: cán bộ học/nghiệp vụ giả lập, dùng máy tính là chính; mobile xem và chọn, không ép xử lý file Office qua điện thoại. Giữ navy–teal, font tiếng Việt hệ thống trong bản offline, UI ngắn, đi theo việc thay vì tên Skill. Không thêm text marketing hoặc màn hình dài.
## Màn hình
- Trang Workspace: bốn quy trình thường dùng, nhóm nghiệp vụ, tìm/lọc ở B. Hiển thị candidate/draft/locked; SK04 không có CTA xử lý hoặc tải.
- Form theo nhiệm vụ: field có kiểu (ngày, giờ, integer/decimal, chọn trạng thái, danh mục), mẫu giả lập một click, thấy trường thiếu tại chỗ, không mặc định số 0 cho ô rỗng. Xác nhận quyền trước mở file, đổi nguồn/phiên bản reset xác nhận. B cho xem input/raw diff có thể kiểm.
- Review: đầu ra ở trung tâm, bằng chứng bên cạnh hoặc accordion mobile. Trạng thái chưa duyệt luôn rõ. Lỗi khác biệt hiển thị trường, nguồn, giá trị gốc/kết quả. AI là mục tùy chọn, không bắt buộc. Nếu cần Free: một lần copy, người dùng tự gửi, dán nguyên văn, không auto submit.
- Export: chọn format, xem manifest/hash, nhãn draft, không export khi STOP/CLARIFY/locked. Print preview ở C; không tuyên bố đúng thể thức.
- Queue kiểm định: bằng chứng ghim, lỗi cần review, offline vs native vs real AI tách biệt; không dồn 360 ca vào người dùng.
## 4 đường đi
| Luồng | Bước | Giới hạn |
|---|---|---|
| Giao ban | SK06 minutes → action-handoff → SK07 tracker → SK10 clarify | Duyệt việc thật đã giao, role/phối hợp/hạn; adapter hiện có ghim, hỏi lại không gửi |
| Báo cáo | SK02 report → SK01 letter → SK05 inspect | Giữ số liệu và kỳ; SK05 hiện chỉ mẫu pin, không kiểm bản sinh mới |
| Hồ sơ | SK09 compare → handover → SK10 acknowledge | Nhận ≠ duyệt; không mở file/OCR |
| Nguồn | SK08 claim-check → SK03 summary → SK10 clarify | Chỉ source giả lập, không căn cứ pháp lý thật, không truyền nhiệm vụ D03 chưa review |
## Đo giảm thao tác (mục tiêu, chưa đo UAT)
Trước: workbench chọn nhiệm vụ, nhập textarea, confirm, copy, mở platform, dán/gửi, copy kết quả và tự so/dự thảo. Sau B: luồng offline mục tiêu 0 lượt AI, 0 lần copy prompt, nhập dữ liệu một lần theo contract; không tự suy rằng 1-click hoàn toàn vì bridge file. Hybrid optional mục tiêu tối đa 1 prompt/lần diễn đạt, 1 lần nhập response; không lặp lại dữ kiện ở bước nối đã được duyệt. UAT đo số lần chọn/copy/chuyển cửa sổ và thời gian từ chọn đến draft, trên 3 fixture (giao ban, báo cáo, hồ sơ), giữ cùng dữ kiện; báo median, sai sót, tỷ lệ dừng, không coi thời gian test kỹ thuật là thời gian người dùng. Mục tiêu giảm ≥30% thao tác hữu ích so với workbench, không cam kết trước đo.
## Prototype
[WORKSPACE-DESIGN.html](../development/professional-workspace/WORKSPACE-DESIGN.html) là nguyên mẫu tương tác offline chỉ tạo plan, chọn 10 Skill (SK04 khóa), 36 tác vụ, 4 luồng, confirm/reset, JSON metadata. Không input hồ sơ, không engine/AI/Office hoặc thật sự handoff. Thiết kế responsive CSS; chưa được quan sát Chromium thực.
