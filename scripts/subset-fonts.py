"""src/의 글자만 남긴 글꼴을 src/fonts/에 만든다. 새 글자를 썼을 때만 다시 돌린다.

python scripts/subset-fonts.py <SUIT-Variable.ttf>   (pip install fonttools brotli)
SUIT는 SIL OFL 1.1. 줄인 파일이라 원래 이름은 남기지 않는다.
"""
import pathlib, subprocess, sys

root = pathlib.Path(__file__).parent.parent
chars = {c for p in (root / "src").rglob("*.ts*") for c in p.read_text(encoding="utf-8") if ord(c) > 126}
chars |= {chr(i) for i in range(32, 127)} | {"\u00a0"}
glyphs = root / "src/fonts/glyphs.txt"
glyphs.write_text("".join(sorted(chars)), encoding="utf-8")
out = root / "src/fonts/body.woff2"
subprocess.run([sys.executable, "-m", "fontTools.subset", sys.argv[1], f"--text-file={glyphs}", f"--output-file={out}",
                "--flavor=woff2", "--layout-features=*", "--name-IDs="], check=True)
print(len(chars), f"{out.stat().st_size / 1024:.0f}KB")
