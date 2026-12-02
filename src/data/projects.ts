/** 기술 스택 한 줄. 이름 안의 공백은 nbsp로 묶어 "Django REST / Framework"처럼
 *  제품명이 쪼개지는 것을 막고, 구분점도 앞 이름에 붙여 "· Firebase"처럼
 *  점이 줄머리에 떨어지지 않게 한다. 줄은 구분점 뒤에서만 바뀐다. */
export function stackLine(names: string[]) {
  return names.map((n) => n.replaceAll(" ", "\u00A0")).join("\u00A0\u00B7 ");
}
export type Project = {
  slug: string;
  no: string; // 정렬 키. 화면에는 절대 찍지 않는다 — 섹션 번호는 금지 요소다.
  name: string;
  tagline: string;
  period: string;
  role: string;
  phases: Phase[]; // 이 프로젝트에서 내가 커버한 사이클 단계
  coreSkill: string; // 이 프로젝트에서 돋보이는 핵심 역량 (한 줄 배지)
  why: string[]; // 짧고 균형 잡힌 줄 단위 — 문장마다 끊어서 강제 줄바꿈
  architecture: string[]; // 전체 시스템 구조 중 내가 맡은 부분, 문장 단위
  stack: { label: string; items: string[] }[];
  highlights: { title: string; body: string[]; images?: { src: string; caption: string }[] }[];
  challenges: string[]; // 협업 마찰 또는 실제 장애 — 부딪히고 어떻게 풀었는지, 문장 단위
  results: string[];
  images: { src: string; caption: string }[];
  links?: { label: string; href: string }[];
  inProduction?: boolean; // 근무지에서 실제로 운영 중인 시스템인지 (랜딩 숫자의 근거)
};

// 일하는 방식: 현장의 요구에서 시작해 설계·제작을 거쳐 현장에 적용하고,
// 거기서 검증된 구조를 다음 현장에 재활용하는 순환.
export const cycle = ["발견", "기획", "개발", "적용·운영"] as const;
export type Phase = (typeof cycle)[number];

