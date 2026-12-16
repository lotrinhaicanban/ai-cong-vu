# SK06 Professional — Meeting Assistant v0.1 DRAFT
Dùng cho đào tạo giả lập. Không phát hành, không gửi dữ liệu thật. Không cần OpenAI API.
 
## Trải nghiệm nhanh (Windows)
Mở **SK06-DEMO.html** để xem sáu kết quả mẫu và sao chép prompt mà không cần Python. Đây là bản xem sinh sẵn, không xử lý dữ liệu tùy ý. Nếu muốn tái sinh 6 bản nháp, mở RUN-DEMO.cmd (nếu Python 3.9+ đã cài). Mỗi lần tạo thư mục demo-output-<timestamp> mới, sáu thư mục tác vụ, không ghi đè. Mở draft.md hoặc result.json. Prompt.txt là tùy chọn, không cần chạy AI để xem kết quả.
 
## Dùng Python (Linux/macOS/Windows)
```sh
python skill/sk06-meeting-assistant/scripts/meeting.py --confirm-synthetic run fixtures/meeting.json --task minutes --out output-new
python demo.py
python -m unittest discover -s tests -v
```
Chỉ xác nhận --confirm-synthetic nếu thực sự có quyền, chỉ nguồn giả lập và không nghi nhạy cảm. Không tải hồ sơ công vụ thật lên AI công cộng; nếu không chắc dừng. Không dùng code để tự xác minh quyền.
 
- [Skill core](skill/sk06-meeting-assistant/SKILL.md); [hợp đồng](skill/sk06-meeting-assistant/references/contract.md).
- [Nguồn giả lập](fixtures/meeting.json), [mẫu trống](fixtures/meeting-template.json); mẫu chưa xác nhận không xử lý.
- prompts/ gồm 6 prompt sinh từ fixture, copy tùy chọn; examples/ gồm JSON và Markdown ngoại tuyến, CSV handoff. Chỉ copy prompt nếu cần; không có đáp án chấm trong prompt.
- [Ma trận](matrix.json): 24 logic ×3 nền tảng AI NOT RUN; mẫu QA offline không là kết quả AI.
- PDF/DOCX/XLSX và kiểm hiển thị thực tế để WEB-015. Không cài native ở giai đoạn này; không tự gửi SK07.
