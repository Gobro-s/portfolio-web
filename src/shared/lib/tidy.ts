/**
 * 한국어 줄바꿈 다듬기. 붙어 읽히는 말 사이의 빈칸을 "줄을 바꾸지 않는 빈칸"으로 바꾼다.
 * 글자와 뜻은 그대로이고, 줄이 끊기는 자리만 달라진다.
 */
const NBSP = "\u00A0";
const END = "(?=[ .,)?!]|$)";
const JOSA = "(?:은|는|이|가|을|를|도|에|에만|에서|만|과|와|까지|부터|입니다|이다)?";

const glue: RegExp[] = [
  // "할 수", "쓰는 것을", "운영 중", "5초 뒤"
  new RegExp(` (?=(?:수|것|중|때|뒤|전|후|번|줄|곳|데|채|뿐|만큼)${JOSA}${END})`, "g"),
  // "수 있게", "하지 않습니다", "했기 때문입니다"
  /(?<=수|지|기) (?=있|없|않|못|때문)/g,
  // "못 누름", "한 화면", "두 개"
  /(?<=(?:^|[ \u00A0])(?:안|못|더|한|두|세|네|첫|각|약|총)) /g,
];

/** 마지막 줄에 한 단어만 남지 않게 끝의 두 단어를 묶는다. 너무 길면 좁은 칸에서 넘치므로 두지 않는다. */
const LAST_TWO = / (\S+)$/;

export function tidy(text: string): string {
  // 한글이 없으면 CSS 값이나 기술 이름일 수 있으므로 건드리지 않는다
  if (!text.includes(" ") || !/[가-힣]/.test(text)) return text;
  const bound = glue.reduce((t, re) => t.replace(re, NBSP), text);
  const tail = bound.match(/(\S+) (\S+)$/);
  return tail && tail[0].length <= 16 ? bound.replace(LAST_TWO, `${NBSP}$1`) : bound;
}

/** 객체와 배열 안의 모든 글에 적용한다. */
export function tidyAll<T>(value: T): T {
  if (typeof value === "string") return tidy(value) as T;
  if (Array.isArray(value)) return value.map(tidyAll) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, tidyAll(v)])) as T;
  }
  return value;
}
