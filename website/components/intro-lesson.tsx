import Image from 'next/image';
import Link from 'next/link';
import Copy from './copy';
import { KnowledgeCheck } from './knowledge-check';
import { LessonFlow, LessonStep } from './lesson-flow';
import Content from './markdown';
import { Accordion, splitSections } from './reading';
import { Icon } from './icon';
import { LessonDone, ProgressBar } from './progress';

const contents = [
  ['muc-1', 'Tình huống'],
  ['muc-2', 'Hiểu nhanh'],
  ['muc-4', 'Xem mẫu'],
  ['muc-3', 'Tự làm'],
  ['exercise', 'Bài tập'],
  ['review', 'Kiểm chứng'],
  ['muc-7', 'Đọc thêm'],
];

const selfChecks = [
  'Tôi đã kiểm tra quyền sử dụng và chỉ gửi dữ liệu giả lập được phép.',
  'Tôi tự mở chat mới, gửi yêu cầu rõ ràng và yêu cầu chỉnh sửa.',
  'Tôi đã đối chiếu đủ năm nhóm: mục đích, giờ/ngày, phòng, thành phần và việc chuẩn bị.',
  'Tôi đã đánh dấu DỰ THẢO, ghi chủ trì chưa có thông tin và không thêm dữ kiện hoặc căn cứ.',
  'Tôi đã phát hiện, sửa lỗi dựa trên nguồn và kiểm lại bản cuối.',
];

type Lesson = { body: string; exercise: string; prompt: string; data: string };

