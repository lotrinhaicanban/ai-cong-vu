# AI Công Vụ — website draft
Next.js App Router, TypeScript, CSS responsive, static export. 8 LESSON snapshots và 5 quickstart nguyên văn, dữ liệu giả lập. Không API, database, auth, analytics hoặc lưu prompt. Không đưa đáp án riêng hay sổ kết quả vào snapshot. Thư viện chỉ dẫn nguồn chính thức; quy tắc chi tiết chưa duyệt không xuất bản.

## Kiểm tra trước preview
Node 22.x; cd website; npm install (tạo lockfile, chưa có lockfile); npm run lint; npm run typecheck; npm run build; npm run dev để thử route, mobile, copy, 404. Commit lockfile sau khi kiểm tra dependency, dùng npm ci từ đó. Static output out/. Chưa chạy npm hoặc trình duyệt trong lượt này. Snapshot có path/blob, chưa duyệt từng tệp, bài tập EXERCISE riêng chưa đưa vào. Chỉ preview có kiểm soát truy cập sau duyệt nội dung.

## Vercel
Import repo, root website, Next.js, Node 22.x, install npm ci sau khi có lockfile, build npm run build, output out. Chọn nhánh feat/web-001-teaching làm preview, không đặt làm production branch. Nếu chưa có project, dùng preview CLI vercel (không --prod) sau khi link project và kiểm soát truy cập. Không có env vars. Chưa kết nối/deploy Vercel. Không merge main.
