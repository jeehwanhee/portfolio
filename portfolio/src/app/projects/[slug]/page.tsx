import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Block,
  BulletList,
  DetailHeader,
  ProblemSolvingList,
  Retrospective,
  StackList,
} from "@/components/detail";
import { ScrollLink } from "@/components/ScrollLink";
import { Placeholder } from "@/components/ui";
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

      <DetailHeader
        badge={project.badge}
        title={project.name}
        subtitle={project.tagline}
        meta={[
          { label: "기간", value: project.period },
          { label: "팀", value: project.team },
          { label: "역할", value: project.roles.join(", ") },
          { label: "계기", value: project.context },
        ]}
        links={project.links}
      />

      <Block title="개요">
        <p className="leading-relaxed text-sub">{project.overview}</p>
      </Block>

      <Block title="주요 기능">
        <BulletList items={project.features} />
      </Block>

      <Block title="아키텍처">
        <Architecture project={project} />
      </Block>

      <Block title="기술 스택">
        <StackList stack={project.stack} />
      </Block>

      <Block title="문제 해결">
        <ProblemSolvingList items={project.problemSolving} keyPrefix={project.slug} />
      </Block>

      <Block title="회고">
        <Retrospective lines={project.retrospective} />
      </Block>
    </article>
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
