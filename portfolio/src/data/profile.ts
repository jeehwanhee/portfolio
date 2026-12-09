import type { CareerItem, LinkItem, StackGroup } from "./types";

export const profile = {
  name: "지환희",
  nameEn: "Jee Hwanhee",
  role: "Backend Developer",
  // TODO: 본인을 한 문장으로 소개하는 문구로 바꿔주세요.
  headline: "서비스가 멈추지 않도록\n구조부터 설계하는 백엔드 개발자",
  // TODO: 2~3문장 자기소개로 바꿔주세요.
  intro:
    "기획부터 배포, 운영까지 직접 해보며 서비스를 만들어 왔습니다. 서버와 인프라를 설계하고 안정적으로 운영하는 일에 가장 큰 재미를 느낍니다.",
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
