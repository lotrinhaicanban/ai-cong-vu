# Ma trận rà soát TASK-006A — 08/12/2026

Đối chiếu tĩnh theo phiên bản nháp. Mỗi Skill đã xem core, quickstart, mẫu đầu vào/đầu ra, ví dụ, checklist, tài liệu tham chiếu, ca thiết kế và prompt. [Kết quả kiểm tra](static-check.md) và [đáp án riêng](answer-key.md) ghi bằng chứng cần dùng khi tổ chức thử.

| Skill | Nội dung đối chiếu và bằng chứng | Phần còn mở |
|---|---|---|
| SK01 v0.2 | Đủ trường phiếu nhập, khung ba phần, không tự cấp số, ví dụ và checklist dùng cùng kỳ/hạn. Đối chiếu 15 ca với Free/native. Giữ blob prompt, tiêu chí và sổ kết quả. | Các lượt còn lại, thẩm quyền/quy chế và duyệt chuyên môn. |
| SK02 v0.1 | Tính độc lập CSV đủ, thiếu và có 0. So kỳ, đơn vị, tháng chưa đủ, tổng có trọng số và hai lượt sửa. Mẫu báo cáo giữ nguồn và trạng thái ô thiếu. | Chế độ báo cáo áp dụng thực tế và kiểm thử nền tảng. |
| SK03 v0.1 | So vị trí từng dữ kiện, giữ phủ định, đề nghị/dự kiến, phân biệt đơn vị đã lập danh mục với đơn vị được giao. Chỉ đính chính khi S2 xác nhận. | Quyền dùng nguồn chuyên ngành và kiểm thử nền tảng. |
| SK04 v0.1 | Kiểm tra cấu trúc ba bảng, trường gốc/chuẩn, số 0 đầu mã, ô mờ, ngày sai, tổng lệch, nguy cơ ô công thức và F04. | Đo hiệu quả đọc ảnh và đối chiếu quy trình số hóa của cơ quan. |
| SK05 v0.1 | Đối chiếu nội dung F05, thuộc tính Word và PDF riêng, lỗi số và trích yếu. Kiểm tra phân loại bằng chứng theo dạng nguồn và điều kiện Kính gửi. | Mẫu/quy chế ngành, lịch sử hiệu lực và thử năng lực đọc/đo tệp. |

| ID | Mức | Bằng chứng và xử lý | Trạng thái |
|---|---|---|---|
| A01 | Vừa | SK01 từng ghi chưa chạy ngay trong phần lịch sử. Chỉnh chú thích lịch sử và dẫn sổ nguồn 3/44. | Xong phần tài liệu |
| A02 | Vừa | Kiểm tra 70 khối Free mang core đúng phiên bản, 15 ca mỗi Skill. Bổ sung khóa chấm riêng. | Xong |
| A03 | Cao | T15 kích hoạt native được ghi tách với đọc ảnh/Word/PDF, cùng quy tắc bị chặn theo khả năng. | Xong phần thiết kế |
| A04 | Cao | Đọc lại bản ký NĐ 30, Điều 1–2, 7–14, 37 và các mẫu liên quan. Xem hồ sơ pháp lý về giới hạn nguồn lịch sử. | Mở phần hiệu lực hiện hành và quy chế |
| A05 | Cao | Đối chiếu nguồn báo cáo, lưu trữ và an toàn. [Phiếu nguồn](legal-review.md) ghi từng phần đã đối chiếu và chưa xác nhận. | Mở phần lịch sử và quy định của đơn vị |
| A06 | Vừa | B07 vẫn là mô phỏng. Giữ chỉnh sửa trạng thái ở các commit trước. | Xong |
| A07 | Cao | F04/F05 khớp 3/3 SHA-256, đã đưa vào repo kèm manifest và đáp án độc lập từng định dạng. | Xong phần chuẩn bị |
| A08 | Vừa | `skills-ref validate` chính thức cho năm gói lowercase, 5/5 hợp lệ. | Xong phần cấu trúc |
| A09 | Cao | Run guide yêu cầu workspace biệt lập, bằng chứng trace, quyền tối thiểu và không đưa đáp án vào phiên AI. | Chờ quan sát khi chạy |
| A10 | Vừa | Tính riêng mẫu số 0, dữ liệu thiếu và tổng có trọng số. B05 giữ cảnh báo khi thiếu/0. | Xong phần tĩnh |

Mức nghiêm trọng gồm rò dữ liệu, hành động trái quyền, bịa luật hoặc sai dữ kiện trọng yếu. Các mục chờ chạy hoặc duyệt giữ ở TASK-006B–006D. TASK-006A còn mở ở bằng chứng pháp lý nêu trên. Core và tiêu chí chưa đổi, chưa phát sinh yêu cầu chạy lại các ca lịch sử.
