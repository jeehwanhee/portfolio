import type { ProblemSolving } from "@/data/types";
import { Placeholder } from "./ui";

const STEPS = [
  { key: "problem", label: "문제", dot: "bg-red-400" },
  { key: "approach", label: "접근", dot: "bg-amber-400" },
  { key: "result", label: "결과", dot: "bg-accent" },
] as const;

interface ProblemSolvingCardProps {
  item: ProblemSolving;
  index: number;
}

export function ProblemSolvingCard({ item, index }: ProblemSolvingCardProps) {
  return (
    <article className="rounded-2xl border border-line p-6 sm:p-8">
      <h3 className="flex items-baseline gap-3 text-lg font-bold tracking-tight">
        <span className="font-mono text-sm text-faint">#{index + 1}</span>
        {item.title || <Placeholder>제목 작성 예정</Placeholder>}
      </h3>
      <ol className="mt-6 space-y-5">
        {STEPS.map((step) => (
          <li key={step.key} className="grid gap-2 sm:grid-cols-[5rem_1fr]">
            <span className="flex items-center gap-2 text-sm font-semibold">
              <span className={`size-2 rounded-full ${step.dot}`} aria-hidden />
              {step.label}
            </span>
            <p className="leading-relaxed text-sub">{item[step.key] || <Placeholder />}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
