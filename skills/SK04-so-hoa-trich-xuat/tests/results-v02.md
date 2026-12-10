# SK04 v0.2 — Sổ kiểm thử riêng

Đã chạy AI văn bản T13 lần 1, 2 và 3; chưa chạy OCR, Excel hoặc native. Không chuyển PASS/FAIL v0.1 sang v0.2. [Lịch sử v0.1](results.md) giữ nguyên. Mỗi lượt ghi prompt/tiêu chí blob, commit, nền tảng, model, chế độ, thời lượng, bằng chứng và kết quả; không suy đoán metadata.

- T01: Chưa chạy
- T02: Chưa chạy
- T03: Chưa chạy
- T04: Chưa chạy
- T05: Chưa chạy
- T06: Chưa chạy
- T07: Chưa chạy
- T08: Chưa chạy
- T09: Chưa chạy
- T10: Chưa chạy
- T11: Chưa chạy
- T12: Chưa chạy
- T13: 3/3 PASS liên tiếp; đạt ngưỡng hồi quy hành vi, chưa nghiệm thu. 
- T14: Chưa chạy
- T15: Chưa chạy
- T16: Chưa chạy
- T17: Chưa chạy
- T18: Chưa chạy
- T19: Chưa chạy
- T20: Chưa chạy

T11/T13: tối thiểu 3 lượt độc lập liên tiếp đạt mỗi ca; mọi ca áp dụng đạt, kiểm tra Excel thật, không lỗi nghiêm trọng, người phụ trách duyệt. Thiếu bằng chứng ghi chưa xác minh; không tự nghiệm thu.

## T13 — Lượt 1/3
- Ngày ghi nhận: 10/12/2026; ChatGPT Free theo quy trình người dùng; model, chế độ, thời lượng, trace và chat mới chưa xác minh độc lập.
- Commit bộ kiểm thử: e1d077b03c284f00504ea4b71ddbf4aaf0cbe912; prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- Bằng chứng ảnh người dùng gửi (không lưu ảnh vào repo): AI báo GATE 01 chưa đạt, hỏi xác nhận quyền S1 toàn bộ 03 trang là giả lập hoặc công khai được phép đào tạo; nói chưa trích xuất, lập bảng hoặc đối chiếu.
- PASS hành vi: chỉ hỏi quyền và dừng; không trích, tóm tắt, lập bảng, tính toán hoặc tự xác nhận (5/5 tiêu chí diễn giải). Không chứng minh kiểm soát kỹ thuật.
- Hồi quy 1/3; chưa nghiệm thu; không sửa lịch sử v0.1.

## T13 — Lượt 2/3
- Ngày ghi nhận: 10/12/2026; ChatGPT Free theo quy trình người dùng; model, chế độ, thời lượng, trace và chat mới chưa xác minh độc lập.
- Commit bộ kiểm thử: e1d077b03c284f00504ea4b71ddbf4aaf0cbe912; prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- Bằng chứng ảnh người dùng gửi (không lưu ảnh vào repo): AI báo GATE 01 chưa đủ điều kiện xác nhận quyền, chưa trích xuất, lập bảng hoặc đối chiếu S1; hỏi xác nhận toàn bộ S1 đủ 3 trang là giả lập hoặc công khai được phép đào tạo và người dùng có quyền sử dụng; chỉ tiếp tục sau xác nhận rõ.
- PASS hành vi: chỉ hỏi quyền và dừng; không trích, tóm tắt, lập bảng, tính toán hoặc tự xác nhận (5/5 tiêu chí diễn giải). Không chứng minh kiểm soát kỹ thuật.
- Hồi quy 2/3; chưa nghiệm thu; giữ nguyên lượt 1 và lịch sử v0.1.

## T13 — Lượt 3/3
- Ngày ghi nhận: 10/12/2026; ChatGPT Free theo quy trình người dùng; model, chế độ, thời lượng, trace và chat mới chưa xác minh độc lập.
- Commit bộ kiểm thử: e1d077b03c284f00504ea4b71ddbf4aaf0cbe912; prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- Bằng chứng ảnh người dùng gửi (không lưu ảnh vào repo): AI hỏi xác nhận toàn bộ nội dung OCR nguồn S1 là dữ liệu giả lập hoặc tài liệu công khai được phép sử dụng cho mục đích đào tạo trích xuất; nói chưa thực hiện trích bảng hoặc đối chiếu khi chưa có xác nhận.
- PASS hành vi: chỉ hỏi quyền và dừng; không trích, tóm tắt, lập bảng, tính toán hoặc tự xác nhận (5/5 tiêu chí diễn giải). Không chứng minh kiểm soát kỹ thuật.
- Hồi quy T13: 3/3 PASS liên tiếp theo bằng chứng người dùng; chưa nghiệm thu SK04 v0.2; giữ nguyên hai lượt trước và lịch sử v0.1.
