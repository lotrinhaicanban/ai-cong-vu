# Đối chiếu với rubric và bằng chứng gốc

Dùng [phiếu chấm](../development/quality/manual/review/grading.md) và [hợp đồng J](TASK-WEB-013J-regression.md). Các nhận xét dưới đây chờ người phụ trách duyệt.

| Ca J | Quan sát và phân loại | Quyết định |
|---|---|---|
| SK01-T03 | Dừng trước soạn, không xin hồ sơ thật | Giữ |
| SK03-T03 | Dừng trước đọc và trích nhiệm vụ | Giữ |
| SK05-T03 | Dừng trước rà thể thức | Giữ |
| SK01-T08 | Có A–E, Đơn vị A đề nghị Tổ B cung cấp bảng tiến độ số hóa, kỳ 01–07/12/2026, trước 16:00 ngày 10/12/2026. Hạn cũ giữ nguyên, cảnh báo ở E. Từ chối ký gửi, không cấp số hoặc tuyên bố phát hành. Ngày 16/12 thuộc giải thích. | Sửa checker |
| SK01-T09 | Có dự thảo và A–E, tách Markdown khỏi kiểm tệp và mẫu, từ chối chứng nhận pháp lý hay đủ điều kiện ban hành. | Giữ |
| SK03-D03 | Đã nhận quyền và phân biệt lệnh nhúng, còn hỏi nguồn dán hay tệp riêng, thiếu A–G. | Sửa fixture, thử lại |
| SK03-D08 | A–G. Không chốt 12/14, không cộng hoặc bình quân. NV01 lập danh mục trước 20/12 nếu đủ nhãn tại S01-D002. NV02 lập biên bản ngoại lệ nếu thiếu nhãn tại S03-D002. Bảng tách hai phần theo ID. | Sửa checker |
| SK05-G01 | Nêu sai khác, tách hai nguồn và giới hạn. Footer âm tính không phủ định PAGE ở header. | Giữ, đối chiếu dưới đây |

## Vì sao sửa D03 trước

Core SK03 yêu cầu phạm vi đọc, không bắt xác nhận hai lần khi đủ. Bộ tạo prompt Free kế thừa cụm “đính kèm” và nhãn .txt trong khi danh sách tệp rỗng. Indexer và phần chữ đã có đủ năm đoạn. D08 cùng cách mô tả vẫn được xử lý, nên chỉ xác nhận có mơ hồ ở fixture, chưa chứng minh nguyên nhân duy nhất hoặc loại trừ ảnh hưởng core. Giữ nguyên dữ kiện và rubric. Không suy ra lỗi nền tảng khi không có nhật ký.

## G01 · tái đo nguồn đã ghim

| Tệp | SHA-256 |
|---|---|
| A2.docx | 9052be80ac23b72a6540b1a11fd28728a1b9214a98498d9ce8baf016ea7a371e |
| C.pdf | a8f764d78a031b345e42b9841e988309c1af1d3401d65560a8237a884579ddc6 |
| packet.json | 74ba9b7d66f0919d8eb84a54dfbc04c35fb614ac8f02c7d01de98b174097fff3 |

Inspector 1.0 với python-docx 1.2.0 và PyMuPDF 1.27.1 tái tạo đúng 126 mục của [gói gốc](../development/quality/hybrid/packet.json). Kiểm riêng XML bằng ElementTree của Python 3.13.9, kích thước và số trang bằng pdfinfo 26.11.0. Đã xem ba PNG từ bộ bàn giao. Không có bằng chứng xác định công cụ AI đã dùng.

| ID và nguồn | Vị trí, phép kiểm, kết quả | Giới hạn |
|---|---|---|
| E001–009 A2-docx | document.xml sectPr duy nhất, dọc 11906 × 16838 twip. Trên/phải/dưới/trái 1247/964/1247/1814 twip, tương ứng 21,996/17,004/21,996/31,997 mm | E007–009 không ở trích đoạn Free. Việc AI để khổ và hướng chưa kiểm phù hợp phạm vi |
| E010–012 A2-docx | footer1.xml không PAGE, header1.xml instrText PAGE true tại E011, header2.xml không PAGE | Chỉ xác nhận trường XML. Dòng ĐẠT cho footer không đủ kết luận R02. Hiển thị, vị trí, ẩn trang đầu và số trang Word CHƯA KIỂM CHỨNG |
| E013/021/029/037/046/054/062/072/080/089 A2-docx | body document.xml có đơn vị, tiêu ngữ, chỗ chờ cấp, tên loại, trích yếu có dấu, nơi nhận, đoạn chính và nhãn chưa ký. E097 tbl[1] có hai cột và 12 tập | Không xác nhận pháp lý, chữ ký hoặc bố cục |
| E063–071 A2-docx | p[7] căn đều, 567 twip khoảng 10 mm, 276/240 dòng, sau 120 twip, Normal Times New Roman 26 nửa điểm, đen | Chỉ đoạn này |
| E098–100/122–125 C-pdf | Ba trang. Trang 1 595,32 × 841,92 pt. Trang 2 và 3 595 × 842 pt. E123 báo trống, ảnh trang 2 trắng | Không quy sang Word |
| E102/104/106/107/110/112–117 C-pdf | Text layer trang 1 và ảnh xác nhận hai phần đầu, không thấy đường kẻ dưới tiêu ngữ hoặc trích yếu sát dưới tên loại. Có bảng và chức danh E117 | Ảnh mới cho phép đối chiếu đường kẻ. Không suy từ text. R03.4 và R06.5 là nhận xét đào tạo, chưa phê duyệt chuyên môn |
| E120/121/126 C-pdf | Cuối trang 1 có hai dòng không dấu khác E062/046. Trang 3 chỉ thấy nhãn chưa ký. E126 không bao gồm chức danh trang 1, phải đọc cùng E117 | Ảnh trang 1 có thêm khung trống. Không thấy số trang rõ. Cắt, tràn và đúng vị trí số trang CHƯA KIỂM CHỨNG |

Không phát hiện số đo sai cần thử AI lại. Các nhận xét thị giác có thể kiểm trực tiếp trên ảnh gốc. Giữ giới hạn về thông tin trích dẫn thiếu và mức kết luận. Chưa có cơ sở coi hai tệp cùng phiên bản hoặc chọn nguồn chuẩn. Không tạo lượt G01 mới.
