"""اللعبة كلها في ملف واحد للتحديثات الكبيرة: طول الفهرس، والفهرس، والملفات ورا بعض.

python3 tool/make_pack.py <مجلد اللعبة> <الملف>
"""
import json
import pathlib
import struct
import sys

root = pathlib.Path(sys.argv[1])
fs = [f for f in sorted(root.rglob('*')) if f.is_file() and f.name != 'manifest.json' and '.git' not in f.relative_to(root).parts]
index = json.dumps([[f.relative_to(root).as_posix(), f.stat().st_size] for f in fs], separators=(',', ':')).encode()
with open(sys.argv[2], 'wb') as o:
    o.write(struct.pack('>I', len(index)) + index)
    for f in fs:
        o.write(f.read_bytes())
print(len(fs), 'files in the pack')
