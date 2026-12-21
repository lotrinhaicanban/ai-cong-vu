import { CourseLesson } from '../../../components/course-lesson';
import { practice } from '../../lab/tasks';
import Link from 'next/link';
import Image from 'next/image';
import { lessonOverview } from '../../../components/lesson-guides';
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

  const { goal, topic } = lessonOverview(code);

  return <>
    <Link className="back" href="/learn">← Giáo trình</Link>
    <header className="page-heading lesson-start">
      <div className="lesson-meta"><span className="pill">{code} · Bài {index + 1}/{lessons.length}</span><span><Icon name="clock" size={17} />{duration}</span><span>Bản nháp v{lesson.version}</span></div>
      <div className="lesson-start-heading">
        <h1>{name ?? lesson.title}</h1>
        <Image src={`/illustrations/topic-${topic}.svg`} width={92} height={72} alt="" unoptimized />
      </div>
      <p>{goal}</p>
      <a className="btn" href="#muc-3">Bắt đầu thực hành <Icon name="arrow" size={18} /></a>
    </header>
    <CourseLesson key={code} lesson={lesson} code={code}
      checks={practice.find(task => task.lesson.slug === slug)!.checks}
      previousHref={previous && '/learn/' + previous.slug}
      nextHref={next && '/learn/' + next.slug} />
  </>;
}
