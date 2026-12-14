# AI Công Vụ V1.1 Beta · Bàn giao 14/12/2026

Nhánh cục bộ `codex/web-011-multi-ai`. Đã tắt Git deployment của riêng nhánh này trong website/vercel.json. Chưa phát hành. Xem [báo cáo QA](TASK-WEB-011-qa.md).

## Học thử

1. Mở /ung-dung/, tìm “thu moi” hoặc UD10. Chọn Tạo prompt. Xem mẫu đầu ra và nguồn giả lập.
2. Chọn AI và kiểu trình bày. Nếu chỉ nhập khoảng trắng, nút xác nhận bị khóa. Đặt lại để khôi phục mẫu.
3. Xác nhận quyền rồi xem và sao chép prompt. Mở nền tảng đã chọn, rà lại trước khi tự dán và gửi. Không nhập hồ sơ thật hoặc khóa API.
4. Đổi nền tảng, giữ nguyên đầu vào. Mở phiếu so sánh và tự ghi nhận từng tiêu chí khi đã có đầu ra thật. Phiếu tồn tại trong cửa sổ đang mở. Thay đổi dữ liệu, kiểu trình bày, bỏ xác nhận, đóng hoặc đặt lại sẽ xóa phiếu.
5. UD04 chỉ tự đối chiếu trên biểu mẫu MD. UD09 chỉ hỗ trợ phân biệt thông tin đọc được và phần cần bản trình bày. Không kết luận văn bản đạt chuẩn.

## Đối chiếu danh mục

| Nhóm | Mã |
|---|---|
| Soạn thảo | UD02, UD10–14 |
| Báo cáo và số liệu | UD03, UD05, UD08, UD15–17 |
| Xử lý tài liệu | UD04, UD06, UD18–21 |
| Tra cứu và kiểm tra | UD07, UD09, UD22–25 |
| Họp và điều phối | UD01, UD26–30 |

Giữ các neo cũ theo thứ tự UD01–09 tương ứng B01, B03, B02, B04, B05, B07, B06, B08, SK05. Kế thừa bốn nhóm cũ và chọn “Họp và điều phối” làm nhóm thứ năm do chưa tìm thấy danh sách đề xuất đầy đủ. Cần chủ dự án đối chiếu tên nhóm.

- [Danh mục](../website/app/ung-dung/catalog.ts) dùng ma trận phòng thực hành. UD02 liên kết SK01, UD03 và UD05 liên kết SK02, UD06 liên kết SK03. Prompt do biểu mẫu tạo là bài tập hướng dẫn. Muốn dùng Skill theo cặp đã cấu hình, chọn liên kết trong phần Cách làm và kiểm chứng.
- [21 hướng dẫn mới](../website/app/ung-dung/guides.ts) dùng tình huống tự soạn giả lập, chưa duyệt nghiệp vụ. Không gán Skill mới.
- [Cấu hình AI](../website/components/platform.tsx) lưu riêng mã nền tảng. Khi bị chặn lưu trữ, lựa chọn chỉ tồn tại trong bộ nhớ và có thể mất sau tải lại. ChatGPT dùng quickstart nguyên văn, Claude và Gemini dùng khối hướng dẫn chung và phiếu nhập. Các nhãn gốc của giáo trình được bảo lưu.
- [Biểu mẫu](../website/app/ung-dung/workbench.tsx) không gửi dữ liệu qua URL. Người dùng tự chịu trách nhiệm xác nhận quyền. Trình duyệt và dịch vụ AI có thể có lịch sử riêng.

## Trước tích hợp

Kiểm tra lại HEAD production, nhánh trùng tên, cấu hình Vercel và diff. Nếu HEAD đã thay đổi, rà các commit mới trước khi áp dụng và chạy lại QA. Tạo Draft PR vào production sau khi kết nối GitHub được khôi phục. Không đẩy commit nền cục bộ. Chưa có phê duyệt merge hoặc triển khai.
