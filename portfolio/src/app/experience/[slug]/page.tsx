import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, DetailHeader, StackList } from "@/components/detail";
import { Markdown } from "@/components/Markdown";
import { ScrollLink } from "@/components/ScrollLink";
import { getExperience, getExperiences } from "@/lib/content";

export function generateStaticParams() {
  return getExperiences().map((experience) => ({ slug: experience.slug }));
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

      {experience.stack.length > 0 && (
        <Block title="기술 스택">
          <StackList stack={experience.stack} />
        </Block>
      )}

      <div className="mt-14">
        <Markdown source={experience.body} />
      </div>
    </article>
  );
}
