---
# 이름이 _ 로 시작하는 파일은 사이트에 나오지 않습니다.
# 이 파일을 복사해서 my-project.md 처럼 이름을 바꾸면 /projects/my-project 페이지가 생깁니다.

order: 10                      # 목록 순서 (작을수록 앞)
name: 프로젝트 이름              # 필수
tagline: 한 줄 소개             # 필수
period: 2026.01 ~ 2026.02      # 필수
context: 대회 / 출품처 등 계기
team: 2인
roles: [백엔드, 인프라]
keyStack: [Spring, MySQL]      # 카드에 보일 대표 기술
badge: 수상 등 강조 문구          # 없으면 줄째로 지우기
cover: /images/my-project/cover.png   # 카드 · 상세 상단 대표 이미지 (16:9 권장, 없으면 줄째로 지우기)
links:
  - { label: GitHub, href: "https://github.com/..." }
stack:                         # 상세 페이지의 기술 스택 표
  Backend: [Spring]
  Infra: [AWS EC2]
---

## 개요

자유롭게 마크다운으로 씁니다. **굵게**, [링크](https://example.com), `코드`, 표, 코드 블록 모두 됩니다.

## 주요 기능

- 기능 1
- 기능 2

## 아키텍처

![아키텍처](/images/my-project-architecture.png)

(이미지는 public/images/ 폴더에 넣고 위처럼 /images/파일명 으로 씁니다.)

## 문제 해결

### 문제 해결 사례 제목

**문제** 무엇이 문제였는지
**접근** 어떻게 접근했는지
**결과** 어떻게 됐는지 (숫자가 있으면 좋아요)

## 회고

- 배운 점
