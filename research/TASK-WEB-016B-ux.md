# WEB-016B — Hành trình học và Workspace online

## Thiết kế trải nghiệm
Không tạo hệ thống thứ hai. Bảo toàn điều hướng, tiến độ 8 bài, thư viện 30 mục, trang kỹ năng, tài liệu văn thư/an toàn và Premium. Thêm **một điểm thực hành trực tiếp** vào hệ thống cũ, label thân thiện "Thực hành ngay" (không dùng thuật ngữ engine trong nút). 
   
| Đích hiện hữu | Thay đổi sau duyệt C–E |
|---|---|
| /learn/[slug] | Bước Tự làm: vào đúng bài thực hành liên quan; link Quay lại bài còn lưu tiến độ. 5 bước vẫn giữ, không tự đánh dấu đã học vì run thành công |
| /lab | Chọn bài/mẫu nhanh → vào /workspace?task=ID hoặc recipe=ID, chỉ allowlist ID; nếu chưa port thì giữ cách học hiện tại |
| /ung-dung | Thẻ ứng dụng có action Thực hành ngay khi route được duyệt; nếu chưa chạy thì Hướng dẫn. Không biến 30 mục thành 36 mục trùng |
| /skills | Giữ snapshot cũ đúng version; thêm metadata 5 Skill mới trong phiên bản nội bộ, trạng thái candidate rõ. Chỉ mở thực hành khi cho phép; SK04 badge khóa, không CTA prompt/engine |
| /workspace | Một màn hình xử lý tại chỗ. Không yêu cầu ZIP/phần mềm, không link launcher. Không redirect bắt buộc |
| /resources, /safety, /gioi-thieu | Bảo toàn route, nội dung và chức năng |

## Wireflow (desktop và mobile cùng thứ tự)
1. **Chọn việc:** đến từ bài/ứng dụng thì preselect ID hợp lệ, không prefill dữ liệu cá nhân. Card tiêu đề, một câu mục tiêu, nhãn "Mẫu đào tạo". Hiển thị chế độ tự động / AI Free / tự đối chiếu rõ.
2. **Tạo dự thảo:** nhắc chỉ mẫu giả lập; checkbox chưa chọn. Xem dữ kiện ghim, chỉ sửa scalar cho phép. CTA Chạy ngay; nếu thiếu quyền, disabled và hướng dẫn. Spinner có Hủy; lỗi có lý do + thử lại trên cùng dữ liệu. Không export/import JSON để chạy.
3. **Kiểm chứng:** bên trái bước hiện tại, bên phải kết quả; mobile stack, không horizontal table tràn. Tab Dự thảo, Nguồn, Cần rà soát; khi workflow, thêm Chuyển giao (field/locator/basis/held ID). Bốn xác nhận riêng, role chọn một lần trong phiên và mỗi cạnh xác nhận lại checkbox. Hủy giữ snapshot, revoke xóa RAM/disable. Nhãn "DỰ THẢO—CHƯA DUYỆT" trên mọi kết quả.
4. **Đầu ra:** sau kiểm, hiển thị tài liệu sẵn sàng theo từng định dạng đã kiểm; nút tải kết quả không phải cài app. Không có renderer thì ghi không hỗ trợ, không fake PDF. Tùy chọn ghi nhận trải nghiệm điểm 1–5, issue enum và đầu ra mở native tự khai; NEED_REVIEW.
   
## Map 8 bài (liên quan, không đồng nhất dữ liệu)
| Bài | Thực hành bổ sung đề xuất | Phạm vi |
|---|---|---|
| B01 Làm quen AI | SK10 invite, SK06 agenda | Học cách so nguồn/lịch |
| B02 Giao việc | SK02 report (alias chặn), SK07 tracker | Việc đã giao, điều kiện |
| B03 Soạn thảo | SK01 letter (alias chặn), SK10 rewrite | Soạn nội dung dự thảo, không thẩm quyền |
| B04 Số hóa | Self-check hiện tại | SK04 khóa, không OCR/TSV |
| B05 Báo cáo | SK02 report/period-compare (chặn), SK07 handoff-report | Số liệu kiểm, không bịa |
| B06 Tra cứu | SK08 scope-check/claim-check | Quy tắc mô phỏng, không xác minh pháp luật |
| B07 AI Skill | SK03 summary (nợ), SK06 minutes | Vị trí nguồn, đề xuất khác kết luận |
| B08 Tổng hợp | SK09 compare, SK07 tracker, SK10 clarify | Sau E có 3 recipe hoàn tất kỹ thuật |

Mapping 30 UD và 36 route trong [integration-plan.json](../development/online-first/integration-plan.json). UD04, B04 không có route mới. ID không hợp lệ/disabled không chọn mặc định một task khác; hiển thị lỗi và action về bài học.

## Tiêu chí trải nghiệm (mục tiêu, chưa đo)
- Mobile 390px, tablet 768px, desktop 1440px; sáng/tối, keyboard focus, contrast, font local Be Vietnam Pro, không overflow. Nội dung từng bước ngắn gọn; use existing CSS components; không badge trang trí dư.
- Một tác vụ xác định: từ bài → xác nhận quyền → chạy → kiểm; không cài đặt, không file trung gian hoặc prompt. Tổ chức 3 CTA chính theo thứ tự, không ép chọn nền tảng.
- Tutorial 1 phút tối đa phần giới thiệu; người học thử một tình huống giao ban trước, không buộc 128/384/360 ca AI. Đo riêng time-to-first-draft, thao tác click thực, lỗi P0/P1, điểm dễ dùng, dùng baseline tương đương nếu muốn chứng minh giảm 30%. Không suy từ số calls controller.
- Sau C thử 3 tác vụ mẫu (UAT một người trước nếu được duyệt); sau E thử một recipe giao ban hoàn chỉnh; hai recipe khác khi cần phạm vi. Kết quả human UAT chưa có.
