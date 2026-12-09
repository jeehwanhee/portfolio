import Link from "next/link";
import type { Experience } from "@/data/types";
import { Tag } from "./ui";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      href={`/experience/${experience.slug}`}
      className="group flex flex-col gap-6 rounded-2xl border border-line p-7 transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="font-mono text-sm text-faint">{experience.period}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight">
          {experience.company}
          <span className="ml-2 text-base font-medium text-sub">{experience.role}</span>
        </h3>
        <p className="mt-2 leading-relaxed text-sub">{experience.summary}</p>
        {experience.keyStack.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {experience.keyStack.map((tech) => (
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
