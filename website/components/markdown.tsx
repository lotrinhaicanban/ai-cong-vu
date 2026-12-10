import Markdown from 'react-markdown';
import gfm from 'remark-gfm';

export default function Content({ value }: { value: string }) {
  return (
    <Markdown
      remarkPlugins={[gfm]}
      skipHtml
      disallowedElements={['img']}
      components={{
        a: ({ href, children }) =>
          href?.startsWith('https://') || href === '#data' || href === '#exercise'
            ? <a href={href}>{children}</a>
            : <span>{children}</span>,
        table: ({ children }) => (
          <div className="table-scroll" role="region" aria-label="Bảng dữ liệu" tabIndex={0}>
            <table>{children}</table>
          </div>
        ),
      }}
    >
      {value}
    </Markdown>
  );
}
