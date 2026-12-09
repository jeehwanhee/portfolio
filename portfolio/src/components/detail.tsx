import type { ReactNode } from "react";
import type { LinkItem, ProblemSolving, StackGroup } from "@/data/types";
import { ProblemSolvingCard } from "./ProblemSolvingCard";
import { ExternalLink, Placeholder, Tag } from "./ui";

/** 프로젝트 · 경험 상세 페이지가 함께 쓰는 블록들 */

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

interface DetailHeaderProps {
  badge?: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  links: LinkItem[];
}

export function DetailHeader({ badge, title, subtitle, meta, links }: DetailHeaderProps) {
  return (
    <header className="mt-8 border-b border-line pb-10">
      {badge && (
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {badge}
        </span>
      )}
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 text-lg leading-relaxed text-sub">{subtitle}</p>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-4">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="text-faint">{item.label}</dt>
            <dd className="mt-1 font-medium">{item.value || <Placeholder />}</dd>
          </div>
        ))}
      </dl>

      {links.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          {links.map((link, index) => (
            <ExternalLink key={link.href} href={link.href} variant={index === 0 ? "solid" : "outline"}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      )}
    </header>
  );
}

export function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) return <Placeholder />;
  return (
    <ul className="list-disc space-y-2 pl-5 text-sub marker:text-faint">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function StackList({ stack }: { stack: StackGroup[] }) {
  if (stack.length === 0) return <Placeholder />;
  return (
    <dl className="divide-y divide-line rounded-2xl border border-line">
      {stack.map((group) => (
        <div key={group.category} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center">
          <dt className="w-32 shrink-0 text-sm font-semibold">{group.category}</dt>
          <dd className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ProblemSolvingList({ items, keyPrefix }: { items: ProblemSolving[]; keyPrefix: string }) {
  return (
    <div className="space-y-5">
      {items.map((item, index) => (
        <ProblemSolvingCard key={`${keyPrefix}-${index}`} item={item} index={index} />
      ))}
    </div>
  );
}

export function Retrospective({ lines }: { lines: string[] }) {
  if (lines.length === 0) return <Placeholder />;
  return (
    <ul className="space-y-3">
      {lines.map((line) => (
        <li key={line} className="border-l-2 border-line pl-4 leading-relaxed text-sub">
          {line}
        </li>
      ))}
    </ul>
  );
}
