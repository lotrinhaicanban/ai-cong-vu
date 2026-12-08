import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/copy-button";
import { headings, Markdown } from "@/components/markdown";
import { lessons } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.href.split("/").at(-1)! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: lessons.find((lesson) => lesson.href === "/learn/" + slug)?.title ?? "Bài học" };
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const index = lessons.findIndex((lesson) => lesson.href === "/learn/" + slug);
  const lesson = lessons[index];
  if (!lesson) notFound();
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <div className="shell section">
      <Link className="back" href="/learn">← Giáo trình</Link>
      <header className="page-heading">
        <span className="code">{lesson.code}</span>
        <h1>{lesson.title}</h1>
        <p>{lesson.duration} · Bản nháp v{lesson.version} · Chưa dạy thử</p>
      </header>
      <div className="reading-grid">
        <nav className="toc" aria-label="Mục lục">
          <strong>Mục lục</strong>
          <ul>
            {headings(lesson.lesson, "lesson").map(({ id, title }) => <li key={id}><a href={"#" + id}>{title}</a></li>)}
            <li><a href="#prompt">Prompt và dữ liệu giả lập</a></li>
            <li><a href="#exercise">Bài tập thực hành</a></li>
          </ul>
        </nav>
        <article>
          <Markdown prefix="lesson">{lesson.lesson}</Markdown>
          <section className="inset" id="prompt">
            <h2>Prompt và dữ liệu giả lập</h2>
            <pre>{lesson.prompt}</pre>
            <CopyButton text={lesson.prompt} />
          </section>
          <section id="exercise"><h2>Bài tập thực hành</h2><Markdown prefix="exercise">{lesson.exercise}</Markdown></section>
          <nav className="pager" aria-label="Điều hướng bài học">
            {previous && <Link href={previous.href}>← {previous.code} · {previous.title}</Link>}
            {next && <Link href={next.href}>{next.code} · {next.title} →</Link>}
          </nav>
        </article>
      </div>
    </div>
  );
}
