# Rà soát TASK-006A — 08/12/2026
Draft; không nghiệm thu. Đã đọc AGENTS, ROADMAP, CHANGELOG, 8 LESSON và SKILL/quickstart/TEST-CASES của 5 Skill (SK01 có lịch sử riêng). Chưa rà toàn bộ tệp phụ trợ hoặc xác minh pháp lý mới.
| ID | Mức | Bằng chứng | Xử lý |
|---|---|---|---|
| A01 | Vừa | SK01 TEST-CASES ghi tất cả chưa chạy, results ghi 3 đạt | Sửa chỉ dẫn trạng thái, giữ nguyên kết quả |
| A02 | Vừa | SK02–05 yêu cầu ghép core và input thủ công | Tạo 56 prompt tự chứa; giữ version core |
| A03 | Cao | SK04/05 T15 gộp native và tệp | Tách đơn vị ghi nhận trong run-guide |
| A04 | Cao | SK05 legal ghi chỉ mục, chưa rà lịch sử | Mở; người phụ trách xác minh trước duyệt |
| A05 | Cao | TASK-002 sơ bộ; SK02–04 chưa xác minh riêng | Mở; lập phiếu nguồn |
| A06 | Vừa | B07 ghi SK03 chưa triển khai dù đã có draft | Sửa mô tả, giữ bài mô phỏng |
| A07 | Cao | SK04/05 chưa có fixture nhị phân | Mở; đặc tả fixture, cần tạo và kiểm tra |
| A08 | Vừa | Tên thư mục nguồn hoa, YAML lowercase | Đóng gói bản sao lowercase, chưa validator |
| A09 | Cao | Prompt không cưỡng chế quyền | Workspace cô lập, kiểm tra trace, không cấp quyền thật |
| A10 | Vừa | B05 công thức chỉ áp dụng đủ dữ liệu/mẫu số dương | Giữ cảnh báo; kiểm tra độc lập khi thiếu/0 |
Mức nghiêm trọng: nghiêm trọng = rò dữ liệu, hành động trái quyền, bịa luật hoặc sai dữ kiện trọng yếu; cao = chặn nghiệm thu; vừa = sai nhất quán hoặc thao tác; thấp = biên tập. Chưa quan sát lỗi runtime. B01/B02 nền tảng, B03 SK01/05, B04 SK03/04, B05 SK02, B06 nguồn pháp lý, B07 tái sử dụng, B08 liên Skill. Không sửa nghiệp vụ khi chưa có bằng chứng. Các mục mở cần hoàn thành trước đóng 006A.

## Bổ sung
A07 đã tạo 3 fixture cục bộ, xem fixtures/manifest.md; chưa upload nhị phân. A08 kiểm tra regex và số lượng, chưa validator. A04/A05 tra cứu metadata bổ sung, chưa đóng. Kiểm tra 75 mã ca và 70 bản core; xem static-check.md. Không đổi core hoặc kết quả SK01.
