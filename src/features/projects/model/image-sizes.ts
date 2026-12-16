/** 원본 이미지의 실제 크기. 자리를 미리 잡아 글이 밀리지 않게 한다. */
const sizes: Record<string, [number, number]> = {
  "kiosk-cancel.png": [1100, 960],
  "kiosk-flow.png": [1660, 960],
  "kiosk-home.png": [1100, 960],
  "kiosk-old.png": [720, 1280],
  "kiosk-paper.png": [792, 1926],
  "kiosk-screen.png": [1080, 1920],
  "kiosk-status.png": [560, 918],
  "snowglobe-assembly.png": [1600, 1600],
  "snowglobe-class.png": [1440, 900],
  "attendance-sheet-mock.png": [1568, 470],
  "haruman-chart.png": [633, 666],
  "haruman-main.png": [616, 681],
  "haruman-pwa.png": [844, 882],
  "haruman-savings.gif": [600, 1332],
  "haruman-stats.png": [616, 688],
  "open-the-door-apitest.png": [1052, 1112],
  "open-the-door-booking.png": [913, 971],
  "open-the-door-buttons.png": [572, 407],
  "open-the-door-components.png": [574, 408],
  "open-the-door-convention.png": [1108, 1169],
  "open-the-door-detail.png": [1058, 1105],
  "open-the-door-flow.png": [1172, 1080],
  "open-the-door-main.png": [1063, 1106],
  "open-the-door-member.png": [1853, 975],
  "open-the-door-popular.png": [409, 882],
  "open-the-door-search.png": [918, 972],
  "raim-calendar.png": [1878, 906],
  "raim-education.png": [460, 878],
  "reservation-checkin.png": [1280, 800],
  "reservation-dashboard.png": [1600, 1000],
  "snowglobe-hologram.png": [1386, 909],
  "voda-call.png": [1037, 1019],
  "voda-feedback.png": [1034, 501],
  "voda-screenreader.png": [885, 597],
  "voda-two-modes.png": [1030, 1057],
  "workhelper-home.png": [1960, 1240],
  "workhelper-mask.png": [1960, 1094],
};

export function imageSize(src: string): [number, number] {
  const size = sizes[src.split("/").pop() ?? ""];
  if (!size) throw new Error(`image-sizes.ts에 크기가 없습니다: ${src}`);
  return size;
}
