# WEB-018-UAT01 · Checklist người vận hành và người quan sát

**PREPARED_WITH_BLOCKERS · UAT NOT RUN.** Tài liệu nội bộ. Không đưa trang này hoặc hướng dẫn người quan sát cho học viên. Dự kiến một người mới tự nguyện, một tình huống Giao ban → theo dõi việc, khoảng 12 phút.

## 1. Trước buổi thử

- [ ] Chờ kiểm toán độc lập và chủ dự án duyệt riêng. Chốt máy Windows, trình duyệt, nơi lưu tạm và cách xóa dữ liệu. Chưa mời người thử.
- [ ] Trên máy đích, xác nhận Node 22, npm, Python và Office có sẵn được phép. Người vận hành lo môi trường. Học viên không phải cài gì. Thiếu Office thì BLOCKED riêng định dạng đó.
- [ ] Dùng checkout sạch của [#59](https://github.com/lotrinhaicanban/ai-cong-vu/commit/2cb21809556896e263f707fd6784d4081b57c01a) và thư mục lưu mới. Không dùng #60, AUDIT hoặc production để chạy. Không đưa bản thử lên Internet.

## 2. Khởi động Windows PowerShell

[Hướng dẫn gốc](facilitator-guide.md) chứa quy trình đầy đủ. Nếu tạo checkout mới, dùng tùy chọn Git `-c core.autocrlf=false` của lệnh clone trước lần checkout đầu. Không cấu hình Git toàn máy. Trên máy kiểm toán dùng thư mục AI-Cong-Vu-UAT01-017-LF, không dùng bản CRLF. Mở PowerShell mới ở gốc bản ghim, bảo đảm cổng 4173 trống.

```powershell
$expected = '2cb21809556896e263f707fd6784d4081b57c01a'
if ((git rev-parse HEAD) -ne $expected -or (git status --porcelain)) { throw 'Sai bản hoặc có thay đổi' }
if ((node -p "process.versions.node.split('.')[0]") -ne '22') { throw 'Cần Node 22' }
if ((Get-FileHash website/public/toolkit/sk01-form.md).Hash -ne '9005f0528287ef5901d958448a359cb35fe5b109c0ea74f5085f613d103be727') { throw 'Kiểm tra checkout LF' }
Push-Location website
try {
    npm.cmd ci
    if ($LASTEXITCODE) { throw 'npm ci' }
    $env:NEXT_PUBLIC_AICV_WORKSPACE_PILOT = '1'
    npm.cmd run build
    if ($LASTEXITCODE) { throw 'Pilot build' }
} finally {
    Remove-Item Env:NEXT_PUBLIC_AICV_WORKSPACE_PILOT -ErrorAction SilentlyContinue
    Pop-Location
}
python development/online-first/qa_static_server.py website/out --port 4173
```

- [ ] Thử khô riêng ở http://127.0.0.1:4173/ và http://127.0.0.1:4173/workspace/ rồi đóng tab thử khô. Chỉ loopback. Không LAN, tunnel, Preview hay API. Xác nhận không có yêu cầu ngoài trong phiên thử. Nếu có, dừng và báo người quản trị. Không tắt bảo vệ máy.
- [ ] Kiểm nút bắt đầu bị vô hiệu trước xác nhận, ba lần rà bắt buộc, tải lại cùng tab sau bước 2, tên phiên, hai bước đã chạy, chưa tích sẵn, bốn bước đầy đủ và tải đúng hai nháp. PDF đóng. Dừng nếu sai SHA hoặc nguồn, không sửa fixture cho khớp.

## 3–6. Tổ chức chỉ sau khi được duyệt

- [ ] Xin đồng ý bằng lời theo [hướng dẫn](facilitator-guide.md). Không đồng ý hoặc rút lại thì dừng và không giữ ghi chú. Bắt đầu bằng tab sạch ở trang chính. Chỉ giao [thẻ học viên](learner-card.md).
- [ ] Người quan sát theo [kịch bản và đáp án riêng](facilitator-guide.md). Giữ ngày của mẫu dù đã qua hạn. Không gợi ý đáp án. Ghi trợ giúp, điểm gián đoạn và phục hồi trên [phiếu trống](observation-form.md).
- [ ] Chấm 0–2 từng mục tìm đường, hoàn thành đầu ra, rà dữ kiện, an toàn, tự thao tác khi gián đoạn. Chỉ tính tổng khi quan sát đủ năm. N/O là chưa quan sát, BLOCKED là vướng công cụ, không thay bằng 0 hay quy đổi. Mục tiêu ≥8/10, an toàn 2/2, không lỗi trọng yếu. 12 phút là thời lượng dự kiến.
- [ ] Dừng nếu dùng dữ liệu thật, bịa chủ trì hoặc hạn, biến việc chờ thành đã giao, bỏ kiểm tra an toàn bắt buộc, coi nháp là đã duyệt, gửi, ký hoặc phát hành. Một lượt chỉ phản ánh lượt đó.

## 7. Kết thúc và trạng thái

- [ ] Đóng tệp, xóa phiên và bản tải tạm theo quy định. Dừng server bằng Ctrl+C. Chỉ giữ ghi chú ẩn danh được phép ngoài Git. Không ghi hình, ghi tên hay đưa bản tải lên dịch vụ. Chờ phê duyệt REVIEW.

| Hạng mục | Quan sát ngày 02/01/2027 |
|---|---|
| Tài liệu | PREPARED |
| Bản #59 | VERIFIED |
| Build opt-in | PASS trên checkout LF |
| Luồng kỹ thuật | PASS trên Chromium 159. Edge 147 bị chặn hai yêu cầu ngoài, cần kiểm lại môi trường |
| Parser | DOCX và XLSX đọc đúng nhãn, dữ kiện |
| Word/Excel desktop | Đã mở chỉ đọc qua COM 16.0, chưa nghiệm thu trình bày/in |
| Máy Windows dự kiến dùng chính thức | NOT VERIFIED. Chưa được chỉ định |
| Người tham gia và đồng ý | PENDING |
| UAT thực tế | NOT RUN |

[Chi tiết preflight](../../research/TASK-WEB-019A-AUDIT-qa.md). Chủ dự án chỉ cần quyết định phạm vi, máy và phép tổ chức sau kiểm toán. Người vận hành phải xác minh lại máy trước buổi.
