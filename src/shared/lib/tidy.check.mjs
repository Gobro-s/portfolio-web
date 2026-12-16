// node src/shared/lib/tidy.check.mjs
import assert from "node:assert";
import { tidy } from "./tidy.ts";
const show = (s) => tidy(s).replaceAll("\u00A0", "_");
assert.equal(show("직접 고칠 수 없었습니다. 서버는 그대로 두었습니다."), "직접 고칠_수_없었습니다. 서버는 그대로_두었습니다.");
assert.equal(show("5초 뒤 처음으로 돌아갑니다"), "5초_뒤 처음으로_돌아갑니다");
assert.equal(show("회색이면 못 누름"), "회색이면 못_누름");
assert.equal(show("이 수업은 중요합니다 그리고 아주길고긴마지막단어 여기도길어요정말"), "이 수업은 중요합니다 그리고 아주길고긴마지막단어 여기도길어요정말");
assert.equal(tidy("한단어"), "한단어");
assert.equal(tidy("50% 47%"), "50% 47%");
console.log("줄바꿈 규칙 확인 완료");
