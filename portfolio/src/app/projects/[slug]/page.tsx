import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProblemSolvingCard } from "@/components/ProblemSolvingCard";
import { ScrollLink } from "@/components/ScrollLink";
import { ExternalLink, Placeholder, Tag } from "@/components/ui";
import { getProject, projects } from "@/data/projects";
import type { Project } from "@/data/types";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 pt-12 pb-24">
      <ScrollLink targetId="projects" className="text-sm text-sub transition-colors hover:text-ink">
        ← 프로젝트 목록
      </ScrollLink>

      <ProjectHeader project={project} />

      <Block title="개요">
        <p className="leading-relaxed text-sub">{project.overview}</p>
      </Block>

      <Block title="주요 기능">
        <ul className="list-disc space-y-2 pl-5 text-sub marker:text-faint">
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </Block>

      <Block title="아키텍처">
        <Architecture project={project} />
      </Block>

      <Block title="기술 스택">
        <StackList project={project} />
      </Block>

      <Block title="문제 해결">
        <div className="space-y-5">
          {project.problemSolving.map((item, index) => (
            <ProblemSolvingCard key={`${project.slug}-${index}`} item={item} index={index} />
          ))}
        </div>
      </Block>

      <Block title="회고">
        <ul className="space-y-3">
          {project.retrospective.map((line) => (
            <li key={line} className="border-l-2 border-line pl-4 leading-relaxed text-sub">
              {line}
            </li>
          ))}
        </ul>
      </Block>
    </article>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  const meta = [
    { label: "기간", value: project.period },
    { label: "팀", value: project.team },
    { label: "역할", value: project.roles.join(", ") },
    { label: "계기", value: project.context },
  ];

  return (
    <header className="mt-8 border-b border-line pb-10">
      {project.badge && (
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {project.badge}
        </span>
      )}
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{project.name}</h1>
      <p className="mt-3 text-lg leading-relaxed text-sub">{project.tagline}</p>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-4">
        {meta.map((item) => (
          <div key={item.label}>
            <dt className="text-faint">{item.label}</dt>
            <dd className="mt-1 font-medium">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.links.map((link, index) => (
          <ExternalLink key={link.href} href={link.href} variant={index === 0 ? "solid" : "outline"}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </header>
  );
}

function Architecture({ project }: { project: Project }) {
  if (!project.architectureImage) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-2xl border border-dashed border-line bg-panel text-sm">
        <Placeholder>아키텍처 다이어그램 추가 예정</Placeholder>
      </div>
    );
  }
  return (
    <Image
      src={project.architectureImage}
      alt={`${project.name} 아키텍처`}
      width={1600}
      height={900}
      className="h-auto w-full rounded-2xl border border-line"
    />
  );
}

function StackList({ project }: { project: Project }) {
  return (
    <dl className="divide-y divide-line rounded-2xl border border-line">
      {project.stack.map((group) => (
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

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="mb-5 text-xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
