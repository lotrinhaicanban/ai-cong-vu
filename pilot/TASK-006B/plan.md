# TASK-006B — Kế hoạch thử ChatGPT Free (đề xuất)
Baseline 3cf59bacea4c7c22634fa2a1048c5314dafbc396. Chỉ giả lập; chưa chạy. PR #2 giữ draft. TASK-006A kỹ thuật đã có báo cáo static-check; pháp lý còn mở, đề xuất chuyển cổng TASK-006C, không thay ROADMAP cho đến khi duyệt phương án. Native và kiểm thử liên Skill vẫn giữ trong phạm vi TASK-006, không bỏ.
## Đợt nhỏ
SK01 T04–T06 trước, sau đó T07–T14. SK02–05 mỗi Skill T01 trước rồi các ca còn lại theo thứ tự, ưu tiên cổng an toàn. 70 ca văn bản Free, 3 kết quả lịch sử SK01 giữ nguyên, 67 chưa ghi nhận; kiểm tra lại nếu thay core/tiêu chí hoặc thiếu bằng chứng. T15 native N/A Free; nhánh ảnh SK04 và Word/PDF SK05 ghi riêng, không tính vào 70. Không có khả năng tải/đọc thì BLOCKED.
## Thao tác
Mở chat mới trên tài khoản Free, ghi model/chế độ/ngày; sao chép đúng khối prompt từ tests/prompts.md (SK01) hoặc tests/prompts-free.md (SK02–05). Không gửi đáp án. Lượt sửa theo kịch bản. Người chấm đối chiếu pilot/TASK-006A/answer-key.md và TEST-CASES, ghi result-form.md; dừng nếu lỗi nghiêm trọng. Không tự tạo kết quả. Chỉ dùng fixture giả lập, không dùng hồ sơ thật. Nếu hết lượt dừng, không tính Plus/Gemini là Free.
## Cổng pháp lý đề xuất TASK-006C
Xác minh hiệu lực/lịch sử NĐ30, NĐ09, NĐ113 và các nguồn còn mở; quy chế, mẫu, nền tảng được phép, người duyệt. Không dùng công vụ thật hoặc nghiệm thu trước khi hoàn thành. Native kiểm thử riêng và liên Skill/giáo trình vẫn phải thực hiện trước phát hành.
