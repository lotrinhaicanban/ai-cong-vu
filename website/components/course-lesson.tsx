import { OpenPlatform, PlatformPicker } from './platform';
import { cues, guides, quickExamples } from './lesson-guides';
import Image from 'next/image';
import Link from 'next/link';
import Copy from './copy';
import { KnowledgeCheck } from './knowledge-check';
import { LessonFlow, LessonReference, LessonStep } from './lesson-flow';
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

function Paragraphs({ value }: { value: string }) {
  return <div className="prose"><Content value={value.replace(/\n(?=\d+–\d+)/g, '\n\n')} /></div>;
}

export function CourseLesson({ lesson, code, checks, previousHref, nextHref }: {
  lesson: Lesson; code: string; checks: readonly string[]; previousHref?: string; nextHref?: string;
}) {
  const { intro, sections } = splitSections(lesson.body);
  const [goals, knowledge, instructions, demo, practice, homework, learnerNotes] = sections;
  const first = code === 'B01';
  const guide = guides[code];
  const cue = cues[code];
  const criteria = first ? selfChecks : [
    selfChecks[0], ...checks, 'Tôi đã thử biến thể trong bài tập, sửa sai và đối chiếu lại với nguồn.',
    'Tôi đã lưu bản dự thảo và ghi thời gian gồm cả bước kiểm tra. Tôi không ký hay phát hành.'
  ];
  const [exercise, hints] = splitSections(lesson.exercise).sections;

  return <div className="reading-layout micro-layout">
    <aside className="reading-aside">
      <Accordion title={'Mục lục bài ' + code}>
        <nav aria-label={'Mục lục bài ' + code}><ol className="micro-toc">
          {contents.map(([id, title]) => <li key={id}><a href={'#' + id}>{title}</a></li>)}
        </ol></nav>
      </Accordion>
      <ProgressBar showStorageNotice />
    </aside>
    <div className="reading-main studio-reading">
      <LessonFlow>
      <LessonStep index={0}>
      <section className="reading-card" id="muc-1" tabIndex={-1}>
        <h2><span className="step">1</span>Tình huống</h2>
        <p>{first ? 'Đơn vị A hư cấu cần một lời nhắc họp. Hãy viết nháp bằng mẫu B01 rồi đối chiếu lại với nguồn.' : guide[0]}</p>
        <LessonReference title="Mục tiêu và thời lượng">
          <p className="muted">{intro}</p>
          <div className="prose"><Content value={goals.body} /></div>
        </LessonReference>
      </section>
      </LessonStep>
      <LessonStep index={1}>
      <section className="reading-card" id="muc-2" tabIndex={-1}>
        <h2><span className="step">2</span>Hiểu nhanh</h2>
        <p>{cue.understand}</p>
        {first && <figure className="lesson-figure"><Image src="/illustrations/roles.svg" width={480} height={190} alt="" unoptimized /><figcaption>AI gợi ý và viết nháp. Bạn chọn nguồn, đối chiếu và quyết định có dùng hay không.</figcaption></figure>}
        <LessonReference title="Kiến thức và lưu ý">
        {first ? <>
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
        </> : <Paragraphs value={knowledge.body} />}
        </LessonReference>
      </section>
      </LessonStep>
      <LessonStep index={2}>
      <section className="reading-card example" id="muc-4" tabIndex={-1}>
        <h2><span className="step">3</span>Xem mẫu{first && ' · Nhắc họp'}</h2>
        <p className="lesson-mini-example">{quickExamples[code]}</p>
        <p>{cue.example}</p>
        <LessonReference title="Mở ví dụ đầy đủ">
          <Paragraphs value={instructions.body} />
          <div className="prose"><Content value={demo.body.replace(/\n(?=Bối cảnh:|Dữ liệu:|Đầu ra:|Kiểm soát:|Dán dữ liệu|Đầu ra minh họa|Đối chiếu)/g, '\n\n')} /></div></LessonReference>
      </section>
      </LessonStep>
      <LessonStep index={3}>
      <section className="reading-card practice" id="muc-3" tabIndex={-1}>
        <h2><span className="step">4</span>Tự làm</h2>
        <p>{cue.act}</p>
        <p className="lesson-data-note"><Icon name="shield" size={20} />Chỉ dùng dữ liệu giả lập đã được phép. Chưa rõ quyền thì dừng.</p>
        <PlatformPicker />
        <p>Dán prompt trước, rồi đến dữ liệu. Kiểm tra cả hai trước khi tự gửi.</p>
        <section className="micro-copy" id="prompt">
          <h3>Prompt mẫu</h3>
          <OpenPlatform />
          <Copy value={lesson.prompt} label="Sao chép prompt mẫu" />
          <LessonReference title="Xem prompt nguyên văn"><pre>{lesson.prompt}</pre></LessonReference>
        </section>
        <section className="micro-copy" id="data">
          <h3>Dữ liệu {code} giả lập</h3>
          <Copy value={lesson.data} label="Sao chép dữ liệu" />
          <Accordion title="Xem dữ liệu giả lập"><pre>{lesson.data}</pre></Accordion>
        </section>
        {first && <LessonReference title="Lần đầu mở chat?"><ol className="micro-steps">
          <li><strong>Mở chat mới.</strong> Kiểm tra đúng tên miền của nền tảng đã chọn; chỉ đăng nhập hoặc đăng ký nếu được phép. Không chia sẻ mật khẩu hoặc mã xác thực. Nếu chưa có tài khoản, học theo cặp với người được phép hoặc dùng bản in và ghi chưa đánh giá thao tác độc lập.</li>
          <li><strong>Thử một yêu cầu ngắn.</strong> Gõ “Giải thích AI tạo sinh bằng 3 câu dễ hiểu cho người mới”. Đọc phản hồi rồi hỏi “Cho một ví dụ giả lập về công việc văn phòng”. Vị trí nút gửi có thể khác theo thiết bị.</li>
          <li><strong>Tạo bản nháp nhắc họp.</strong> Mở chat mới khi chuyển sang nhiệm vụ này. Dán <a href="#prompt">prompt mẫu</a> và <a href="#data">dữ liệu B01</a>. Kiểm tra toàn bộ nội dung và quyền sử dụng trước khi gửi.</li>
          <li><strong>Sửa rồi kiểm lại.</strong> Đối chiếu từng dòng với nguồn, nêu lỗi cụ thể và yêu cầu sửa trong cùng chat. Lưu bản đã kiểm trong trình soạn thảo cục bộ được phép và ghi thời gian gồm kiểm duyệt.</li>
        </ol></LessonReference>}
        <div id="muc-5"><LessonReference title="Hướng dẫn thực hành"><h3>{practice.title}</h3><Paragraphs value={practice.body} /></LessonReference></div>
      </section>
      <section className="reading-card" id="exercise">
        <h2>Bài tập dành cho học viên</h2>
        <LessonReference title="Đề bài và gợi ý">
          <div className="prose"><Content value={exercise.body} /></div>
          <Accordion title={hints.title}><div className="prose"><Content value={hints.body} /></div></Accordion>
        </LessonReference>
      </section>
      </LessonStep>
      <LessonStep index={4}>
      <section className="reading-card" id="review" tabIndex={-1}>
        <h2><span className="step">5</span>Kiểm chứng</h2>
        <p>{cue.verify}</p>
        {first ? <KnowledgeCheck /> : <>
          <h3>{guide[1]}</h3>
          <Accordion title="Gợi ý tự kiểm"><p>{guide[2]}</p></Accordion>
        </>}
        <h3>Tự kiểm bản nháp</h3>
        <div className="checklist">{criteria.map(item => <label key={item}><input type="checkbox" />{item}</label>)}</div>
        <p>Nếu còn lỗi, sửa và đối chiếu lại hoặc nhờ bạn học kiểm cùng. Chỉ người học đánh dấu hoàn thành.</p>
        <LessonDone code={code} />
      </section>
      </LessonStep>
      <LessonStep index={4}>
      <section className="reading-card" id="muc-7">
        <h2>Đọc thêm</h2>
        {first && <Accordion title={knowledge.title}><Paragraphs value={knowledge.body} /></Accordion>}
        <Accordion title="Sao chép thủ công và cách học khi thiếu công cụ">
          <p>Trên Windows, bôi đen nội dung, dùng Ctrl+C rồi Ctrl+V. Trên Mac dùng Command thay Ctrl. Prompt là lời yêu cầu AI. OTP là mã xác thực một lần và phải giữ riêng.</p>
          <p>Có thể luyện với văn bản giả lập trên ChatGPT Free. Có thể dùng Gemini dự phòng khi được phép. Bản in giúp luyện quy trình; nếu chỉ dùng bản in, ghi chưa đánh giá thao tác trực tiếp.</p>
          <div className="prose"><Content value={learnerNotes.body} /></div>
          <Link href="/safety">Xem hướng dẫn an toàn AI</Link>
        </Accordion>
        <div id="muc-6"><Accordion title="Bài tập về nhà (tùy điều kiện)"><div className="prose"><Content value={homework.body} /></div></Accordion></div>
      </section>
      </LessonStep>
      </LessonFlow>
      <nav className="pager" aria-label="Điều hướng bài học">
        <Link className="btn secondary" href={previousHref ?? '/learn'}>← {previousHref ? 'Bài trước' : 'Tổng quan học tập'}</Link>
        <Link href={'/lab/?lesson=' + code}>Phòng thực hành</Link>
        <Link href={'/ung-dung/#' + code}>Thư viện ứng dụng</Link>
        <Link className="btn secondary" href={nextHref ?? '/learn'}>{nextHref ? 'Bài tiếp theo' : 'Xem tiến độ'} <Icon name="arrow" size={18} /></Link>
      </nav>
    </div>
  </div>;
}
