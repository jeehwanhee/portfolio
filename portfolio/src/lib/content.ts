import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import yaml from "js-yaml";
import type { Activity, CareerItem, Experience, LinkItem, Profile, Project, StackGroup } from "@/data/types";

/**
 * content/ 폴더의 마크다운 파일을 읽어 프로젝트 · 경험 데이터로 바꿉니다.
 * 빌드 시점에만 실행되며, 필수 값이 빠지면 어느 파일의 어느 값인지 알려주고 빌드를 멈춥니다.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");

type Frontmatter = Record<string, unknown>;

/** 모든 값을 글자 그대로 읽습니다. (기본 설정은 2026.10 을 숫자 2026.1 로 바꿔버림) */
const MATTER_OPTIONS = {
  engines: {
    yaml: (source: string) => (yaml.load(source, { schema: yaml.FAILSAFE_SCHEMA }) ?? {}) as object,
  },
};

class FieldReader {
  constructor(
    private readonly data: Frontmatter,
    private readonly file: string,
  ) {}

  private fail(key: string, expected: string): never {
    throw new Error(`[content] ${this.file}: '${key}' 값은 ${expected}이어야 합니다.`);
  }

  string(key: string): string {
    const value = this.data[key];
    if (typeof value !== "string" || value.trim() === "") this.fail(key, "비어 있지 않은 글자");
    return value;
  }

  optionalString(key: string): string | undefined {
    const value = this.data[key];
    if (value === undefined || value === null || value === "") return undefined;
    if (typeof value !== "string") this.fail(key, "글자");
    return value;
  }

  number(key: string, fallback: number): number {
    const value = this.data[key];
    if (value === undefined || value === "") return fallback;
    const parsed = Number(value);
    if (Number.isNaN(parsed)) this.fail(key, "숫자");
    return parsed;
  }

  stringList(key: string): string[] {
    const value = this.data[key];
    if (value === undefined || value === null) return [];
    if (!Array.isArray(value)) this.fail(key, "[a, b] 형태의 목록");
    return value.map(String);
  }

  links(key: string): LinkItem[] {
    const value = this.data[key];
    if (value === undefined || value === null) return [];
    if (!Array.isArray(value)) this.fail(key, "{ label, href } 목록");
    return value.map((item) => {
      const link = item as Partial<LinkItem>;
      if (typeof link.label !== "string" || typeof link.href !== "string") {
        this.fail(key, "{ label, href } 목록");
      }
      return { label: link.label, href: link.href };
    });
  }

  /** public/ 폴더의 이미지 경로만 받습니다. (/images/... 형태) */
  optionalImage(key: string): string | undefined {
    const value = this.optionalString(key);
    if (value !== undefined && !value.startsWith("/")) this.fail(key, "/images/파일명.png 처럼 / 로 시작하는 경로");
    return value;
  }

  career(key: string): CareerItem[] {
    const value = this.data[key];
    if (value === undefined || value === null) return [];
    if (!Array.isArray(value)) this.fail(key, "{ period, title, description } 목록");
    return value.map((item) => {
      const row = item as Partial<CareerItem>;
      if (typeof row.title !== "string" || row.title.trim() === "") this.fail(key, "title 이 있는 목록");
      return {
        period: typeof row.period === "string" ? row.period : "",
        title: row.title,
        description: typeof row.description === "string" && row.description !== "" ? row.description : undefined,
      };
    });
  }

  /** stack:\n  Backend: [Spring]\n  Infra: [AWS] → StackGroup[] */
  stack(key: string): StackGroup[] {
    const value = this.data[key];
    if (value === undefined || value === null) return [];
    if (typeof value !== "object" || Array.isArray(value)) this.fail(key, "'분류: [기술, ...]' 형태");
    return Object.entries(value as Record<string, unknown>).map(([category, items]) => ({
      category,
      items: Array.isArray(items) ? items.map(String) : [String(items)],
    }));
  }
}

function readCollection<T extends { order: number }>(
  folder: string,
  parse: (reader: FieldReader, slug: string, body: string) => T,
): T[] {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md") && !name.startsWith("_"))
    .map((name) => {
      const file = `content/${folder}/${name}`;
      const { data, content } = matter(fs.readFileSync(path.join(dir, name), "utf8"), MATTER_OPTIONS);
      return parse(new FieldReader(data, file), name.replace(/\.md$/, ""), content.trim());
    })
    .sort((a, b) => a.order - b.order);
}

export function getProjects(): Project[] {
  return readCollection("projects", (read, slug, body) => ({
    slug,
    order: read.number("order", 999),
    name: read.string("name"),
    tagline: read.string("tagline"),
    period: read.string("period"),
    context: read.optionalString("context") ?? "",
    team: read.optionalString("team") ?? "",
    roles: read.stringList("roles"),
    keyStack: read.stringList("keyStack"),
    badge: read.optionalString("badge"),
    cover: read.optionalImage("cover"),
    links: read.links("links"),
    stack: read.stack("stack"),
    body,
  }));
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getExperiences(): Experience[] {
  return readCollection("experience", (read, slug, body) => ({
    slug,
    order: read.number("order", 999),
    company: read.string("company"),
    role: read.string("role"),
    period: read.string("period"),
    summary: read.string("summary"),
    keyStack: read.stringList("keyStack"),
    links: read.links("links"),
    stack: read.stack("stack"),
    body,
  }));
}

export function getExperience(slug: string): Experience | undefined {
  return getExperiences().find((experience) => experience.slug === slug);
}

export function getActivities(): Activity[] {
  return readCollection("activities", (read, slug, body) => ({
    slug,
    order: read.number("order", 999),
    title: read.string("title"),
    org: read.string("org"),
    role: read.optionalString("role") ?? "",
    period: read.string("period"),
    summary: read.string("summary"),
    keyStack: read.stringList("keyStack"),
    links: read.links("links"),
    stack: read.stack("stack"),
    body,
  }));
}

export function getActivity(slug: string): Activity | undefined {
  return getActivities().find((activity) => activity.slug === slug);
}

export function getProfile(): Profile {
  const file = "content/profile.md";
  const { data } = matter(fs.readFileSync(path.join(CONTENT_DIR, "profile.md"), "utf8"), MATTER_OPTIONS);
  const read = new FieldReader(data, file);
  return {
    name: read.string("name"),
    nameEn: read.string("nameEn"),
    role: read.string("role"),
    email: read.string("email"),
    headline: read.string("headline").trim(),
    intro: read.string("intro").trim(),
    career: read.career("career"),
    links: read.links("links"),
    skills: read.stack("skills"),
  };
}
