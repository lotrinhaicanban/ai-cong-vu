# WEB-013H · USD ngày 14/12/2026
Dùng 0,75 USD trên một triệu token vào, 4,50 USD trên một triệu token ra, Batch giảm 50%. Nguồn trong [hồ sơ API](TASK-WEB-013H-api.md). Ước đầu vào o200k_base cộng 128 token mỗi lượt, dự phòng cả đầu ra trước ở ca hai lượt. Kịch bản 800 token ra so với giới hạn 2048. Xem [JSON](../development/quality/automation/samples/dry.json).

Tổng 70 request nếu chạy cả smoke và lặp lại trong Batch, 128.520 token vào ước tính. Dự toán 0,206842 USD, dự phòng 0,437098 USD. Không cộng phí công cụ, retry hoặc judge khi tắt. Không phải trần hóa đơn bảo đảm. Thiếu usage hoặc request đang xử lý phải rà trực tiếp, không giải phóng dự phòng tự động. Dự phòng cộng dồn tại máy này, không dùng chung nhiều máy. Dừng khi giá không khớp ngày. Muốn đổi ngày phải kiểm lại nguồn, giá và cập nhật cấu hình cùng mã giá có rà soát.

Mặc định ngân sách và số request bằng 0. Mỗi lệnh chỉ gửi sau phê duyệt riêng đúng digest. Chạy tuần tự, max_concurrency là trần. Retry thủ công tối đa một lần khi max_retries cho phép. Judge có sổ riêng, evaluator_budget_usd và max_evaluator_requests phải đủ.
