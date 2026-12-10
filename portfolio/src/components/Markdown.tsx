import type { Element, ElementContent } from "hast";
import { Children, type ReactNode } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { Placeholder } from "./ui";

/** 줄 맨 앞의 **문제** / **접근** / **결과** 는 단계 표시로 바뀝니다. */
const STEPS: Record<string, string> = {
  문제: "bg-red-400",
  접근: "bg-amber-400",
  결과: "bg-accent",
};
const STEP_LINE = /^[ \t]*\*\*(문제|접근|결과)\*\*/gm;
const PLACEHOLDER_TEXT = "작성 예정";

/** 단계 줄을 빈 줄 없이 붙여 써도 각각 다른 문단이 되도록 앞에 빈 줄을 넣습니다. */
function separateStepLines(source: string): string {
  return source.replace(STEP_LINE, (line) => `\n${line}`);
}

function textOf(node: ElementContent | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value;
  if (node.type === "element") return node.children.map(textOf).join("");
  return "";
}

function stepOf(node: Element | undefined): string | undefined {
  const first = node?.children[0];
  if (first?.type !== "element" || first.tagName !== "strong") return undefined;
  const label = textOf(first).trim();
  return label in STEPS ? label : undefined;
}

function StepRow({ label, children }: { label: string; children: ReactNode[] }) {
  const isEmpty = children.every((child) => typeof child === "string" && child.trim() === "");
  return (
    <div className="mt-4 grid gap-1 sm:grid-cols-[4.5rem_1fr]">
      <span className="flex items-center gap-2 text-sm font-semibold sm:h-7">
        <span className={`size-2 rounded-full ${STEPS[label]}`} aria-hidden />
        {label}
      </span>
      <p className="leading-7 text-sub">{isEmpty ? <Placeholder /> : children}</p>
    </div>
  );
}

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-14 mb-5 text-xl font-bold tracking-tight first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 border-t border-line pt-6 text-lg font-bold tracking-tight">{children}</h3>
  ),
  p: ({ node, children }) => {
    const step = stepOf(node);
    if (step) return <StepRow label={step}>{Children.toArray(children).slice(1)}</StepRow>;
    if (textOf(node).trim() === PLACEHOLDER_TEXT) {
      return (
        <p className="my-4">
          <Placeholder />
        </p>
      );
    }
    return <p className="my-4 leading-7 text-sub">{children}</p>;
  },
  ul: ({ children }) => <ul className="my-4 list-disc space-y-2 pl-5 text-sub marker:text-faint">{children}</ul>,
  ol: ({ children }) => <ol className="my-4 list-decimal space-y-2 pl-5 text-sub marker:text-faint">{children}</ol>,
  li: ({ children }) => <li className="leading-7">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
  a: ({ href = "", children }) => {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-2 border-line pl-4 text-sub">{children}</blockquote>
  ),
  code: ({ className, children }) =>
    className ? (
      <code className={className}>{children}</code>
    ) : (
      <code className="rounded bg-panel px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{children}</code>
    ),
  pre: ({ children }) => (
    <pre className="my-6 overflow-x-auto rounded-xl bg-ink p-5 font-mono text-sm leading-6 text-white">
      {children}
    </pre>
  ),
  img: ({ src, alt }) => (
    // 마크다운 이미지는 크기를 알 수 없어 next/image 대신 img 를 씁니다.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" className="mx-auto my-6 block h-auto max-w-full rounded-2xl border border-line" />
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-line bg-panel px-4 py-2 font-semibold">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-4 py-2 text-sub">{children}</td>,
  hr: () => <hr className="my-10 border-line" />,
};

export function Markdown({ source }: { source: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {separateStepLines(source)}
    </ReactMarkdown>
  );
}
