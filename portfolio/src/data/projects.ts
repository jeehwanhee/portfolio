import type { Project } from "./types";

/**
 * 프로젝트 목록. 배열 순서대로 화면에 나옵니다.
 * problemSolving 의 problem / approach / result 가 빈 문자열이면 "작성 예정"으로 표시됩니다.
 */
export const projects: Project[] = [
  {
    slug: "ptpt",
    name: "PTPT",
    tagline: "발표 자료와 연습 녹음을 분석해 리포트를 주는 AI 발표 코치",
    period: "2026.09",
    context: "2026 원티드 AI Championship 출품",
    team: "2인",
    roles: ["백엔드", "인프라"],
    keyStack: ["Spring", "AWS EC2", "SQS", "S3", "MySQL"],
    links: [{ label: "GitHub", href: "https://github.com/jeehwanhee/presentation-coach" }],
    overview:
      "발표에 부담을 느끼는 사람들을 위해 발표 준비를 돕는 AI 서비스입니다. 발표 자료와 연습 녹음본을 올리면 AI가 분석해 보고서를 발급합니다.",
    features: [
      "발표 자료 · 연습 녹음본 업로드",
      "슬라이드별 발표 여부 분석",
      "논리 비약 여부 분석",
      "채움말(음, 어 등) 빈도와 침묵 구간 분석",
      "대본 대조",
    ],
    stack: [
      { category: "Backend", items: ["Spring"] },
      { category: "Infra", items: ["AWS EC2", "SQS", "S3"] },
      { category: "AI Service", items: ["Python", "FastAPI", "STT", "LLM"] },
      { category: "Data", items: ["MySQL"] },
      { category: "Frontend", items: ["React", "TypeScript"] },
    ],
    problemSolving: [
      { title: "", problem: "", approach: "", result: "" },
      { title: "", problem: "", approach: "", result: "" },
    ],
    retrospective: [
      "인프라를 직접 구상하고 관리하는 데 재미를 느꼈고, 더 다양한 기술과 서비스를 써보고 싶어졌습니다.",
      "API 명세를 먼저 작성해 팀원과의 소통을 원활하게 만든 점이 좋았습니다.",
    ],
  },
  {
    slug: "meeting-scheduler",
    name: "모임 일정 확정기",
    tagline: "채팅 답장을 붙여넣으면 모두가 되는 시간을 찾아주는 웹 서비스",
    period: "2026.12.05",
    context: "GDG Campus Korea AFKathon",
    team: "4인",
    roles: ["AI 에이전트 협업 설계", "테스트 자동화", "배포"],
    keyStack: ["Next.js", "Gemini", "Cloud Run", "Playwright"],
    badge: "42팀 중 1위",
    links: [
      { label: "Live Demo", href: "https://devfest-2026-afkathon.vercel.app/" },
      { label: "GitHub", href: "https://github.com/jeehwanhee/Devfest_2026_afkathon" },
    ],
    overview:
      "카카오톡, 디스코드 등에서 오간 \"언제 시간 됨\", \"언제 불가능\" 같은 답장을 그대로 붙여넣으면 모두가 가능한 시간을 찾고 공지 문구까지 만들어 주는 웹 서비스입니다.",
    features: [
      "채팅을 그대로 넣으면 Gemini가 분석",
      "사람마다 근거가 된 채팅 내용 표시",
      "모임 길이, 최소 참석 인원 조절",
    ],
    stack: [
      { category: "Language", items: ["TypeScript"] },
      { category: "Framework", items: ["Next.js", "React"] },
      { category: "AI", items: ["Gemini"] },
      { category: "Infra", items: ["Google Cloud Run"] },
      { category: "Test", items: ["Vitest", "Playwright"] },
      { category: "Agent", items: ["Claude Code", "Antigravity"] },
    ],
    problemSolving: [
      {
        title: "AI 에이전트 동시 개발의 충돌 · 중단 문제",
        problem:
          "4개의 AI 에이전트가 사람 없이 동시에 같은 코드베이스를 수정해야 해서 파일 충돌과 작업 중단 위험이 있었습니다.",
        approach:
          "LOCK 기반 동기화 파일로 파일 단위 작업을 선점하게 했습니다. 20분 이상 커밋이 없는 작업은 다른 에이전트가 인수하도록 하고, DONE 신호를 모니터링해 다음 작업을 순차적으로 전달했습니다.",
        result: "40분 동안 사람 개입 없이 작업이 끊기지 않고 진행되었습니다.",
      },
      {
        title: "평가 기준 역설계로 산출물 품질 확보",
        problem: "심사가 3종 페르소나의 AI 평가자로 진행되고, 루브릭이 공개되어 있었습니다.",
        approach:
          "같은 루브릭을 쓰는 AI 평가자를 직접 만들어 주제 선정부터 최종 산출물까지 자체 평가 · 개선 루프를 구성했습니다.",
        result: "평가 기준에 맞춰 완성도를 끌어올려 42팀 중 1위를 했습니다.",
      },
      {
        title: "자동화된 품질 검증 체계",
        problem: "",
        approach:
          "심사 과정을 흉내 낸 브라우저 E2E 테스트 8종과 정확도 평가 하네스를 만들고, Cloud Run으로 배포했습니다.",
        result: "",
      },
    ],
    retrospective: [
      "에이전트들이 40분 동안 사람 없이 작업해야 했기 때문에, 규칙과 환경을 세팅하는 데 가장 많은 신경을 썼습니다.",
    ],
  },
  {
    slug: "onestep",
    name: "한걸음,",
    tagline: "은둔 · 고립 청년의 단계적 사회 복귀를 돕는 AI 기반 모바일 앱",
    period: "2026.03 ~ 2026.05",
    context: "2026 서울시 빅데이터 활용 창업 대회",
    team: "2인",
    roles: ["AI 모델 개발", "안드로이드 앱 개발"],
    keyStack: ["Kotlin", "Python", "XGBoost", "Firestore"],
    badge: "Play Store 출시",
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.jeepark.onestep",
      },
      { label: "GitHub", href: "https://github.com/jeehwanhee/app-oneStep-ai" },
    ],
    overview:
      "사용자 상태에 맞춘 일상 퀘스트를 제안하고 회복 과정을 시각화해 자기 효능감을 쌓도록 돕는 앱입니다.",
    features: [
      "자체 개발 XGBoost 모델로 고립도 측정",
      "사용자 상태 · 날씨 · 위치에 맞춘 퀘스트 추천 (XGBoost + Gemini API)",
      "위치 기반 퀘스트 자동 매칭 (공원 · 공공도서관)",
      "경험치 · 티어 · 픽셀 동물 도감 보상 시스템",
      "회복도 그래프와 통계 대시보드",
    ],
    stack: [
      { category: "Language", items: ["Kotlin", "Python"] },
      { category: "Framework", items: ["Jetpack Compose"] },
      { category: "Database", items: ["Firebase Firestore"] },
      { category: "AI / ML", items: ["XGBoost", "Gemini API", "m2cgen"] },
      { category: "Open API", items: ["서울 열린데이터광장"] },
    ],
    problemSolving: [
      { title: "", problem: "", approach: "", result: "" },
      { title: "", problem: "", approach: "", result: "" },
    ],
    retrospective: [
      "처음 진행한 앱 개발 프로젝트로, 프로젝트 전체 과정을 익힐 수 있었습니다.",
      "초기에 자료 조사와 요구사항 정리를 더 확실히 해야 한다는 점을 느꼈습니다.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
