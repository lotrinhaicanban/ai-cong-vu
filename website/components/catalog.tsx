import Link from 'next/link';
import lessons from '../content/lessons.json';
import skills from '../content/skills.json';
import { Icon, type IconName } from './icon';
import { LessonStatus } from './progress';

export const skillNames = ['Soạn thảo công văn', 'Lập báo cáo', 'Tóm tắt văn bản', 'Số hóa và trích xuất', 'Kiểm tra thể thức'];

export function LessonCards() {
  return <ul className="lesson-grid">{lessons.map(lesson => {
    const [code, name] = lesson.title.split(' — ');
    const duration = lesson.body.match(/\b\d+ phút/)?.[0];
    return <li key={lesson.slug}><Link href={'/learn/' + lesson.slug} className="card card-link">
      <div className="card-meta"><span className="pill">{code}</span><LessonStatus code={code} /></div>
      <h3>{name ?? lesson.title}</h3>
      <div className="card-meta muted"><span><Icon name="clock" size={16} />{duration}</span><Icon name="arrow" size={18} /></div>
    </Link></li>;
  })}</ul>;
}

const skillIcons: IconName[] = ['file', 'layers', 'book', 'lab', 'shield'];

export function SkillCards() {
  return <ul className="skill-grid">{skills.map((skill, index) =>
    <li key={skill.slug}><Link href={'/skills/' + skill.slug} className="card card-link">
      <div className="card-meta"><span className="icon-tile"><Icon name={skillIcons[index]} /></span><span className="muted">SK0{index + 1}</span></div>
      <h3>{skillNames[index]}</h3>
      <div className="card-meta muted"><span>{skill.slug.startsWith('sk04-') ? 'Đang hoàn thiện' : 'Bản nháp v' + skill.version}</span><Icon name="arrow" size={18} /></div>
    </Link></li>)}</ul>;
}

export function PageHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return <header className="page-heading"><h1>{title}</h1>{children}</header>;
}
