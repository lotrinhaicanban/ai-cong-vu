import Link from 'next/link';
import { notFound } from 'next/navigation';
import skills from '../../../content/skills.json';
import Content from '../../../components/markdown';
import Copy from '../../../components/copy';
import { PageHeading, skillNames } from '../../../components/catalog';
import { Accordion, splitSections } from '../../../components/reading';
import { Icon } from '../../../components/icon';

export function generateStaticParams() {
  return skills.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;

export default async function Skill({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = skills.findIndex(entry => entry.slug === slug);
  const skill = skills[index];
  if (!skill) notFound();
  const { intro, sections } = splitSections(skill.prompt.replace(/^# .*\n/, ''));

  return <>
    <Link className="back" href="/skills">← AI Skills</Link>
    <PageHeading title={skillNames[index]}><p><span className="pill">SK0{index + 1}</span> {skill.title} · Bản nháp</p></PageHeading>
    <div className="reading-layout">
      <aside className="reading-aside"><nav className="toc" aria-label="Quy trình Skill"><strong>Các bước thực hiện</strong><ol>{sections.map(section => <li key={section.id}><a href={'#' + section.id}>{section.title}</a></li>)}</ol></nav></aside>
      <div className="reading-main">
        <section className="reading-card practice"><h2>Quickstart trên ChatGPT</h2><div className="prose"><Content value={intro} /></div><Copy value={skill.prompt} label="Sao chép quickstart nguyên văn" /><Accordion title="Xem prompt nguyên văn"><pre>{skill.prompt}</pre></Accordion></section>
        {sections.map((section, i) => <section className="reading-card" id={section.id} key={section.id}><h2><span className="step">{i + 1}</span>{section.title}</h2><div className="prose"><Content value={section.body} /></div></section>)}
        <Link className="btn" href={'/lab/?skill=' + slug.split('-')[0].toUpperCase()}>Mở phòng thực hành <Icon name="arrow" size={18} /></Link>
      </div>
    </div>
  </>;
}
