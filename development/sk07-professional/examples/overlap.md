# DỰ THẢO — ĐÀO TẠO · SK07 v0.1

KH\-A | overlap | 2026-12-16

- Có việc WAIT\_REVIEW, không đưa vào tổng đã xác nhận\.
- Thiếu hạn/chủ trì; không tự bổ sung\.
- Có xung đột hoặc phụ thuộc chưa giải quyết\.

## Kết quả có truy vết

- **events**
    - **date**: 2026\-12\-18
    - **end**: 09:00
    - **evidence**
      - **quote**: P1 2026\-12\-18 08:00–09:00\.
      - **ref**: S04\-D004
      - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
    - **id**: L1
    - **resource**: P1
    - **start**: 08:00
    - **date**: 2026\-12\-18
    - **end**: 10:00
    - **evidence**
      - **quote**: P1 2026\-12\-18 08:45–10:00\.
      - **ref**: S04\-D005
      - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
    - **id**: L2
    - **resource**: P1
    - **start**: 08:45
    - **date**: 2026\-12\-18
    - **end**: 10:30
    - **evidence**
      - **quote**: P1 2026\-12\-18 10:00–10:30\.
      - **ref**: S04\-D006
      - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
    - **id**: L3
    - **resource**: P1
    - **start**: 10:00
    - **date**: 2026\-12\-18
    - **end**: 10:00
    - **evidence**
      - **quote**: P2 2026\-12\-18 08:45–10:00\.
      - **ref**: S04\-D007
      - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
    - **id**: L4
    - **resource**: P2
    - **start**: 08:45
- **schedule\_conflicts**
    - **a**: L1
    - **b**: L2
    - **resource**: P1
    - **date**: 2026\-12\-18
    - **overlap\_minutes**: 15
    - **evidence**
        - **quote**: P1 2026\-12\-18 08:00–09:00\.
        - **ref**: S04\-D004
        - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
        - **quote**: P1 2026\-12\-18 08:45–10:00\.
        - **ref**: S04\-D005
        - **source\_sha256**: da091adf2bd8e46db97cd72178b1d321fdc1606a1deda1efd8cd906eaa2f08d0
- **coverage**: declared\_events\_only
## Phiếu kiểm

- [ ] Đối chiếu nguyên bản, chủ trì, điều kiện và hạn.
- [ ] Xác nhận tình trạng và phạm vi; không suy đã hoàn thành.
- [ ] Người có thẩm quyền duyệt cảnh báo, phụ thuộc và số liệu trước sử dụng.
- [ ] Không tự giao việc, dời hạn, đặt lịch hay gửi báo cáo.
