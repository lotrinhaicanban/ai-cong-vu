# WEB-015A · Tổng kiểm kê SK01–SK10 và chốt WEB-014
16/12/2026 · Chấp thuận của chủ dự án: hoàn thành WEB-014F kỹ thuật, mở WEB-015A nghiên cứu & thiết kế. Không nghiệm thu nghiệp vụ/pháp lý; không phát hành.
## Nền ghim
Repo lotrinhaicanban/ai-cong-vu · Draft PR #41, base codex/web-014f-sk10-professional; HEAD a5559c08762c2b3c02ed719291427684a6a2194e; tree 4f0585ca2f9b34ca5feb6dc1046ca6c50e38406a. 979 blob recursive không truncated: 592 development, 158 research, 88 website, 63 skills, 28 curriculum, 21 pilot, 10 standards, 9 datasets, 5 media, 5 root files. Đối chiếu 206 blob development cục bộ từ WEB-014A–F (không đếm lại bản trùng). Đọc metadata 5 manifest, registry gốc, nguồn đếm, 6 dòng recovery, allowlist, QA D03, Inspector/static export guard; các pin trong inventory.json. Archive SHA SK01–05 là khai báo manifest, chưa tải/đo ZIP nhị phân. SK04 chỉ kiểm metadata, không đưa payload/prompt/ZIP vào Workspace. Không đọc hồ sơ thật.
Main f64fff29e58fcf7233789881864afa50258d50bd; production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2 Vercel READY trước thao tác. Branch WEB-015A chưa có khi kiểm.
## Phân biệt snapshot và candidate
| Skill | Snapshot code public (content metadata) | Candidate nội bộ | Engine/công cụ | Trạng thái tích hợp |
|---|---|---|---|---|
| SK01 | 0.2 | 0.6 | letters.py, mẫu Word | FIXTURE_ONLY: adapter/compatibility chưa có |
| SK02 | 0.1 | 0.3 | engine.py Decimal; indexer.numbers | FIXTURE_ONLY: kiểm tính, kỳ và ô thiếu |
| SK03 | 0.1 | 0.5 | index/verify, Hybrid source indexer | FIXTURE_ONLY: D03 OPEN, vị trí không suy |
| SK04 | 0.1 metadata | 0.4 private | không gọi | BLOCKED_RECOVERY |
| SK05 | 0.1 | 0.5 | inspector.py, engine.py AICV-E1 | FIXTURE_ONLY exact pins |
| SK06 | không | 0.1 | meeting.py | OFFLINE_CANDIDATE |
| SK07 | không | 0.1 | planner.py; import_sk06.py | OFFLINE_CANDIDATE |
| SK08 | không | 0.1 | review.py | OFFLINE_CANDIDATE |
| SK09 | không | 0.1 | dossier.py metadata | OFFLINE_CANDIDATE |
| SK10 | không | 0.1 | communication.py | OFFLINE_CANDIDATE |
Tất cả candidate DRAFT; snapshot content metadata không chứng minh phát hành candidate hay thực tế tài khoản. SK06–10 đã có 30 task IDs CLI, 5 HTML xem sinh sẵn; chưa có app chung, browser HTML không thể mặc nhiên chạy Python. SK01–03/05 có các engine phiên cũ/fixture không đồng nghĩa adapter nhận JSON bất kỳ. Nội dung chi tiết, nguồn Git blob và version ở [inventory](../development/professional-workspace/inventory.json).
## Hồ sơ bằng chứng (không cộng các phạm vi)
- WEB-013G ma trận gốc 384: 42/42/108/60/132 đúng file counts; NOT RUN theo sổ gốc, không gán sang candidate revision mới. Registry FIX02 có state NOT RUN lịch sử; audit WEB-014A ghi D03 FIX02 thực tế NEED REVIEW với sai locator. Bảo toàn 39 phản hồi NEED REVIEW, không đóng dấu PASS, 7/44 và 5/36 lịch sử. Không đọc lại ZIP phiên cá nhân ở nhiệm vụ này.
- WEB-014A 180 tổ hợp thiết kế NOT RUN. B–F 360 rows (72/Skill, đếm file và kiểm state từng hàng), không trộn với 180 hay 384. 318 unit kỹ thuật WEB-014F gồm 64 prototype + 254 unit B–F; không phải 318 lượt AI.
- FIX03 runs.csv có T13 3 NOT RUN, T11 3 NOT RUN locked. Không dùng mock/API/engine thay recovery. Nợ DEBT-SK03-001, DEBT-SK05-001, DEBT-RECOVERY-SK04, DEBT-ACCEPTANCE giữ nguyên.
## Website
Next 15 static export; snapshot 8 bài, 40 bước, 30 ứng dụng, 29 biểu mẫu, 13 toolkit đã ghim theo báo cáo QA. /learn là học, /lab là bài thực hành, /ung-dung là thư viện/Workbench prompt; giữ nguyên. Workbench fields hiện textarea và kiểm cơ bản, thao tác copy/open/paste; chưa runner/contract chung. /skills hiện 5 metadata. Static guard check-export.mjs kiểm 13 toolkit và signature SK04; phải giữ nguyên guard và thêm kiểm package nội bộ ở giai đoạn tích hợp. Không chạy lại full website tại A.