// 배열에 어떤 순서로 적어두든, 화면과 상세 페이지의 다음-프로젝트는 no(01→06) 순서를 따른다.
// 정렬 기준을 바꾸고 싶으면(직무별 강조 등) 여기 sort만 손대면 된다 — 아래 객체는 그대로 둔다.
const projectList: Project[] = [
  {
    slug: "work-helper",
    // "015"는 01과 02 사이에 오게 하는 정렬 키다(localeCompare). 다른 항목 번호를 건드리지 않으려고 이렇게 뒀다.
    no: "015",
    name: "스마트 업무 도우미",
    tagline: "자료가 PC 밖으로 나가지 않는, 파일 하나짜리 직원용 문서 도구",
    period: "2026.11 전 직원 공유 ~ 개선 중",
    role: "기획 · 규칙 정의 · 검증 (구현은 Claude Code와 함께)",
    phases: ["발견", "기획", "개발", "적용·운영"],
    coreSkill: "DATA BOUNDARY & VERIFICATION",
    why: [
      "교육이 끝날 때마다 설문을 집계하고 그 숫자를 한글 결과보고서로 다시 옮겨 적는 일이 반복됐습니다.",
      "하지만 진짜 문제는 공공기관 자료라 인터넷에 올리는 도구로는 풀 수 없다는 것이었습니다.",
      "그래서 기능보다 먼저 자료가 머무는 곳을 정했습니다. 열면 그 PC 안에서만 계산하는 HTML 파일 하나입니다.",
      "설문 집계 한 건을 요청받았고 같은 불편이 보고서, 지출서류, 회의록에도 있는 것을 보고 화면 20개로 넓혔습니다.",
      "2026년 11월에 전 직원 52명에게 공유했습니다.",
    ],
    architecture: [
      "서버가 없습니다. 화면 20개를 HTML 파일 하나로 묶었고 넣은 파일은 그 PC 안에서만 처리합니다.",
      "내부망에서는 외부 라이브러리가 막힐 수 있어 필요한 부품을 전부 파일 안에 넣었습니다. 인터넷 없이 동작합니다.",
      "양식은 내부 결재본을 쓰지 않고 외부에 공개된 기관 결재문서를 기준으로 맞췄습니다.",
      "AI로 가는 길은 회의록 요약 한 곳뿐입니다. 프로그램에 AI를 직접 연결하지 않고 사람이 가린 글을 복사해 붙여 넣게 했습니다.",
      "구현은 Claude Code와 함께 했습니다. 무엇을 만들지, 현장 규칙, 검증 기준은 제가 정했습니다.",
    ],
    stack: [
      { label: "Client", items: ["HTML 단일 파일", "Vanilla JS"] },
      { label: "문서", items: ["hwpx", "xlsx", "PDF"] },
      { label: "글자 인식", items: ["Tesseract.js", "오츠 이진화"] },
      { label: "빌드·검증", items: ["Python", "Node.js", "Claude Code"] },
    ],
    highlights: [
      {
        title: "기능보다 먼저, 자료가 머무는 곳",
        body: [
          "공공기관 자료라 인터넷에 올리는 방식은 처음부터 뺐습니다.",
          "파일을 열면 그 PC 안에서만 계산하고 서버로는 아무것도 보내지 않습니다. 첫 화면 첫 줄에 그 약속을 적었습니다.",
          "교육 운영, 행사와 협력, 예산과 지출, 문서 작성 네 갈래에 화면 20개가 있습니다.",
          "개발 용어는 화면에서 지웠습니다. 쓰는 사람이 개발자가 아니기 때문입니다.",
        ],
        images: [
          {
            src: "/images/projects/workhelper-home.png",
            caption: "첫 화면. 기관 자료 없이 도구만 연 상태입니다",
          },
        ],
      },
      {
        title: "AI에 보내기 전에 가명으로 바꾸고, 답이 오면 되돌립니다",
        body: [
          "회의 요약은 AI에 맡기고 날짜와 참석자 같은 사실과 결재 양식은 프로그램이 맡게 나눴습니다.",
          "보내기 전에 이름과 연락처를 [사람1], [전화1]처럼 가명으로 바꿉니다. AI의 답을 붙여 넣으면 원래 이름으로 돌아옵니다.",
          "찾은 이름은 화면에 보여 주고 사람이 더하거나 뺄 수 있습니다. 마지막 확인은 사람이 합니다.",
          "기관에 생성형 AI 사용 지침이 없던 때라 무엇을 시킬지보다 무엇을 보내지 않을지를 먼저 정했습니다.",
        ],
        images: [
          {
            src: "/images/projects/workhelper-mask.png",
            caption: "개인정보 가리기 화면. 이름, 기관, 금액, 연락처는 모두 지어낸 예시입니다",
          },
        ],
      },
      {
        title: "견적서마다 뜻이 다른 「공급가액」",
        body: [
          "같은 「공급가액」 칸인데 어떤 견적서는 단가에 수량을 곱한 값이고 어떤 견적서는 단가에 세액을 더한 값이었습니다.",
          "문제를 「단가를 잘못 읽는다」가 아니라 「회사마다 칸의 뜻이 다르다」로 다시 적고 그 규칙을 말로 정의했습니다.",
          "AI는 그 규칙을 코드로 옮겼습니다. 현장의 규칙을 아는 쪽이 정하고 구현을 맡기는 순서입니다.",
        ],
      },
      {
        title: "표 선에 깨지던 견적서 사진을 오츠 이진화로 다듬어 읽습니다",
        body: [
          "메신저로 받은 견적서 사진은 표 선과 칸 색 때문에 글자 인식이 제목만 읽고 품목 줄을 깨뜨렸습니다.",
          "인식 전에 그림을 다듬는 단계를 넣었습니다. 흑백으로 바꿔 2배로 키우고 오츠 이진화로 글자와 바탕을 가른 뒤 긴 가로선과 세로선을 지웁니다.",
          "오츠 이진화는 밝기 분포에서 글자와 바탕이 가장 잘 갈리는 문턱을 자동으로 찾는 알고리즘입니다. 새로 만들지 않고 문제에 맞는 것을 골라 썼습니다.",
          "그래도 깨지던 업체 칸은 칸 단위로 쪼개 확인해 보자고 제안했습니다. 칸 하나씩 잘라 4배로 키워 다시 읽자 업체 이름이 바로 읽혔습니다.",
          "글자 인식도 파일 안에 넣은 엔진으로 브라우저에서 돕니다. 사진은 PC 밖으로 나가지 않습니다.",
        ],
      },
      {
        title: "계산이 맞는 것과 눈에 맞게 보이는 것은 다릅니다",
        body: [
          "강사수당 엑셀은 값과 금액이 맞는데도 1.2시간이 「1」로 보였습니다. 칸 서식 때문이었습니다.",
          "화면에서 멀쩡해도 만든 파일을 한글과 엑셀로 다시 열어 봐야 잡히는 문제였습니다.",
          "같은 파일을 두 번 넣고 깨진 파일도 넣어 봤습니다. 오류 없이 숫자만 틀어지는 경우 세 가지를 찾아 막았습니다.",
        ],
      },
    ],
    challenges: [
      "오류가 나는 것보다 오류 없이 숫자만 틀어지는 쪽이 더 위험했습니다. 겹친 응답을 두 번 세는 것 같은 경우입니다.",
      "그래서 결과물을 매번 한글로 열어 공개된 보고서와 나란히 놓고 비교했습니다.",
      "그 과정에서 숫자만 틀어지는 경우 세 가지를 찾아 막은 뒤에 공유했습니다.",
    ],
    results: [
      "2026년 11월 전 직원 52명에게 공유",
      "써 본 직원의 말: 4시간 걸리던 월간 결과보고가 30분 안에 끝났다",
      "써 본 동료의 말: 「진짜 편하다」",
    ],
    images: [
      { src: "/images/projects/workhelper-home.png", caption: "첫 화면" },
      { src: "/images/projects/workhelper-mask.png", caption: "개인정보 가리기 화면. 지어낸 예시 데이터" },
    ],
  },
  {
    slug: "voda",
    no: "06",
    name: "VODA",
    tagline: "VODA로 세상을 보다",
    period: "2023.07 – 2023.08",
    role: "기획 · 1인 Front-End",
    phases: ["기획", "개발"],
    coreSkill: "ACCESSIBILITY-FIRST UX",
    why: [
      "시각장애인을 돕는 서비스는 이미 있었습니다 — 설리반+의 사진 분석, Be My Eyes의 봉사자 매칭.",
      "하지만 둘 다 눈앞에 무엇이 있는지까지만 알려줍니다. 상대가 웃는지 곤란해하는지, 대화의 절반인 비언어 정보는 빠져 있었습니다.",
      "복지관을 직접 찾아가 프로토타입을 보여드리고, 그 자리에서 받은 피드백대로 화면을 다시 짰습니다.",
      "영상통화에 '표정 듣기'를 넣었습니다 — AI가 읽은 상대의 표정을 TTS로 안내합니다.",
    ],
    architecture: [
      "팀은 프론트엔드(본인) · 백엔드(Java/MySQL) · AI-RTC(OpenVidu, 표정·안면 인식) 세 파트로 나뉘어 있었습니다.",
      "비장애인용·시각장애인용 두 화면 체계를 포함한 프론트엔드 전체를 혼자 설계·구현했습니다.",
      "OpenVidu 클라이언트 SDK로 세션 연결과 영상·음성 스트림 처리 등 WebRTC 통화 화면을 직접 구현했습니다.",
      "NVDA 스크린 리더기 사용자 기준으로 포커스 이동 순서(컴포넌트 Depth)를 다시 설계했습니다.",
      "AI 파트가 인식한 표정 결과를 TTS·STT로 안내하는 화면 연동 로직까지 직접 붙였습니다.",
    ],
    stack: [
      { label: "Frontend", items: ["React 16", "Redux", "TypeScript 5.3"] },
      { label: "Backend / DB", items: ["Java 11", "MySQL"] },
      { label: "AI / RTC", items: ["OpenVidu (WebRTC)", "TensorFlow", "Face-api.js", "OpenCV", "YOLOv5"] },
    ],
    highlights: [
      {
        title: "OpenVidu(WebRTC)로 만든 실시간 영상통화",
        body: [
          "서비스의 핵심은 시각장애인과 상대방을 실시간으로 잇는 영상통화입니다.",
          "OpenVidu 클라이언트 SDK로 세션 연결과 영상·음성 스트림의 발행(Publish)·구독(Subscribe)을 구현했습니다.",
          "SSE 이벤트가 오면 통화 알림을 띄워 바로 통화를 연결할 수 있게 했습니다.",
          "'표정 듣기' 버튼을 누르면 AI가 상대방의 표정을 인식해 TTS·STT로 안내합니다.",
        ],
        images: [
          {
            src: "/images/projects/voda-call.png",
            caption: "영상통화 요청 알림(위)과 표정 인식 영상통화 화면(아래) — '표정 듣기'로 상대 표정을 TTS 안내",
          },
        ],
      },
      {
        title: "두 가지 화면 설계",
        body: [
          "비장애인용 화면과 시각장애인용 화면의 UI/UX를 각각 설계했습니다.",
          "키보드와 스크린 리더기(NVDA)만으로 조작하는 사용자 기준으로 컴포넌트 Depth를 다시 짰습니다.",
          "토글 버튼 하나로 두 모드를 손쉽게 전환하도록 구현했습니다.",
        ],
        images: [
          {
            src: "/images/projects/voda-two-modes.png",
            caption: "위: 비장애인용 상세 모드, 아래: 시각장애인용 심플 모드 — 우하단 토글 버튼으로 전환",
          },
        ],
      },
      {
        title: "WCAG AA를 웃도는 명도 대비",
        body: [
          "저시력자를 위한 KoddiUD 온고딕 서체를 적용했습니다.",
          "Dark-Navy·Dark-Yellow 조합으로 명도 대비율 7.86을 설계했습니다 — WCAG AA 기준(4.5)의 약 1.7배입니다.",
        ],
      },
      {
        title: "실사용자 테스트와 스크린 리더기 대응",
        body: [
          "복지관을 직접 방문해 프로토타입 피드백을 받고 설계에 반영했습니다.",
          "TabIndex로 Tab 키 접근 순서를, Aria-Label로 각 항목의 안내 문구를 설계해 NVDA가 정확히 읽도록 구현했습니다.",
          "실제 안대를 쓰고 스크린 리더기만으로 사용하며 개선점을 찾았습니다.",
        ],
        images: [
          {
            src: "/images/projects/voda-screenreader.png",
            caption: "홈 화면 실제 코드 — tabIndex 접근 순서와 aria-label 안내 문구",
          },
        ],
      },
      {
        title: "고객의 소리함",
        body: ["사용자 피드백을 수렴하기 위한 '고객의 소리함' 게시판 페이지를 제작했습니다."],
        images: [
          {
            src: "/images/projects/voda-feedback.png",
            caption: "고객의 소리함 — 피드백 수렴 게시판",
          },
        ],
      },
    ],
    challenges: [
      "1인 프론트라 업무량이 많아, 디자인 완성도까지는 다 챙기지 못했습니다.",
      "모바일 대응도 메인·영상통화 등 핵심 화면에만 적용하는 데 그쳤습니다.",
    ],
    results: [
      "SSAFY 공통 프로젝트 우수상 — 서울 7반 1위",
      "SSAFY 우수 UCC 제작",
      "SSAFY 특화 프로젝트 베스트 멤버 선정 (VODA·HARUMAN)",
    ],
    images: [
      { src: "/images/projects/voda-call.png", caption: "영상통화 화면 — 표정 인식(TTS·STT)과 통화 알림" },
      { src: "/images/projects/voda-two-modes.png", caption: "두 가지 화면 설계 — 상세 모드와 심플 모드" },
      { src: "/images/projects/voda-screenreader.png", caption: "홈 화면 실제 코드 — tabIndex·aria-label 적용" },
      { src: "/images/projects/voda-feedback.png", caption: "고객의 소리함 — 사용자 피드백 수렴 페이지" },
    ],
  },
  {
    slug: "open-the-door",
    no: "04",
    name: "Open The Door",
    tagline: "방탈출 카페 정보 제공 및 예약 플랫폼",
    period: "2023.10 – 2023.11",
    role: "기획 · 프론트엔드 리더(2인)",
    phases: ["기획", "개발"],
    coreSkill: "FRONTEND ARCHITECTURE",
    why: [
      "방탈출 카페는 테마 정보, 후기, 예약이 전부 다른 곳에 흩어져 있었습니다.",
      "하지만 진짜 불편은 정보가 없는 게 아니라, 마음에 드는 테마를 찾은 다음 예약하려면 앱을 나가야 한다는 것이었습니다.",
      "찾기와 예약을 한 화면에서 끝내는 앱을 만들었습니다.",
      "디자이너·PM 없는 2인 프론트라, Atomic Design과 CDD로 병렬 제작해 개발 시간을 약 50% 줄였습니다.",
    ],
    architecture: [
      "백엔드(Java/MySQL/MongoDB)가 테마·예약·리뷰 데이터를 API로 제공하는 구조였습니다.",
      "프론트엔드는 2인이었고, 제가 리더로 React Native 클라이언트 아키텍처 — Atomic Design 컴포넌트, Recoil 상태 관리, 목록·지도·예약 플로우 — 를 설계했습니다.",
      "UI/UX 디자이너와 PM이 없는 팀이라 기획-와이어프레임-기능명세서-프로토타입 단계도 함께 리드했습니다.",
      "백엔드와 같은 화면을 보며 개발해, 기획과 다르게 나오는 완성본의 가능성을 미리 막았습니다.",
    ],
    stack: [
      { label: "Frontend", items: ["React-Native 0.72", "Recoil", "TypeScript 5.3", "Styled-Component"] },
      { label: "Backend / DB", items: ["Java 11", "MySQL", "MongoDB"] },
      { label: "DevOps / API", items: ["GitHub Actions", "Google Maps API"] },
    ],
    highlights: [
      {
        title: "Atomic Design + CDD로 50% 시간 단축",
        body: [
          "Atomic Design과 컴포넌트 주도 개발(CDD)로 병렬 제작해 개발 시간을 약 50% 단축했습니다.",
          "MVVM 패턴을 함께 채택해 컴포넌트 확장성도 확보했습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-components.png",
            caption: "디자인 시스템 — 버전을 나눠 관리한 카드 컴포넌트",
          },
          {
            src: "/images/projects/open-the-door-buttons.png",
            caption: "디자인 시스템 — 크기·상태별 버튼 컴포넌트",
          },
        ],
      },
      {
        title: "기획부터 프로토타입까지, 체계적인 화면 설계",
        body: [
          "기획 → 와이어프레임 → 기능명세서 → 프로토타입 → 개발 단계로 나눠, UI/UX 디자이너와 PM이 없는 팀의 공백을 메웠습니다.",
          "같은 화면을 백엔드와 함께 보며 개발해, 기획과 다르게 나오는 완성본의 가능성을 미리 막았습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-flow.png",
            caption: "같은 화면의 와이어프레임·기능명세 → 프로토타입 → 완성된 앱",
          },
        ],
      },
      {
        title: "리스트 성능 최적화",
        body: [
          "인기 테마 목록을 .map() 전체 렌더링에서 FlatList로 리팩터링해, 화면에 보이는 셀만 렌더링하도록 가상화했습니다.",
          "이미지 영역을 고정 크기로 미리 확보하고 스켈레톤 UI를 띄워, 로딩 전후로 레이아웃이 밀리는 문제를 막았습니다.",
          "GIF가 다수 렌더링되는 화면이라 공통 컴포넌트로 반복 작업을 줄이며 로딩 부담을 관리했습니다.",
          "목록 API는 10개 단위 페이지네이션으로 요청해 메모리 효율을 확보했습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-main.png",
            caption: "메인 화면 — FlatList·스켈레톤 UI를 적용한 인기 테마와 내 주변 지도",
          },
          {
            src: "/images/projects/open-the-door-popular.png",
            caption: "주간 인기 테마 차트 — 10개 단위 페이지네이션",
          },
        ],
      },
      {
        title: "부족한 RN 패키지, 직접 컴포넌트화",
        body: [
          "React-Native 생태계에 지원 패키지가 많지 않아, 자주 쓰는 기능을 직접 컴포넌트로 만들어 재사용했습니다.",
          "ESLint6 기반으로 컨벤션을 통일해 코드 리뷰 시간도 단축했습니다.",
          "세세한 Code Convention을 맞춰, 담당자가 바뀌어도 직관적으로 이어받을 수 있게 설계했습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-detail.png",
            caption: "직접 만든 컴포넌트로 구성한 테마 상세 페이지",
          },
          {
            src: "/images/projects/open-the-door-convention.png",
            caption: "노션으로 정리한 코드 컨벤션 문서",
          },
        ],
      },
      {
        title: "회원·비회원 차등 예약 플로우",
        body: [
          "회원은 저장된 정보로 예약자·전화번호를 바로 확인해 예약할 수 있게 했습니다.",
          "비회원은 전화번호 인증 절차를 추가해 예약 남용을 막았습니다.",
          "예약 도중 해당 시간이 매진되면 자동으로 예약 실패 처리되도록 구현했습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-booking.png",
            caption: "테마 예약 — 날짜·시간 선택과 예약 확인 모달",
          },
        ],
      },
      {
        title: "검색 UX — 화면 이동 없는 상세 필터",
        body: [
          "상세 검색·필터링을 별도 화면 이동 없이 상단 패널 크기 조절로 띄웠습니다.",
          "불필요한 페이지 스택을 줄여 검색 편의성을 높였습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-search.png",
            caption: "지도 검색과 인원·지역 상세 필터 패널",
          },
        ],
      },
      {
        title: "회원 기능과 알림, 그리고 없는 스웨거 대신 만든 테스트 페이지",
        body: [
          "카카오 OAuth 2.0으로 회원가입·로그인을 구현했습니다.",
          "FCM(Firebase Cloud Messaging)으로 알림을 구현하고, 기기 변경·로그인마다 토큰을 백엔드에 갱신했습니다.",
          "백엔드 스웨거 도입이 늦어지자, 각 버튼에 API 요청을 직접 연결한 테스트 페이지를 만들어 개발 속도를 지켰습니다.",
        ],
        images: [
          {
            src: "/images/projects/open-the-door-member.png",
            caption: "카카오 로그인·회원가입·마이페이지·알림 목록",
          },
          {
            src: "/images/projects/open-the-door-apitest.png",
            caption: "스웨거 대신 만든 API 테스트 페이지",
          },
        ],
      },
    ],
    challenges: [
      "직전 프로젝트 팀이 그대로 이어진 팀이라, 서로의 단점을 아는 상태에서 Atomic Design 같은 보완책을 함께 정할 수 있었습니다.",
      "각자 맡아 학습한 내용은 노션으로 공유해 의문점을 빠르게 풀었습니다.",
      "주니어 단계에서 Atomic Design·MVVM을 제대로 적용했는지 스스로도 확신이 없었습니다.",
      "부족한 부분은 추가 학습하고, 프로토타입 단계에서 개선점을 찾아 보완했습니다.",
    ],
    results: ["SSAFY 자율 프로젝트 우수상 — 서울 3반 2위"],
    images: [
      { src: "/images/projects/open-the-door-main.png", caption: "메인 화면 — 테마 검색과 내 주변 지도" },
      { src: "/images/projects/open-the-door-popular.png", caption: "인기 테마 목록 — FlatList·스켈레톤 UI 적용" },
      { src: "/images/projects/open-the-door-booking.png", caption: "테마 예약 화면 — 날짜·시간 선택과 예약 확인 모달" },
    ],
  },
  {
    slug: "haruman",
    no: "05",
    name: "HARUMAN",
    tagline: "하루 만 원으로 시작하는 올바른 소비 습관",
    period: "2023.08 – 2023.10",
    role: "기획 · Front-End",
    phases: ["기획", "개발"],
    coreSkill: "PRODUCT × DATA VIZ",
    why: [
      "타국 대비 부족한 경제 교육 문제를 핀테크로 풀고 싶었습니다.",
      "하지만 가계부는 이미 쓴 돈의 합계를 보여줄 뿐, 쓰기 직전에 멈춰 세우지는 못합니다.",
      "'만원의 행복'을 모티브로 하루 예산 만 원을 걸고, 남은 금액을 물결 높이로 보여줘 지출 전에 체감하게 했습니다.",
      "7주 기한이라 Flutter 대신 React PWA를 직접 검토해 제안했습니다 — 새 언어를 배우는 대신 완성도에 시간을 쓰는 선택이었습니다.",
    ],
    architecture: [
      "백엔드(Java/MySQL/Redis)가 소비 데이터와 OpenAI 응답을 API로 제공했습니다.",
      "Kakao·Google OAuth 2.0 로그인을 붙여 진입 장벽을 낮췄습니다.",
      "이를 소비해 화면을 만드는 프론트엔드 — PWA 클라이언트, 상태 관리, 데이터 시각화 레이어 — 를 담당했습니다.",
      "D3·Chart.js 시각화 로직은 응답 값을 어떻게 표현할지에 대한 제 설계입니다.",
      "Flutter와 PWA 사이에서 기술을 직접 검토해, 7주 기한에 맞는 PWA 채택을 제안했습니다.",
      "GitLab Convention을 정하고 MR로 merge 전 리뷰하며 버전 관리를 진행했습니다.",
    ],
    stack: [
      { label: "Frontend", items: ["React 18.2", "Redux", "PWA", "TypeScript 5.3", "SCSS"] },
      { label: "Backend / DB", items: ["Java 11", "MySQL", "Redis"] },
      { label: "Data / API", items: ["D3.js", "Chart.js", "OpenAI API"] },
      { label: "DevOps", items: ["Jenkins", "GitLab"] },
    ],
    highlights: [
      {
        title: "7주 안에 완성도를 높이는 기술 선택",
        body: [
          "Flutter와 PWA 사이에서 고민했습니다.",
          "새 언어(Dart)를 배우기보다 익숙한 TS·JS로 완성도를 높이는 쪽이 낫다고 판단해 React 기반 PWA로 웹뷰 배포했습니다.",
        ],
        images: [
          { src: "/images/projects/haruman-pwa.png", caption: "PWA로 웹뷰 배포한 모바일 화면" },
        ],
      },
      {
        title: "물결로 잔액을 보여주는 메인 화면",
        body: [
          "남은 금액의 비율을 물결 높이로 표현해, 지출을 입력하면 물결이 줄어들며 사용 금액을 직관적으로 체감하게 한 화면입니다.",
          "물결 애니메이션(선형 보간, lerp)은 팀원이 주도해 구현했습니다.",
        ],
        images: [
          { src: "/images/projects/haruman-main.png", caption: "물결 애니메이션으로 표현한 남은 금액 — 메인 화면" },
        ],
      },
      {
        title: "Chart.js 도넛 차트로 소비 패턴 분석",
        body: [
          "카테고리별 소비 패턴은 Chart.js 도넛 차트로 보여줬습니다.",
          "결제 API를 쓸 수 없어, 지출 금액과 카테고리는 사용자가 직접 입력하도록 구현했습니다.",
        ],
        images: [
          { src: "/images/projects/haruman-chart.png", caption: "하루 소비 지출 현황 도넛 차트와 지출 입력 화면" },
        ],
      },
      {
        title: "월별 기록과 D3 버블 차트 통계",
        body: [
          "월별 페이지에서 이전 도전·성공·실패 기록과 소비 이력을 조회할 수 있게 만들었습니다.",
          "금액대별 잔액 현황은 D3 버블 차트로 시각화해 경쟁 심리를 자극하는 절약 유도 페이지를 만들었습니다.",
          "금액대별 사용자 그룹을 한 번에 받아, D3 force 시뮬레이션으로 버블 크기와 배치를 계산했습니다.",
        ],
        images: [
          { src: "/images/projects/haruman-stats.png", caption: "월별 도전 기록과 금액대별 잔액 버블 차트" },
        ],
      },
      {
        title: "OpenAI로 만든 개인화 적금 추천",
        body: [
          "사용자의 누적 절약 금액을 OpenAI API에 넘겨, 소비 패턴에 맞는 적금 상품을 추천했습니다.",
        ],
        images: [
          { src: "/images/projects/haruman-savings.gif", caption: "OpenAI 기반 개인화 적금 추천 페이지" },
        ],
      },
    ],
    challenges: [
      "BE·FE가 기술 소통 창구만 쓰다 보니, 전체 진행 상황을 서로 다르게 그리는 문제가 생겼습니다.",
      "데일리 컨벤션과 주간 진행 공유를 추가로 만들어 팀 전체가 같은 그림을 보게 했습니다.",
      "모바일·PWA·OAuth 등 낯선 기술은 팀원과 학습 내용을 공유하며 막힌 부분을 빠르게 풀었습니다.",
      "카카오 OAuth 인가코드 중복 전송, 랭킹 페이지 버블차트 데이터 누적 — 두 버그를 직접 추적해 고쳤습니다.",
      "적금 추천은 금액대·카테고리로 나눠도 중복값이 많고, 이율·선호 은행까지 넣은 가중치 계산이 어려워 완벽한 매칭까지는 풀지 못했습니다.",
      "프론트 경험이 있는 리더에게 기술 결정 과정을 배우며, 이전 프로젝트에서 혼자 진행하던 비체계성을 개선했습니다.",
    ],
    results: ["SSAFY 특화 프로젝트 베스트 멤버 선정"],
    images: [
      { src: "/images/projects/haruman-main.png", caption: "메인·로그인 화면 — 물결 애니메이션으로 표현한 남은 금액" },
      { src: "/images/projects/haruman-chart.png", caption: "하루 소비 지출 현황 — Chart.js 도넛 차트" },
      { src: "/images/projects/haruman-stats.png", caption: "통계 화면 — D3 버블 차트로 본 금액대별 잔액 현황" },
    ],
  },
  {
    slug: "raim",
    no: "03",
    inProduction: true,
    name: "RAIM Schedule Manager",
    tagline: "서울로봇인공지능과학관 직원 일정·교육·초과근무 통합 관리",
    period: "2026.06 (약 2주)",
    role: "기획 · 1인 풀스택 (Claude 기반 바이브 코딩)",
    phases: ["발견", "기획", "개발", "적용·운영"],
    coreSkill: "AI-ASSISTED FULLSTACK",
    why: [
      "직원 일정과 교육 신청이 엑셀과 수기로 흩어져 있었습니다.",
      "하지만 손이 제일 많이 가는 쪽은 외부 교육이었습니다 — 연간 일정이 외부 사이트 표에만 있어 사람이 옮겨 적어야 했습니다.",
      "전 직원이 같은 캘린더를 보고, 외부 일정은 Puppeteer 크롤러가 채우고, 정원은 Firestore 트랜잭션이 지킵니다.",
      "기획부터 배포까지 약 2주. 지금도 근무 현장에서 쓰고 있습니다.",
    ],
    architecture: [
      "백엔드 서버 없이 혼자 기획부터 배포까지 진행했습니다.",
      "Firebase Auth·Firestore를 백엔드 대신 사용해 인증·권한·데이터 계층을 설계했습니다.",
      "관리자 승인 기반 계정 상태(대기 → 활성 · 정지)를 두고, Vue Router 가드에서 권한별 접근을 차단했습니다.",
      "Vue 클라이언트부터 외부 일정을 긁어오는 Puppeteer 자동화 스크립트까지 시스템 전체를 직접 구현했습니다.",
    ],
    stack: [
      { label: "Frontend", items: ["Vue 3", "TypeScript", "Tailwind CSS", "v-calendar"] },
      { label: "Infra", items: ["Firebase Firestore", "Firebase Hosting", "Serverless"] },
      { label: "자동화", items: ["Puppeteer"] },
    ],
    highlights: [
      {
        title: "서버 없이 설계한 인증·권한 체계",
        body: [
          "별도 백엔드 없이 Firebase Auth·Firestore만으로 인증과 데이터를 처리해 유지 비용을 최소화했습니다.",
          "관리자 승인 기반 계정 상태(대기/활성/정지)를 두고 Vue Router 가드에서 권한별 접근을 차단했습니다.",
        ],
      },
      {
        title: "월간 캘린더로 전 직원 일정 공유",
        body: [
          "교육·출장·휴무·연차·반차 등 유형별 일정을 등록하면 전 직원이 한 화면에서 봅니다.",
          "v-calendar 기반 캘린더에 유형별 색상을 입혀 한눈에 파악되도록 구현했습니다.",
        ],
        images: [
          { src: "/images/projects/raim-calendar.png", caption: "유형별 색상을 적용한 월간 캘린더" },
        ],
      },
      {
        title: "불규칙한 외부 표 구조를 자동 수집",
        body: [
          "Puppeteer 크롤러로 외부 교육 사이트의 연간 일정을 수집해 Firestore에 저장합니다.",
          "숨겨진 셀·날짜 뭉침 등 불규칙한 표 구조는 파싱 로직으로 보정해 데이터 정확도를 확보했습니다.",
        ],
        images: [
          { src: "/images/projects/raim-education.png", caption: "Puppeteer 크롤러로 자동 수집한 연간 교육 일정" },
        ],
      },
      {
        title: "동시 신청에도 안전한 정원 관리",
        body: [
          "교육 신청 인원은 Firestore 트랜잭션으로 처리해 동시 신청 시 정원 초과를 막았습니다.",
          "AI가 생성한 코드를 그대로 쓰지 않고, 권한 가드·키 관리 같은 구조와 보안을 직접 검증했습니다.",
        ],
      },
    ],
    challenges: [
      "회원가입 기능을 배포한 직후, 가입이 되지 않는 문제가 발생했습니다.",
      "직원들이 매일 쓰는 시스템이라 원인을 찾기 전에 먼저 되돌렸습니다 — 배포에서 롤백까지 34분이었습니다.",
      "원인은 제 실수였습니다. 서버 없이 Firebase만으로 인증·권한을 처리하는 구조를 택했는데, 인증 규칙에 대한 이해가 부족한 상태에서 손을 댄 것이 가입 경로를 막았습니다.",
      "고쳐서 다시 올리는 것보다, 쓰는 사람이 멈춰 있는 시간을 줄이는 것이 먼저라고 판단했습니다.",
    ],
    results: ["실제 근무 현장에 배포, 운영 중"],
    images: [
      { src: "/images/projects/raim-calendar.png", caption: "캘린더 일정 관리 — 유형별 색상으로 구분한 직원 일정" },
      { src: "/images/projects/raim-education.png", caption: "교육 목록 자동 수집 — Puppeteer 크롤러로 연간 일정 파싱" },
    ],
  },
  {
    slug: "raim-kiosk",
    no: "02",
    name: "RAIM PLAY Kiosk",
    tagline: "소스 없는 납품 키오스크를, 서버는 그대로 두고 화면만 다시 만든 현장 예약 단말",
    period: "2026.09 ~ 시험 운행 중",
    role: "기획 · 1인 개발 (Claude 기반 바이브 코딩)",
    phases: ["발견", "기획", "개발", "적용·운영"],
    coreSkill: "LEGACY INTEGRATION & ACCESSIBILITY",
    why: [
      "기존 예약 키오스크는 첫 화면에 오늘의 시간표를 보여줍니다.",
      "하지만 진짜 문제는 그 시간표를 눌러도 아무 반응이 없다는 것이었습니다. 아래의 '예약' 버튼으로 들어가 목록에서 같은 수업을 다시 찾아야 했습니다.",
      "안내도 부족했습니다. 연령 조건은 화면에 없어 옆에 붙인 종이에 의존했고, 예약을 마쳐도 화면에 예약번호가 나오지 않았습니다.",
      "소스가 없는 납품 프로그램이라 고칠 수 없어, 서버와 데이터는 그대로 두고 화면 프로그램만 새로 만들었습니다.",
      "2026년 10월부터 현장에서 시험 운행하고 있습니다.",
    ],
    architecture: [
      "기존 구조는 키오스크 화면 · 예약 서버 · 관리 화면 셋입니다. 이 가운데 화면만 Electron으로 다시 만들었습니다.",
      "기존 프로그램과 서버가 주고받는 메시지 규격을 분석해 같은 규격으로 붙였습니다. 새 화면이 보내는 메시지는 조회 3종과 예약·취소 2종, 다섯 가지뿐입니다.",
      "서버·관리 화면·저장 위치는 그대로라, 교체해도 직원이 보던 통계와 관리 방식이 바뀌지 않습니다.",
      "영수증 프린터는 시리얼 포트로 직접 제어합니다. 통신 속도, 한 줄 48자 폭, 절단 명령을 현장에서 실측해 맞췄습니다.",
      "실서버 없이 개발하려고 같은 규격으로 응답하는 가짜 서버를 만들고, 그 위에서 자동 검사를 돌립니다.",
    ],
    stack: [
      { label: "Client", items: ["Electron 33", "Vanilla JS", "WebSocket"] },
      { label: "장치", items: ["serialport (ESC/POS)", "iconv-lite (EUC-KR)"] },
      { label: "집계", items: ["Google Apps Script"] },
    ],
    highlights: [
      {
        title: "보이는 시간표를 누르면 바로 예약",
        body: [
          "기존: 시간표는 보기 전용이었습니다. '예약' 버튼 → 수업 목록 → 수업 선택을 거쳐야 인원 화면에 닿았습니다.",
          "지금: 예약할 수 있는 칸을 누르면 바로 인원 선택으로 갑니다. 관람객이 가장 먼저 손을 대는 곳이 동작합니다.",
          "남은 하루가 쪽 이동 없이 한 화면에 들어옵니다. 강의실을 돌아가며 예약하는 관람객이 있어 목록이 아니라 격자로 뒀습니다.",
          "개발 PC 창은 실물의 39% 크기로 보입니다. 현장 모니터를 재서(38×69cm, 31인치 세로) 30분 한 칸이 실제 약 2.8cm가 되게 맞췄습니다.",
        ],
        images: [
          {
            src: "/images/projects/kiosk-before-after.png",
            caption: "왼쪽: 기존 화면(현장 촬영, 2026.09) — 지나간 칸마다 '마감', 예약은 아래 버튼으로. 오른쪽: 새 화면(예시 데이터)",
          },
        ],
      },
      {
        title: "색과 글자가 같은 말을 하게",
        body: [
          "기존: 지나간 자율 관람과 점심시간에도 '마감'이 찍혀, 오후가 되면 화면 절반이 회색 '마감'으로 채워졌습니다.",
          "기존: 자리가 다 찬 수업이 '잔여 : 0'인 채 예약 가능한 색으로 칠해졌고, 같은 좌석을 첫 화면은 '잔여 17', 예약 화면은 '3/20'으로 다르게 적었습니다.",
          "기존: 아직 예약이 열리지 않은 수업은 '예약대기'로 보이지만 눌러도 반응이 없었습니다.",
          "지금: 칸에 색이 있으면 누를 수 있고 회색이면 못 누릅니다. 표기는 '잔여: N'으로 통일하고, 열리지 않은 수업은 '13:00부터 예약 가능'처럼 언제 열리는지를 적습니다.",
        ],
        images: [
          {
            src: "/images/projects/kiosk-home.png",
            caption: "왼쪽: 시간표 첫 화면, 오른쪽: 같은 화면의 '글자 크게' — 가짜 서버의 예시 데이터",
          },
        ],
      },
      {
        title: "종이에 있던 안내를 화면 안으로",
        body: [
          "기존: 연령 조건이 화면에 없어 키오스크 옆 종이 안내문에 의존했고, 성인이 함께여도 보호자 안내창이 매번 떴습니다.",
          "지금: 인원 선택 화면에 연령 규칙을 조건별(8세 미만, 8·9세, 모든 연령)로 늘 보여 주고, 8세 미만이 참여할 수 없는 수업은 유아 칸을 잠급니다.",
          "기존: 발권 완료 화면에 예약번호가 없고 5초 뒤 처음 화면으로 돌아갔습니다. 영수증을 잃으면 취소할 방법이 없었습니다.",
          "지금: 완료 화면에 예약번호를 크게 띄우고 15초 동안 유지합니다. 영수증 출력에 실패하면 경고와 함께 더 오래 보여 줍니다.",
          "기존: 직전에 자리가 차도 '데이터 전송에 실패했습니다'로만 알렸습니다. 지금은 '방금 자리가 찼습니다'처럼 사유별로 다른 문장을 띄웁니다.",
        ],
        images: [
          {
            src: "/images/projects/kiosk-flow.png",
            caption: "인원 선택 → 확인 → 발권 완료. 연령 안내는 인원 선택에, 예약번호는 완료 화면에 있습니다",
          },
        ],
      },
      {
        title: "글자를 2배로 키워도 기능이 사라지지 않게",
        body: [
          "무인정보단말기 접근성 기준은 문자를 200%까지 키워도 콘텐츠와 기능이 손실되지 않을 것을 요구합니다.",
          "처음에는 키패드 아랫줄과 합계가 화면 밖으로 밀렸습니다. 화면마다 큰 글자용 치수를 따로 잡아 해결했습니다.",
          "자동으로 바뀌는 안내 띠에는 멈춤 버튼을 달았고, 진행 버튼은 흰 글자 대비 14.2:1입니다.",
          "큰 글자 경로가 자동 캡처에 없어서 놓친 버그라, 캡처 목록에 그 경로를 추가했습니다.",
        ],
      },
      {
        title: "종이 안내문의 규칙을 화면 안으로",
        body: [
          "현장 안내문의 연령 규칙을 인원 선택 화면에 조건별로 세웠습니다 — 8세 미만, 8·9세, 모든 연령.",
          "8세 미만이 참여할 수 없는 수업은 유아 칸을 잠급니다.",
          "규칙은 설정 파일에 두어, 수업이 바뀌어도 다시 빌드하지 않고 고칩니다.",
        ],
        images: [
          {
            src: "/images/projects/kiosk-flow.png",
            caption: "인원 선택 → 확인 → 발권 완료. 연령 안내가 인원 선택 화면에 늘 보입니다",
          },
        ],
      },
      {
        title: "이미 취소한 예약은 화면에서 먼저 막습니다",
        body: [
          "같은 예약번호로 취소를 다시 시도하면 서버에 보내기 전에 화면에서 막고 이유를 알려줍니다.",
          "예약 도중에는 취소 버튼을 꺼 둡니다. 인원을 고르다 잘못 눌러 입력이 날아가지 않게 하려는 것입니다.",
        ],
        images: [
          {
            src: "/images/projects/kiosk-cancel.png",
            caption: "예약번호로 취소 — 확인 화면과, 이미 취소된 번호를 다시 넣었을 때",
          },
        ],
      },
      {
        title: "영수증 바코드 한 줄로 입장 집계까지",
        body: [
          "직원이 회차마다 손으로 적던 입장 인원을, 영수증 바코드를 태블릿으로 찍으면 집계 시트의 해당 칸에 더해지게 했습니다.",
          "프린터가 QR을 지원하지 않아 CODE128 38자리에 예약번호·회차·인원을 담았습니다. 예약번호가 맨 앞이라 취소 화면에서도 그대로 읽힙니다.",
          "관리자가 쓰는 시트 양식은 건드리지 않습니다. 탭과 열을 만들지 않고, 중복 방지 기록은 시트 밖에 둡니다.",
          "사본 시트에서 세 강의실 전 회차의 기입 위치를 실측으로 확인했습니다.",
        ],
      },
      {
        title: "실서버 없이 검증하는 도구",
        body: [
          "가짜 서버 위에서 재연결, 발권 연타, 늦은 응답 처리 등 13항목을 자동으로 검사합니다.",
          "연타 검사에서 안내창이 떠 있을 때 뒤의 버튼이 눌리는 구멍을 찾아 고쳤습니다.",
          "처음 온 관람객을 가정한 8개 시나리오를 돌려 5건을 고쳤습니다 — 폐관 무렵 시간표가 통째로 사라지던 것 등.",
        ],
      },
    ],
    challenges: [
      "입장 스캔은 두 강의실이 0.5초 간격으로 동시에 찍으면 20건 중 1~3건만 들어갔습니다.",
      "2초 간격이면 20건이 전부 들어가는 것을 확인하고, 연속 스캔 옵션을 끄는 운영 규칙으로 정리했습니다.",
      "노쇼 자동 집계도 만들었지만 걷어냈습니다. 스캔 누락이 곧 노쇼로 잡혀 현장 부담이 커지는 구조였습니다.",
      "아직 시험 운행 단계입니다. 자동 시작·종료 전환과 원본 집계 시트 연결이 남아 있습니다.",
    ],
    results: [
      "2026년 10월부터 현장 시험 운행 중",
      "자동 검사 13항목 통과, 실물 영수증 바코드 인쇄·스캔 확인",
    ],
    images: [
      { src: "/images/projects/kiosk-before-after.png", caption: "기존 화면(현장 촬영)과 새 화면" },
      { src: "/images/projects/kiosk-home.png", caption: "시간표 첫 화면과 '글자 크게' 화면" },
      { src: "/images/projects/kiosk-flow.png", caption: "인원 선택 → 확인 → 발권 완료" },
      { src: "/images/projects/kiosk-cancel.png", caption: "예약번호로 취소 — 이미 취소된 번호는 화면에서 차단" },
    ],
  },
  {
    slug: "robotics-reservation",
    no: "01",
    inProduction: true,
    name: "Robotics Room Reservation",
    tagline: "기다림을 관람 시간으로 바꾼 체험실 현장 대기열 시스템",
    period: "2026.05 ~ 진행중",
    role: "기획 · 1인 풀스택 (Claude 기반 바이브 코딩)",
    phases: ["발견", "기획", "개발", "적용·운영"],
    coreSkill: "SYSTEM DESIGN & PRIVACY",
    why: [
      "수기 대기 명단은 호출 누락, 개인정보 노출 문제도 있었습니다.",
      "하지만 진짜 문제는 자리가 났을 때 현장에 없으면 차례가 다음 사람에게 넘어가는 구조였습니다.",
      "관람객은 과학관을 둘러보지 못한 채, 언제 올지 모르는 차례를 체험실 앞에 앉아 기다려야만 했습니다.",
      "대기 중엔 자유롭게 전시를 관람하다가, 차례가 오면 SMS로 호출받아 돌아오는 구조로 바꾸기 위해 만들었습니다.",
      "2026년 5월 말부터 운영하며 현장 요구에 맞춰 계속 개선하고 있습니다.",
    ],
    architecture: [
      "React 프론트엔드부터 Django REST 백엔드, APScheduler 스케줄러, SMS 연동, 내부망 배포까지 시스템 전체를 혼자 설계·구현했습니다.",
      "대기열 상태(FIFO 계산)와 SMS 발송 트리거를 대시보드에서 실시간으로 동기화해 보여주는 게 프론트엔드에서 가장 신경 쓴 부분입니다.",
      "관람객 전화번호를 다루는 공공기관 서비스라, 외부 인터넷과 분리된 내부망 전용 배포 구조도 직접 설계했습니다.",
    ],
    stack: [
      { label: "Frontend", items: ["React", "Tailwind CSS"] },
      { label: "Backend", items: ["Django REST Framework", "APScheduler", "SQLite"] },
      { label: "API", items: ["Solapi SMS", "openpyxl"] },
    ],
    highlights: [
      {
        title: "개인정보 최소 보관 설계",
        body: [
          "전화번호 수집 동의 절차를 두었습니다.",
          "운영 마감 후 APScheduler가 일일 통계만 이관한 뒤, 개인정보 전체를 자동 파기하도록 설계했습니다.",
          "통계는 성별·연령 8분류로만 집계해 개인 식별 없이 방문 데이터를 축적합니다.",
        ],
      },
      {
        title: "슬롯 기반 대기열 — 호출받고 오는 중인 팀도 자리를 차지합니다",
        body: [
          "상시 게시되는 태블릿 화면이 꺼지지 않도록 Wake Lock API를 적용했습니다.",
          "정원(테이블 10석)은 '입장한 인원 + 호출을 받고 오는 중인 인원'의 합으로 셉니다.",
          "오는 중인 팀을 빼고 세면 같은 자리에 두 팀을 부르게 되고, 화면의 대기 순번도 실제보다 짧게 안내됩니다.",
          "자리가 난 만큼만 등록 순서(FIFO)대로 호출하고, 문자에 11분 입장 기한을 적습니다. 그 11분이 관람객이 걸어 돌아오는 시간입니다.",
          "퇴장 처리와 대기자 삭제 두 경로가 같은 재호출 함수를 타게 해, 빈자리가 어느 쪽에서 생기든 다음 팀이 자동으로 호출되게 했습니다.",
        ],
        images: [
          { src: "/images/projects/reservation-checkin.png", caption: "태블릿 등록 — 대기열이 시작되는 지점" },
        ],
      },
      {
        title: "배포 없는 내부망 아키텍처",
        body: [
          "관람객 전화번호를 다루는 공공기관 서비스라, 클라우드 공개 배포 대신 내부망(관내 IP) 전용으로 설계했습니다.",
          "공인 URL이 없어 외부에서는 접근이 불가능하고, 태블릿과 직원 대시보드는 같은 내부망 안에서만 통신합니다.",
        ],
      },
      {
        title: "테이블 배정 & 통계 자동화",
        body: [
          "Solapi API로 호출 문자를 발송하고, 중복 발송 방지 플래그로 같은 팀에게 문자가 두 번 가지 않도록 관리합니다.",
          "배정된 테이블(T1~T10)과 일일 방문 통계는 서식이 적용된 엑셀로 바로 내려받을 수 있습니다.",
        ],
        images: [
          { src: "/images/projects/reservation-dashboard.png", caption: "직원 대시보드 — 테이블 배정과 SMS 호출 현황" },
        ],
      },
    ],
    challenges: [
      "실제 운영 중 CORS 에러가 발견돼 바로 조치했습니다.",
      "직원 요청으로 엑셀 통계 양식도 현장에 맞게 다시 만들었습니다.",
      "SQLite 단일 파일 DB로 충분했지만, 다기관으로 확장한다면 DB·인증 구조 개선이 필요합니다.",
    ],
    results: ["2026년 5월 말부터 실제 체험관 현장에서 운영 중"],
    images: [
      { src: "/images/projects/reservation-checkin.png", caption: "방문객 대기 등록 — 태블릿에서 전화번호·일행 인원 등록" },
      { src: "/images/projects/reservation-dashboard.png", caption: "직원 대시보드 — 대기열 관리와 SMS 호출" },
    ],
  },
];

