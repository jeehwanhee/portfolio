export type LinkItem = {
  label: string;
  href: string;
};

export type CareerItem = {
  period: string;
  title: string;
  description?: string;
};

/** 문제 → 접근 → 결과 한 묶음. 빈 문자열이면 화면에 "작성 예정"으로 표시됩니다. */
export type ProblemSolving = {
  title: string;
  problem: string;
  approach: string;
  result: string;
};

export type StackGroup = {
  category: string;
  items: string[];
};

export type Project = {
  slug: string;
  name: string;
  /** 카드와 상세 상단에 들어가는 한 줄 소개 */
  tagline: string;
  period: string;
  /** 대회, 출품처 등 프로젝트 계기 */
  context: string;
  team: string;
  roles: string[];
  /** 카드에 보일 대표 기술 (3~5개 권장) */
  keyStack: string[];
  /** 카드 상단 배지 (예: "42팀 중 1위") */
  badge?: string;
  links: LinkItem[];
  overview: string;
  features: string[];
  /** public/ 아래 이미지 경로. 비워두면 자리표시 박스가 보입니다. */
  architectureImage?: string;
  stack: StackGroup[];
  problemSolving: ProblemSolving[];
  retrospective: string[];
};

export type Experience = {
  slug: string;
  company: string;
  role: string;
  period: string;
  /** 카드와 상세 상단에 들어가는 한 줄 소개 */
  summary: string;
  /** 카드에 보일 대표 기술 (비워두면 카드에 표시 안 함) */
  keyStack: string[];
  links: LinkItem[];
  overview: string;
  /** 주요 업무. 가능하면 숫자(규모, 개선 폭)를 넣으면 좋습니다. */
  tasks: string[];
  stack: StackGroup[];
  problemSolving: ProblemSolving[];
  retrospective: string[];
};
