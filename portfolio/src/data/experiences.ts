import type { Experience } from "./types";

/**
 * 경험(인턴 등) 목록. 배열 순서대로 화면에 나옵니다.
 * 빈 문자열 · 빈 배열은 화면에 "작성 예정"으로 표시됩니다.
 */
export const experiences: Experience[] = [
  {
    slug: "beetleworks",
    company: "(주) 비틀웍스",
    role: "인턴",
    period: "2026.03 ~ 2026.07",
    summary: "웹/앱 서비스 유지보수, 서버 운영",
    keyStack: [],
    links: [],
    overview: "",
    tasks: [],
    stack: [],
    problemSolving: [
      { title: "", problem: "", approach: "", result: "" },
      { title: "", problem: "", approach: "", result: "" },
    ],
    retrospective: [],
  },
];

export function getExperience(slug: string): Experience | undefined {
  return experiences.find((experience) => experience.slug === slug);
}
