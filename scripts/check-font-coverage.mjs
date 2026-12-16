// 빌드된 HTML의 한글이 줄인 글꼴 안에 다 있는지 본다. 빠진 글자는 조용히 시스템 글꼴로 떨어진다.
import { readFile, readdir } from "node:fs/promises";

const have = new Set(await readFile("src/fonts/glyphs.txt", "utf8"));
const pages = (await readdir("out", { recursive: true })).filter((f) => f.endsWith(".html"));
const missing = new Set();
for (const page of pages) for (const ch of await readFile(`out/${page}`, "utf8")) if (/[ㄱ-힣]/.test(ch) && !have.has(ch)) missing.add(ch);

if (missing.size) {
  console.error(`글꼴에 없는 한글 ${missing.size}자: ${[...missing].join("")}\nscripts/subset-fonts.py를 다시 돌리세요.`);
  process.exit(1);
}
console.log(`${pages.length}개 페이지의 한글이 모두 글꼴 안에 있습니다.`);
