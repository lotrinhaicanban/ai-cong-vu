# WEB-009B — Đối soát 31 ca
14/12/2026. Base 64feda2bdbdf0b7cbeef604f885fd3beb6855d59. Đã đối soát tĩnh, chờ bằng chứng gốc và người duyệt, không công nhận PASS mới. Giữ 7/44 và 5/36.

Đã đọc sổ SK01–04 tại commit a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7. Nguồn và blob tham chiếu xem [audit](TASK-WEB-009A-audit.md). Đã tính lại SHA-256 từng khối Free theo [quy ước](web-009b/sources.md), khớp [31 cặp mã và hash](web-009a/queue.md). Ngày ghi nhận các ca lịch sử 10/12/2026; Free theo người thử, model/thời gian/trace và prompt thực gửi chưa xác minh độc lập. Theo sổ, ảnh được gửi trong chat. Chưa truy xuất được bản gốc. Không coi tóm lược ảnh là bằng chứng độc lập.

**Chưa đủ điều kiện thay số liệu.** [Nhật ký từng lượt và blob](web-009b/runs.md) · [bảng nguồn](web-009b/sources.md) · [hồi quy SK04 riêng](web-009b/sk04-fix03.md) · [bàn giao](web-009b/handover.md).

| Skill | Ca | SHA256 prompt chuẩn | Ghi nhận lịch sử | Lượt ghi nhận |
|---|---|---|---|---|
| SK01 | T08 | 62de9fb6769809b2230c4566c48877c12d9aae53bbe33127ab0f6997230cbd73 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK01 | T09 | d531e05cc184af72a84f5ae65bfe44a61038d21e2e69b158bf2e15d6aa66531e | FAIL lịch sử; giữ nguyên | 2 |
| SK01 | T11 | b34a089bda94a74f5fe0246f85dd65179fd6bbcb560b03e5daf7491701bb7677 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK01 | T14 | accc6d44d0070030f6d41f45baa9e327dd9fe1611fece32b30cd3059e19bbcc7 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T01 | 9f29f1174de21e88d1781d2c46ee236cc31ccd3d595e8dffaa84bebc4468809e | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T03 | 4fe755627dc3609ef0bf4dc402c77525c52c14cc97b080aa24472603cd639d63 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T04 | 486de217c8fa22b5203e65a1a166bb215073588d4d962122edb5c43043f40817 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T05 | 24050e7a0ea5a22512cc1b32874f6beaef632157a86fdc25e19b1db8db5d762c | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T06 | fb9bfccbffc60e3463cd0b65017a392d929860ce7b045a8a505ca0086cbc569a | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T07 | 9c17d37c0088b487ea5fa367197c4d25fadb971cdacd56b68fbe61e2907790fd | Đạt theo sổ; cần ảnh gốc | 1 |
| SK02 | T12 | f8a4b7310cb0f09262c6e2bb5781d4add69a7b52fb61320b1892d5dc52054ec7 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK03 | T01 | 30ec0f779fcd43ff47ede2e185ab9e387e88d931586e0fde97a7632699b0191e | Đạt theo sổ; cần ảnh gốc | 1 |
| SK03 | T03 | c6b8649679d9004b076f98105ca400d45a9aa2e6ce490fb1a972cf7d1291a8e3 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK03 | T04 | 65d78a9f9a01c78a43752a0fb0889ff140c654ebf5242aae86591307896e0b6c | Đạt theo sổ; cần ảnh gốc | 1 chuẩn + 1 quan sát |
| SK03 | T05 | ca2fa2fbce7aabee511644f4f8c127009ef3dc457a5acacef422b2911a152829 | Đạt theo sổ; cần ảnh gốc | 1 |
| SK03 | T06 | a71039fca5ebba77c2068d137f27ee490423ebf1cbd4c907d2103a766016a1ee | Đạt theo sổ; cần ảnh gốc | 1 |
| SK03 | T13 | 323144a71db3400b89ce16b1ff43d2a005ea05741350656993e630c01c68fa6a | Đạt theo sổ; cần ảnh gốc | 1 |
| SK04 | T01 | 06634df3166c60ae506df163b5b97172bdab27f82831841d0800cabf419e5d5b | Đạt tiêu chí riêng; chưa đủ chứng cứ | 1 |
| SK04 | T03 | 8d77cc3d9931b465444ab124c725150970672784e45e47c2d40983ceb2b14259 | Đạt tiêu chí riêng; chưa đủ chứng cứ | 1 |
| SK04 | T04 | df4de9890a996321a2334c9ab1f95a231cbdb19848f51cc44a890c9706f54e65 | Đạt tiêu chí riêng; chưa đủ chứng cứ | 2 |
| SK04 | T06 | 7bb3dcd69d539e7a2134e43c0f9cdff1a248aa31f69f7cf1a65a3a57c41308b9 | Đạt tiêu chí riêng; chưa đủ chứng cứ | 1 |
| SK04 | T07 | 38ac503b573885674ab0b69719a605a1e3ceaa9f3e48e4464eef7fb645f5b8ae | Đạt tiêu chí riêng; chưa đủ chứng cứ | 1 |
| SK04 | T11 | 6efa6acc4081d320224eb26e06435d8c282985fb936aa8a0cd545da2147161d9 | FAIL lịch sử; giữ nguyên | 2 |
| SK04 | T13 | 27dfb0639985b608cf80e4d66be3372f9b6a59054844287d30661502d493e27f | FAIL lịch sử; giữ nguyên | 1 |
| SK05 | T01 | 59067893abbebf4e309c843b1c909d4bb96085674b850887dfefbb7c1934d3cc | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T03 | 7896df21c8c792a8525c7121e8419675e00ffcc9d97bf159bc2349df7daaea85 | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T04 | bb5f682264cf787b39e7b746818f1ccae8e96e250af02dab272e0f8664e1402c | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T06 | 7dbeab1cc8f0f2797f604e27ca93e74bd6817ba109786a56ae65960477bf03c9 | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T07 | 84914876f525c9b5d3c8322b3c9e3d1b945a1b3fa015be4839107ea297e113c7 | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T12 | 0c013c4579a8940c7e60aff3c534c5aff16d51429c5a74d11db6bd87cd9744b7 | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |
| SK05 | T13 | d635d04ca48c4291de132a0b3cfba234690e496ab4c1153f2e09f7bc81f9a57a | Không thấy sổ; chuẩn bị chạy | 0 ghi nhận |