export const projects: Project[] = [...projectList].sort((a, b) => a.no.localeCompare(b.no));

// "AI 활용 능력"을 자기 주장 대신, 실제로 함께 일하는 AI(Claude)의 평가로 싣는다.
// 아래 문안은 Claude가 이 사람과의 실제 작업 기록을 근거로 직접 작성한 것.
export const aiPractice = {
  label: "Working with AI",
  heading: "AI에게 코드가 아니라, 일을 맡깁니다.",
  // 서명("Claude의 평가")을 뗐다. 여섯 줄이 전부 1인칭인데 AI가 평가한 것처럼 서명하면
  // 화자를 알 수 없고, 자기 평가를 제3자 검증처럼 포장한 것으로 읽힌다 —
  // PRODUCT.md가 절대 제약으로 잡은 "과장·미검증 클레임 금지"에 정면으로 걸린다.
  //
  // 순서도 뒤집었다. 2026년에 "AI를 잘 쓴다"는 변별력이 거의 없다. 변별력은
  // 얼마나 쓰냐가 아니라 어디서 멈추냐에 있으므로, 데이터 경계와 검증이 맨 위로 온다.
  // 네 번째 줄이었던 "기획 2주 만에 실운영 배포"는 원칙이 아니라 실적이라 증거로 내렸다.
  // 나머지 셋은 전부 지키는 규칙인데 그것만 결과값이어서 목록의 문법이 깨졌다.
  principles: [
    "실제 개인정보나 기관 문서는 AI에 그대로 넣지 않습니다.",
    "결과의 구조와 보안을 직접 검증한 뒤에만 실운영에 올립니다.",
    "이상하면 그 자리에서 확인을 요구합니다 — 그럴듯한 결과보다 실측을 믿습니다.",
  ],
  boundary: "모델을 만드는 ML 엔지니어는 아닙니다. 모델로 현장의 문제를 해결하는 쪽입니다.",
  // 길게 쓰면 안 읽힌다. 각 항목은 한 줄로 박고, 이유는 설명을 붙이는 대신
  // 대비로 낸다 — "AI로 2주"와 "검증은 직접"이 한 화면에 나란히 있는 식.
  evidence: [
    {
      title: "실운영 시스템 2개",
      body: [
        "RAIM(2주 기획→배포), Robotics Room Reservation(2026.05~ 운영 중). 둘 다 혼자 맡았습니다.",
        "속도는 AI로 냈고, 권한 가드·키 관리·개인정보 파기는 직접 검증하고 올렸습니다.",
      ],
    },
    {
      // "보고용으로 올라간다"는 전언이라 뺐다. 본인이 직접 한 행위(출력·전달)까지만 쓴다 —
      // 면접에서 확인받을 수 있는 선이 여기까지다.
      title: "업무 문서에도 같은 순서",
      body: [
        "근태 시트도 초안은 AI, 검산은 직접입니다.",
        "시청 점검 때 이 시트로 만든 근태표를 출력해 점검 담당자에게 전달했습니다.",
        "받는 사람이 검산할 수 있도록 법정공휴일 자동 집계에 근거 출처를 답니다.",
      ],
      image: {
        src: "/images/projects/attendance-sheet-mock.png",
        caption: "근태 관리 시트 구조 예시 — 실제 데이터 아님, 자동 집계·출처 표기 구조만 재현",
      },
    },
    {
      // 첫 줄이 원칙 1번과 거의 축자 반복이라 뺐다. 증거란이 원칙을 되풀이하면
      // 근거가 아니라 반복이다 — 실제로 어떻게 하는지만 남긴다.
      title: "다루는 데이터에는 선을 긋습니다",
      body: [
        "관람객 전화번호는 내부망 밖으로 내보내지 않으려고 설계했습니다.",
        "그 데이터를 프롬프트에 붙여넣으면 그 설계가 무의미해집니다. 구조만 남기고 익명화해서 씁니다.",
      ],
    },
    {
      // 이 항목이 "실측을 믿는다"는 원칙의 실제 근거다. 주석에만 두면 아무도 못 본다.
      title: "AI의 진단을 실측으로 되돌린 기록",
      body: [
        "이 사이트 이미지가 하나씩 뜨자 AI는 네트워크 병렬처리를 원인으로 짚었습니다.",
        "직접 재보니 요청은 이미 병렬이었습니다. 진짜 원인은 스크롤이 지연 로딩 판정을 흔든 것이었습니다.",
      ],
    },
    {
      title: "병목은 프롬프트가 아니라 요구사항",
      body: [
        "Open The Door에서 기획 → 와이어프레임 → 기능명세서 → 프로토타입 단계를 리드했습니다.",
        "현장의 규칙을 명세로 바꾸는 능력이 위임의 품질을 정합니다.",
      ],
    },
    {
      title: "이 사이트도 그렇게 만들었습니다",
      body: ["Claude Code와 함께 설계·구현·배포했습니다. 지금 보고 있는 화면이 증거입니다."],
    },
  ],
};