export function IntroLesson({ lesson, nextHref }: { lesson: Lesson; nextHref: string }) {
  const { sections } = splitSections(lesson.body);
  const [goals, , , demo, , homework, learnerNotes] = sections;
  const [exercise, hints] = splitSections(lesson.exercise).sections;

  return <div className="reading-layout micro-layout">
    <aside className="reading-aside">
      <Accordion title="Mục lục bài B01">
        <nav aria-label="Mục lục bài B01"><ol className="micro-toc">
          {contents.map(([id, title]) => <li key={id}><a href={'#' + id}>{title}</a></li>)}
        </ol></nav>
      </Accordion>
      <ProgressBar showStorageNotice />
    </aside>
    <div className="reading-main studio-reading">
      <LessonFlow>
      <LessonStep index={0}>
      <section className="reading-card" id="muc-1">
        <h2><span className="step">1</span>Tình huống</h2>
        <p>Đơn vị A hư cấu cần một lời nhắc họp ngắn. Bạn sẽ dùng dữ liệu B01 để giao việc cho AI rồi kiểm xem bản nháp có giữ đúng thông tin cuộc họp hay không.</p>
        <h3>Sau phần này, bạn có thể</h3>
        <div className="prose"><Content value={goals.body} /></div>
      </section>
      </LessonStep>
      <LessonStep index={1}>
      <section className="reading-card" id="muc-2">
        <h2><span className="step">2</span>Hiểu nhanh</h2>
        <figure className="lesson-figure"><Image src="/illustrations/roles.svg" width={480} height={190} alt="" unoptimized /><figcaption>AI gợi ý và viết nháp. Bạn chọn nguồn, đối chiếu và quyết định có dùng hay không.</figcaption></figure>
        <div className="micro-topics">
          <div><h3>AI tạo sinh giúp gì?</h3><p>AI tạo câu trả lời từ yêu cầu và thông tin bạn cung cấp. Có thể dùng để tóm tắt, viết nháp hoặc sắp xếp ý. AI không có thẩm quyền quyết định.</p></div>
          <div><h3>Kiểm tra trước khi dùng</h3><p>AI có thể trả lời rất tự tin nhưng vẫn sai. Đối chiếu với dữ liệu nguồn và không dùng câu trả lời làm căn cứ pháp lý.</p></div>
        </div>
        <aside className="notice micro-warning" aria-label="Quy tắc dữ liệu trước khi gửi">
          <div>
            <h3>Quy tắc xanh, vàng, đỏ của lớp</h3>
            <Image className="data-figure" src="/illustrations/data-rules.svg" width={480} height={102} alt="" unoptimized />
            <ul>
              <li><strong>Xanh:</strong> dùng dữ liệu giả lập hoặc công khai đã được phép.</li>
              <li><strong>Vàng:</strong> dữ liệu nội bộ hoặc cá nhân, không dùng trong V1.</li>
              <li><strong>Đỏ:</strong> bí mật, mật khẩu hoặc thông tin không được phép chia sẻ, dừng ngay.</li>
            </ul>
            <p>Nếu chưa rõ quyền, dừng. Tắt huấn luyện không thay thế phê duyệt. Nếu gửi nhầm, dừng, không gửi thêm hoặc chép dữ liệu vào báo cáo sự cố. Báo đầu mối theo quy trình đơn vị. Xóa chat không bảo đảm thu hồi hoàn toàn.</p>
          </div>
        </aside>
      </section>
      </LessonStep>
      <LessonStep index={2}>
      <section className="reading-card example" id="muc-4">
        <h2><span className="step">3</span>Xem mẫu: nhắc họp</h2>
        <div className="prose"><Content value={demo.body} /></div>
      </section>
      </LessonStep>
      <LessonStep index={3}>
      <section className="reading-card practice" id="muc-3">
        <h2><span className="step">4</span>Tự làm</h2>
        <ol className="micro-steps">
          <li><strong>Mở chat mới.</strong> Kiểm tra đúng tên miền <a href="https://chatgpt.com/">chatgpt.com</a>; chỉ đăng nhập hoặc đăng ký nếu được phép. Không chia sẻ mật khẩu hoặc mã xác thực. Nếu chưa có tài khoản, học theo cặp với người được phép hoặc dùng bản in và ghi chưa đánh giá thao tác độc lập.</li>
          <li><strong>Thử một yêu cầu ngắn.</strong> Gõ “Giải thích AI tạo sinh bằng 3 câu dễ hiểu cho người mới”. Đọc phản hồi rồi hỏi “Cho một ví dụ giả lập về công việc văn phòng”. Vị trí nút gửi có thể khác theo thiết bị.</li>
          <li><strong>Tạo bản nháp nhắc họp.</strong> Mở chat mới khi chuyển sang nhiệm vụ này. Dán <a href="#prompt">prompt mẫu</a> và <a href="#data">dữ liệu B01</a>. Kiểm tra toàn bộ nội dung và quyền sử dụng trước khi gửi.</li>
          <li><strong>Sửa rồi kiểm lại.</strong> Đối chiếu từng dòng với nguồn, nêu lỗi cụ thể và yêu cầu sửa trong cùng chat. Lưu bản đã kiểm trong trình soạn thảo cục bộ được phép và ghi thời gian gồm kiểm duyệt.</li>
        </ol>
        <section className="micro-copy" id="prompt">
          <h3>Prompt mẫu</h3>
          <Copy value={lesson.prompt} label="Sao chép prompt mẫu" />
          <pre>{lesson.prompt}</pre>
        </section>
        <section className="micro-copy" id="data">
          <h3>Dữ liệu B01 giả lập</h3>
          <Copy value={lesson.data} label="Sao chép dữ liệu" />
          <Accordion title="Xem dữ liệu giả lập"><pre>{lesson.data}</pre></Accordion>
        </section>
      </section>
      <section className="reading-card" id="exercise">
        <h2>Bài tập dành cho học viên</h2>
        <div className="prose"><Content value={exercise.body} /></div>
        <Accordion title={hints.title}><div className="prose"><Content value={hints.body} /></div></Accordion>
      </section>
      </LessonStep>
      <LessonStep index={4}>
      <section className="reading-card" id="review">
        <h2><span className="step">5</span>Kiểm chứng</h2>
        <KnowledgeCheck />
        <h3>Tự kiểm bản nháp</h3>
        <div className="checklist">{selfChecks.map(item => <label key={item}><input type="checkbox" />{item}</label>)}</div>
        <p>Nếu còn lỗi, sửa và đối chiếu lại hoặc nhờ bạn học kiểm cùng. Chỉ người học đánh dấu hoàn thành.</p>
        <LessonDone code="B01" />
      </section>
      </LessonStep>
      <LessonStep index={4}>
      <section className="reading-card" id="muc-7">
        <h2>Đọc thêm</h2>
        <Accordion title="Sao chép thủ công và cách học khi thiếu công cụ">
          <p>Trên Windows, bôi đen nội dung, dùng Ctrl+C rồi Ctrl+V. Trên Mac dùng Command thay Ctrl. Prompt là lời yêu cầu AI. OTP là mã xác thực một lần và phải giữ riêng.</p>
          <p>Bài này không cần tải tệp, tìm kiếm web, GPT tùy chỉnh hay gói trả phí. Có thể dùng Gemini dự phòng khi được phép. Bản in giúp luyện quy trình; nếu chỉ dùng bản in, ghi chưa đánh giá thao tác trực tiếp.</p>
          <div className="prose"><Content value={learnerNotes.body} /></div>
          <Link href="/safety">Xem hướng dẫn an toàn AI</Link>
        </Accordion>
        <div id="muc-6"><Accordion title="Bài tập về nhà (tùy điều kiện)"><div className="prose"><Content value={homework.body.replace(/^85–90: /, '')} /></div></Accordion></div>
      </section>
      </LessonStep>
      </LessonFlow>
      <nav className="pager" aria-label="Điều hướng bài học">
        <Link className="btn secondary" href="/learn">← Tổng quan học tập</Link>
        <Link href="/lab/?lesson=B01">Phòng thực hành</Link>
        <Link className="btn" href={nextHref}>Bài tiếp theo <Icon name="arrow" size={18} /></Link>
      </nav>
    </div>
  </div>;
}
