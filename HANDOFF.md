# 인수인계, 2026-12-16 전면 재디자인

집 PC에서는 먼저 `git fetch && git switch redesign`, `npm install`을 하고, 디자인은 `DESIGN.md`, 사실과 제약은 `PRODUCT.md`를 봅니다.

## 무엇이 바뀌었나

- 미색 바탕과 벽돌색 강조로 된 옛 디자인을 버리고, 흰 바탕에 월별 시간표로 다시 만들었습니다. 막대는 만들고 쓴 기간, 검은 표시는 고친 날입니다. 같은 날 먼저 만든 잡지형은 본인이 별로라고 해 버렸습니다.
- 만든 뒤에 고친 기록을 ver.로 보여 줍니다. 추가하는 법은 README에 있습니다.
- 화면 코드를 `src/features/` 기능별 모듈로 나눴습니다. Tailwind, Framer Motion, Lenis, Pretendard는 뺐습니다.
- 사실을 바로잡았습니다. 대기열은 9월 말 운영 종료(34일, 5,101명), HARUMAN 적금 추천은 팀원 구현, 스노우볼은 12월 수업까지 반영.

## 다음에 할 일 (2026-12-17)

1. `/field`의 사실 고치기: 현대백화점 판교점 팝업스토어는 **2026년 9월에 종료**, 전시 체험실 리모델링은 **12월 말까지 진행 중**(12-16 본인 확인). `projects.ts`의 `fieldWork`에 아직 반영하지 않았습니다.
2. 본인이 추가로 진행한 일들을 기록에 더하기. 어떤 일을 넣을지 본인에게 먼저 듣습니다.
3. 직원 일정 관리의 실제 달력 화면(`raim-calendar.png`)을 뺄지 확인받기. 기본은 빼는 쪽입니다.
4. 본인 확인을 받은 뒤 `redesign`을 `main`에 합쳐 공개하기. 그전까지 공개 사이트는 옛 디자인입니다.

## 확인이 필요한 것

- 키오스크 ver.6(정원 표시)가 현장에 반영되면 `versions.ts`의 `pending`을 지웁니다.
- 업무 도우미 ver.5, ver.6은 다음 전달본을 보낸 뒤 `pending`을 지웁니다.

## 작업 환경 메모

- 정적 미리보기: `npm run build` 후 `python -m http.server 4331 --bind 127.0.0.1 --directory out`
- Git Bash에서 배포 경로로 빌드할 때는 `MSYS_NO_PATHCONV=1`이 필요합니다.
- `Desktop\reservation\backend\db.sqlite3`는 시험 데이터입니다. 수치를 뽑지 않습니다.
- `main`에 push하면 지원서에 적힌 링크의 내용이 바뀝니다.
