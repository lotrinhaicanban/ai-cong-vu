import Link from 'next/link';
import { notFound } from 'next/navigation';
import skills from '../../../content/skills.json';
import Content from '../../../components/markdown';
import Copy from '../../../components/copy';

export function generateStaticParams() {
  return skills.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export default async function Skill({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const skill = skills.find((entry) => entry.slug === slug);
  if (!skill) notFound();

  return (
    <>
      <Link href="/skills">← AI Skills</Link>
      <h1>{skill.title}</h1>
      <Copy value={skill.prompt} label="Sao chép quickstart nguyên văn" />
      <article><Content value={skill.prompt.replace(/^# .*\n/, '')} /></article>
      <div className="actions"><Link className="btn" href="/lab">Thực hành với dữ liệu giả lập</Link></div>
    </>
  );
}
