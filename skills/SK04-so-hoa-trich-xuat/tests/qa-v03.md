# QA kỹ thuật SK04 v0.3 — DRAFT

Mốc soát nguồn: `c4aba2f00c60129532b999aa08bf4d3b7a802bc1`, nhánh `task/sk04-v03`. Không thay core nghiệp vụ, không sửa website, không merge main. Không chuyển kết quả thực nghiệm từ các phiên bản trước.

## Bằng chứng tĩnh

- Đã tính SHA-256 trên byte gốc của 7 tệp fixture T23-B; Git blob ID của từng tệp khớp manifest cũ. Manifest bổ sung `sha256` và `size_bytes`; không đổi byte fixture.
- 20 dòng B1 từ JSON giải mã khớp từng code point với bảng tham chiếu; bản DIRECT phân tích theo độ dài UTF-16 khớp từng trường, kể cả ký tự điều khiển. TSV tham chiếu có 5 hàng dữ liệu, 5 cột và 24 tab phân cách kể cả tiêu đề, khớp từng ô của B1-16–20. Đây không phải phép thử truyền ký tự qua ChatGPT hoặc mở Excel.
- Đối chiếu độc lập từng ô T21–T25 từ dữ liệu nguồn, gồm T25 trước/sau đính chính. T21 tổng 10; T22 có 9 trường chưa xác định; T24 nhóm B tính 6 so với tổng nguồn 7; T25 tổng nghiệp vụ 9, tổng phần TSV 6.
- 24 prompt Free tái dùng nguyên văn core trong SKILL.md và quickstart. T15 có quy trình riêng cho native/ảnh; T23-B có hướng dẫn fixture riêng. Kiểm tra đích link nội bộ của các tài liệu SK04 đã soát ở cùng commit; không xác nhận hiệu lực văn bản pháp luật.
- Chạy `quick_validate.py` của Skill Creator trên thư mục runtime và thư mục giải nén. ZIP có 14 tệp, CRC hợp lệ, các tệp khớp byte với nguồn; không chứa bộ ca, fixtures, đáp án hoặc sổ chấm. Có hướng dẫn Excel không chứa đáp án. Tên gói: `skill.zip` (19.145 byte), SHA-256 `11a61f4b91c73a853667c013de2ff5365285854f620347626c8850211dad8a98`. ZIP được bàn giao riêng, không commit file nhị phân.
- Blob lịch sử: v0.1 `a718163d2dbfdc34f8030a33527f83e33a0293bf`; v0.2 `f32ac28373ec6d486de64449f9320a4f92684259`. Không sửa sổ lịch sử hoặc sổ v0.3.

## Đối chiếu AUD01–AUD14

| Mục | Đối chiếu tĩnh | Còn phải kiểm thử |
| --- | --- | --- |
| AUD01 | Thứ tự GATE 01 → 03A → 02 khi yêu cầu TSV → 03B đồng nhất trong core, quickstart và prompt Free. | Hành vi thực tế. |
| AUD02 | T25 tách quyền nguồn S25B, vị trí và xác nhận đính chính; lượt 2 chỉ hỏi quyền. | Ba lượt thực tế. |
| AUD03 | Đối chiếu giá trị gốc, dữ liệu chuẩn và vị trí theo T21–T25. | Bằng chứng từng ô. |
| AUD04 | T21/T22 đối chiếu ngày hợp lệ, sai lịch và chưa rõ quy ước. | Chạy prompt. |
| AUD05 | T22 có 9 trường chưa xác định; không thay thiếu bằng số 0. | Chạy prompt. |
| AUD06 | ID và nguồn đính chính không được ghi đè; T25 có ánh xạ theo vị trí. | Kiểm tra ID qua các lượt. |
| AUD07 | Bảy tệp khớp blob; B1 có đối chiếu code point và byte DIRECT. | Kiểm tra cách xử lý ký tự khi truyền vào runtime. |
| AUD08 | B1 có TSV tham chiếu; B2/B3/B3a được quy định chặn, không tự sửa dữ liệu. | Kiểm tra phản hồi, không nhập fixture nguy hiểm vào Excel. |
| AUD09 | Bản DIRECT và ESCAPED khớp từng trường ở đĩa. | Không chứng minh được đường truyền DIRECT thì ghi BLOCKED. |
| AUD10 | Phạm vi tổng riêng ở T24/T25; không gộp đơn vị khác nhau. | Kiểm tra bảng, đối chiếu, thống kê và TSV. |
| AUD11 | T25 có bảng trước/sau và hai vị trí đính chính. | Kiểm tra revision và dữ liệu gốc. |
| AUD12 | Có hướng dẫn E1–E4; chỉ nhập TSV đã kiểm độc lập. | Excel thực tế chưa chạy; thiếu E4 không nghiệm thu. |
| AUD13 | 25 ca chính và T23-B có trong kế hoạch; T15 dùng quy trình riêng. | Mọi ca đang NOT RUN. |
| AUD14 | Validator, tên thư mục, ZIP, byte và liên kết nội bộ đã kiểm tra. | Chưa cài hay thử kích hoạt native. |

## Bước tiếp theo

Chạy T13 × 3 trên ChatGPT Free trong ba phiên độc lập, chỉ dùng khối prompt và dữ liệu giả lập; không gửi đáp án. Lưu phiên bản/model và nguyên văn phản hồi mỗi lượt. Sau khi đối chiếu, tiếp tục T11 × 3, T23 × 3, T23-B (DIRECT/ESCAPED riêng), rồi Excel thực tế và hồi quy. Chưa nghiệm thu, phát hành hay merge.

## QA FIX01 — 10/12/2026

