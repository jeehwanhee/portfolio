export type LinkItem = {
  label: string;
  href: string;
};

export type CareerItem = {
  period: string;
  title: string;
  description?: string;
};

export type StackGroup = {
  category: string;
  items: string[];
};

/** content/projects/*.md 한 개 */
export type Project = {
  slug: string;
  order: number;
  name: string;
  tagline: string;
  period: string;
  context: string;
  team: string;
  roles: string[];
  keyStack: string[];
  badge?: string;
  /** public/ 기준 이미지 경로 (예: /images/ptpt/cover.png). 카드와 상세 상단에 표시 */
  cover?: string;
  links: LinkItem[];
  stack: StackGroup[];
  /** frontmatter 아래의 마크다운 본문 */
  body: string;
};

/** content/experience/*.md 한 개 */
export type Experience = {
  slug: string;
  order: number;
  company: string;
  role: string;
  period: string;
  summary: string;
  keyStack: string[];
  links: LinkItem[];
  stack: StackGroup[];
  body: string;
};

/** content/activities/*.md 한 개 */
export type Activity = {
  slug: string;
  order: number;
  title: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  keyStack: string[];
  links: LinkItem[];
  stack: StackGroup[];
  body: string;
};

/** content/profile.md */
export type Profile = {
  name: string;
  nameEn: string;
  role: string;
  email: string;
  headline: string;
  intro: string;
  career: CareerItem[];
  links: LinkItem[];
  skills: StackGroup[];
};
