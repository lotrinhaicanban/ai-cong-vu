import Link from 'next/link';
import { notFound } from 'next/navigation';
import lessons from '../../../content/lessons.json';
import Content from '../../../components/markdown';
import Copy from '../../../components/copy';

export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export default async function Lesson({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  const lesson = lessons[index];
  if (!lesson) notFound();

  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <>
      <Link href="/learn">← Giáo trình</Link>
      <h1>{lesson.title}</h1>
      <article><Content value={lesson.body} /></article>
      <section aria-labelledby="prompt-title">
        <h2 id="prompt-title">Prompt mẫu</h2>
        <pre>{lesson.prompt}</pre>
        <Copy value={lesson.prompt} label="Sao chép prompt mẫu" />
      </section>
      <section id="data" aria-labelledby="data-title">
        <h2 id="data-title">Dữ liệu thực hành giả lập</h2>
        <pre>{lesson.data}</pre>
        <Copy value={lesson.data} label="Sao chép dữ liệu" />
      </section>
      <section id="exercise" aria-labelledby="exercise-title">
        <h2 id="exercise-title">Bài tập dành cho học viên</h2>
        <article><Content value={lesson.exercise} /></article>
      </section>
      <nav className="actions" aria-label="Điều hướng bài học">
        {previous && <Link href={'/learn/' + previous.slug}>← Bài trước</Link>}
        {next && <Link className="btn" href={'/learn/' + next.slug}>Bài tiếp theo →</Link>}
        <Link href="/lab">Phòng thực hành</Link>
      </nav>
    </>
  );
}