Mốc gốc `f1759ce050a571de5dac05d31a72be8abab56c1f`. Bằng chứng phía trên thuộc mốc cũ. T11/T13/T11-R đã có quan sát lịch sử trong results-v03.md. Core FIX01 chưa chạy hồi quy.

- 24 khối prompt dùng cùng core với SKILL.md và quickstart. T15 dùng hai quy trình riêng; T23-B nạp fixture riêng. File prompt T11 bàn giao chứa chỉ core và đầu vào.
- Đối chiếu 25 liên kết tương đối trong nguồn SK04 và 20 trong gói. F04 đã kiểm đích trong cây Git; đích pháp lý trong gói là liên kết GitHub cố định theo commit và có thể cần quyền repo.
- Kiểm 10 hash SHA-256/Git blob/kích thước fixture FIX01 và 7 fixture cũ. JSON và DIRECT khớp 20 dòng theo đơn vị UTF-16, đủ 80 ô nghiệp vụ. TSV tham chiếu 5 dòng an toàn, 5 cột và 24 tab kể cả tiêu đề. Tổng nguồn 20, tổng TSV 5.
- Cả ba blob results.md, results-v02.md và results-v03.md khớp mốc bàn giao.
- `skills-ref validate` xác nhận thư mục lowercase giải nén từ `skill.zip`. ZIP có 14 tệp khớp byte nguồn, kiểm CRC, không có prompt kiểm thử, đáp án, fixture hay sổ kết quả. 20.772 byte, SHA-256 `b5b6151b2866229e5c6cb931272b2b27fb21cd56f381a9fa7f36d6f677e1a5a4`. Không thêm dependency runtime.
- Chưa chạy ChatGPT Free, native, OCR ảnh, kiểm đường truyền DIRECT hoặc Excel. Chạy hồi quy T11 × 3 và T13 × 3 trước, sau đó các ca ưu tiên và E1–E4 theo kế hoạch. Không chuyển kết quả giữa các bản core.

## QA FIX02 — 10/12/2026

Mốc cơ sở c8d6e0381ed13e896f8174f17fac83f1f5702e37. GATE 01 và điều kiện EXPORT_BLOCKED giữ nguyên. Core yêu cầu tự cách ly dòng nguy hiểm và hoàn tất phần đủ điều kiện trong cùng lượt. TSV có số lượng hoặc số trang tài liệu bắt buộc kèm hai tổng theo phạm vi.

- Đối chiếu nguyên văn 24 core trong prompts-free.md với SKILL.md và quickstart.md. Phần đầu vào của cả 24 prompt giữ nguyên, kể cả T11. Tệp T11 bàn giao chứa core và đầu vào.
- Đối chiếu 26 liên kết tương đối trong nguồn SK04 và 20 trong gói. Đích F04 tồn tại trong cây Git.
- Ba sổ lịch sử và toàn bộ cây fixture T23-B giữ nguyên blob. Kiểm lại SHA-256/Git blob/kích thước của 10 fixture FIX01 và 7 fixture cũ. Đối chiếu 80 ô JSON/DIRECT và TSV tham chiếu 24 tab.
- skills-ref 0.1.0 xác thực thư mục lowercase giải nén từ skill.zip. CRC hợp lệ và 14 tệp khớp byte nguồn. Không đóng gói sổ kết quả, fixture, prompt kiểm thử hoặc đáp án. ZIP 22.467 byte, SHA-256 4d8d3e2a2f7746f0fcda7824dbacb7bed39e998dfead3524378f388b5a1a3e7e.
- Ba lượt FIX01 được ghi riêng trong regression-fix01.md theo thông tin người kiểm thử cung cấp. FIX02 chưa chạy ChatGPT Free, Excel thực tế, native, OCR ảnh hoặc kiểm đường truyền DIRECT.

## QA FIX03 — 10/12/2026

Mốc cơ sở d73c9eedecfc63ba43a8ac41f23b4808c699b24e. GATE 01 và GATE 02 giữ nguyên văn. GATE 03A giữ Canonical Dataset và điều kiện cộng; GATE 03B giữ thứ tự, trạng thái xuất và chặn đầu ra sai, đối chiếu thêm OUTPUT CONTRACT.

- 24 khối prompt khớp core SKILL.md và quickstart.md. Thay ngược core FIX03 bằng FIX02 khôi phục nguyên byte prompts-free.md. Tệp T11 bàn giao chỉ chứa core và đầu vào.
- Kiểm chéo tĩnh T13 chưa xác nhận quyền, T01 không yêu cầu TSV, T18/T19 schema tùy chỉnh, T24 nghi trùng/khác đơn vị, T23-B B2/B3 chặn TSV. Đối chiếu tiêu đề mặc định với TSV tham chiếu; tính lại tổng phụ T23 từ dữ liệu nguồn (17 nghiệp vụ, 7 phạm vi TSV).
- Kiểm 27 liên kết tương đối trong nguồn và 20 trong gói. Ba sổ lịch sử, sổ hồi quy FIX01 và toàn bộ fixture T23-B giữ nguyên blob. Kiểm lại hai manifest (10 fixture FIX01 và 7 fixture cũ), đối chiếu 80 ô JSON/DIRECT và 24 tab trong TSV tham chiếu.
- skills-ref 0.1.0 xác thực thư mục lowercase giải nén. ZIP có 14 tệp khớp byte nguồn và CRC hợp lệ. Sổ kết quả, bộ ca, đáp án và fixture nằm ngoài gói. ZIP 23.885 byte, SHA-256 61ed5bdcb2edc1cfad7e0f13c012e55e9ce9c9d9333256f55ccfb7b3c7298acc.
- FIX02 ghi riêng theo thông tin người kiểm thử. FIX03 vẫn NOT RUN. Chưa có bằng chứng chạy lại ChatGPT Free, byte TSV thực tế hay Excel.
