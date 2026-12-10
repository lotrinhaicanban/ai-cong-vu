import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { lessons, skillCatalog } from "@/lib/content";

export function LessonCards({ objectives = false }: { objectives?: boolean }) {
  return (
    <ul className="lesson-grid">
      {lessons.map((lesson) => (
        <li className="card" key={lesson.code}>
          <Link href={lesson.href} className="card-link">
            <div className="card-meta"><span className="code">{lesson.code}</span><span>{lesson.duration}</span></div>
            <h3>{lesson.title}</h3>
            {objectives && (
              <ul className="card-objectives">
                {lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}
              </ul>
            )}
            <div className="card-end"><span>Bản nháp v{lesson.version}</span><ArrowRight size={18} aria-hidden /></div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SkillCards() {
  return (
    <ul className="skill-grid">
      {skillCatalog.map(({ code, title, href, status }) => (
        <li className="card" key={code}>
          <Link href={href} className="card-link">
            <span className="code">{code}</span>
            <h3>{title}</h3>
            <div className="card-end">
              <span>{status}</span>
              <ArrowRight size={18} aria-hidden />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
