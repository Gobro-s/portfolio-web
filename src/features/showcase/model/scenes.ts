/**
 * /showcase: 스크롤하면 장면이 바뀌는 페이지. 사실은 projects.ts와 같은 것만 쓴다.
 * 큰 글자(left, right)는 display.woff2에 이 파일의 글자만 들어 있다. 바꾸면 subset-fonts.py를 다시 돌린다.
 */
export type Scene = {
  left: string;
  right: string;
  img: string;
  w: number;
  h: number;
  alt: string;
  note: string;
  pixel?: boolean;
};

export type Chapter = { slug: string; name: string; state: string; tone: "day" | "night" | "paper"; scenes: Scene[] };

export const opening: Scene = {
  left: "현장에서",
  right: "쓰입니다",
  img: "/images/projects/kiosk-screen.png",
  w: 1080,
  h: 1920,
  alt: "과학관 예약 키오스크의 새 시간표 화면",
  note: "고세훈이 만들어 지금 현장에서 쓰는 것 세 가지입니다. 아래로 내리면 하나씩 넘어갑니다.",
};

export const chapters: Chapter[] = [
  {
    slug: "raim-kiosk",
    name: "예약 키오스크",
    state: "2026년 10월부터 매일 운영",
    tone: "day",
    scenes: [
      {
        left: "시간표 따로,",
        right: "버튼 따로",
        img: "/images/projects/kiosk-old.png",
        w: 720,
        h: 1280,
        alt: "원래 키오스크 화면. 시간표 아래에 예약 버튼이 따로 있다",
        note: "원래 화면입니다(2026년 9월 촬영). 시간표를 보고도 예약 버튼을 다시 눌러 같은 수업을 찾아야 했습니다.",
      },
      {
        left: "보이는 걸",
        right: "바로 누릅니다",
        img: "/images/projects/kiosk-screen.png",
        w: 1080,
        h: 1920,
        alt: "새 키오스크 시간표. 칸을 누르면 바로 예약된다",
        note: "소스가 없는 납품 프로그램이라 서버는 그대로 두고 화면만 새로 만들었습니다. 예시 데이터입니다.",
      },
      {
        left: "어디서든",
        right: "오늘의 예약",
        img: "/images/projects/kiosk-status.png",
        w: 560,
        h: 918,
        alt: "휴대폰에서 연 오늘의 예약 현황 표",
        note: "직원은 강의실을 돌며 휴대폰으로 예약 인원을 봅니다. 이름과 연락처는 처음부터 올리지 않습니다. 예시 데이터입니다.",
      },
    ],
  },
  {
    slug: "snowglobe",
    name: "홀로그램 스노우볼",
    state: "가족 워크숍 수업에서 사용",
    tone: "night",
    scenes: [
      {
        left: "흔들면",
        right: "눈이 내립니다",
        img: "/images/projects/showcase-snowman.png",
        w: 888,
        h: 836,
        alt: "큐브 화면에 뜬 눈사람과 내리는 눈",
        note: "아이가 AI에게 우리말로 부탁해 받은 코드를, 직접 조립한 큐브에 띄웁니다. 수업 사이트 첫 화면입니다.",
        pixel: true,
      },
      {
        left: "아이가",
        right: "조립합니다",
        img: "/images/projects/snowglobe-assembly.png",
        w: 1600,
        h: 1600,
        alt: "빵판, 화면, 옆 뚜껑, 큐브 순서의 케이스 조립 그림",
        note: "빵판, 화면, 옆 뚜껑, 큐브. 네 단계면 끝나도록 케이스를 설계했습니다.",
      },
    ],
  },
  {
    slug: "work-helper",
    name: "업무 도우미",
    state: "2026년 11월 직원 52명에게 공유",
    tone: "paper",
    scenes: [
      {
        left: "4시간이",
        right: "30분으로",
        img: "/images/projects/workhelper-home.png",
        w: 1960,
        h: 1240,
        alt: "스마트 업무 도우미 첫 화면. 문서 종류별 메뉴",
        note: "써 본 직원의 말입니다. 월간 결과보고가 4시간에서 30분 안으로 줄었습니다.",
      },
      {
        left: "자료는",
        right: "PC 안에만",
        img: "/images/projects/workhelper-mask.png",
        w: 1960,
        h: 1094,
        alt: "개인정보 가리기 화면",
        note: "공공기관 자료라 서버를 두지 않았습니다. HTML 파일 하나가 그 PC 안에서만 계산합니다. 지어낸 예시 데이터입니다.",
      },
    ],
  },
];

// 장면 순서대로 편 목록. 스크롤 한 화면 = 장면 하나.
export const flat = [
  { scene: opening, chapter: null as Chapter | null },
  ...chapters.flatMap((chapter) => chapter.scenes.map((scene) => ({ scene, chapter }))),
];
