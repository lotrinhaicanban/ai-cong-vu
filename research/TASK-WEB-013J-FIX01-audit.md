# WEB-013J-FIX01 · Kiểm kê bằng chứng 16/12/2026

PR #33 đang mở dạng Draft ở codex/web-013j-hybrid-processing. Đã fetch và so HEAD b047c5f60e76d29f5276c1007e1f45279ba6e458, tree 81626001d42a938427a6a8cf430c5a7164a0e8e7. I tại 410f1fc4871e325f6060e0f5f90c37e77d7b668d chỉ dùng đối chiếu. Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2.

| Tệp riêng trên máy | Lượt | SHA-256 |
|---|---:|---|
| AI-Cong-Vu.zip | 19 | 25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95 |
| AI-Cong-Vu (1).zip | 10 | dca8153481f376c6004e59300925496da711877369a4279297653e95c8d04cb2 |
| AI-Cong-Vu (2).zip | 8 | 9c963e6e495642bcbe0d5ddee716d89e655bde6421ee09fa2de06096854436d1 |

[Trình đối soát](../development/quality/hybrid/audit.py) với --fix01 kiểm cả ba ZIP ghim, CRC, cấu trúc phiên, schema phiếu, CSV từng lượt, HTML và Markdown. Đã so UTF-8 prompt và phản hồi, phiên bản và danh sách fixture với HTML ở Git blob J chứa cả phiên cũ. Mỗi Run ID duy nhất, trùng Session ID của chính lượt đầu. Không có lượt phục hồi trong 37 bản ghi. Hash các báo cáo mới theo thứ tự session.json, report.csv, report.md, report.html:

- 8ffa7ee56a47a25f7af1f2eb3f998be3e96aafa00bab4036cee8c1b436a9fc3f
- 878004619491e911a0f8f992487a784378a09e7af9f154de9de6430b134da6b6
- 7e89f800d013fbf6875434440179e1fe6d43ceb7b66307167bcf47653d6f8590
- 0018a2a4010aace4b7b975a16194cefdb5fb29cd6b8142d63706bda6eaa8904b

Đủ 37/37 cho replay, vẫn NEED REVIEW. Nhiều ca lặp qua phiên bản. Không có bằng chứng phía nhà cung cấp để xác nhận model, chat độc lập, byte tệp thực tải lên hay thao tác công cụ của AI. Không lưu phản hồi gốc trong Git. [Hồ sơ 29 lượt trước](TASK-WEB-013J-audit.md) và [đối chiếu tám lượt mới](TASK-WEB-013J-FIX01-findings.md).