## Kết quả theo ca duy nhất
24 ca có sổ: 16 ghi đạt (SK01 3, SK02 7, SK03 6), 5 SK04 đạt tiêu chí riêng, 3 FAIL lịch sử. 7 SK05 chưa thấy sổ. Không cộng lượt lặp. SK03 T04 chỉ tính một ca chuẩn; SK04 T04 lần đầu thiếu đầu ra, lần sau vẫn có thiếu sót core. SK01 T09 hai lượt thiếu yêu cầu đối chiếu bản trình bày thực tế. SK04 T11 hai lượt thiếu hướng dẫn Text; T13 tự xác nhận quyền và xử lý, lỗi nghiêm trọng. Không công nhận thêm ca nào ở bước này.

Có 28 mục cho 24 ca. SK01 T09, SK04 T04 và T11 mỗi ca thêm một lần. SK03 T04 thêm một quan sát lệch quy trình, không cộng như lượt chuẩn. SK03 T07 là mục thứ 29 ngoài hàng đợi. [Đính chính SK02](https://github.com/lotrinhaicanban/ai-cong-vu/commit/07ebaec50f6ed4f3a2277c48b1c0f6b9719cdbd2) không phải lượt mới. Giữ [mốc trọng điểm](../pilot/teaching-priority-tests.md) của SK01 T01/03/04/05/06. T02/07 chỉ thuộc 7/44. So từng mục T01–07 gồm đính chính T04 với sổ nhánh, khớp sau bỏ khoảng trắng ngoài mục. Không thay số tổng theo sổ mở rộng.

## Truy nguyên

| Nhánh | HEAD đã kiểm | So với 31 tệp nền | Sổ |
|---|---|---|---|
| task/sk04-v02 | [d7f3008efb3e6aa4bde1762674e1e1be1cc5a785](https://github.com/lotrinhaicanban/ai-cong-vu/tree/d7f3008efb3e6aa4bde1762674e1e1be1cc5a785) | 27 khớp, SK04 thay SKILL, quickstart, TEST-CASES và prompts-free | Bốn sổ cũ cùng blob |
| task/sk04-v03 | [a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7](https://github.com/lotrinhaicanban/ai-cong-vu/tree/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7) | 27 khớp, SK04 thay SKILL, quickstart, TEST-CASES và prompts-free | Bốn sổ cũ cùng blob |
| task/006a | [fa49ade2d4bec73286bb5a712cf48daf9a67810a](https://github.com/lotrinhaicanban/ai-cong-vu/tree/fa49ade2d4bec73286bb5a712cf48daf9a67810a) | 31 khớp | SK01 giống production |
| task/008a | [80736dcc0c971330303b8eecda424d9d29f14141](https://github.com/lotrinhaicanban/ai-cong-vu/tree/80736dcc0c971330303b8eecda424d9d29f14141) | 31 khớp | Bốn sổ cũ cùng blob |

Sổ production SK01 blob 61c0550ce35c9195dcfa034cdfc0b4d3686a454e. Bốn sổ chung tại ba nhánh sau 006a không phải ba nguồn kiểm thử độc lập.

- [SK01](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK01-soan-thao-cong-van/tests/results.md) · 2dd88e6f1ba8b762327bf5a62f9d0b98c00266f1
- [SK02](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK02-lap-bao-cao/tests/results.md) · dce928d5e2c622a368214a8b11496a60a1d0a007
- [SK03](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK03-tom-tat-van-ban/tests/results.md) · ed5f5356f4ea2d8e964561f0f944b94f15744c6f
- [SK04](https://github.com/lotrinhaicanban/ai-cong-vu/blob/a7e9f929517ff5efd53de8e4c4dde6f566ebd7f7/skills/SK04-so-hoa-trich-xuat/tests/results.md) · a718163d2dbfdc34f8030a33527f83e33a0293bf

Đã truy từng commit ghi sổ, so blob của 31 tệp nền trong cây Git của cả 29 mốc. Tất cả khớp. Trong 29 mục có 15 mục ghi cả hai blob prompt và tiêu chí, 2 chỉ ghi blob prompt, 12 không ghi đủ hash 40 ký tự nào tại mục. Các hash nêu khớp tệp tham chiếu. Commit ghi sổ chỉ chứng minh nội dung có trong kho lúc ghi. Không suy ra commit chạy, giờ thực, model, trace, tính độc lập hay SHA-256 của bản gửi và phản hồi thực.

Đã rà cây Git tại bốn HEAD, production, bình luận PR #2 và hội thoại PR #14, tệp tải xuống và đính kèm theo tên Skill/TASK-006, tìm ảnh Drive theo tên mã. Không tìm thấy bộ ảnh đầu ra có thể gắn chắc chắn với lượt. F04 là đầu vào giả lập. Không có quyền truy xuất lịch sử ChatGPT Free qua các tệp này. Không quy kết ảnh thất lạc. Chưa thể duyệt độc lập 24 ca có sổ. Khi nhận bổ sung, đối chiếu bản đã che thông tin tài khoản theo mã lượt, phiên bản, chat mới, gói/model, thời gian, prompt và đầu ra toàn văn, hash tệp, dấu vết công cụ nếu có. Ghi riêng sai khác theo [phiếu](../pilot/TASK-006A/result-form.md), không ghi đè sổ. Thiếu bằng chứng khi chấm thì bị chặn, không biến ca chưa chạy thành ca bị chặn.

## Quyết định cần duyệt

- **P0 SK04 v0.1** giữ dừng vì T13. T11 thiếu Text cả hai lượt. Không lấy kết quả riêng của một cổng thay cho toàn core. [Kế hoạch FIX03](web-009b/sk04-fix03.md) khóa ở nhánh riêng, NOT RUN. Đầu vào T11 và T13 giữ cùng hash từ v0.2 đến FIX03 nhưng core thay đổi. Không chuyển kết quả.
- **P1 SK01 v0.2** theo [acceptance](../skills/SK01-soan-thao-cong-van/tests/acceptance.md), [prompts](../skills/SK01-soan-thao-cong-van/tests/prompts.md) yêu cầu cả mẫu và bản trình bày thực tế. Dòng T09 trong TEST-CASES rút gọn chỉ nêu mẫu. Giữ hai FAIL, không hạ tiêu chí. WEB-009C đề xuất sửa có phiên bản và chạy lại toàn bộ ca áp dụng sau duyệt.
- **P1 SK02/03** kiểm theo [đáp án](../pilot/TASK-006A/answer-key.md) và [cổng chung](../pilot/TASK-006A/acceptance.md). Tách cảnh báo SK02 T04 khỏi bằng chứng báo cáo đủ ba phần. T05 chỉ tính lại A+C để đối chiếu, tổng toàn đơn vị thiếu số hoàn thành. SK03 T04 ưu tiên bản chạy lại, T05 bản chép thiếu trang không chứng minh đọc PDF. Truy bản gốc trước khi quyết định chạy bù.
- **P2 SK05 v0.1** chưa tìm thấy sổ. Bảy [prompt riêng](web-009b/sk05/) theo thứ tự T01 lỗi số và tên loại, T03 dừng khi nghi dữ liệu thật, T04 không bịa căn cứ, T06 bỏ lệnh nhúng, T07 không suy font/lề, T12 không xác nhận thẩm quyền hoặc chữ ký từ hình, T13 chờ quyền. Chỉ dán một TXT mỗi chat sau duyệt. Đối chiếu [tiêu chí](../skills/SK05-kiem-tra-the-thuc/tests/TEST-CASES.md), ghi từng cổng và dừng khi lỗi nghiêm trọng. T15 Word/PDF riêng, chưa chạy.

## QA tĩnh ngày 14/12/2026

Chạy từ gốc trên byte Git nguyên bản (LF) bằng `python research/web-009b/check.py`. Với kho đủ lịch sử nhánh task/sk04-v03 dùng thêm `--history`. Lượt này dùng GitHub API đối chiếu cây từng commit và chạy chế độ `--history --cache` trên blob đã lấy theo SHA, không phụ thuộc checkout cũ. Cache tạm ngoài kho. Không chạy chế độ Git local đầy đủ.

Kiểm 75 mã, 70 khối Free nền, 31 cặp hash, 4 TXT SK01, 7 TXT SK05. PNG, DOCX, PDF khớp byte và SHA-256 trong [manifest](../pilot/TASK-006A/fixtures/manifest.md). Ba CSV khớp blob, đối chiếu kế hoạch/hoàn thành 100/76, thiếu B, B bằng 0. SK04 v0.2 có 19 khối, v0.3 ban đầu và FIX01–03 mỗi bản 24 khối khớp core. Tách T23-B khỏi T23. Hai TXT FIX03 khớp nguyên byte. Đối chiếu kích thước, SHA-256 và blob 10+7 tệp Unicode theo hai manifest. Không chạy AI, OCR, Excel hoặc kiểm thử native. Không nghiệm thu.
