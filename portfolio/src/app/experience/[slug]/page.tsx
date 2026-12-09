import type { Metadata } from "next";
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
import { experiences, getExperience } from "@/data/experiences";

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) return {};
  return { title: experience.company, description: experience.summary };
}

export default async function ExperiencePage({ params }: PageProps<"/experience/[slug]">) {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 pt-12 pb-24">
      <ScrollLink targetId="experience" className="text-sm text-sub transition-colors hover:text-ink">
        ← 경험 목록
      </ScrollLink>

      <DetailHeader
        title={experience.company}
        subtitle={experience.summary}
        meta={[
          { label: "기간", value: experience.period },
          { label: "직무", value: experience.role },
        ]}
        links={experience.links}
      />

      <Block title="개요">
        {experience.overview ? (
          <p className="leading-relaxed text-sub">{experience.overview}</p>
        ) : (
          <Placeholder />
        )}
      </Block>

      <Block title="주요 업무">
        <BulletList items={experience.tasks} />
      </Block>

      <Block title="기술 스택">
        <StackList stack={experience.stack} />
      </Block>

      <Block title="문제 해결">
        <ProblemSolvingList items={experience.problemSolving} keyPrefix={experience.slug} />
      </Block>

      <Block title="회고">
        <Retrospective lines={experience.retrospective} />
      </Block>
    </article>
  );
}
