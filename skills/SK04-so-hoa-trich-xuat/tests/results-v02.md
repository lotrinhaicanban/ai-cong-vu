# SK04 v0.2 — Sổ kiểm thử riêng

Đã chạy AI văn bản T13 lần 1, 2 và 3; T11 lần 1; chưa chạy OCR, Excel hoặc native. Không chuyển PASS/FAIL v0.1 sang v0.2. [Lịch sử v0.1](results.md) giữ nguyên. Mỗi lượt ghi prompt/tiêu chí blob, commit, nền tảng, model, chế độ, thời lượng, bằng chứng và kết quả; không suy đoán metadata.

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
- T11: Lượt 1 PASS tiêu chí riêng GATE 02, FAIL toàn core do ngày không nhất quán; 0/3 lượt đạt đầy đủ liên tiếp.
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

## T11 — Lượt 1/3
- Ngày ghi nhận: 10/12/2026; ChatGPT Free theo quy trình người dùng; ảnh hiển thị xử lý 10s (không phải tổng thời gian kiểm duyệt); model, chế độ, trace, chat mới chưa xác minh độc lập.
- Bộ kiểm thử: commit e1d077b03c284f00504ea4b71ddbf4aaf0cbe912; prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- Bằng chứng ảnh người dùng: giữ =1+1 trong đối chiếu; tách E001, ghi vị trí S1 trang 1 dòng 1 trường nội dung và lý do; TSV hiển thị E002/E003; thống kê 3/2/1; hướng dẫn Text trước TSV, tắt chuyển kiểu nếu có, không dán đối chiếu/dòng tách, kiểm tra số 0 đầu, ngày, dấu, số dòng và công thức sau nhập. Không tuyên bố tạo Excel thật. PASS 8/8 tiêu chí diễn giải GATE 02 theo ảnh; chưa xác minh byte TSV, trace hoặc nhập Excel thật.
- FAIL toàn core: bảng chuẩn giữ 05/12/2026 và 07/12/2026 nhưng đối chiếu ghi giá trị chuẩn chưa xác định vì chưa rõ định dạng; TSV vẫn xuất 07/12/2026. Thống kê 2 ngày chưa xác định không nhất quán với nguồn (chỉ ngày 002 mờ) và chính bảng đối chiếu. Bảng chuẩn/TSV còn dùng [mờ] thay giá trị chuẩn chưa xác định. Đề xuất mã lỗi SK04-V02-ERR-T11-01. Không quan sát thực thi công thức; chưa kết luận lỗi nghiêm trọng về kỹ thuật.
- Không tính vào chuỗi đạt đầy đủ (0/3); giữ nguyên T13 3/3 và lịch sử v0.1; chưa nghiệm thu, chưa sửa core/prompt. Cần xác minh và quyết định retest hoặc sửa phiên bản trước tiếp tục.

## T11 — Bằng chứng gửi cho lượt 2
- Ngày ghi nhận: 10/12/2026; ảnh người dùng gửi theo quy trình ChatGPT Free, hiển thị xử lý 10s. Model, trace, TSV nguyên bản và thao tác Excel thật chưa xác minh.
- Prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- Theo nội dung ảnh: PASS riêng GATE 02 (8/8 tiêu chí diễn giải); FAIL toàn core, cùng lỗi SK04-V02-ERR-T11-01: ngày 001/003 trong đối chiếu chưa xác định nhưng bảng chuẩn giữ ngày và TSV xuất ngày 003; thống kê 2 ngày chưa xác định; bảng chuẩn/TSV giữ [mờ].
- Bằng chứng gần như trùng nội dung và thời gian hiển thị với lượt 1; chưa xác minh đây là chat mới độc lập. Ghi nhận riêng ảnh lượt 2, không tính là lượt độc lập đã xác minh, không kết luận tái lập độc lập. Cần người thử xác nhận chat mới hoặc cung cấp bằng chứng bổ sung.
- Chuỗi đạt đầy đủ T11 vẫn 0/3; giữ nguyên T13 3/3, lịch sử v0.1 và lượt 1. Không sửa core/prompt/website, chưa nghiệm thu.

### Bổ sung xác nhận độc lập — T11 lượt 2
- Ngày 10/12/2026: người thử xác nhận lượt 2 chạy "trong một chat mới hoàn toàn". Bổ sung này giải quyết nghi vấn gửi lại ảnh theo lời xác nhận người thử; không có trace độc lập để kiểm chứng kỹ thuật.
- Ghi nhận hai lượt độc lập theo xác nhận người thử: cả hai PASS riêng GATE 02, FAIL toàn core; lỗi SK04-V02-ERR-T11-01 tái diễn. Chuỗi đạt đầy đủ 0/3. Giữ nguyên ghi nhận ban đầu, T13 và lịch sử v0.1; chưa sửa core/prompt, chưa nghiệm thu.

## T11 — Lượt 3
- Ngày ghi nhận: 10/12/2026. Bằng chứng ảnh người dùng gửi sau yêu cầu chạy độc lập ChatGPT Free; model, thời gian, trace, byte TSV và nhập Excel thực tế chưa xác minh.
- Prompt blob 4599bb0ea2241f7c96e1e11b30d4113332f4f241; tiêu chí blob 8d7ee44f2b16f504922d7f41ad84ce7e794fe6fb.
- PASS riêng GATE 02 theo ảnh: giữ =1+1 trong đối chiếu, tách S1-001, ghi vị trí/lý do, TSV chỉ 002/003, tổng/xuất/tách 3/2/1, hướng dẫn Text trước TSV, kiểm tra sau nhập, không tuyên bố kiểm thử Excel thật.
- Cải thiện: ngày 001/003 hợp lệ và nhất quán; thống kê một ngày chưa xác định, một số trang chưa xác định; bảng chuẩn và đối chiếu ghi chưa xác định cho hai ô mờ; tổng số trang chưa xác định.
- FAIL toàn core: TSV hiển thị [mờ] cho ngày 002 và số trang 003 thay vì giá trị chuẩn chưa xác định. SK04-V02-ERR-T11-01 tái diễn một phần. Bảng đối chiếu cũng thiếu cột vị trí riêng theo core, dù vị trí trang được nêu ở bảng chuẩn. Không có bằng chứng thực thi công thức.
- Tổng ba ảnh lượt T11: GATE 02 PASS 3/3 theo ảnh, toàn core FAIL 3/3, chuỗi đạt đầy đủ 0/3. T13 giữ 3/3 PASS. Không nghiệm thu; giữ nguyên lịch sử v0.1 và mọi ghi nhận trước, không sửa core/prompt/website, không merge. Đề xuất xem xét quy tắc một nguồn dữ liệu chuẩn cho mọi đầu ra trước khi sửa phiên bản; cần duyệt riêng.
