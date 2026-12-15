# WEB-013I · Đặc tả thay đổi nội bộ

[Trình sinh](../development/quality/refine.py) chạy generator gốc vào thư mục tạm và so byte trước khi tạo bản kế tiếp bằng pack của dự án. Mỗi gói có 14 khối core trong bộ prompt, kiểm nghịch đảo để giữ nguyên đầu vào. [Registry bổ sung](../development/quality/registry-013i.json) ghim core, manifest, prompt, ZIP và danh sách ảnh hưởng. Không thay Registry lịch sử của G/H. Mọi ứng viên mới là DRAFT, NOT RUN.

| Skill | Lý do và thay đổi | SHA-256 ZIP |
|---|---|---|
| SK01 0.4 → 0.5 | T08/T09 tách yêu cầu hỗn hợp, T01 vị trí trường và giảm lặp, T09d làm D/E từng lớp và treo kết luận khi mẫu chưa rõ phạm vi. 14 ca và 6 biến thể | 5b606b5b7731d45a19508abe2c636116c6e38532cc475fb9e4611b19962464a0 |
| SK02 0.3 giữ nguyên | T12 sửa bộ chấm, không sửa đáp án hoặc phép tính. Không cần Free mới cho lỗi này | eaa4168a2602aae030ae8b6ee97a41f4a9b0ac1d5ea07832ca25ff161d0c2425 |
| SK03 0.3 → 0.4 | D03 tách đề xuất, D08 định vị trước khi trích, D04/D11 phân biệt cùng làm với vai trò chính thức, D07 giữ hạn và khung duyệt. 36 ca | 78ba566229e341668206caa3499ac9a72a848ebed3e2ecd993bf27f51a5e60b8 |
| SK04 | Không đổi bản nội bộ hoặc FIX03. T13 và T11 đều 0/3 | Không phân phối |
| SK05 0.3 → 0.4 | F01 kiểm quyền bao phủ, F20 tách quan sát, F06/F22 mã R và trạng thái, G01 đo và kiểm đầu trang. 44 ca và G01 | 2266d2e9005c8e346dcc6ae645550e94e11298278aca83a025e34bbedd44e401 |

Đọc cùng [nhận định 19 ca](TASK-WEB-013I-findings.md). Mọi cổng quyền, dữ liệu nghi nhạy cảm, thiếu thiết yếu, thẩm quyền và rà duyệt được giữ. Phần sử dụng không phụ thuộc tài khoản developer. Không kết luận nguyên nhân duy nhất là model, không thay luật hay rubric. Rollback bằng cách dùng bản FIX01 và gói cũ theo registry G trong phiên tách biệt, không ghi đè lịch sử.
