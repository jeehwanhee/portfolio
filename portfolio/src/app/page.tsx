import { EntryCard } from "@/components/EntryCard";
import { HashCleaner } from "@/components/HashCleaner";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { ProjectCard } from "@/components/ProjectCard";
import { ScrollLink } from "@/components/ScrollLink";
import { ExternalLink, Section, Tag } from "@/components/ui";
import type { Profile } from "@/data/types";
import { getActivities, getExperiences, getProfile, getProjects } from "@/lib/content";

export default function Home() {
  const profile = getProfile();
  const projects = getProjects();
  const experiences = getExperiences();
  const activities = getActivities();

  return (
    <>
      <HashCleaner />
      <PersonJsonLd profile={profile} />
      <Hero profile={profile} />
      <Section id="projects" eyebrow="Projects" title="만든 것들">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Section>
      <Section id="experience" eyebrow="Experience" title="경험">
        <div className="space-y-6">
          {experiences.map((experience) => (
            <EntryCard
              key={experience.slug}
              href={`/experience/${experience.slug}`}
              period={experience.period}
              title={experience.company}
              subtitle={experience.role}
              summary={experience.summary}
              keyStack={experience.keyStack}
            />
          ))}
        </div>
      </Section>
      {activities.length > 0 && (
        <Section id="activities" eyebrow="Activities" title="활동">
          <div className="space-y-6">
            {activities.map((activity) => (
              <EntryCard
                key={activity.slug}
                href={`/activities/${activity.slug}`}
                period={activity.period}
                title={activity.title}
                subtitle={activity.org}
                summary={activity.summary}
                keyStack={activity.keyStack}
              />
            ))}
          </div>
        </Section>
      )}
      <div className="bg-panel">
        <Section id="skills" eyebrow="Skills" title="기술 스택">
          <SkillTable skills={profile.skills} />
        </Section>
      </div>
      <Section id="contact" eyebrow="Contact" title="연락하기">
        <Contact profile={profile} />
      </Section>
    </>
  );
}

function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-24 pb-16 sm:pt-32">
      <p className="font-mono text-sm text-accent">{profile.role}</p>
      <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight whitespace-pre-line sm:text-5xl sm:leading-tight">
        {profile.headline}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sub">{profile.intro}</p>
      <ul className="mt-8 space-y-2.5 border-l-2 border-line pl-5">
        {profile.career.map((item) => (
          <li key={item.title} className="grid gap-x-5 sm:grid-cols-[7.5rem_1fr]">
            <span className="font-mono text-sm leading-6 text-faint">{item.period}</span>
            <span className="leading-6">
              <span className="font-semibold">{item.title}</span>
              {item.description && <span className="text-sub"> | {item.description}</span>}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <ScrollLink
          targetId="projects"
          className="rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink/85"
        >
          프로젝트 보기
        </ScrollLink>
        {profile.links[0] && (
          <ExternalLink href={profile.links[0].href}>{profile.links[0].label}</ExternalLink>
        )}
      </div>
    </section>
  );
}

function SkillTable({ skills }: { skills: Profile["skills"] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {skills.map((group) => (
        <div key={group.category} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center">
          <span className="w-36 shrink-0 text-sm font-semibold">{group.category}</span>
          <div className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <Tag key={item}>{item}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Contact({ profile }: { profile: Profile }) {
  return (
    <div>
      <a
        href={`mailto:${profile.email}`}
        className="text-2xl font-semibold tracking-tight underline decoration-line underline-offset-8 transition-colors hover:decoration-ink sm:text-3xl"
      >
        {profile.email}
      </a>
      <div className="mt-8 flex flex-wrap gap-3">
        {profile.links.map((link) => (
          <ExternalLink key={link.href} href={link.href}>
            {link.label}
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}