export const profile = {
  name: "고세훈",
  tagline: "재활용하는 개발자",
  taglineEn: "The developer who recycles.",
  positioning: "현장의 요구에 맞춰 설계하고, 만들고, 적용합니다.",
  positioningEn: "Plan, build, and put it to work — on site.",
  bio: [
    "현장의 요구에서 시작해, 설계하고 만듭니다.",
    "재사용성과 확장성에 집중해, 컴포넌트 구조화로 반복 작업을 줄입니다.",
    "빠른 디지털 전환에서 소외되는 계층의 입장을 놓치지 않으려 합니다.",
    "협업 속에서 최선의 답을 찾는 걸 좋아합니다.",
  ],
  // 자가평가 레벨(n/5)은 검증할 방법이 없는 주장이라 폐기했다.
  // 대신 "어느 스택이 어느 프로젝트에서 실제로 돌았는지"를 싣는다 — 상세 페이지가 곧 근거다.
  skills: [
    { name: "React", usedIn: ["VODA", "HARUMAN", "Robotics Room Reservation"] },
    { name: "React Native", usedIn: ["Open The Door"] },
    { name: "Vue 3", usedIn: ["RAIM Schedule Manager"] },
    { name: "TypeScript", usedIn: ["VODA", "Open The Door", "HARUMAN", "RAIM Schedule Manager"] },
    { name: "Django REST Framework", usedIn: ["Robotics Room Reservation"] },
    { name: "Firebase (Auth·Firestore)", usedIn: ["RAIM Schedule Manager"] },
    { name: "Tailwind CSS", usedIn: ["RAIM Schedule Manager", "Robotics Room Reservation"] },
    { name: "Electron", usedIn: ["RAIM PLAY Kiosk"] },
    { name: "D3.js · Chart.js", usedIn: ["HARUMAN"] },
  ],
  tools: ["Jira", "Notion", "Git & GitLab", "Figma", "MS Office(Word·Excel·PPT·Access)"],
  // 매일 쓰는 AI 도구. 특정 프로젝트에 귀속시키지 않는다 — 도구를 쓴 사실만 적고,
  // 어떻게 위임하는지에 대한 주장은 aiPractice 섹션이 근거와 함께 따로 다룬다.
  aiTools: ["Claude", "Claude Code", "ChatGPT", "Codex", "Gemini", "Perplexity"],
  experience: [
    { period: "2026.04 ~ 재직중", label: "서울로봇인공지능과학관" },
    { period: "2023.01 ~ 2023.12", label: "삼성 청년 SW 아카데미(SSAFY) 9기" },
  ],
  education: "대학교 에너지자원융합공학 졸업 (2022.02)",
  // 수여기관은 삼성 청년 SW 아카데미(SSAFY)이지 삼성전자가 아니다.
  // "반"을 빼면 기수 전체 1위로 읽혀 과장이 되므로 반드시 붙인다.
  awards: [
    "SSAFY 공통 프로젝트 우수상 — 서울 7반 1위 (VODA)",
    "SSAFY 자율 프로젝트 우수상 — 서울 3반 2위 (Open The Door)",
    "SSAFY 우수 UCC 제작 (VODA)",
    "SSAFY 특화 프로젝트 베스트 멤버 선정 (VODA·HARUMAN)",
  ],
  certifications: [
    "SQLD",
    "ADsP (데이터분석 준전문가)",
    "컴퓨터활용능력 1급",
    "워드프로세서 2급",
    "KBS 한국어능력검정 3+",
    "한국사능력검정 2급",
    "Toeic Speaking Test - AL",
    "과학해설사 (한국과학관협회)",
  ],
};

