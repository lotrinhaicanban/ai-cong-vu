import { IntroLesson } from '../../../components/intro-lesson';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import lessons from '../../../content/lessons.json';
import Content from '../../../components/markdown';
import Copy from '../../../components/copy';
import { Icon } from '../../../components/icon';
import { LessonDone, ProgressBar } from '../../../components/progress';
import { Accordion, ReadingSection, splitSections } from '../../../components/reading';

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export default async function Lesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = lessons.findIndex(row => row.slug === slug);
  const lesson = lessons[index];
  if (!lesson) notFound();

  const [code, name] = lesson.title.split(' — ');
  const { intro, sections } = splitSections(lesson.body);
  const duration = intro.match(/\b\d+ phút/)?.[0];
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return <>
    <Link className="back" href="/learn">← Giáo trình</Link>
    <header className="page-heading">
      <div className="lesson-meta"><span className="pill">{code} · Bài {index + 1}/{lessons.length}</span><span><Icon name="clock" size={17} />{duration}</span><span>Bản nháp v{lesson.version}</span></div>
      <h1>{name ?? lesson.title}</h1>
      {code === 'B01'
        ? <p>27 phút lý thuyết · 63 phút thực hành với dữ liệu giả lập</p>
        : <p>Nội dung học viên. Giáo án dành cho giảng viên và đáp án riêng được quản lý ngoài website.</p>}
    </header>
    {code === 'B01' && next ? <IntroLesson lesson={lesson} nextHref={'/learn/' + next.slug} /> : <div className="reading-layout">
      <aside className="reading-aside">
        <nav className="toc" aria-label="Mục lục"><strong>Mục lục</strong><ul>
          {sections.map(section => <li key={section.id}><a href={'#' + section.id}>{section.title}</a></li>)}
          <li><a href="#prompt">Prompt mẫu</a></li><li><a href="#data">Dữ liệu giả lập</a></li><li><a href="#exercise">Bài tập học viên</a></li><li><a href="#review">Tự đánh giá</a></li>
        </ul></nav>
        <ProgressBar />
      </aside>
      <div className="reading-main">
        <div className="callout prose"><Icon name="info" /><div><Content value={intro} /></div></div>
        {sections.map((section, i) => <ReadingSection key={section.id} {...section} kind={i === 3 ? 'example' : i === 4 ? 'practice' : ''} />)}
        <section className="reading-card practice" id="prompt"><h2>Prompt mẫu</h2><Copy value={lesson.prompt} label="Sao chép prompt mẫu" /><pre>{lesson.prompt}</pre></section>
        <section className="reading-card" id="data"><h2>Dữ liệu thực hành giả lập</h2><Copy value={lesson.data} label="Sao chép dữ liệu" /><Accordion title="Xem dữ liệu giả lập"><pre>{lesson.data}</pre></Accordion></section>
        <section className="reading-card" id="exercise">
          <h2>Bài tập dành cho học viên</h2>
          {splitSections(lesson.exercise).sections.map(({ title, body }) => title === 'Gợi ý'
            ? <Accordion key={title} title={title}><div className="prose"><Content value={body} /></div></Accordion>
            : <div className="prose" key={title}><h3>{title}</h3><Content value={body} /></div>)}
        </section>
        <section className="reading-card" id="review"><h2>Tự đánh giá</h2>
          <div className="checklist">
            <label><input type="checkbox" />Tôi đã thực hành với dữ liệu giả lập được phép.</label>
            <label><input type="checkbox" />Tôi đã đối chiếu kết quả với dữ liệu nguồn.</label>
          </div>
          <LessonDone code={code} />
        </section>
        <nav className="pager" aria-label="Điều hướng bài học">
          {previous && <Link className="btn secondary" href={'/learn/' + previous.slug}>← Bài trước</Link>}
          {next && <Link className="btn" href={'/learn/' + next.slug}>Bài tiếp theo →</Link>}
          <Link href={'/lab/?lesson=' + code}>Phòng thực hành</Link>
        </nav>
      </div>
    </div>}
  </>;
}
