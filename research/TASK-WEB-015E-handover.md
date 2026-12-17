# WEB-015E — Quality Assurance & Release Readiness
17/12/2026 · Base PR #45 HEAD 2d0883889eee6a24d2423440152e6af96b685f25 · nhánh codex/web-015e-release-readiness · Workspace 0.3 DRAFT.
- [QA](TASK-WEB-015E-qa.md), [Kết quả máy đọc](TASK-WEB-015E-qa-results.json), [Cổng nghiệm thu và rủi ro](TASK-WEB-015E-acceptance.md), [UAT tối giản](TASK-WEB-015E-uat.md).
- Bổ sung QA-READINESS.cmd, script tests/qa_readiness.py kiểm lại đầu ra từ replay và chạy một lần các suite; không đổi engine và giao diện chức năng.
- Giải nén gói nội bộ, WORKFLOW.cmd chạy nghiệp vụ giả lập; QA-READINESS.cmd chỉ nếu cần chạy lại toàn bộ QA, yêu cầu Python và Office renderer/thư viện cục bộ; Node tùy chọn, không cài mạng. Thư mục đích mới, logfile và JSON có nhãn TECHNICAL_OK, RELEASE NOT GRANTED. Không dùng hồ sơ thật.
- Kết luận: kỹ thuật ngoại tuyến đã đối soát, có thể đề xuất UAT phạm vi 3 recipe trên dữ liệu giả lập. Chưa UAT/native/chuyên môn/pháp lý/AI thực, không phê duyệt release. Không phải phiên bản 1.0, không deploy.
- Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2 giữ nguyên; main f64fff29e58fcf7233789881864afa50258d50bd giữ nguyên. SK04 T13 0/3 T11 0/3 khóa; giữ tất cả bằng chứng, nợ kỹ thuật và trạng thái lịch sử.
- Đề xuất bước sau: phê duyệt **UAT Pilot nội bộ** riêng (3 recipe, không API và không nhập prompt thủ công), ưu tiên một thử nghiệm Windows/Office native trên dữ liệu mẫu. Nếu chưa dùng được Windows/Office hoặc chưa có duyệt chuyên môn, duy trì draft; không merge/deploy/mở khóa SK04.
