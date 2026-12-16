# DỰ THẢO — ĐÀO TẠO · SK07 v0.1

KH\-A | deadline-check | 2026-12-16

- Có việc WAIT\_REVIEW, không đưa vào tổng đã xác nhận\.
- Thiếu hạn/chủ trì; không tự bổ sung\.
- Có xung đột hoặc phụ thuộc chưa giải quyết\.

## Kết quả có truy vết

- **deadline\_flags**
    - **id**: NV\-A
    - **due\_date**: 2026\-12\-15
    - **due\_time**: None
    - **due\_text**: 2026\-12\-15
    - **status**: in\_progress
    - **flag**: PAST\_DUE\_REVIEW
    - **evidence**
      - **quote**: NV\-A: Tổ A rà soát danh mục trước 2026\-12\-15; Tổ B phối hợp\.
      - **ref**: S03\-D001
      - **source\_sha256**: 30c63b51114809eaa73b4c1ba30cb228cb49fde916ea400c4f7bcdc67f5749d9
    - **id**: NV\-B
    - **due\_date**: 2026\-12\-18
    - **due\_time**: None
    - **due\_text**: 2026\-12\-18
    - **status**: done
    - **flag**: DONE\_INPUT
    - **evidence**
      - **quote**: NV\-B: Tổ B kiểm tra nhãn hạn 2026\-12\-18\.
      - **ref**: S03\-D002
      - **source\_sha256**: 30c63b51114809eaa73b4c1ba30cb228cb49fde916ea400c4f7bcdc67f5749d9
    - **id**: NV\-C
    - **due\_date**: None
    - **due\_time**: None
    - **due\_text**: None
    - **status**: unknown
    - **flag**: UNKNOWN\_DUE
    - **evidence**
      - **quote**: NV\-C: Cập nhật biểu mẫu; Tổ C phối hợp, chưa rõ chủ trì và hạn\.
      - **ref**: S03\-D003
      - **source\_sha256**: 30c63b51114809eaa73b4c1ba30cb228cb49fde916ea400c4f7bcdc67f5749d9
    - **id**: NV\-D
    - **due\_date**: 2026\-12\-23
    - **due\_time**: None
    - **due\_text**: 2026\-12\-23
    - **status**: unknown
    - **flag**: UPCOMING
    - **evidence**
      - **quote**: NV\-D: Tổ D nộp bảng tổng hợp ngày 2026\-12\-23\.
      - **ref**: S03\-D004
      - **source\_sha256**: 30c63b51114809eaa73b4c1ba30cb228cb49fde916ea400c4f7bcdc67f5749d9
    - **id**: NV\-E
    - **due\_date**: 2026\-12\-18
    - **due\_time**: None
    - **due\_text**: 2026\-12\-18
    - **status**: blocked
    - **flag**: UPCOMING
    - **evidence**
      - **quote**: NV\-E: Tổ A đối chiếu bảng ngày 2026\-12\-18\.
      - **ref**: S03\-D005
      - **source\_sha256**: 30c63b51114809eaa73b4c1ba30cb228cb49fde916ea400c4f7bcdc67f5749d9
    - **id**: NV\-H
    - **due\_date**: 2026\-12\-20
    - **due\_time**: 16:00
    - **due\_text**: 16:00 ngày 20/12/2026
    - **status**: unknown
    - **flag**: UPCOMING
    - **evidence**
      - **quote**: Nhiệm vụ đã giao: Tổ A lập danh mục trước 16:00 ngày 20/12/2026 nếu đủ nhãn\.
      - **ref**: S02\-D001
      - **source\_sha256**: b2f8b5b8dabbd557cc53d8d6b856baa7c8f897e0ea56c4d8b5b6cae565f3e25e
- **held\_ids**
  - NV\-F
  - NV\-G
- **as\_of**: 2026\-12\-16
- **precision**: date\-only
## Phiếu kiểm

- [ ] Đối chiếu nguyên bản, chủ trì, điều kiện và hạn.
- [ ] Xác nhận tình trạng và phạm vi; không suy đã hoàn thành.
- [ ] Người có thẩm quyền duyệt cảnh báo, phụ thuộc và số liệu trước sử dụng.
- [ ] Không tự giao việc, dời hạn, đặt lịch hay gửi báo cáo.
