"""src/의 글자만 남긴 글꼴을 src/fonts/에 만든다. 새 글자를 썼을 때만 다시 돌린다.

python scripts/subset-fonts.py <SUIT-Variable.ttf> [<MaruBuri-Bold.ttf>]   (pip install fonttools brotli)
SUIT, 마루 부리는 SIL OFL 1.1. 줄인 파일이라 원래 이름은 남기지 않는다.
마루 부리는 /showcase 큰 글자용이라 showcase/model/scenes.ts의 글자만 넣는다.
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

if len(sys.argv) > 2:
    scenes = (root / "src/features/showcase/model/scenes.ts").read_text(encoding="utf-8")
    text = root / "src/fonts/display-glyphs.txt"
    text.write_text("".join(sorted({c for c in scenes if ord(c) > 126} | {chr(i) for i in range(32, 127)})), encoding="utf-8")
    out = root / "src/fonts/display.woff2"
    subprocess.run([sys.executable, "-m", "fontTools.subset", sys.argv[2], f"--text-file={text}", f"--output-file={out}",
                    "--flavor=woff2", "--layout-features=*", "--name-IDs="], check=True)
    print("display", f"{out.stat().st_size / 1024:.0f}KB")
