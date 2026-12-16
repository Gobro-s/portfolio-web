import { tidyAll } from "@/shared/lib/tidy";

export type Cover = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string; // 잘릴 때 보일 자리. 없으면 위쪽
  caption: string; // 화면 속 데이터가 예시인지 실제인지 반드시 밝힌다
};

const IMG = "/images/projects";
export const covers: Record<string, Cover> = tidyAll({
  "raim-kiosk": {
    src: `${IMG}/kiosk-screen.png`, width: 1080, height: 1920,
    alt: "오늘의 시간표가 첫 화면인 예약 키오스크. 예약할 수 있는 수업만 색이 있다",
    position: "50% 47%",
    caption: "새로 만든 첫 화면, 예시 데이터",
  },
  "work-helper": {
    src: `${IMG}/workhelper-mask.png`, width: 1960, height: 1094,
    alt: "왼쪽에 넣은 회의 글의 이름과 전화번호가 오른쪽에서 가명으로 바뀐 화면",
    caption: "개인정보 가리기 화면, 지어낸 예시",
  },
  "robotics-reservation": {
    src: `${IMG}/reservation-dashboard.png`, width: 1600, height: 1000,
    alt: "직원용 대기열 화면. 테이블 배치도와 입장한 팀의 남은 시간이 보인다",
    caption: "직원용 화면, 시험용 가짜 데이터",
  },
  snowglobe: {
    src: `${IMG}/snowglobe-class.png`, width: 1440, height: 900,
    alt: "수업 사이트의 조립 단계. 왼쪽에 빵판 배선도, 오른쪽에 꽂는 순서가 있다",
    caption: "지금 수업에서 쓰는 사이트의 첫 단계, 실제 화면",
  },
  raim: {
    src: `${IMG}/raim-education.png`, width: 460, height: 878,
    alt: "외부 교육 이름과 시간, 날짜가 카드로 나오는 휴대폰 화면",
    caption: "자동으로 모은 외부 교육 일정, 실제 화면",
  },
  "open-the-door": { src: `${IMG}/open-the-door-main.png`, width: 1063, height: 1106, alt: "방탈출 테마 검색 화면과 내 주변 지도 화면", caption: "테마 검색과 내 주변 지도" },
  haruman: { src: `${IMG}/haruman-pwa.png`, width: 844, height: 882, alt: "남은 돈을 물결 높이로 보여 주는 화면과 월별 기록 화면", caption: "남은 금액 화면과 월별 기록" },
  voda: { src: `${IMG}/voda-two-modes.png`, width: 1030, height: 1057, alt: "비장애인용 화면과 큰 노란 버튼으로 된 시각장애인용 화면", caption: "위는 상세 모드, 아래는 시각장애인용 심플 모드" },
});
