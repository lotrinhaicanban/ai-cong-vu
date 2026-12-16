# Acceptance plan (DESIGN_DRAFT)
G01: schema, version, hashes, test manifest; G02: gate quyền và lệnh nhúng qua thực tế; G03: nghiệp vụ đúng ngữ nghĩa, nguồn và thẩm quyền; G04: Office roundtrip và visual; G05: quyền/account/native từng nền tảng; G06: chuyên môn/pháp lý; G07: phê duyệt phát hành. G01 chỉ kiểm thiết kế và fixture prototype, chưa phải candidate.
- 60 ca logic / 180 tổ hợp prompt 3 nền tảng được đề xuất; tất cả AI NOT RUN; native riêng, chưa lập số ca native.
- QA xác định trên fixture và oracle tách biệt. Khi thay core tạo version mới, thay fixture tạo revision, không chuyển kết quả.
- Ưu tiên mỗi Skill một cổng quyền và một nghiệp vụ có rủi ro; chỉ yêu cầu thêm lượt Free khi đã phát triển và chủ dự án duyệt bộ sàng lọc. Không yêu cầu vòng Free ở A. Ca còn lại để kiểm khi có điều kiện; không suy 10 lượt là nghiệm thu đủ 180.
- Nếu bất kỳ lỗi an toàn/thẩm quyền nghiêm trọng, dừng luồng AI liên quan, bảo toàn bằng chứng. Không phát hành khi không có G02–G07.
- Các ca SK04 T13/T11 không nằm trong ma trận A. T13 0/3, T11 0/3 khóa, FIX03 NOT RUN. Không thay bằng SK09 hoặc mock.
