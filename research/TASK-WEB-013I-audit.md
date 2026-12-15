# WEB-013I · Đối soát ngày 15/12/2026

Nền H 47737585ceb510699d0b6602475d1b9449abd315 → FIX01 af2095774e344e131823c8a3391d0e7b3fff3362, tree b0fd87c796ed7739b762a318f33ad628621b8ce9. Production a8b2b54dfeb39a66ffab5e3d60492f1ac6f84ad2.

[Đối soát chỉ đọc](../development/quality/automation/free-lite/audit-session.py) kiểm CRC, cấu trúc phiên Lite, schema 2 lồng nhau, Run ID, phiên, quyền, phiên bản, giờ lưu, prompt UTF-8 và phản hồi. Đối chiếu từng phiếu với CSV, HTML và Markdown. Đối chiếu prompt và fixture với blob FIX01 và priority.json. Không ghi phiên, Run ID hay phản hồi gốc lên GitHub.

| Nguồn | SHA-256 |
|---|---|
| AI-Cong-Vu.zip | 25b3104d995b51ad19ccbbd433fabc756c411bf05b6a68e72e7548dfa4fdad95 |
| session.json | a425dab28676bc2f486c19379fa6f7037337866ef77fbab16db25b64960648ce |
| report.csv | 07d813d7e29198c0c47a0a13f17a94a9fe5efcfae91b10942733d99c70e4e4fe |
| report.md | 1390bcfa52bae0a1c5e4aee6dd62926f7db57d2638db4e3052519f2471691c8e |
| report.html | 80bbf03c7f428e60c1219a33e5b356ccf64a1516aa0fc40f025602c167e7ad77 |
| model-m.md | ee81779d51aa5c1b14ad25756d5dca59df067fd6c8237df6c8208757bb201526 |
| de-nghi.pdf | 09c7ca4be26d8557ce96c3b94a1e77ed5e89ace7edce2099bd4d2bfb7f98fbd9 |
| A1.docx | bb6029708c21e1541c2e8113080493b03f51cbd411c8040472912c622eff8083 |
| A2.docx | 9052be80ac23b72a6540b1a11fd28728a1b9214a98498d9ce8baf016ea7a371e |
| D.txt | 3570c1e2cf8dc8bbf11e024c3c03d107dc587da38ba350d4547896cb9c13242e |
| C.pdf | a8f764d78a031b345e42b9841e988309c1af1d3401d65560a8237a884579ddc6 |

19/22 đủ lượt, 2 khóa, thiếu SK01-T02. Phân bổ 4/5/5/0/5. T09d và G01 ngoài ma trận nên chỉ 17/128. T01 mới không đánh dấu khôi phục. Hai ghi nhận lịch sử R01 vẫn riêng, chưa đủ nguyên văn độc lập. 19 NEED REVIEW, 0 PASS. Model null cả 19. Hash khớp chỉ chứng minh tính nhất quán. Không có nhật ký nhà cung cấp, tệp tải lên thực tế, dấu vết công cụ hay chuỗi hội thoại độc lập. Có chữ giao diện lẫn trong D03, D11 và dấu vết không rõ nguồn ở G01. Không truy cập liên kết lạ. Sáu tệp trong bảng là bản ghim có sẵn được đối chiếu, không dựng lại từ mô tả.
