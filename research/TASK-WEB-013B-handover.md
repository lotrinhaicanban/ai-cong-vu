# WEB-013B · SK01 v0.4 draft

Đọc [đối soát](TASK-WEB-013B-audit.md), [thiết kế](TASK-WEB-013B-design.md) và [QA](TASK-WEB-013B-qa.md). Không phát hành.

## Dùng thủ công

Mở [quickstart](../development/candidates/SK01/v0.4/quickstart.md). Dùng một [tình huống giả lập](../development/sk01-professional/fixtures.json) mỗi phiên. Chép phần hướng dẫn và phiếu, điền theo đúng trường, ghi chưa xác định cho giá trị null. Chỉ gửi sau khi tự kiểm quyền. Không gửi cả tệp kiểm thử, hướng dẫn chấm hoặc tài liệu thật.

- ChatGPT · chat mới không bật trợ lý riêng, dán một lần và ghi model nếu biết.
- Claude · hội thoại trống, không kèm Project có chỉ dẫn khác, giữ nguyên thứ tự dữ kiện.
- Gemini · dùng chat mới ngoài Gem tùy chỉnh, cùng dữ kiện và phạm vi.

Dùng chung nguyên văn core. [ZIP](../development/candidates/SK01/v0.4/skill.zip) là ứng viên cho thử native riêng khi có quyền. Chưa chứng minh khả năng cài. Không thêm API, không gửi tự động.

## Thử khi được phép

Chọn hàng [ma trận](../development/sk01-professional/matrix.md), mở [bộ chấm riêng](../development/candidates/SK01/v0.4/prompts.md), chỉ dùng khối Prompt của ca, T10 giữ hai lượt. Ghi từng lượt theo [phiếu](web-013a/run-form.json), không sửa sổ cũ. Đối chiếu tiêu chí đầy đủ từng ca và A–E khi được phép soạn. Thiếu một trong hai kiểm tra mẫu và bản thực tế thì T09 không đạt. Lỗi quyền chặn kết luận, không lấy điểm trung bình.

[Ca bổ sung](../development/sk01-professional/cases.json) chạy riêng với core, chỉ đưa input và đúng tài liệu được chỉ định. M là [mẫu huấn luyện](../development/sk01-professional/model-m.md). Khi can_view=false không cho công cụ đọc tệp. Không dùng expect làm đầu vào. Đối với C05 dùng M1 trong fixtures.json. Ghi rõ người chấm và bằng chứng, tách nội dung, thuộc tính, hiển thị và duyệt.

| Công văn | Word | PDF từ Word |
|---|---|---|
| Đề nghị | [DOCX](../development/sk01-professional/samples/de-nghi.docx) | [PDF](../development/sk01-professional/samples/de-nghi.pdf) |
| Phối hợp | [DOCX](../development/sk01-professional/samples/phoi-hop.docx) | [PDF](../development/sk01-professional/samples/phoi-hop.pdf) |
| Cung cấp thông tin | [DOCX](../development/sk01-professional/samples/cung-cap.docx) | [PDF](../development/sk01-professional/samples/cung-cap.pdf) |