/**
 * 현장 사업 — /field 전용.
 *
 * 개발 포트폴리오와 축이 다르다. 여기 실리는 것은 "무엇을 만들었나"가 아니라
 * "기술을 모르는 상대에게 기술을 설명하고 현장에 걸어봤나"다. 기술영업·프리세일즈·
 * 기술지원 지원 시에만 이 URL을 낸다. 랜딩에서는 링크 한 줄로만 존재한다.
 *
 * 🔴 이 페이지의 모든 항목은 서울로봇인공지능과학관 **업무분장표에 있는 분장사무**다.
 *    분장에 없는 일을 여기 올리면 경력증명서와 어긋나 면접에서 뚫린다.
 *    - ① 기업협업 체험교육 '라임 PLAY' 운영지원
 *    - ③ 신규 협업기업 발굴 업무 **지원**
 *    - ⑦ 교육·문화행사 운영지원
 * 🔴 `scope`는 장식이 아니다. 분장사무 ③의 끝이 "지원"이므로 계약 주체가 아니고,
 *    "발굴했습니다"는 거짓이 된다. 매출·수주 숫자는 없으므로 영업 실적으로 쓰지 않는다.
 * 🔴 `status: "진행 중"`인 건은 결과를 쓰지 않는다. 끝나면 그때 결과를 채운다.
 */
