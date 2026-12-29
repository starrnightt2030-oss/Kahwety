"""بيجهّز نسخة اللعبة اللي بتشتغل من غير نت: الخط جواها بدل لينك جوجل."""
import pathlib
import sys

p = pathlib.Path(sys.argv[1]) / 'index.html'
s = p.read_text()
i = s.find('<link rel="stylesheet" href="https://fonts.googleapis.com')
if i >= 0:
    s = s[:i] + s[s.index('>', i) + 1:]
    s = s.replace('<style>', "<style>\n@font-face{font-family:'Readex Pro';src:url(a/rx.ttf);font-weight:160 700}", 1)
    p.write_text(s)
