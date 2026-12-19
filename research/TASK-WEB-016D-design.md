# WEB-016D — Online Skill Bridge: lát dọc giao ban
19/12/2026 · DRAFT · phạm vi chủ dự án duyệt sau FIX01. Không phải phát hành.

## Nguồn và mục tiêu
- Kế thừa PR #50, HEAD `8cd1bcb8439f9f514025baf04b7fbbd365bedfba`; registry 015B và plan 016B không sửa. Dùng các engine Python ghim để đối chiếu; website hiện có là đích duy nhất.
- Thực hành 4 bước: SK06 minutes → SK06 action-handoff → SK07 tracker → SK10 clarify. SK10 invite vẫn dùng được. Đây là **chuỗi điều hướng mẫu độc lập**, KHÔNG phải workflow chia sẻ dữ liệu. Không ngụ ý mẫu tracker/clarify được sinh từ biên bản. Người học xem nguồn, xác nhận, chạy, xem kết quả có truy vết; bước kế tiếp reset toàn bộ phiên và yêu cầu xác nhận mới. Không upload, API, lưu server, prompt copy bắt buộc, không cài phần mềm.
- Chỉ 5/30 candidate được nối vào pilot. Metadata 10 Skill/36 task: 5 pilot, 25 chưa nối, 6 legacy alias chặn; SK04 khóa riêng, không task. Bridge JSON chỉ chứa title, id, state, sequence, không chứa prompt, path hay fixture chưa bật. Không công khai payload khi flag tắt.

## Port và cổng
| Task mới | Input | Output | Cổng |
|---|---|---|---|
| SK06:action-handoff | Cùng fixture ghim minutes | review_ready và held; owner, hạn, điều kiện và ref/hash | UNCONFIRMED, NOT_APPROVED_FOR_HANDOFF, MISSING_OWNER, MISSING_DUE; dispatch false |
| SK10:clarify | Fixture khai báo Tổ A/B, requested_fields (2), request_level request | draft_message, protected_fields, changes, missing_fields | deadline_date thiếu, DRAFT_LIMITED, approved/dispatch/semantic_verified false |

Không mở thêm trường tự do; chỉ dùng fixture đã duyệt, không tự suy nhiệm vụ/nguồn/hạn. Với clarification, hạn không có trong nguồn nên chỉ ghi chưa xác nhận. Không sửa contract AICV-016C, registry hash, core Python, dữ liệu/skill nguồn, dependency hay lockfile. B08/UD14 thêm liên kết luyện tập liên quan khi bật pilot; không đổi lesson/course snapshot. SK06 action-handoff xuất hiện trong chuỗi và danh sách task; không gán UD tùy tiện.

## Tiếp sau
25 route còn lại trong D chưa nối; ưu tiên lát hồ sơ (SK09 + SK10) hoặc nguồn (SK08), duyệt phạm vi riêng. 016E mới chuyển đầu ra qua cạnh ghim có người xác nhận và xuất Office trong browser; kiểm exact edge policy, chặn lại D03/G01 và SK04. Không dùng tiến độ QA làm bằng chứng nghiệp vụ hoặc phát hành.