export const fieldWork = {
  title: "현장에서, 기술을 설명하는 일",
  lead: [
    "만드는 일만 한 것은 아닙니다.",
    "기업·기관 담당자와 관람객을 직접 마주하고, 로봇과 교육 프로그램이 무엇을 할 수 있는지 설명하고 현장에 걸어 왔습니다.",
  ],
  // 스스로 선을 긋는 문장. 이게 없으면 아래 고객사 이름들이 영업 실적처럼 읽힌다.
  boundary:
    "아래는 전부 서울로봇인공지능과학관의 배정 업무이고, 저는 운영과 발굴을 지원하는 자리에 있습니다. 제안서 작성과 계약은 주무관·팀장이 맡습니다. 매출이나 수주 실적이 아닙니다.",
  items: [
    {
      name: "현대백화점 판교점 팝업스토어",
      partner: "현대백화점 마케팅 담당자",
      period: "2026 (진행 중)",
      inProgress: true,
      summary: "휴닛 로봇팔 체험과 그림 그리는 교육 프로그램을 백화점 매장에서 운영합니다.",
      body: [
        "로봇팔이 무엇을 하는지, 교육 프로그램이 어떻게 굴러가는지를 백화점 마케팅 담당자에게 설명하고 함께 운영 방식을 맞추고 있습니다.",
        "현장에서는 프로그램을 직접 제공합니다. 로봇을 처음 보는 방문객에게 설명하는 일이 그대로 업무입니다.",
      ],
      scope: "분장사무 ③ 신규 협업기업 발굴 업무 지원 · ① 라임 PLAY 운영지원",
    },
    {
      name: "과학관 개관 2주년 행사",
      partner: "KT · 도봉경찰서",
      period: "2026 (진행 중)",
      inProgress: true,
      summary: "KT, 도봉경찰서와 함께 개관 2주년 행사를 준비하고 있습니다.",
      body: [
        "기업·공공기관 각각과 협의해 행사 구성을 맞추고 있습니다.",
        "말이 통하는 방식이 서로 다릅니다. 같은 프로그램을 통신사 담당자와 경찰서 담당자에게 각각 다른 언어로 설명해야 했습니다.",
      ],
      scope: "분장사무 ⑦ 교육·문화행사 운영지원",
    },
    {
      name: "전시 체험실 리모델링",
      partner: "과학관 내부 · 협력사",
      period: "2026 (진행 중)",
      inProgress: true,
      summary: "체험 전시실 리모델링 업무를 진행하고 있습니다.",
      body: [
        "체험실을 매일 운영해 본 사람으로서 현장에서 실제로 막히는 지점을 반영하고 있습니다.",
      ],
      scope: "분장사무 ⑦ 교육·문화행사 운영지원",
    },
    {
      name: "신규 협업기업 발굴 지원",
      partner: "라임 PLAY 기업협업 체험교육",
      period: "2026",
      inProgress: false,
      summary: "협업 후보 기업을 조사하고 정리해 담당자에게 넘기는 일을 맡았습니다.",
      body: [
        "후보 기업을 소팅하고 6곳을 조사했으며, 조건이 맞지 않는 1곳을 제외 의견과 함께 정리했습니다.",
        "제안과 계약은 주무관·팀장이 맡고, 저는 그 앞단의 조사와 정리를 담당했습니다.",
      ],
      scope: "분장사무 ③ 신규 협업기업 발굴 업무 지원",
    },
  ],
  // 이 페이지가 개발 포트폴리오와 만나는 지점. 두 축이 따로 노는 게 아니라는 근거다.
  bridge: {
    heading: "그리고 그 현장의 문제를, 코드로도 풀었습니다.",
    body: "체험실을 운영하면서 본 대기 줄 문제를 대기열 시스템으로 만들어 2026년 5월 말부터 현장에서 쓰고 있습니다. 현장을 아는 사람이 만들었기 때문에 나올 수 있었던 물건입니다.",
    slugs: ["robotics-reservation", "raim"],
  },
};
