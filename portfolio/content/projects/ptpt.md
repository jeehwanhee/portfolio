---
order: 3
name: PTPT
tagline: 발표 자료와 연습 녹음을 분석해 리포트를 주는 AI 발표 코치
period: 2026.09
context: 2026 원티드 AI Championship 출품
team: 2인
roles: [백엔드, 인프라]
keyStack: [Spring Boot, AWS EC2, SQS, S3, CloudFront]
cover: /images/ptpt/cover.png
links:
  - { label: Live Demo, href: "https://presentation-coach-five-swart.vercel.app/" }
  - { label: GitHub, href: "https://github.com/jeehwanhee/presentation-coach" }
stack:
  Backend: [Java 17, Spring Boot]
  Database: [MariaDB]
  Infra: [AWS EC2, S3, SQS, CloudFront, IAM]
  CI/CD: [GitHub Actions]
  AI Worker: [Python, STT, LLM]
  Frontend: [React, TypeScript, Vercel]
---

## 개요

발표에 부담을 느끼는 사람들을 위해 발표 준비를 돕는 AI 서비스입니다. 발표 자료와 연습 녹음본을 올리면 AI가 분석해 보고서를 발급합니다.
저는 백엔드 API와 AWS 인프라 전체를 맡았고, 팀원이 AI · 음성 분석 워커를 맡았습니다.

![PTPT 첫 화면](/images/ptpt/screen-1.png)

## 주요 기능

- 발표 자료 · 연습 녹음본 업로드 (로그인 없이 제목만 입력)
- 슬라이드 주장이 실제 발화에서 뒷받침됐는지 원문 인용과 함께 판정
- 주제 이탈 · 논리 비약 감지
- 말하기 속도, 채움말(음, 어 등) 빈도, 침묵 구간 분석
- 대본 대조
- 결과는 링크 하나로 3일간 확인

![PTPT 리포트 화면](/images/ptpt/screen-3.png)

## 아키텍처

- **업로드**: 브라우저가 presigned PUT URL로 S3에 파일을 직접 올립니다. 큰 음성 파일이 백엔드 서버를 거치지 않습니다.
- **분석 요청**: Spring 서버가 SQS에 분석 작업을 넣고, Python AI 워커가 꺼내 처리한 뒤 콜백으로 결과를 돌려줍니다. 클라이언트는 상태를 폴링합니다.
- **경계**: 워커는 DB에 직접 접근하지 않고 S3 읽기 · SQS 소비 · 콜백만 합니다. Java와 Python 사이는 SQS 메시지와 콜백 JSON 계약으로만 연결됩니다.
- **권한**: 로그인 대신 발표 생성 시 발급하는 256비트 랜덤 `result_token`으로 조회 권한을 판단합니다. 데이터는 3일 뒤 조회 차단, 5일 뒤 삭제됩니다.
- **인프라**: CloudFront(HTTPS) → EC2(Spring Boot, MariaDB). 서버는 EC2 인스턴스 역할로 S3 · SQS에 접근해 정적 액세스 키를 쓰지 않고, 워커용 IAM 사용자에는 필요한 권한만 줬습니다. GitHub Actions로 배포합니다.

## 문제 해결

### 순차 ID로 남의 발표를 반복 분석시킬 수 있는 문제

**문제** 초기 분석 요청 API는 발표 ID만으로 호출할 수 있어, 순차 ID를 추측하면 아무 발표나 반복 제출해 AI 분석 비용을 발생시킬 수 있었습니다.
**접근** 분석 요청에도 `X-Result-Token` 헤더 검증을 추가하고 API 명세서도 함께 고쳤습니다. 조회 시에는 토큰 검증을 만료 검증보다 먼저 해서, 토큰 없이 만료 여부를 알 수 없게 했습니다. 리뷰 중 토큰이 URL에 넣으면 깨지는 일반 Base64로 만들어지던 것도 발견해 URL-safe 인코딩으로 바꿨습니다.
**결과** 토큰을 가진 사람만 분석을 요청하고 결과를 볼 수 있게 됐습니다.

### CloudFront를 붙이자 모든 인증이 실패한 문제

**문제** HTTPS를 위해 EC2 앞에 CloudFront를 붙인 뒤 토큰 · 워커 인증이 전부 실패했습니다.
**접근** 요청 흐름을 따라가 보니 CloudFront 기본 설정이 커스텀 헤더(`X-Result-Token`, `X-Worker-Secret`)를 오리진으로 전달하지 않고 있었습니다. 오리진 요청 정책을 `AllViewer`로 지정하고, 캐시는 끈 채로 API 프록시로만 쓰게 했습니다.
**결과** 인증서 없는 EC2를 그대로 두고 HTTPS로 서비스할 수 있게 됐습니다.

### DB 연결이 계속 실패한 문제

**문제** 서버가 DB 연결 단계에서 계속 실패했고, 계정 접속 문제를 고친 뒤에도 같은 에러가 반복됐습니다.
**접근** 로그를 더 파서 `Unknown column 'RESERVED'` 에러를 찾았습니다. MySQL 드라이버가 MariaDB에 없는 컬럼을 조회하는 알려진 비호환 문제였습니다.
**결과** 드라이버를 `mariadb-java-client`로 교체하고 JDBC 설정을 맞춰 해결했습니다.

### 빌드 중 서버가 통째로 멈춘 문제

**문제** t3.micro(1GB)에서 Gradle 빌드가 메모리를 다 써서 SSH까지 응답하지 않는 상태가 반복됐습니다.
**접근** 서비스를 멈추고 재빌드해 당장 복구한 뒤, 원인이 메모리 부족임을 확인하고 t3.small(2GB)로 사양을 올렸습니다.
**결과** 디스크는 그대로 유지한 채 재설정 없이 사양만 바꿔 문제가 재발하지 않았습니다.

## 회고

- 인프라를 직접 구상하고 관리하는 데 재미를 느꼈고, 더 다양한 기술과 서비스를 써보고 싶어졌습니다.
- API 명세를 먼저 작성해 팀원과의 소통을 원활하게 만든 점이 좋았습니다.
- 헤더가 없을 때 400이 아니라 500이 나가는 문제는 원인까지만 찾고 고치지 못했습니다. 예외 처리를 처음부터 빠짐없이 설계해야 한다는 점을 배웠습니다.
