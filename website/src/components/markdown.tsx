import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

function headingId(prefix: string, heading: string) {
  return prefix + "-" + heading.toLowerCase().normalize("NFD")
    .replace(/\p{M}/gu, "").replaceAll("đ", "d").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function headings(markdown: string, prefix: string) {
  return Array.from(markdown.matchAll(/^## (.+)$/gm), ([, title]) => ({
    title, id: headingId(prefix, title),
  }));
}

export function Markdown({ children, prefix }: { children: string; prefix: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        skipHtml
        disallowedElements={["img"]}
        remarkPlugins={[remarkGfm]}
        urlTransform={(url) => {
          const safe = defaultUrlTransform(url);
          return /^(https:\/\/|\/(?!\/)|#)/.test(safe) && !safe.includes("\\") ? safe : undefined;
        }}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,
          h2: ({ children }) => <h3 id={headingId(prefix, String(children))}>{children}</h3>,
          table: ({ children }) => (
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Bảng dữ liệu">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
