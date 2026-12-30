"""بيكتب manifest.json: رقم النسخة وبصمة كل ملف، عشان الموبايل ينزّل اللي اتغير بس.

python3 tool/make_manifest.py <مجلد اللعبة> <رقم النسخة> [رابط الملفات]
"""
import hashlib
import json
import pathlib
import sys

root, build = pathlib.Path(sys.argv[1]), int(sys.argv[2])
files = {}
for f in sorted(root.rglob('*')):
    if f.is_file() and f.name != 'manifest.json':
        data = f.read_bytes()
        files[f.relative_to(root).as_posix()] = [hashlib.sha256(data).hexdigest(), len(data)]
min_shell = int((pathlib.Path(__file__).parent / 'min_shell.txt').read_text())
out = {'build': build, 'minShell': min_shell, 'base': sys.argv[3] if len(sys.argv) > 3 else '', 'files': files}
if len(sys.argv) > 4:
    out['pack'] = sys.argv[4]
(root / 'manifest.json').write_text(json.dumps(out, separators=(',', ':')))
print(len(files), 'files, build', build)
