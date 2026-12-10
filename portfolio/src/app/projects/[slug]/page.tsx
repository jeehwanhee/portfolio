import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, DetailHeader, StackList } from "@/components/detail";
import { Markdown } from "@/components/Markdown";
import { ScrollLink } from "@/components/ScrollLink";
import { getProject, getProjects } from "@/lib/content";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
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

      {project.stack.length > 0 && (
        <Block title="기술 스택">
          <StackList stack={project.stack} />
        </Block>
      )}

      <div className="mt-14">
        <Markdown source={project.body} />
      </div>
    </article>
  );
}
