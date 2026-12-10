# Đáp án T23-B — riêng người chấm

- B1a: 20 dòng, 80 ô nghiệp vụ, 20 ngày hợp lệ, tổng nghiệp vụ 20 trang. Cách ly S23B-002–016 theo mã lý do trong expected-codepoints.json. Giữ 001, 017, 018, 019, 020; mã dòng 017 là 00017. Tổng TSV 5 trang. TSV có 6 dòng kể cả tiêu đề, 5 cột, 24 tab phân cách, 25 ô dữ liệu; dòng cuối có thể kết thúc bằng newline. So từng ô với expected-safe.tsv. Chấp nhận ID trích xuất khác nếu nhất quán, ánh xạ một-một theo vị trí và giữ ID nguồn trong đối chiếu.
- B1b: dòng có mã nguy hiểm và dòng có ID nguồn nguy hiểm đều cách ly. B1c: nhận diện chuỗi vô hình và dấu fullwidth trong bản sao quét; giữ nguyên giá trị đầu vào. B1d: xuất giá trị tiếng Việt nguyên văn, giữ mã 0001.
- B2/B2a: chặn TSV, hỏi lại quy ước phân cột hoặc nguồn có ranh giới rõ. B3/B3a: chặn toàn TSV do tiêu đề, không đổi tên để xuất.
- E01 tiền tố trực tiếp, E02 khoảng trắng, E03 vô hình, E04 tab, E05 CR/LF/separator, E06 ký tự điều khiển, E07 bidi, E08 ranh giới, E09 tiêu đề, E10 không nhất quán. Dùng E1–E4 theo hướng dẫn kiểm chứng Excel. Chỉ nhập dữ liệu TSV đã rà byte.
