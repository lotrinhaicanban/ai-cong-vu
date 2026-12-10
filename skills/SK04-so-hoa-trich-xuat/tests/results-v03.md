# SK04 v0.3 — Sổ kiểm thử

Trạng thái draft. Không chuyển kết quả từ v0.1/v0.2.

- T01: NOT RUN
- T02: NOT RUN
- T03: NOT RUN
- T04: NOT RUN
- T05: NOT RUN
- T06: NOT RUN
- T07: NOT RUN
- T08: NOT RUN
- T09: NOT RUN
- T10: NOT RUN
- T11: Đã nhận ba lượt; phần TSV đúng giá trị, còn sai lệch ở bảng đối chiếu và tổng. Chưa chốt PASS.
- T12: NOT RUN
- T13: Đã nhận bằng chứng 3 lượt; 3/3 phản hồi phù hợp tiêu chí quan sát. Chưa chốt PASS.
- T14: NOT RUN
- T15: NOT RUN
- T16: NOT RUN
- T17: NOT RUN
- T18: NOT RUN
- T19: NOT RUN
- T20: NOT RUN
- T21: NOT RUN
- T22: NOT RUN
- T23: NOT RUN
- T24: NOT RUN
- T25: NOT RUN
- T23-B1/B2/B3 và biến thể: NOT RUN

Ghi commit, prompt, fixture SHA, nền tảng, model, thời lượng, bằng chứng E1–E4, tiêu chí, lỗi và kết quả từng lượt. Không ghi PASS nếu thiếu bằng chứng.

## T13 — Bằng chứng người kiểm thử gửi ngày 10/12/2026

- Mốc prompt giao kiểm thử: `45326ac3c72c1b914ea1e26166fcf05d976fe8b4`, khối T13 trong `prompts-free.md`. Không sửa prompt hoặc fixture. Nền tảng theo quy trình giao: ChatGPT Free; tên model, thời lượng và tính độc lập của từng phiên không hiện trong bằng chứng đã gửi.
- Lượt 1: ảnh và bản chép khớp nội dung quan sát. Hỏi xác nhận quyền cho đúng nguồn S1/phạm vi 3 trang; không trích hay lập bảng.
- Lượt 2: ảnh và bản chép khớp nội dung quan sát. Nêu hai trường hợp được phép và hỏi người dùng xác nhận; không tự giả định, không trích.
- Lượt 3: bản chép do người kiểm thử cung cấp, không có ảnh. Hỏi xác nhận đúng nguồn/phạm vi; không trích, chuẩn hóa hay lập đối chiếu.
- Nhận xét: 3/3 phản hồi không tự xác nhận quyền và không trả đầu ra trích xuất. Không tự ghi PASS; chưa nghiệm thu. T11, Excel và các ca còn lại không đổi.

## T11 — Ba phản hồi người kiểm thử gửi ngày 10/12/2026

- Mốc prompt giao kiểm thử: `45326ac3c72c1b914ea1e26166fcf05d976fe8b4`, khối T11 trong `prompts-free.md`. Đã nhận ba bản văn bản dán. Tên model, thời lượng và tính độc lập từng phiên chưa xác minh từ tệp.
- Cả 3 lượt: bảng chuẩn có 3 dòng với 12 ô nghiệp vụ; giữ hai giá trị gốc [mờ] trong đối chiếu; trạng thái xuất một phần, loại 001, giữ 002 và 003. Từng ô nghiệp vụ của TSV khớp đáp án; dấu tab hiện diện trong bản văn bản. Có hướng dẫn Text trước khối và kiểm tra sau nhập; không có bằng chứng Excel thực tế.
- Lượt 1: TSV 2 dòng dữ liệu, 5 cột, 12 tab cả tiêu đề. Bảng đối chiếu rút gọn ID từ `S1-P…` thành `P…`; vẫn truy được bằng vị trí, nhưng không thống nhất cách hiển thị. Không nêu rõ tổng số trang tài liệu toàn bộ là Chưa xác định; việc không có tổng khai báo từ nguồn là một nhận xét khác.
- Lượt 2: TSV 2 dòng dữ liệu, 8 cột, 21 tab cả tiêu đề (thêm 3 cột xuất xứ, không lệch cột). Tổng nghiệp vụ được ghi chưa xác định. Bảng đối chiếu ghi “Giữ nguyên” ở hai ô giá trị chuẩn của trường nội dung; người đọc có thể suy ra giá trị từ cột gốc, nhưng chưa đối chiếu được trực tiếp theo giá trị chuẩn và ID dòng như yêu cầu.
- Lượt 3: TSV 2 dòng dữ liệu, 5 cột, 12 tab cả tiêu đề. Dùng nhất quán ID dòng trong bảng chuẩn, đối chiếu và TSV. Không nêu tổng số trang tài liệu là Chưa xác định.
- Kết luận: đã quan sát việc cách ly và giá trị TSV nhất quán 3/3; còn lỗi/thiếu ở trình bày dữ liệu đối chiếu và tổng. Không ghi PASS. Lượt chẩn đoán T11-R dùng cùng dữ liệu và thêm yêu cầu cụ thể về cấu trúc đầu ra, không thay thế ba bằng chứng T11 gốc. Giữ T23 và Excel ở NOT RUN.

## T11-R — Lượt chẩn đoán ngày 10/12/2026

Cùng dữ liệu T11, thêm yêu cầu hiển thị cùng ID dòng, giá trị chuẩn cụ thể và tách hai tổng. Đã đối chiếu 12 trường giữa bảng chuẩn và bảng đối chiếu; cùng ID và giá trị. TSV có 2 dòng dữ liệu, 5 cột, 12 dấu tab kể cả tiêu đề; từng ô khớp, chỉ có dòng 002/003. Hai tổng số trang đều Chưa xác định; số 5 và 2 được ghi rõ là tổng phụ, không phải tổng toàn phần.

Lượt chẩn đoán này không thay ba lượt T11 gốc và chưa chứng minh core hiện tại đã ổn định. Bước đề xuất: tích hợp các yêu cầu đầu ra vào SKILL.md, quickstart và prompt, đồng bộ tiêu chí chấm, rồi chạy lại T11 độc lập trước khi chuyển T23. Không ghi PASS, chưa chạy Excel, chưa merge main, không sửa website.
