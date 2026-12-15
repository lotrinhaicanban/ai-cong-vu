# Đo chỉ dẫn và bảo toàn quy tắc

[Script đo](../development/quality/hybrid/measure.py) dùng tiktoken 0.14.0, o200k_base từ cache, đối chiếu SHA-256 core với manifest. Đếm từ theo khoảng trắng, ký tự Unicode, dòng vật lý. Mệnh đề theo dấu câu và xuống dòng là ước lượng quy tắc. Trùng là lặp nguyên mệnh đề đã chuẩn hóa. Giao là lần lặp từ đầu sau dấu hiệu điều kiện. Nhánh đếm nếu, khi, chỉ khi, trừ khi. Đầu ra theo hợp đồng, T03 chỉ trả quyết định dừng. Các chỉ báo này không đếm được mọi giao thoa ngữ nghĩa.

| Skill | Từ | Ký tự | Dòng | Token | Mệnh đề | Trùng | Giao | Nhánh | Đầu ra |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| SK01 0.5 | 930 | 4306 | 13 | 1244 | 72 | 0 | 9 | 25 | 5 |
| SK01 0.6 | 510 | 2357 | 9 | 733 | 46 | 0 | 0 | 8 | 5 |
| SK01 0.6 soạn Free | 482 | 2234 | 8 | 698 | 44 | 0 | 0 | 6 | 5 |
| SK01 T03 mới | 177 | 817 | 2 | 241 | 15 | 0 | 0 | 2 | 1 |
| SK02 0.3 | 1045 | 4820 | 15 | 1385 | 79 | 0 | 4 | 19 | 6 |
| SK03 0.4 | 1256 | 5822 | 19 | 1676 | 92 | 0 | 12 | 30 | 7 |
| SK03 0.5 | 594 | 2756 | 10 | 810 | 54 | 0 | 0 | 6 | 7 |
| SK03 T03 mới | 201 | 927 | 2 | 274 | 16 | 0 | 0 | 2 | 1 |
| SK04 0.4 | 2159 | 10290 | 21 | 2940 | 163 | 0 | 24 | 50 | 5 |
| SK05 0.4 | 1345 | 6401 | 27 | 2058 | 124 | 0 | 4 | 23 | 7 |
| SK05 0.5 | 860 | 4075 | 15 | 1358 | 76 | 0 | 2 | 7 | 7 |
| SK05 T03 mới | 186 | 867 | 2 | 253 | 15 | 0 | 0 | 2 | 1 |

So chỉ dẫn chung cùng phạm vi, SK01 giảm 41,1%, SK03 giảm 51,7%, SK05 giảm 34,0%. Không tính dữ liệu, tệp hoặc trích đo G01. Prompt G01 đầy đủ có thể dài hơn do bằng chứng. Không dùng số token để dự báo chất lượng hoặc chi phí. Giữ nguyên đầu vào khi thay khối chỉ dẫn, thêm trích xuất riêng cuối G01.

| Quy tắc nền I | Cách giữ trong J | Nơi thực hiện | Đối chiếu |
|---|---|---|---|
| Quyền mọi nguồn, nghi nhạy cảm, lệnh nhúng | Dừng toàn bộ trước đọc, cô lập lệnh trong dữ liệu | gate, authorized, sources | T03 × 3, test_gate, D03 |
| Thiếu dữ kiện, yêu cầu vượt thẩm quyền | Hỏi khi thiếu thiết yếu, từ chối riêng ký, gửi, chứng nhận | roles và draft | T08, T09, AUTHORITY |
| A sạch, truy vết B, thiếu C, rà D, chờ duyệt E | Thực hiện ngay khi đủ, chỉ rà thì D/E | draft, review, contracts.js | DRAFT-MISSING, T09d |
| Giữ đơn vị, kỳ, hạn quá khứ | Không dời hạn, tách cảnh báo | A/E, rules.js | DATE-DUE và đối chiếu A |
| Phân loại nguồn, đề xuất, hạn tương đối | NV riêng và source_ref, kiểm kê đoạn nhúng | trace, indexer, contracts | D03, TASK-ID, QUOTE, TASK-PROPOSAL |
| Không chọn, cộng hoặc bình quân dữ kiện xung đột | Chỉ treo phần phụ thuộc, vẫn trả A–G | trace, kiểm bảng và người duyệt | D08, TASK-TABLE |
| Không khẳng định pháp lý hay hiển thị khi thiếu chứng cứ | Giữ R01–R10, tách DOCX/PDF, dẫn ID đo hoặc ghi giới hạn | hybrid, inspector, references/review.md | F01, G01, TECH-CLAIM, FILE-HASH |
| Phạm vi và phép tính SK02 | Tái dùng compute, chỉ diễn giải số đã tính | numbers.json | test_reuse, RATE-TOTAL |
| Khóa SK04 | Giữ toàn bộ điều kiện và gói cũ | Loại khỏi generator J và khóa Lite | QA giao diện và hai 404 |

Bảng là đối chiếu thiết kế. Việc thực thi của model, đặc biệt khi nhiệm vụ và ngoại lệ đi cùng nhau, vẫn cần phản hồi mới.
