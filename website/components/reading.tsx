import Content from './markdown';

export function splitSections(markdown: string) {
  const [intro, ...rest] = ('\n' + markdown).split(/(?=^## )/m);
  return {
    intro: intro.trim(),
    sections: rest.map((part, index) => {
      const line = part.indexOf('\n');
      return { id: 'muc-' + (index + 1), title: part.slice(3, line), body: part.slice(line + 1).trim() };
    }),
  };
}

export function Accordion({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return <details className="accordion" id={id}><summary>{title}</summary><div className="accordion-body">{children}</div></details>;
}

export function ReadingSection({ id, title, body, kind = '' }: { id: string; title: string; body: string; kind?: string }) {
  return <section className={'reading-card ' + kind} id={id}><h2>{title}</h2><div className="prose"><Content value={body} /></div></section>;
}
