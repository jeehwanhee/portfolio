---
order: 2
name: 모임 일정 확정기
tagline: 채팅 답장을 붙여넣으면 모두가 되는 시간을 찾아주는 웹 서비스
period: 2026.12.05
context: GDG Campus Korea AFKathon
team: 4인
roles: [AI 에이전트 협업 설계, 테스트 자동화, 배포]
keyStack: [Next.js, Gemini, Cloud Run, Playwright]
badge: 해커톤 42팀 중 1위
links:
  - { label: Live Demo, href: "https://devfest-2026-afkathon.vercel.app/" }
  - { label: GitHub, href: "https://github.com/jeehwanhee/Devfest_2026_afkathon" }
stack:
  Language: [TypeScript]
  Framework: [Next.js, React]
  AI: [Gemini]
  Infra: [Google Cloud Run]
  Test: [Vitest, Playwright]
  Agent: [Claude Code, Antigravity]
---

## 개요

카카오톡, 디스코드 등에서 오간 "언제 시간 됨", "언제 불가능" 같은 답장을 그대로 붙여넣으면 모두가 가능한 시간을 찾고 공지 문구까지 만들어 주는 웹 서비스입니다.

## 주요 기능

- 채팅을 그대로 넣으면 Gemini가 분석
- 사람마다 근거가 된 채팅 내용 표시
- 모임 길이, 최소 참석 인원 조절

## 아키텍처

작성 예정

## 문제 해결

### AI 에이전트 동시 개발의 충돌 · 중단 문제

**문제** 4개의 AI 에이전트가 사람 없이 동시에 같은 코드베이스를 수정해야 해서 파일 충돌과 작업 중단 위험이 있었습니다.
**접근** LOCK 기반 동기화 파일로 파일 단위 작업을 선점하게 했습니다. 20분 이상 커밋이 없는 작업은 다른 에이전트가 인수하도록 하고, DONE 신호를 모니터링해 다음 작업을 순차적으로 전달했습니다.
**결과** 40분 동안 사람 개입 없이 작업이 끊기지 않고 진행되었습니다.

### 평가 기준 역설계로 산출물 품질 확보

**문제** 심사가 3종 페르소나의 AI 평가자로 진행되고, 루브릭이 공개되어 있었습니다.
**접근** 같은 루브릭을 쓰는 AI 평가자를 직접 만들어 주제 선정부터 최종 산출물까지 자체 평가 · 개선 루프를 구성했습니다.
**결과** 평가 기준에 맞춰 완성도를 끌어올려 42팀 중 1위를 했습니다.

### 자동화된 품질 검증 체계

**문제**
**접근** 심사 과정을 흉내 낸 브라우저 E2E 테스트 8종과 정확도 평가 하네스를 만들고, Cloud Run으로 배포했습니다.
**결과**

## 회고

- 에이전트들이 40분 동안 사람 없이 작업해야 했기 때문에, 규칙과 환경을 세팅하는 데 가장 많은 신경을 썼습니다.
