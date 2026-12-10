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
