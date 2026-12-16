# portfolio-web

고세훈 포트폴리오 — 현장의 요구에 맞춰 설계하고, 만들고, 적용합니다.

## 배포 주소 — 지원 직무에 따라 URL을 골라서 냅니다

| 지원 직무 | 제출할 URL |
|---|---|
| **개발 (프론트엔드·풀스택)** | **https://gobro-s.github.io/portfolio-web/** |
| **기술영업 · 프리세일즈 · 기술지원** | **https://gobro-s.github.io/portfolio-web/field/** |

`/field`는 기업·기관 담당자와 관람객을 직접 마주한 현장 사업(현대백화점 판교점 팝업스토어,
KT·도봉경찰서 협업 행사 등)을 다룹니다. **사이트를 두 벌로 복제한 것이 아니라** 콘텐츠 소스
(`src/data/projects.ts`)는 하나로 두고 페이지만 하나 더 둔 구조입니다 — 복제하면 사실관계가
갈라져 한쪽만 낡고, 면접관이 두 링크를 다 보면 그게 더 위험하기 때문입니다.

개별 케이스 스터디는 `https://gobro-s.github.io/portfolio-web/projects/<slug>/` 입니다
(`raim-kiosk`, `work-helper`, `robotics-reservation`, `snowglobe`, `raim`, `open-the-door`, `haruman`, `voda`).

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로
static export를 빌드해 GitHub Pages에 배포합니다. 배포 상태는 리포지토리의
[Actions 탭](https://github.com/Gobro-s/portfolio-web/actions)에서 확인할 수 있습니다.

> 첫 배포 시 Actions가 Pages를 자동 활성화하지 못하면:
> Settings → Pages → Source를 **GitHub Actions**로 한 번만 설정해 주세요.

## 로컬 개발

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # static export → out/
npm run check:fonts # 빌드 후: 줄인 글꼴에 빠진 한글이 없는지 확인
```

## 고친 기록(ver.) 추가하기

`src/features/versions/model/versions.ts`의 해당 프로젝트 배열 **맨 아래**에 한 줄을 더합니다.
순서가 곧 ver. 번호이고, 홈과 상세의 막대에 자동으로 표시됩니다.
`src/features/timeline/model/timeline.ts`의 `AS_OF`를 그 날짜로 바꾸면 막대와 달 눈금이 늘어납니다. 커밋이나 작업 기록으로 확인한 것만 적고,
아직 쓰는 사람에게 닿지 않았으면 `pending`에 그 사실을 적습니다.

## 구조

- `src/app/`: 조립만 하는 얇은 페이지
- `src/features/<기능>/`: `ui`(화면), `model`(데이터와 로직). timeline, projects, versions, ai-practice, profile, field, shell
- `src/data/projects.ts`: 프로젝트, 프로필, 현장 업무의 사실 원본
- Next.js 16 정적 내보내기 + React 19 + CSS Modules. 화면용 라이브러리는 쓰지 않습니다
- 글꼴은 SUIT 하나(OFL). 새 글자를 써서 `check:fonts`가 실패하면
  `python scripts/subset-fonts.py <SUIT-Variable.ttf>`
- 하위 경로 배포는 `NEXT_PUBLIC_BASE_PATH`로 주입. 이미지 여러 크기는 빌드할 때 `public/images/projects/r/`에 생성

## 문서

| 파일 | 내용 |
|---|---|
| `PRODUCT.md` | 목적, 절대 제약 3개, 지어내면 안 되는 것 |
| `DESIGN.md` | 색·타이포·레이아웃·모션의 실제 값과 그 이유, 금지 목록 |
| `AGENTS.md` | **Next.js 16은 학습 데이터와 다름** — 코드 작성 전 `node_modules/next/dist/docs/` 확인 |
| `HANDOFF.md` | 인수인계 |
