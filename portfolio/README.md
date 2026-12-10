# jeehwanhee.com

지환희의 포트폴리오 사이트입니다. Next.js로 만들고, `main`에 push하면 Vercel이 자동으로 배포합니다.

## 내용 수정

| 무엇을 | 어디서 |
|---|---|
| 프로젝트 | `content/projects/*.md` (파일 하나 = 상세 페이지 하나) |
| 경험(인턴 등) | `content/experience/*.md` |
| 소개 · 경력 줄 · 스킬 · 연락처 | `content/profile.md` |

- 새 프로젝트는 `content/projects/_template.md`를 복사해서 만듭니다. 파일 이름이 주소가 됩니다. (`my-app.md` → `/projects/my-app`)
- 이름이 `_`로 시작하는 파일은 사이트에 나오지 않습니다.
- 본문에서 `**문제**`, `**접근**`, `**결과**`로 시작하는 줄은 단계 표시로 꾸며집니다. 내용이 비어 있거나 `작성 예정`만 적힌 문단은 회색으로 표시됩니다.
- 이미지는 `public/images/`에 넣고 본문에서 `![설명](/images/파일명.png)`으로 씁니다.
- 프로젝트 frontmatter에 `cover: /images/폴더/cover.png`를 쓰면 카드와 상세 상단에 대표 이미지가 나옵니다. (16:9 권장)
- GitHub 웹에서 파일을 바로 고쳐 커밋해도 자동으로 배포됩니다.

## 로컬 실행

```bash
npm install
npm run dev
```
