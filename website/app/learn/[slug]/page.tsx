import { CourseLesson } from '../../../components/course-lesson';
import { practice } from '../../lab/tasks';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import lessons from '../../../content/lessons.json';
import { Icon } from '../../../components/icon';

import { splitSections } from '../../../components/reading';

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
  const { intro } = splitSections(lesson.body);
  const duration = intro.match(/\b\d+ phút/)?.[0];
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return <>
    <Link className="back" href="/learn">← Giáo trình</Link>
    <header className="page-heading">
      <div className="lesson-meta"><span className="pill">{code} · Bài {index + 1}/{lessons.length}</span><span><Icon name="clock" size={17} />{duration}</span><span>Bản nháp v{lesson.version}</span></div>
      <h1>{name ?? lesson.title}</h1>
      <p>27 phút lý thuyết · 63 phút thực hành với dữ liệu giả lập</p>
    </header>
    <CourseLesson key={code} lesson={lesson} code={code}
      checks={practice.find(task => task.lesson.slug === slug)!.checks}
      previousHref={previous && '/learn/' + previous.slug}
      nextHref={next && '/learn/' + next.slug} />
  </>;
}
