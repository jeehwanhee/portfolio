import type { CareerItem, LinkItem, StackGroup } from "./types";

export const profile = {
  name: "지환희",
  nameEn: "Jee Hwanhee",
  role: "Backend Developer",
  headline: "직접 만들고, 출시하고, 운영하는\n백엔드 개발자",
  intro:
    "앱을 출시하고 서버를 운영하며, 사용자에게 실제로 닿는 서비스를 끝까지 책임지는 일을 좋아합니다.",
  /** 소개 아래 경력 줄. period 를 비우면 기간 칸이 빈 채로 정렬됩니다. */
  career: [
    { period: "", title: "건국대학교 컴퓨터공학부 재학중" },
    {
      period: "2026.03 ~ 07",
      title: "(주) 비틀웍스 인턴",
      description: "웹/앱 서비스 유지보수, 서버 운영",
    },
    {
      period: "2026.09 ~",
      title: "GDGoC Konkuk Core member",
      description: "구글 지원 대학생 개발자 커뮤니티 운영진",
    },
  ] satisfies CareerItem[],
  email: "jeehwanhee@gmail.com",
};

export const contactLinks: LinkItem[] = [
  { label: "GitHub", href: "https://github.com/jeehwanhee" },
  { label: "Blog", href: "https://myhappycoding.tistory.com/" },
  {
    label: "Play Store",
    href: "https://play.google.com/store/apps/developer?id=%EC%B2%AD%ED%8F%AC%EB%8F%84%EC%8A%A4%ED%8A%9C%EB%94%94%EC%98%A4",
  },
];

export const skills: StackGroup[] = [
  { category: "Backend", items: ["Spring", "Python", "FastAPI"] },
  { category: "Database", items: ["MySQL", "Firestore"] },
  {
    category: "Infra & Cloud",
    items: ["AWS (EC2 · SQS · S3)", "GCP Cloud Run", "Vercel", "Linux"],
  },
  { category: "Etc", items: ["Kotlin", "JavaScript", "C++", "scikit-learn", "PyTorch"] },
];
