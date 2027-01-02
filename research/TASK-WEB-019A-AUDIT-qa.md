# Kiểm chứng WEB-019A-AUDIT · 02/01/2027 ICT

Phạm vi là đối soát và chạy khô cục bộ. Không chạy lại ma trận lịch sử, không dùng AI hoặc dữ liệu thật. [Timeline và cổng](TASK-WEB-019A-AUDIT-report.md).

## Git và production

| Mong đợi | Quan sát |
|---|---|
| Đúng baseline | git fetch, ls-remote, GitHub REST pulls và git merge-base. Main f64fff29e58fcf7233789881864afa50258d50bd, production eec29436d118983730d12b0cd897947ffd06fc49, #35 6b6db15f24ad98872091da2f0082977ee65127ac, #59 2cb21809556896e263f707fd6784d4081b57c01a, #60 e90c34f04767eda64fc7643c0f0c41e4a51ddf68. Khớp cả năm. 28 Draft liên tiếp. |
| #61 chỉ giáo trình | GitHub merged, merge_commit_sha trùng production. Một cha a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2. 16 tệp. Không chứa HEAD #59, #60. |
| Vercel | [Commit status](https://github.com/lotrinhaicanban/ai-cong-vu/commit/eec29436d118983730d12b0cd897947ffd06fc49) success 21/12/2026 09:59:15 +07, đích [deployment](https://vercel.com/tunglung384-1263/ai-cong-vu-website/BQj18isYbm3pdGbeHMFbgrcrf7NL) khớp ID dpl_BQj18isYbm3pdGbeHMFbgrcrf7NL trong [nhật ký](https://github.com/lotrinhaicanban/ai-cong-vu/blob/e90c34f04767eda64fc7643c0f0c41e4a51ddf68/PROJECT-LOG.md). Mốc rollback tham chiếu dpl_7ZQwCby8mE56t7VVBQoqYN22pATR. Không rollback. API Vercel trả 403, ACCESS BLOCKED. Không xác minh trực tiếp ánh xạ alias hiện tại, lịch sử Preview hoặc cấu hình dashboard. |
| [Beta](https://ai-cong-vu-website.vercel.app/) đọc công khai | Playwright Edge, GET / và /learn/ đều 200. Đọc 8 slug từ lessons.json tại production, 8 HTTP 200 × 5 nút Năm bước học. [B01](https://ai-cong-vu-website.vercel.app/learn/b01-lam-quen-ai/) ở 390 px, Enter trên Bắt đầu thực hành chuyển và focus vào #muc-3. Không gửi dữ liệu. |
| Tải công khai | GET đủ 13/13 tệp khớp [hash ghim](https://github.com/lotrinhaicanban/ai-cong-vu/blob/eec29436d118983730d12b0cd897947ffd06fc49/website/scripts/toolkit-hashes.json) kể cả MD tự đối chiếu. [Workspace](https://ai-cong-vu-website.vercel.app/workspace/), [ZIP](https://ai-cong-vu-website.vercel.app/toolkit/sk04.zip) và [TXT](https://ai-cong-vu-website.vercel.app/toolkit/sk04-prompt.txt) đều HTTP 404 trực tiếp, không theo chuyển hướng. |

## Preflight bản ghim

Windows native, Node 22.24.0, npm 11.21.3, Python 3.13.9, Playwright hiện có. Dùng PATH riêng của process, giữ nguyên Node và lockfile dự án. Dùng [lệnh chuẩn](../pilot/web-018/uat01-readiness.md) ở checkout tách biệt. Không dùng build #60 hoặc production thay #59.

| Kiểm tra | Thực tế |
|---|---|
| npm ci, prebuild | 402 gói. Windows tự đổi LF sang CRLF làm hash sk01-form.md bắt đầu 76dbdb35 thay vì 9005f052. Dừng đúng ở content:check. Checkout mới với core.autocrlf=false trước khi lấy tệp, git ls-files --eol báo i/lf w/lf. Không sửa fixture. npm báo 2 vấn đề moderate và cảnh báo ESLint cũ. |
| Build opt-in | npm ci và npm run build với NEXT_PUBLIC_AICV_WORKSPACE_PILOT=1 thành công. 29 nguồn, 25 trang xuất, hậu kiểm 89 tệp, 13 tải, 3 marker, không lộ quickstart SK04. Gỡ biến sau build, git status sạch. |
| Cô lập | Dùng make_server của [qa_static_server.py](https://github.com/lotrinhaicanban/ai-cong-vu/blob/2cb21809556896e263f707fd6784d4081b57c01a/development/online-first/qa_static_server.py) trong phiên tạm, đúng 127.0.0.1:4173, đóng sau từng lần. Không mở LAN hoặc tunnel. Playwright chặn tất cả ngoài origin và phương thức khác GET. |
| Edge 147.0.3912.60 | Luồng và tải được nhưng kiểm không yêu cầu ngoài thất bại. Hai lần chạy đều chặn 2 GET script tới me.kis.v2.scr.kaspersky-labs.com ở mở/tải lại. Không tìm thấy chuỗi này trong website ghim. Chưa kết luận nguyên nhân. Không tắt phần mềm bảo vệ. Kiểm lại môi trường đích trước UAT. |
| Chromium 159.0.8154.6, 1440 × 900 | Trang chính → Thực hành → Workspace → Giao ban. Nút khóa trước xác nhận. Đủ 4 bước, 3 phiếu × 4 ô. Nút tiếp khóa cả khi còn thiếu một ô. Đủ ô vẫn cần bấm chuyển. Tải lại cùng tab ở bước 2 sau khi tích thử một ô. Tên khôi phục đúng, phải xác nhận lại mẫu, đúng 2 bước, ô chưa chuyển được xóa. Không lỗi trang, 0 yêu cầu ngoài, không API AI. Hai 404 SK04, PDF vô hiệu. |
| Dữ kiện cho người quan sát | M04 → NV-H, Tổ A, trước 16:00 ngày 20/12/2026 nếu đủ nhãn, S02-D001. M05 giữ lại. NV-C hỏi chủ trì và hạn. [Mẫu ghim](https://github.com/lotrinhaicanban/ai-cong-vu/blob/2cb21809556896e263f707fd6784d4081b57c01a/website/lib/workspace/fixtures.json) chỉ ghi Tổ C phối hợp. Không đổi ngày lịch sử. |
| Tải và đọc | python-docx 1.2.0 và openpyxl 3.1.5 đọc đúng cả hai nhãn DỰ THẢO ĐÀO TẠO và Chưa duyệt, không phát hành, cùng dữ kiện trên. Microsoft Word và Excel 16.0 mở bản Chromium chỉ đọc qua COM, tắt macro trong instance riêng. Word đếm 2 trang, Excel 64 hàng dùng, kiểm chuỗi và đóng không lưu. SHA trước/sau giống nhau. Không kiểm bằng mắt, cảnh báo giao diện, in, ký hoặc chứng nhận mẫu. |

Mã kiểm của chính hai tệp Chromium, không yêu cầu mọi lần xuất trùng byte.

- ai-cong-vu-meeting-du-thao.docx · 62367ccddf6f8c3bd45cf04c1f23eb51209173968e6cf971e73a744383a9d025
- ai-cong-vu-meeting-du-thao.xlsx · c75cfcdc9f7a3c12b9099c6c2ef1ae50b7cd144579aa56e9c29906196eaf3bae

## Điều kiện đưa hồ sơ lên GitHub

Kiểm 28 HEAD có cờ false cho nhánh riêng, HEAD #59/#60 không có commit status triển khai. #61 chỉ có status Vercel sau phát hành. Repo không có workflow Actions, webhook hay auto-merge quan sát được. Cờ git.deploymentEnabled của nhánh codex/web-019a-audit-uat-readiness phải là false ngay commit đầu, production vẫn true, JSON còn lại khớp #60. Chỉ đẩy khi diff nằm trong [chín đường dẫn bàn giao](TASK-WEB-019A-AUDIT-handover.md), git diff --check sạch, log chỉ nối cuối, liên kết và SHA hợp lệ, không có dữ liệu riêng hoặc tệp Office. Tám Markdown ngoài website, không thuộc website/public hoặc allowlist nội dung. Không build lại AUDIT. Sau push kiểm GitHub riêng theo SHA. Vì GitHub Deployments cũng trả 0 cho #61, kết quả không đủ chứng nhận trạng thái Vercel trực tiếp.

**NOT RUN** với người học, máy thử chính thức, thiết bị thật khác, kiểm in, nghiệm thu chuyên môn/pháp lý, API AI, T13/T11, REVIEW và WEB-019B. Không tổ chức UAT hoặc tuyển người.

Kết quả trước commit: đúng 9 đường dẫn, 319 liên kết được phân loại và kiểm đích nội bộ hoặc blob ghim, 32 SHA commit duy nhất tồn tại trong phần thêm. Log giữ nguyên toàn bộ tiền tố byte. JSON chỉ thêm guard false, production true. Không thấy khóa, email, phiếu đã tích hoặc tệp nhị phân trong diff. Không kiểm HTTP tất cả liên kết lịch sử.
