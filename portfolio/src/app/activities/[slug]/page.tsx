import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Block, DetailHeader, StackList } from "@/components/detail";
import { Markdown } from "@/components/Markdown";
import { ScrollLink } from "@/components/ScrollLink";
import { getActivities, getActivity } from "@/lib/content";

export function generateStaticParams() {
  return getActivities().map((activity) => ({ slug: activity.slug }));
}

export async function generateMetadata({ params }: PageProps<"/activities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivity(slug);
  if (!activity) return {};
  return { title: activity.title, description: activity.summary };
}

export default async function ActivityPage({ params }: PageProps<"/activities/[slug]">) {
  const { slug } = await params;
  const activity = getActivity(slug);
  if (!activity) notFound();

  const meta = [
    { label: "기간", value: activity.period },
    { label: "기관", value: activity.org },
    ...(activity.role ? [{ label: "역할", value: activity.role }] : []),
  ];

  return (
    <article className="mx-auto max-w-3xl px-6 pt-12 pb-24">
      <ScrollLink targetId="activities" className="text-sm text-sub transition-colors hover:text-ink">
        ← 활동 목록
      </ScrollLink>

      <DetailHeader title={activity.title} subtitle={activity.summary} meta={meta} links={activity.links} />

      {activity.stack.length > 0 && (
        <Block title="기술 스택">
          <StackList stack={activity.stack} />
        </Block>
      )}

      <div className="mt-14">
        <Markdown source={activity.body} />
      </div>
    </article>
  );
}
