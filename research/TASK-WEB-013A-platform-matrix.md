# WEB-013A · Phạm vi đa nền tảng

Đối chiếu tài liệu ngày 14/12/2026. Mọi thử nghiệm cài, kích hoạt và chạy gói AI Công Vụ trên sản phẩm dưới đây đều NOT RUN. Quyền tài khoản, quản trị, khu vực, hạn mức và phiên bản phải được ghi lại khi thử. Không mặc định tài khoản miễn phí có tính năng cài.

| Bề mặt và tài liệu chính thức | Tài liệu mô tả | Cách kiểm riêng |
|---|---|---|
| [Agent Skills](https://agentskills.io/specification) | Thư mục có SKILL.md, YAML name và description, tài nguyên bổ trợ. Tên trùng thư mục, tối đa 64 ký tự, chữ thường, số, gạch nối đơn ở giữa. | Kiểm tên, mô tả, đường dẫn và khả năng đọc tài nguyên. Chuẩn không cấp quyền công cụ. |
| [ChatGPT Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) | Có luồng tạo và tải Skill lên ở tài khoản được bật, có quản trị workspace. | Nếu có mục Skills, thử nhập bản đã duyệt riêng, kiểm lựa chọn đúng và tắt sau thử. Nếu thiếu quyền ghi BLOCKED. |
| [GPTs](https://help.openai.com/en/articles/8554397-creating-and-editing-gpts) | Trợ lý cấu hình bằng chỉ dẫn và tri thức theo quyền sản phẩm. | Kiểm cấu hình riêng, không dùng kết quả GPT làm bằng chứng nhập gói. |
| [Codex](https://developers.openai.com/codex/skills/) và [Skills trong plugin](https://developers.openai.com/plugins/concepts/skills) | Sử dụng tên, mô tả để chọn và tải nội dung khi cần. | Trong môi trường thử cô lập, ghi phiên bản client, tên được chọn, tệp được đọc, trường hợp gần nghĩa không nên chạy. |
| [Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) | Hướng dẫn đóng ZIP và bật Skill tùy chỉnh với điều kiện tài khoản và công cụ tương ứng. | Kiểm thư mục gốc, quyền xử lý tệp, bật và tắt. Chưa thử ZIP dự án. |
| [Claude Code](https://code.claude.com/docs/en/skills) | Có SKILL.md, chọn theo ngữ cảnh hoặc gọi bằng tên qua dấu gạch chéo. | Thử riêng gọi tường minh và tự chọn, kiểm tra yêu cầu cấp quyền trước thao tác. |
| [Gemini Apps](https://support.google.com/gemini/answer/15146780?hl=en) | Gems lưu hướng dẫn tùy chỉnh. | Dùng chat văn bản trước. Tài liệu Gems chưa chứng minh nhập ZIP Agent Skills trên Gemini Apps. |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | Mô tả cơ chế Agent Skills và nạp hướng dẫn khi kích hoạt. | Xác minh vòng đời hỗ trợ, phiên bản CLI, phát hiện thư mục và chấp thuận trước khi thử. Không suy rộng sang Apps. |

## Hướng dẫn tách khỏi lõi

- ChatGPT · mở chat mới, dán khối tự chứa và phiếu giả lập, rà nội dung trước khi gửi.
- Claude · dùng hội thoại trống, giữ cùng khối và thứ tự trường, ghi riêng nếu bật Skill.
- Gemini · dùng chat mới không kèm Gem để so prompt. Thử Gem hoặc CLI bằng mã lượt khác.

Văn bản tự chứa có thể sao chép thủ công. Gói cần cơ chế phát hiện và tải. Trợ lý tùy chỉnh có cấu hình riêng. Workflow dùng công cụ phải xác minh quyền, phiên bản công cụ, tệp thực và nhật ký tác động. Không lấy việc AI mô tả đã tạo tệp làm bằng chứng. Không tự động gửi hoặc thêm API. Các trang động có thể thay đổi, cần kiểm lại tại thời điểm thử.
