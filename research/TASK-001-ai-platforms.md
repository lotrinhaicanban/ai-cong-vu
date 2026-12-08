# TASK-001 — Lựa chọn nền tảng AI

Ngày: 08/12/2026 | Phiên bản: 0.1 | Trạng thái: đề xuất, chờ kiểm thử

## Phạm vi
Một giáo trình 8 buổi, 5 Skill nghiệp vụ, một lớp thử nghiệm. Chưa xây dựng website hoặc API.

## So sánh định tính
| Nền tảng | Vai trò | Chi phí V1 | Hạn chế |
|---|---|---|---|
| ChatGPT | Công cụ giảng dạy chính, văn bản, báo cáo, dữ liệu | Free | Giới hạn tải tệp và công cụ |
| NotebookLM / Gemini Notebook | Học nghiệp vụ, hỏi đáp theo nguồn | Tiêu chuẩn | 50 nguồn/notebook, 50 lượt chat/ngày theo tài liệu Google; vẫn phải kiểm chứng |
| Gemini | Công cụ dự phòng | Miễn phí | Hạn mức và tính năng cần kiểm tra theo tài khoản |
| Claude | Xây dựng Skill, tài liệu | Free; Pro tham khảo 20 USD/tháng | Giới hạn sử dụng |
| Microsoft Copilot | Bổ trợ nếu đơn vị dùng Microsoft 365 | Copilot Chat đi kèm gói đủ điều kiện; add-on doanh nghiệp 30 USD/người/tháng trả theo năm | Phụ thuộc giấy phép |
| AI Luật, Clex | Nghiên cứu công vụ và pháp luật | Chưa xác minh | Cần quyền truy cập và kiểm thử |

## Quyết định đề xuất
ChatGPT + NotebookLM là bộ công cụ giảng dạy; Gemini dự phòng. GitHub + ChatGPT/Codex và Claude hỗ trợ nhóm phát triển. Ưu tiên nền tảng công vụ được cơ quan cho phép khi làm việc thực tế. Không mua tài khoản hàng loạt trước thử nghiệm.

## Giáo trình
B01 làm quen; B02 giao việc; B03 văn bản; B04 số hóa; B05 báo cáo (ChatGPT + Excel); B06 pháp luật (NotebookLM + nguồn chính thức, bổ sung AI Luật/Clex nếu được cấp quyền); B07 Skill; B08 tổng hợp.

## Skill
SK01 công văn; SK02 báo cáo; SK03 tóm tắt; SK04 số hóa; SK05 thể thức. Mỗi Skill quản lý hướng dẫn SKILL.md, references/, templates/, examples/, tests/. Hướng dẫn gốc độc lập nền tảng; cần kiểm thử từng cách triển khai.

## An toàn
Chỉ dùng tài liệu công khai, biểu mẫu công khai và dữ liệu giả lập trong lớp. Không tải hồ sơ công dân, tài liệu nội bộ hoặc bí mật nhà nước lên AI công cộng hay GitHub. Tắt huấn luyện không đồng nghĩa được phép xử lý dữ liệu công vụ. Cán bộ kiểm tra đầu ra, không tự động ban hành.

## Kiểm thử trước lớp
Dùng cùng một bộ dữ liệu giả lập cho các nền tảng: công văn, bảng Excel có tổng đối chiếu, PDF scan, văn bản pháp luật công khai, văn bản có lỗi thể thức. Ghi nhận thời gian, lỗi, căn cứ, khả năng hoàn thành trên gói miễn phí và khó khăn của người mới. Chưa thực hiện kiểm thử trực tiếp.

## Nguồn
- https://chatgpt.com/pricing/
- https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt
- https://support.google.com/gemininotebook/answer/16213268
- https://claude.com/pricing
- https://www.microsoft.com/en-us/copilot/pricing/enterprise
- https://mst.gov.vn/chinh-thuc-co-bo-tieu-chi-danh-gia-nen-tang-ai-ho-tro-cong-vu-o-pham-vi-quoc-gia-197260623171427185.htm
- https://mst.gov.vn/hon-867000-tai-khoan-duoc-tao-tren-nen-tang-ai-ho-tro-cong-vu-197261205191935717.htm

## Giới hạn và bước tiếp theo
Chưa có dữ liệu khảo sát cộng đồng đủ tin cậy, chưa kiểm thử cùng bộ dữ liệu, chưa xác minh quyền truy cập AI Luật/Clex hoặc chi phí địa phương. Giá và hạn mức có thể thay đổi. Cập nhật: repository private ai-cong-vu đã được cấp quyền. Tiếp theo TASK-002: pháp lý và nguyên tắc sử dụng AI công vụ.
