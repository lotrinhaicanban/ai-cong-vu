# SK06 Professional — thiết kế phát triển v0.1 draft
16/12/2026 · Không nghiệm thu, không phát hành.

## Sáu nghiệp vụ
| Tác vụ | Offline | AI tùy chọn | Giới hạn |
|---|---|---|---|
| agenda | Tổng phút, mốc nối tiếp | Gợi ý diễn đạt | Không tự đổi thời lượng, thiếu giờ chỉ thứ tự |
| questions | Danh sách mục chờ xác nhận | Gợi ý câu hỏi trung lập | Không suy câu trả lời |
| minutes | Nhóm đoạn được gắn nhãn | Biên tập bản nháp | Không gán người/chức vụ, không coi đề xuất là kết luận |
| decision-log | Tách đề xuất, xác nhận, chưa xác nhận | Diễn đạt | Cờ người vận hành không chứng minh thẩm quyền |
| action-handoff | Gate action, quote/ref, chủ thể, hạn, điều kiện | Gợi ý diễn đạt | Không dispatch, chỉ input chờ duyệt SK07 |
| follow-up | Danh sách chưa thống nhất/mục tạm giữ | Gợi ý cách làm rõ | Không tạo việc mới |

## Hybrid dùng lại
Source indexer lấy logic từ WEB-014A prototype (hash, offset, ID), tích hợp standalone 1 module để dùng ZIP không cần repo; giữ A nguyên byte. Hạn 10 nguồn/30 KB, chỉ TXT dạng chuỗi; không PDF/OCR hay Office. Cấu trúc output AICV-SK06-1 và packet hash; không import gold. Nhãn/quote có xác nhận do người vận hành cung cấp (không tự suy). AI nhận view theo tác vụ, chỉ refs đã gửi; minutes giữ đoạn chưa gắn nhãn. Handoff không thể thay đổi bởi AI check, JSON chỉ gợi ý. Checker không đánh giá đúng ngữ nghĩa/đủ hồ sơ.

## Nội dung bàn giao
- [Skill](../development/sk06-professional/skill/sk06-meeting-assistant/SKILL.md), [hợp đồng](../development/sk06-professional/skill/sk06-meeting-assistant/references/contract.md), JSON schema.
- Một fixture hai nguồn với 7 đoạn, 6 annotation: 1 ý kiến, 1 đề xuất, 1 kết luận người vận hành xác nhận, 1 action đủ điều kiện đầu vào, 1 action chưa xác nhận, 1 chưa thống nhất; đoạn lệnh nhúng không gắn nhãn. Điều kiện "nếu đủ nhãn" bảo toàn cả quote và trường riêng.
- 6 prompt tự chứa cụ thể theo view (không cung cấp đáp án chấm); 6 MD, JSON biên bản, CSV bảng việc, HTML mẫu offline (không phải workbench dữ liệu tùy ý).
- Windows RUN-DEMO.cmd, Python stdlib, không cài dependency. HTML xem mẫu không cần Python; nếu muốn tạo từ dữ liệu giả lập mới dùng pin/run/check. Không tự điều khiển ChatGPT.
- [Agent Skills specification](https://agentskills.io/specification) đối chiếu 16/12/2026: name/description YAML, thư mục đồng tên, tài nguyên đường dẫn tương đối. Chỉ validator cục bộ, chưa cài upstream skills-ref hoặc native. Không thêm pháp lý cụ thể; NĐ 30/rules vẫn cần thẩm định riêng như hồ sơ A.
