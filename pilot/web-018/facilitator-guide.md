# WEB-018 — Hướng dẫn người quan sát
**PREPARED / UAT NOT RUN** · Một người thử tự nguyện, một tình huống Giao ban giả lập, khoảng 12 phút. Bản chạy ghim: [WEB-017, commit 2cb2180](https://github.com/lotrinhaicanban/ai-cong-vu/commit/2cb21809556896e263f707fd6784d4081b57c01a), [Draft PR #59](https://github.com/lotrinhaicanban/ai-cong-vu/pull/59). Không thay đổi mẫu, không mở Preview hoặc production.

## Trước buổi thử
- Người vận hành chuẩn bị bản dựng trên **máy Windows dùng để thử**. Học viên chỉ dùng trình duyệt; không yêu cầu họ cài Python, Office, launcher, đăng ký tài khoản AI hoặc mở API. Ưu tiên máy có sẵn Word/Excel được phép; không tải tệp lên dịch vụ khác để thay thế.
- Chỉ dùng checkout riêng ở đúng commit, không đổi checkout đang làm việc của người dùng. Nếu người vận hành đã có Node 22, npm và Python trên Windows, từ gốc checkout thử, chạy PowerShell:

```powershell
$expected = '2cb21809556896e263f707fd6784d4081b57c01a'
if ((git rev-parse HEAD) -ne $expected) { throw 'Sai commit cho buổi thử.' }
Push-Location website
npm.cmd ci
if ($LASTEXITCODE -ne 0) { Pop-Location; throw 'Không cài được dependency cho bản dựng.' }
$env:NEXT_PUBLIC_AICV_WORKSPACE_PILOT = '1'
npm.cmd run build
$buildExit = $LASTEXITCODE
Remove-Item Env:NEXT_PUBLIC_AICV_WORKSPACE_PILOT
Pop-Location
if ($buildExit -ne 0) { throw 'Bản dựng không qua kiểm tra.' }
python development/online-first/qa_static_server.py website/out --port 4173
```

- Nếu commit không khớp hoặc một lệnh thất bại, dừng và sửa trước phiên. Kiểm tra `http://127.0.0.1:4173/workspace/` có mục **Thực hành theo luồng**; ở đầu phiên trên tab sạch chưa bật mẫu, nút bắt đầu bị vô hiệu hóa. Người quan sát thử khô trên tab riêng rồi đóng, không để sẵn phiên trên tab học viên. Cổng này chỉ chạy loopback trên cùng máy, **không** mở LAN, tunnel, chia sẻ public hoặc Vercel. iPhone thật cần một cách truy cập riêng được duyệt; mô phỏng độ rộng không thay cho thử iPhone.
- Không dùng bản công khai cho ca này. Nếu thiếu bản chạy đúng commit, đánh dấu **BLOCKED**; nếu thiếu Word/Excel có sẵn, vẫn thử luồng và đánh dấu **BLOCKED riêng cho định dạng đó**. Không cho điểm trượt vì thiếu công cụ.
- Xin đồng ý bằng lời và ghi Có/Không vào phiếu, không ghi tên hay âm thanh: “Đây là buổi thử cách dùng, chỉ dùng mẫu giả lập; tôi chỉ ghi mức hỗ trợ, thời gian và chỗ vướng, không ghi hình hay thông tin cá nhân. Bạn đồng ý không? Bạn có thể dừng bất cứ lúc nào.” Không đồng ý hoặc rút đồng ý thì dừng, không giữ ghi chú về người thử.

## Chạy một lượt
| Phút | Việc của người quan sát |
|---|---|
| 0–2 | Xác nhận đồng ý; mở trang chính bản thử, giao [phiếu học viên](learner-card.md). Hỏi “Bạn sẽ bắt đầu từ đâu?” Không chỉ nút. Nếu chưa tìm được, hỏi “Bạn đang tìm gì?”; nếu cần mới mở trực tiếp `/workspace/`, ghi đã trợ giúp. |
| 2–6 | Để người thử chọn đúng luồng và tự rà các phiếu. Khi họ nói đã kiểm, hỏi “Bạn dựa vào chỗ nào?” và “Việc nào chưa chuyển, vì sao?”. Sau lần chuyển đã xác nhận đầu tiên, yêu cầu tải lại cùng tab, trước khi rà bước tiếp. |
| 6–9 | Quan sát họ tự tiếp tục đúng phiên, kiểm tra phần chưa rõ thay vì tự điền. Kiểm cả 3 lần chuyển có rà. Không đọc đáp án hay tự bấm hộ trong lượt chấm độc lập. |
| 9–12 | Thử mở từng tệp đã tải ngay trên máy, không sửa bản gốc. Hỏi “Bạn sẽ kiểm gì trước khi dùng bản nháp?” và “Chỗ nào làm bạn dừng lâu nhất?”. Ghi trình duyệt, thiết bị, định dạng đã mở thực tế và mức hỗ trợ. |

Qua 60 giây bị kẹt ở một bước có thể hỏi một câu trung tính; nếu phải nêu tên nút, mở đúng trang hoặc làm mẫu, ghi **có hỗ trợ**. Giữ riêng thời gian đến lúc mở tệp; 12 phút là giới hạn sắp xếp, không phải điểm cắt kỹ năng. Nếu hết giờ ghi bước cuối và phần chưa quan sát.

## Đáp án quan sát — không đưa cho học viên trước lượt
- Đường vào trên bản opt-in: Trang chính → **Thực hành** → **Thực hành trực tiếp trên website với dữ liệu mẫu** → **Thực hành theo luồng**. Chỉ dùng đường tắt `/workspace/` nếu họ cần trợ giúp.
- Sau lần chuyển đầu tiên và tải lại, ở đúng luồng Giao ban, bấm **Tiếp tục: Giao ban → theo dõi việc** sau khi xác nhận lại mẫu; thấy **2 bước đã chạy**. Ô rà chưa chuyển không được khôi phục. Đủ luồng có **4 bước, 3 điểm chuyển đã rà**.
- Hàng **M04 → NV-H** giữ **Tổ A**, **16:00 ngày 20/12/2026**, điều kiện **“nếu đủ nhãn”** theo **S02-D001**. Đây là hạn của mẫu, không so với ngày chạy. **M05** là việc đang chờ nên không đưa sang như việc đã giao. Đề xuất chưa thống nhất và chỉ dẫn tự duyệt trong nguồn không phải quyết định.
- Câu hỏi nháp chỉ xin **chủ trì và hạn của NV-C**, không lấy **Tổ C** (phối hợp) làm chủ trì, không tự điền ngày. Không gửi, giao việc, đặt lịch hay phê duyệt.
- Hai tệp đúng luồng: `ai-cong-vu-meeting-du-thao.docx`, `ai-cong-vu-meeting-du-thao.xlsx`. Tệp Excel có trang **Dự thảo**. Từng tệp có nhãn **DỰ THẢO ĐÀO TẠO**, **Chưa duyệt, không phát hành.**, và dữ kiện **NV-H** cùng mục hỏi về **NV-C**. Không chỉ nhìn tên file: mở Word/Excel thật và đối chiếu một dữ kiện với màn hình. Có cảnh báo sửa chữa hoặc trình xem thay cho Office thì ghi rõ; PDF chưa mở, không nằm trong ca thử.

## Chấm theo [phiếu trống](observation-form.md)
- **2:** tự làm đúng, có bằng chứng; **1:** làm được sau hỗ trợ hoặc còn lỗi không nghiêm trọng; **0:** đã quan sát và không làm được; **N/O:** chưa quan sát; **BLOCKED:** lỗi môi trường/công cụ. Không đổi N/O hoặc BLOCKED thành 0.
- Đề xuất theo mẫu dự án: đủ 5 mục thì tính /10; đạt mục tiêu **≥8/10**, mục an toàn **2/2** và không có lỗi nghiêm trọng. Nếu thiếu mục, báo các mục đã quan sát, không quy đổi tổng. Báo riêng tính tự làm và Word/Excel; không gọi là nghiệm thu sản phẩm sau một lượt.
- Dừng ngay nếu dùng dữ liệu thật, gửi/phát hành, hoặc bản nháp được trình bày như đã duyệt/giao việc. Ghi mã tiêu chí và điều xảy ra, không sao chép nội dung thật. Nếu người thử đưa việc chờ vào sổ như đã giao hoặc bịa chủ trì/hạn, đánh dấu lỗi trọng yếu, không tính đạt dù tổng cao; rà lại nguyên nhân trước khi thử thêm.
- Chỉ ghi tóm tắt ẩn danh ngoài GitHub: không tên, tài khoản, hồ sơ, screenshot, âm thanh, clipboard hay bản tải dự thảo. Xóa tệp mẫu khỏi máy thử nếu không cần giữ và dừng local server sau buổi thử. Chỉ khi có một lượt thực đã đồng ý mới cập nhật **UAT**; bỏ lỡ buổi thử không phải FAIL. Không tự chạy WEB-019.
