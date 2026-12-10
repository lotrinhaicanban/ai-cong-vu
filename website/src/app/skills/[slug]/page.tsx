import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { CopyButton } from "@/components/copy-button";
import { skill, skillCatalog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return skillCatalog.map(({ href }) => ({ slug: href.split("/").at(-1)! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: skillCatalog.find(({ href }) => href === "/skills/" + slug)?.title ?? "AI Skill" };
}

export default async function SkillPage({ params }: Props) {
  const { slug } = await params;
  const entry = skillCatalog.find(({ href }) => href === "/skills/" + slug);
  if (!entry) notFound();

  return (
    <div className="shell section">
      <Link className="back" href="/skills">← Thư viện AI Skills</Link>
      <header className="page-heading"><span className="code">{entry.code}</span><h1>{entry.title}</h1>
        <p>{entry.status}</p>
      </header>
      {entry.code === "SK01" && (
        <article className="readable">
          <p className="notice">SK01 mới chạy thử một phần và chưa được duyệt chuyên môn. Chỉ dùng để tạo dự thảo đào tạo.</p>
          <Link href="/lab" className="button solid">Thực hành SK01</Link>
          <Markdown prefix="skill">{skill.files["SKILL.md"]}</Markdown>
          <section id="quickstart">
            <h2>Bắt đầu với SK01</h2><Markdown prefix="quickstart">{skill.files["quickstart.md"]}</Markdown>
            <CopyButton text={skill.instructions} label="Sao chép hướng dẫn SK01" />
          </section>
          <section id="example"><h2>Ví dụ giả lập</h2><Markdown prefix="example">{skill.files["examples/demo.md"]}</Markdown></section>
          <section id="checklist"><h2>Checklist kiểm duyệt</h2><Markdown prefix="checklist">{skill.files["checklist.md"]}</Markdown></section>
          <section id="input"><h2>Phiếu nhập</h2><Markdown prefix="input">{skill.files["templates/input.md"]}</Markdown></section>
          <section id="draft"><h2>Khung nội dung dự thảo</h2><Markdown prefix="draft">{skill.files["templates/draft.md"]}</Markdown></section>
        </article>
      )}
    </div>
  );
}
