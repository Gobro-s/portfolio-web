---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/projects/[slug]/page.tsx","src/app/field/page.tsx"]
---

# 홈과 프로젝트 상세

Mode: experience. 독자: 지원서 링크로 들어온 서류 심사자. 할 일: 만든 물건과 그 뒤에 고친 기록을 보고 다음 단계로 넘길 근거를 찾는다. 사실은 src/data/projects.ts와 src/features/versions/model/versions.ts에서만 가져온다.

## Direction contract

THESIS: 만든 날이 아니라 고친 날을 보여 주는 월별 시간표. 카드 나열과 자기소개 첫 화면을 거부한다.
OWN-WORLD: 순백 바탕, 잉크 글자와 선, 프로젝트마다 색 막대 하나. SUIT 한 글꼴. 상자와 그림자 없음.
STORY: 언제 만들고 언제 고쳤는지 한눈에 본다, 표시를 눌러 내용을 확인한다, 이름을 눌러 상세로 간다.
FIRST VIEWPORT: 짧은 제목 한 줄, 달 눈금, 프로젝트 다섯 줄. 왼쪽 310px에 그림과 이름, 오른쪽에 막대와 고친 표시.
FORM: 사용자가 네 시안에서 직접 고름. seed: none (pinned) "시간표형 좋은데"
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
