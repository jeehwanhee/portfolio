import Link from "next/link";
import type { Project } from "@/data/types";
import { CoverImage } from "./CoverImage";
import { Tag } from "./ui";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col rounded-2xl border border-line p-7 transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
    >
      {project.cover && (
        <CoverImage
          src={project.cover}
          alt={`${project.name} 대표 이미지`}
          sizes="(min-width: 768px) 450px, 100vw"
          className="mb-6 transition group-hover:border-ink/20"
        />
      )}
      <div className="flex items-center justify-between text-sm">
        <span className="font-mono text-faint">{number}</span>
        {project.badge && (
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
            {project.badge}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-xl font-bold tracking-tight">{project.name}</h3>
      <p className="mt-2 leading-relaxed text-sub">{project.tagline}</p>

      <dl className="mt-6 space-y-1 text-sm">
        <div className="flex gap-3">
          <dt className="w-10 shrink-0 text-faint">기간</dt>
          <dd>{project.period}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-10 shrink-0 text-faint">역할</dt>
          <dd>{project.roles.join(", ")}</dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.keyStack.map((tech) => (
          <Tag key={tech}>{tech}</Tag>
        ))}
      </div>

      <span className="mt-auto pt-8 text-sm font-semibold text-ink">
        자세히 보기 <span className="inline-block transition group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
