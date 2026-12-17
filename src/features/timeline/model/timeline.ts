import { projects } from "@/data/projects";
import { versionsOf, type NumberedVersion } from "@/features/versions/model/versions";

/** 막대가 끝나는 날. 새 기록을 더할 때 같이 고친다. 달 눈금은 이 날짜의 달까지 저절로 늘어난다. */
export const AS_OF = "2026.12.16";
const FIRST_MONTH = "2026.05.01";

/** 만들고 쓴 기간. end가 없으면 지금도 쓰는 것이다. */
const spans: Record<string, { start: string; end?: string; color: string }> = {
  "raim-kiosk": { start: "2026.09.17", color: "#ff7a1a" },
  "work-helper": { start: "2026.11.01", color: "#1769ff" },
  "robotics-reservation": { start: "2026.05.29", end: "2026.09.30", color: "#8a5cf6" },
  snowglobe: { start: "2026.10.08", color: "#00a3a3" },
  // ponytail: 끝난 날은 본인 "일주일 썼나" 기준 어림(마지막 수정 06.16 + 일주일)
  raim: { start: "2026.06.05", end: "2026.06.23", color: "#e0307a" },
};

const day = (d: string) => Date.parse(d.replaceAll(".", "-")) / 86_400_000;
const [endYear, endMonth] = AS_OF.split(".").map(Number);
const axisStart = day(FIRST_MONTH);
const axisEnd = Date.UTC(endYear, endMonth, 1) / 86_400_000;
const percent = (d: string) => ((day(d) - axisStart) / (axisEnd - axisStart)) * 100;

export const months: { label: string; left: number }[] = [];
for (let t = new Date(Date.UTC(2026, 4, 1)); t.getTime() / 86_400_000 < axisEnd; t.setUTCMonth(t.getUTCMonth() + 1)) {
  months.push({ label: `${t.getUTCMonth() + 1}월`, left: ((t.getTime() / 86_400_000 - axisStart) / (axisEnd - axisStart)) * 100 });
}

/** 며칠 사이에 고친 표시가 겹치지 않게 최소 간격만큼 벌린다. 막대 끝을 넘으면 왼쪽으로 민다. */
export function spread(xs: number[], gap: number, max: number): number[] {
  const out = [...xs];
  for (let i = 1; i < out.length; i++) out[i] = Math.max(out[i], out[i - 1] + gap);
  for (let i = out.length - 1, limit = max; i >= 0; i--, limit = out[i + 1] - gap) out[i] = Math.min(out[i], limit);
  return out;
}

export type Mark = NumberedVersion & { x: number; xNarrow: number };
export type Track = { slug: string; color: string; left: number; width: number; marks: Mark[] };

export function trackOf(slug: string): Track | undefined {
  const span = spans[slug];
  if (!span) return undefined;
  const versions = versionsOf(slug).reverse();
  const xs = versions.map((v) => percent(v.date));
  const left = percent(span.start);
  const end = percent(span.end ?? AS_OF);
  const wide = spread(xs, 1.9, end - 0.4);
  const narrow = spread(xs, 4.9, end - 1.2);
  return {
    slug,
    color: span.color,
    left,
    width: end - left,
    marks: versions.map((v, i) => ({ ...v, x: wide[i], xNarrow: narrow[i] })),
  };
}

export const trackedProjects = projects.filter((p) => spans[p.slug]);
export const teamProjects = projects.filter((p) => !spans[p.slug]);
