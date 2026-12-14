# TASK-WEB-009G · Bộ tải 5 Skill đào tạo

14/12/2026 · Draft, chờ duyệt. Giữ 7/44 và 5/36. ChatGPT Free, Excel thủ công và đánh giá người học tạm hoãn. Không suy ra nghiệm thu nghiệp vụ từ QA kỹ thuật.

Tích hợp tải trên năm trang Skill. Bản đào tạo SK01 v0.2 và SK02–05 v0.1, nhãn chưa nghiệm thu. Không công khai ứng viên, FIX03 hoặc đáp án. SK04 cảnh báo chỉ dùng bản chép giả lập, không nhập TSV.

[Hướng dẫn](../development/training-guide.md) · [Bộ sinh](../development/training.py). Chạy python development/training.py ngoại tuyến với skills-ref. Mỗi ZIP chỉ có SKILL.md, README, checklist, prompt, hai mẫu. Prompt TXT lấy phần hướng dẫn và phiếu nhập theo quickstart đã ghim, SK04 thêm cảnh báo. MD là phiếu đầu vào. Không gửi cả gói vào ChatGPT. Mỗi lần thay gói phải duyệt lại hash.

Đã chạy validator cho năm gói giải nén, kiểm byte, CRC, liên kết, danh sách tệp và chặn từ khóa nội bộ. npm ci, lint, typecheck, content:verify-sources 29 nguồn, static build 24/24. Bổ sung allowlist chính xác 15 tên và SHA-256, giữ khóa HTML Premium. Playwright scripts/toolkit-qa.mjs mở năm trang ở 360 px, tải 15 tệp bằng Enter và so SHA-256, kiểm nhãn và tràn ngang. Chỉ kiểm trên static export cục bộ. Chưa xác nhận tải qua Vercel hoặc kích hoạt native.
