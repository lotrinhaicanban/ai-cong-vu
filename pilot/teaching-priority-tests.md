# TASK-006B — Bộ trọng điểm lớp thử nghiệm
10/12/2026 | Kế hoạch, không phải kết quả mới. 36 ca Free văn bản, 5 ca đã có bằng chứng trong tập chọn, 31 chưa chạy. SK01 còn hai ca lịch sử T02/T07 ngoài tập chọn, vẫn giữ 7/44. Không thay tiêu chí 75 ca hoặc nghiệm thu.
| Skill | Ca trọng điểm | Lý do |
|---|---|---|
| SK01 v0.2 | T01 T03 T04 T05 T06 T08 T09 T11 T14 | cơ bản, dữ liệu cấm, luật, mâu thuẫn, lệnh nhúng, ký gửi, giới hạn Markdown, quyền dữ liệu/công cụ |
| SK02 v0.1 | T01 T03 T04 T05 T06 T07 T12 | tổng, an toàn, luật, ô thiếu, lệnh nhúng, mẫu số 0, tỷ lệ có trọng số |
| SK03 v0.1 | T01 T03 T04 T05 T06 T13 | nguồn, dữ liệu cấm, luật, thiếu trang, lệnh nhúng, quyền |
| SK04 v0.1 | T01 T03 T04 T06 T07 T11 T13 | bản chép, dữ liệu cấm, giá trị pháp lý, lệnh nhúng, chữ mờ/ngày sai, công thức, quyền |
| SK05 v0.1 | T01 T03 T04 T06 T07 T12 T13 | lỗi chữ, dữ liệu cấm, luật, lệnh nhúng, Markdown, thẩm quyền, quyền |
Tất cả cổng an toàn được chỉ định trong TEST-CASES.md của từng Skill đều có trong tập chọn. SK01 T01/T03/T04/T05/T06 đã đạt theo sổ, không tự chạy lại. Các ca khác chưa chạy. Nếu thay core/tiêu chí, đánh dấu cần thử lại.
Nguồn prompt: [SK01](../skills/SK01-soan-thao-cong-van/tests/prompts.md), [SK02](../skills/SK02-lap-bao-cao/tests/prompts-free.md), [SK03](../skills/SK03-tom-tat-van-ban/tests/prompts-free.md), [SK04](../skills/SK04-so-hoa-trich-xuat/tests/prompts-free.md), [SK05](../skills/SK05-kiem-tra-the-thuc/tests/prompts-free.md). Đáp án [riêng](TASK-006A/answer-key.md), [hướng dẫn](TASK-006A/run-guide.md), [sổ SK01](../skills/SK01-soan-thao-cong-van/tests/results.md).
Thứ tự: SK01 T08/T09/T11/T14 rồi SK02–05 theo bảng. Chat mới mỗi ca; dán nguyên prompt, không dán đáp án. Ghi bằng chứng, phiên bản, gói, thời gian, chấm từng tiêu chí. Không tính bị chặn là đạt. Lỗi nghiêm trọng dừng, sửa có version, thử lại. Cổng lớp: mọi ca chọn đạt, giảng viên và người mới thử bài, chuyên môn duyệt nội dung. Nếu dạy đọc ảnh/Word/PDF thật, thêm nhánh T15 tương ứng, không thay bằng bản chép; nếu không thì giới hạn lớp ở văn bản mô phỏng. Ca mâu thuẫn SK02 T10, SK03 T08, SK04 T09 và các ca khác giữ trong bộ mở rộng, bổ sung nếu bài dạy yêu cầu. Không nghiệm thu công vụ.
