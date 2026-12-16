# WEB-014A — Nghiên cứu nhu cầu, nguồn và khả năng
16/12/2026 · Bản nghiên cứu, chưa thẩm định pháp lý/chuyên môn.

## Nguồn nội bộ
[Roadmap](../ROADMAP.md), [giáo trình](../curriculum/README.md), [danh mục](../website/app/ung-dung/catalog.ts), [hướng dẫn UD10–30](../website/app/ung-dung/guides.ts), [WEB-012B](TASK-WEB-012B-handover.md), [Hybrid 013J](TASK-WEB-013J-architecture.md), [khung pháp lý](TASK-002-legal-framework.md), [readiness](TASK-WEB-014-readiness.md), [CORE V1](../skills/README.md). Nguồn ghim tại FIX02.
Quan sát nhu cầu từ tình huống học viên và thiết kế thư viện: thiếu workflow sau họp, lịch và kế hoạch, kiểm chứng căn cứ, kiểm kê bàn giao, giao tiếp nội bộ. Không có khảo sát định lượng thực tế về tần suất; điểm lựa chọn là giả thuyết thiết kế.

## Danh mục nguồn chính thức
Ngày tra cứu tất cả: 16/12/2026. Chỉ diễn giải, không sao chép biểu mẫu/code; điều khoản pháp lý dùng để nghiên cứu cổng duyệt, không hard-code vào prototype.
| ID | Nguồn | Phạm vi và đã thấy | Giới hạn / việc còn làm |
|---|---|---|---|
| L01 | [NĐ 30/2020/NĐ-CP](https://vanban.chinhphu.vn/?docid=199378&pageid=27160) | Trang metadata Chính phủ, ngày ban hành 05/03/2020; văn thư, liên quan SK01/SK05/SK09 và mẫu biên bản | Chưa đối soát đầy đủ sửa đổi/hiệu lực từng điều, phụ lục và quy chế cơ quan. Dùng tham chiếu, không kết luận thể thức. |
| L02 | [Luật Lưu trữ 33/2024/QH15, bản Công báo](https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/170517/VanBanGoc_33-2024-qh15.pdf#page=1) | Điều 1 phạm vi quản lý tài liệu/nghiệp vụ lưu trữ; [Điều 15](https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/170517/VanBanGoc_33-2024-qh15.pdf#page=9) thời hạn lưu trữ, [Điều 33](https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/170517/VanBanGoc_33-2024-qh15.pdf#page=19) tài liệu số, [Điều 64](https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/170517/VanBanGoc_33-2024-qh15.pdf#page=36) hiệu lực ban đầu 01/07/2025 | Chưa kiểm trạng thái sửa đổi đến ngày tra cứu, không tự phân loại thời hạn lưu, không tự quyết định thu nộp/hủy. SK09 chỉ kiểm danh mục giả lập. |
| L03 | [TT 06/2025/TT-BNV, bản ký](https://vbpl.vn/FileData/TW/Lists/vbpq/Attachments/177678/VanBanGoc_06_2025_TT-BNV_656882.pdf#page=1) | Điều 1–2: phạm vi chi tiết một số điều Luật Lưu trữ và đối tượng áp dụng | Chưa kiểm toàn văn/hiệu lực và thủ tục cụ thể. Không biến thành điều kiện pháp lý tự động. |
| L04 | [TASK-002](TASK-002-legal-framework.md) | Danh mục nền AI, dữ liệu cá nhân, bí mật nhà nước | Kế thừa quy tắc an toàn nội bộ nghiêm hơn, không coi metadata cũ là hiệu lực hiện hành. |
| L05 | [CSDL VBPL](https://vbpl.vn/) và [Cổng văn bản Chính phủ](https://vanban.chinhphu.vn/) | Điểm bắt đầu tra cứu SK08 | Người phụ trách mở văn bản gốc/đối chiếu đúng ngày, điều khoản, phạm vi, sửa đổi; nếu không kiểm được, UNKNOWN. |
| P01 | [ChatGPT Free FAQ](https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq), [upload](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) | Chat miễn phí và một số công cụ/tải tệp, giới hạn có thể đổi | Text paste là baseline; không giả định Web/Office/OCR luôn sẵn, không phụ thuộc hạn mức tệp. |
| P02 | [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Tài liệu nêu nhóm workspace đủ điều kiện, quyền và cài đặt khác theo sản phẩm | Không suy native có trên Free. |
| P03 | [Claude Skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | Tài liệu nêu Skill ở các gói, yêu cầu code execution | Chưa xác minh tài khoản, native NOT RUN; prompt tự chứa dự phòng. |
| P04 | [Gemini Gems](https://support.google.com/gemini/answer/15146780?hl=en), [file limits](https://support.google.com/gemini/answer/14903178?hl=en-ci) | Tài liệu nêu chuyển Gems sang Skills từ tháng 11/2026 trên tài khoản cá nhân; hạn mức tệp biến động | Không phụ thuộc Gems; chưa xác minh thời điểm chuyển của tài khoản, native NOT RUN. |
| P05 | [Agent Skills specification](https://agentskills.io/specification) | Metadata name/description, thư mục, tài nguyên tự chọn | WEB-014A là thiết kế, chưa tạo ZIP native hoặc tuyên bố validator đạt cho Skill mới. |

## Công cụ mã nguồn mở / ngoại tuyến
| Công cụ | Nguồn/giấy phép | Quyết định |
|---|---|---|
| Python stdlib | [license](https://docs.python.org/3/license.html) PSF v2; [hashlib](https://docs.python.org/3/library/hashlib.html), [datetime](https://docs.python.org/3/library/datetime.html) | Dùng ngay trong nguyên mẫu, không thêm dependency; hashlib, datetime, json, re, unittest. Hash không xác minh thẩm quyền hoặc chữ ký. |
| python-docx | [repo](https://github.com/python-openxml/python-docx), [MIT](https://github.com/python-openxml/python-docx/blob/master/LICENSE) | Ứng viên WEB-015; tạo DOCX từ dữ liệu đã kiểm, không chứng minh bố cục. Không thêm/copy code ở A. |
| openpyxl | [docs, MIT/Expat](https://openpyxl.readthedocs.io/en/stable/) | Ứng viên WEB-015; tránh XML không tin cậy, công thức injection, macro; docs lưu ý XML attacks. Không thêm dependency. |
| Engine hiện có | development/quality/hybrid và các engine SK02/SK03/SK05 | Tái sử dụng hợp đồng và nguyên tắc, không gọi gold fixture trong runtime; yêu cầu audit giấy phép/phụ thuộc trước mở rộng. |

Không có công cụ nào tự xác định quyền sử dụng, bí mật, căn cứ pháp lý hay thẩm quyền. Không điều khiển UI AI tự động, không API, không cài extensions. Chỉ dữ liệu giả lập; không chuyển hồ sơ thật lên mạng. Cần người chuyên môn duyệt nguồn, mẫu và quy trình trước phát hành.
