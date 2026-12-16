# Quy trình Hybrid
- Ngoại tuyến trước: nhập mẫu JSON, chỉ gắn nhãn và xác nhận theo bằng chứng giả lập, không suy thêm. Dùng Python stdlib; không cần API.
- Chọn tác vụ và xem result.json, draft.md, tracker.csv. Không dùng CSV làm nguồn chuẩn: trường formula được thêm dấu nháy.
- Với SK06, từ repository/full handover chạy import_sk06.py (ngoài native ZIP) bằng fixture nguồn, plan-base và review riêng đã ghim. Tái chạy engine SK06 đúng SHA đã ghim, so hash canonical của meeting và action-handoff, chỉ nhận review_ready có review_confirmed true và thời gian chuẩn do reviewer khai báo. Không đọc file nếu thiếu cờ quyền. Trạng thái sau nhập unknown; giữ điều kiện, nguồn, mã meeting-annotation riêng. Held/unselected chỉ xuất mã WAIT_REVIEW. Va chạm mã nguồn/việc hoặc hash sai -> CLARIFY. Đây là lời khai trong môi trường tin cậy, không chữ ký/xác thực quyền; không cho phép tự tạo review bằng AI. JSON đầu vào đi đường thủ công vẫn cần xác minh con người.
- Kết quả SK03 đang nợ D03 luôn chờ, không dựa vào trích xuất.
- Tùy chọn sao chép prompt tự chứa vào nền tảng được phép; không cần cho kết quả ngoại tuyến. Chỉ dùng dữ liệu giả lập; kiểm phản hồi bằng checker và người duyệt.
- Chưa tích hợp SK02 tự động. Handoff-report là bảng số liệu đề xuất cho người duyệt, kèm scope, kỳ, basis, ID đã tính, exclusions, trạng thái. Không chuyển số liệu thành báo cáo đã ban hành.
- Word/Excel/PDF real và native installation để WEB-015/016.
