import Link from "next/link";
import { Tag } from "./ui";

type EntryCardProps = {
  href: string;
  period: string;
  title: string;
  subtitle?: string;
  summary: string;
  keyStack: string[];
};

/** 경험 · 활동 목록에 쓰는 가로형 카드 */
export function EntryCard({ href, period, title, subtitle, summary, keyStack }: EntryCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-6 rounded-2xl border border-line p-7 transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-mono text-sm text-faint">{period}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">
          {title}
          {subtitle && <span className="ml-2 text-base font-medium text-sub">{subtitle}</span>}
        </h3>
        <p className="mt-2 leading-relaxed text-sub">{summary}</p>
        {keyStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {keyStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        )}
      </div>
      <span className="shrink-0 text-sm font-semibold text-ink">
        자세히 보기 <span className="inline-block transition group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
