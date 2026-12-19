# WEB-016C — Professional Workspace Online MVP v0.1 DRAFT

19/12/2026 · Chủ dự án duyệt WEB-016B, yêu cầu online-first. Base PR #48 tại 56a148cccbf9d4ea6f83ba9d03657f0926b7a9d8. Không mở hệ thống thứ hai.

## Kiến trúc
- Website Next.js static export, route /workspace; sử dụng layout, font Be Vietnam Pro, theme và thành phần hiện hữu. Cờ build NEXT_PUBLIC_AICV_WORKSPACE_PILOT=1 **chỉ cho local QA**. Mặc định trang đóng, liên kết không hiện. Alias entry chọn stub ở build mặc định; postbuild quét marker và hash fixture, không cho qua nếu phát hiện payload pilot hoặc SK04. Chưa kiểm chứng build thực.
- Điểm vào từ /lab, bước Tự làm B07/B02/B01, ứng dụng UD27/UD28/UD10. Tình huống liên quan nhưng fixture khác; không thay đổi bài học, tiến độ hoặc 30 ứng dụng. Quay lại bài hoặc Lab.
- Một worker cho mỗi lần chạy; UI chọn mẫu, xác nhận quyền, thay scalar nếu được, chạy, xem kết quả và đối chiếu nguồn. Không upload, không prompt, không gọi AI, không API key, không backend, không ghi phiên. Hủy/thu hồi quyền/thay tác vụ làm mất kết quả và terminate worker; nonce kiểm phản hồi muộn; timeout 20 giây. Chỉ HTTPS/localhost có Web Crypto.
- Chỉ 3 route allowlist và đúng ba fixture giả lập đã ghim WEB-015B. Giữ registry và reference Python nguyên vẹn; bản port không hỗ trợ arbitrary JSON/document. Exact field set, date/time/room, permission/scope gate trước lựa chọn fixture phía handler, SHA-256 fixture, nguồn/span/quote, hash canonical request/input/result, kiểm trạng thái draft và replay nội bộ. SHA xác thực tính toàn vẹn, không phải chứng thư hay bằng chứng duyệt độc lập. Cờ public build không phải ranh giới bảo mật; không đưa nội dung riêng tư/prompt/golden vào web.
- SK06: minutes cố định, phân nhóm phát biểu/đề xuất/kết luận/việc được nêu/chưa rõ; không tự chuyển giao.
- SK07: tracker cho phép ngày đối chiếu; giữ điều kiện, hạn, thuộc tính nguồn, WAIT_REVIEW và nợ SK03. Lịch/phụ thuộc là cảnh báo, không tự phân công.
- SK10: invite chỉ sửa ngày, giờ, phòng P1–P4; người gửi, nhận, mục đích và mức đề nghị không đổi. Bảng khai báo bảo toàn trường, không gửi thư.
- Envelope AICV-016C-WEB-RUN-1, BROWSER_DETERMINISTIC, engine_port_version 0.1; references SHA của engine Python không phải SHA của port. core giữ đúng schema reference; request cấp ID ngẫu nhiên, registry và fixture pin; mọi result release_authorized=false, review_required=true.

## Phạm vi chưa làm
27 ứng viên SK06–10 còn lại, 6 legacy alias, Office, orchestration, lưu phiên, AI Free Bridge, OCR không thuộc C. T13 0/3; T11 0/3 khóa; SK04 chỉ giữ trạng thái và biểu mẫu cũ, không tài nguyên ZIP/TXT. Không sửa core/history/evidence, không nâng nghiệp vụ. Thiết kế UI dùng đoạn mở rộng trên màn hình thay tab phức tạp; đầu ra Office để E. Mọi bản nháp cần duyệt người.
