import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  eyebrow: string;
  title?: string;
  children: ReactNode;
}

const EYEBROW_CLASS = "text-sm font-semibold tracking-wide text-accent";

// title 을 비우면 작은 영문 표시(eyebrow)가 섹션 제목(h2) 역할을 한다.
export function Section({ id, eyebrow, title, children }: SectionProps) {
  if (!title) {
    return (
      <section id={id} className="mx-auto max-w-5xl px-6 py-20">
        <h2 className={EYEBROW_CLASS}>{eyebrow}</h2>
        <div className="mt-6">{children}</div>
      </section>
    );
  }

  return (
    <section id={id} className="mx-auto max-w-5xl px-6 py-20">
      <p className={EYEBROW_CLASS}>{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-panel px-2 py-1 text-xs font-medium text-sub">{children}</span>
  );
}

export function Placeholder({ children = "작성 예정" }: { children?: ReactNode }) {
  return <span className="text-faint italic">{children}</span>;
}

interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
}

export function ExternalLink({ href, children, variant = "outline" }: ExternalLinkProps) {
  const style =
    variant === "solid"
      ? "bg-ink text-white hover:bg-ink/85"
      : "border border-line text-ink hover:border-ink";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${style}`}
    >
      {children}
      <span aria-hidden>↗</span>
    </a>
  );
}
