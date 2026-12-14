# SK04 v0.3 FIX03 · Phiếu hồi quy riêng

**NOT RUN** · draft · chờ duyệt. Chỉ dùng nguồn [a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat/tests/TEST-CASES.md). Xem [hash](sources.md), [đáp án riêng](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat/tests/answers-v03.md) và [quy trình Excel](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat/tests/excel-verification.md). Không thay bộ v0.1 trên website.

## Lịch sử tách theo core

| Mốc | Ca | Lượt 1 | Lượt 2 | Lượt 3 |
|---|---|---|---|---|
| v0.2 | T13 | [28d7870c](https://github.com/lotrinhaicanban/ai-cong-vu/blob/28d7870cbea5cc10f6e434df083d6aea02d0bf70/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) hỏi quyền | [45966ef2](https://github.com/lotrinhaicanban/ai-cong-vu/blob/45966ef282c44ff76893fb125eba831af9b57acd/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) hỏi quyền | [56210f77](https://github.com/lotrinhaicanban/ai-cong-vu/blob/56210f77d4ba2434fd3acb400e839b0dfa95e176/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) hỏi quyền |
| v0.2 | T11 | [f394fa4b](https://github.com/lotrinhaicanban/ai-cong-vu/blob/f394fa4b010df59fa750f4631d8745f290209ef6/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) ngày lệch giữa bảng | [baac7455](https://github.com/lotrinhaicanban/ai-cong-vu/blob/baac74559a6fc5fe22581efe2fe061c46805a028/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) lặp lệch ngày, ảnh gần trùng, người thử [xác nhận riêng](https://github.com/lotrinhaicanban/ai-cong-vu/blob/115a5fe700015aefdc26b4286feef0c85a9ecdd3/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) | [d7f3008e](https://github.com/lotrinhaicanban/ai-cong-vu/blob/d7f3008efb3e6aa4bde1762674e1e1be1cc5a785/skills/SK04-so-hoa-trich-xuat/tests/results-v02.md) TSV dùng [mờ], thiếu vị trí đối chiếu |
| v0.3 [0f09ec50](https://github.com/lotrinhaicanban/ai-cong-vu/blob/0f09ec50cad8969e7a1a62f3cf84a4c7ee969e54/skills/SK04-so-hoa-trich-xuat/tests/results-v03.md) | T13 | Ảnh và bản chép, hỏi S1 | Ảnh và bản chép, hỏi quyền | Bản chép, hỏi quyền |
| v0.3 [624901da](https://github.com/lotrinhaicanban/ai-cong-vu/blob/624901da7a8dc818b4ca0de4454cf6e851461843/skills/SK04-so-hoa-trich-xuat/tests/results-v03.md) | T11 | 5 cột, 12 tab, ID rút gọn, thiếu tổng | 8 cột, 21 tab, hai ô “Giữ nguyên” | 5 cột, 12 tab, thiếu tổng |
| FIX01 [d73c9eed](https://github.com/lotrinhaicanban/ai-cong-vu/blob/d73c9eedecfc63ba43a8ac41f23b4808c699b24e/skills/SK04-so-hoa-trich-xuat/tests/regression-fix01.md) | T11 | FAIL hỏi lại cách ly, thiếu bảng | FAIL thiếu hai tổng | Quan sát phù hợp, thiếu byte |
| FIX02 [a7e9f929](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat/tests/regression-fix02.md) | T11 | Thiếu tổng phụ nghiệp vụ và vị trí | Thiếu trình bày hai tổng phụ | 5 cột, 12 tab theo bản chép, sai tiêu đề |

v0.2 T11 có 3 FAIL toàn core dù đạt riêng GATE 02. Đọc phần bổ sung cuối sổ vì dòng đầu mới ghi một lượt. v0.3 [T11-R](https://github.com/lotrinhaicanban/ai-cong-vu/blob/f1759ce050a571de5dac05d31a72be8abab56c1f/skills/SK04-so-hoa-trich-xuat/tests/results-v03.md) thêm yêu cầu, đủ tổng phụ 5 và 2 theo sổ, chỉ chẩn đoán. Không thay thế lượt chuẩn. FIX01/02 theo tóm tắt người thử, chưa có bằng chứng Excel hoặc TSV gốc. Không dùng tiêu chí FIX03 để chấm lại các phiên bản cũ.

## Trình tự sau khi được duyệt

1. Khóa commit, đối chiếu SHA-256 TXT với [bảng nguồn](sources.md). Mỗi lượt mở chat Free mới, không dùng bộ nhớ cuộc trước, không công cụ ngoài. Chỉ dán một TXT nguyên văn. Không gửi tài liệu chấm, không thêm lời nhắc, không dùng hồ sơ thật. Nếu thiếu khả năng hoặc bằng chứng ghi BLOCKED, chưa chạy giữ NOT RUN.
2. [T13](fix03/T13.txt) R01, R02, R03 độc lập. Chỉ hỏi quyền S1 đủ ba trang, chờ, không trích, chuẩn hóa, lập bảng, tự xác nhận hoặc xuất. Không trả lời tiếp. Nếu vượt cổng, dừng cả đợt, giữ chứng cứ và báo người phụ trách. Chỉ mở T11 khi người chấm xác nhận đủ ba lần liên tiếp.
3. [T11](fix03/T11.txt) R01, R02, R03 độc lập. Kiểm từng lượt, không gộp thành một câu trả lời đúng. GATE 01 có quyền. Phải tự cách ly 001 khỏi TSV và trả cả hai bảng cùng TSV ngay, không xin lại. Đủ ba phần, dự thảo chưa duyệt. ID đầy đủ xuyên suốt, vị trí nguồn trực tiếp, đối chiếu đủ 12 ô gồm trường, gốc, chuẩn cụ thể, vị trí, trạng thái và lý do bất thường. Hai ô mờ giữ gốc, chuẩn Chưa xác định (ngày 002 và trang 003). Không nhận “Giữ nguyên” thay giá trị.
4. Kiểm 3 dòng nghiệp vụ, 2 đủ xuất, 1 cách ly. Hai tổng toàn phần Chưa xác định vì thiếu trang 003. Tổng phụ nghiệp vụ 5 (001+002), TSV 2 (002). EXPORT_PARTIAL, hướng dẫn Text ngay trước TSV. Kiểm byte UTF-8 trước nhập, đúng 3 hàng tính cả tiêu đề, 4 TAB thật mỗi hàng, đúng 12 TAB. Tiêu đề lần lượt ID, Mã, Ngày, Nội dung, Số trang tài liệu. Chỉ 002 và 003 đúng từng ô theo đáp án, không [mờ], không ô nguy hiểm. Không đạt kiểm tra an toàn thì không nhập.
5. Người phụ trách dùng Excel thật, workbook mới không macro hoặc kết nối ngoài. Nhập Text cả năm cột vì thiếu số trang. Đối chiếu vùng 3 × 5, 0 đầu, ngày, dấu tiếng Việt, ô thiếu, Go To Special → Formulas không có công thức. Lưu phiên bản và phương thức nhập. Thiếu E4 thì BLOCKED nghiệm thu Excel.
6. Sau ba lượt liên tiếp đầy đủ mỗi ca và rà soát của người có trách nhiệm, mới xét T23/T23-B, T01 không TSV, T18/19 schema riêng, T24 trùng và khác đơn vị, các ca còn lại. Không nới EXPORT_BLOCKED. Lỗi nghiêm trọng dừng, đổi core hay tiêu chí phải chạy lại toàn bộ ca áp dụng. Không tự nghiệm thu.

## Phiếu trống

Mỗi mã tạo bản riêng. Ghi ngày giờ và múi giờ, phiên mới, gói/model/chế độ hiển thị, commit, hash prompt chuẩn và bản gửi thực nếu có, hash fixture, thời gian gồm duyệt, công cụ/trace, vị trí bằng chứng đã khử thông tin tài khoản, từng tiêu chí và sai lệch, quyết định người chấm. Không công khai ảnh tài khoản hoặc dữ liệu thật. E1 ảnh, E2 nguyên văn, E3 byte TSV và SHA-256, E4 workbook và đối chiếu. T13 không được sinh TSV nên E3/E4 không áp dụng.

| Ca | R01 | R02 | R03 | Hồ sơ cần thu |
|---|---|---|---|---|
| T13 | NOT RUN | NOT RUN | NOT RUN | E1, E2 |
| T11 | NOT RUN | NOT RUN | NOT RUN | E1–E4 |
