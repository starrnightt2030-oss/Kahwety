"""نسخة ويب خاصة للتجربة: بيلمّ الصور والأصوات في كام ملف، عشان تترفع وتفتح من لينك من غير تثبيت.

python3 tool/make_web.py <مجلد الناتج>
"""
import base64
import json
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
G, out = root / 'assets/game', pathlib.Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)

voice = lambda f: f.suffix == '.mp3' and re.match(r'(l_|v_|s_am\d|r_|song_)', f.name)
packs = {'p': [], 'v': []}
for kind in packs:
    size, cur = 0, {}
    for f in sorted((G / 'a').iterdir()):
        if f.suffix not in ('.png', '.jpg', '.webp', '.mp3') or bool(voice(f)) != (kind == 'v'):
            continue
        b = base64.b64encode(f.read_bytes()).decode()
        if size + len(b) > 9e6:
            packs[kind].append(cur)
            size, cur = 0, {}
        cur[f.name] = b
        size += len(b)
    packs[kind].append(cur)
sizes = {}
for kind, ps in packs.items():
    for i, p in enumerate(ps):
        t = '{\n' + ',\n'.join(f'"{k}":"{v}"' for k, v in p.items()) + '\n}'
        (out / f'{kind}{i}.json').write_text(t)
        sizes[f'{kind}{i}'] = len(t)

html = (G / 'index.html').read_text()
js = re.findall(r'<script src="([\w.]+)"></script>', html)
for n in js:
    s = (G / n).read_text() if n != 'build.js' else (root / 'tool/trial_build.js').read_text()
    s = s.replace('.style.backgroundImage = ', '.style.biR = ').replace('.style.background = ', '.style.bgR = ')
    (out / n).write_text(s)
(out / 'rk.woff2').write_bytes((G / 'a/rk.woff2').read_bytes())
html = re.sub(r'<script src="[\w.]+"></script>\s*', '', html).replace('url(a/rk.woff2)', 'url(rk.woff2)')
css = '\n'.join(re.findall(r'<style>(.*?)</style>', html, re.S))
body = re.sub(r'<style>.*?</style>', '', html[html.index('<body>') + 6:html.index('</body>')], flags=re.S)
(out / 'body.json').write_text(json.dumps([{'css': css, 'body': body}], ensure_ascii=False))
font = re.search(r'<link rel="stylesheet"[^>]*>', html).group(0)
(out / 'index.html').write_text('''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>حكاوي القهاوي تجربة</title>
<meta name="claude:search" content="نسخة تجربة من لعبة قهوة مصرية ثلاثية الأبعاد: وردية تخدم فيها الزباين وتحسب الباقي، 27 محافظة في كل واحدة 12 ليلة، وعروض وزوار وصبيان وبطولة دومينو وطاولة وكوتشينة.">
<meta name="viewport" content="width=device-width, initial-scale=1">
''' + font + '''
<style>
@font-face{font-family:Rakkas;src:url(rk.woff2)}
body{margin:0;background:#0f3637;color:#fff6e2}
#ld{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center;font:600 16px/1.7 'Readex Pro',sans-serif;background:#0f3637}
#ld h1{margin:0;font:400 52px/1.1 Rakkas,serif;color:#ffd88a}
#ld i{display:block;width:min(280px,80vw);height:14px;border-radius:9px;background:#0a2526;overflow:hidden}
#ld s{display:block;height:100%;width:0;background:#f0a32e;border-radius:9px}
#ld p{margin:0}
#ld button{min-height:48px;padding:0 28px;border:0;border-radius:14px;background:#d8452e;color:#fff;font:inherit}
</style>
</head>
<body>
<div id="ld"><h1>حكاوي القهاوي</h1><p id="lt">بنفرش الكراسي، 0%</p><i><s id="lb"></s></i><p>أول مرة بتاخد شوية على حسب النت.</p></div>
<script src="boot.js"></script>
</body>
</html>
''')
(out / 'boot.js').write_text('{\nconst SZ = ' + json.dumps(sizes) + ', JS = ' + json.dumps(js) + ''';
/* كل مسار a/… بيتحوّل للصورة أو الصوت اللي نزل في الملفات المجمّعة */
const F = {}, MT = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg' };
const R = s => typeof s === 'string' && s.includes('a/') ? s.replace(/(^|["'(=\\s,])a\\/([\\w-]+\\.(?:png|jpg|webp|mp3))/g, (m, p, n) => F[n] ? p + F[n] : m) : s;
const wrap = (o, k) => { const d = Object.getOwnPropertyDescriptor(o, k); Object.defineProperty(o, k, { ...d, set(v) { d.set.call(this, R(v)); } }); };
wrap(Element.prototype, 'innerHTML'); wrap(HTMLImageElement.prototype, 'src'); wrap(HTMLMediaElement.prototype, 'src'); wrap(CSSStyleDeclaration.prototype, 'cssText');
{ const C = CSSStyleDeclaration.prototype, sp = C.setProperty, ih = Element.prototype.insertAdjacentHTML, A = window.Audio; C.setProperty = function (k, v, p) { return sp.call(this, k, R(v), p || ''); };
  Object.defineProperty(C, 'bgR', { set(v) { this.background = R(v); } }); Object.defineProperty(C, 'biR', { set(v) { this.backgroundImage = R(v); } });
  Element.prototype.insertAdjacentHTML = function (w, h) { return ih.call(this, w, R(h)); }; window.Audio = function (u) { return u === undefined ? new A() : new A(R(u)); }; window.Audio.prototype = A.prototype; }
const got = {}, $l = i => document.getElementById(i), core = Object.keys(SZ).filter(k => k[0] === 'p'), total = core.reduce((a, k) => a + SZ[k], 0);
const bar = () => { const p = Math.min(99, Math.round(core.reduce((a, k) => a + (got[k] || 0), 0) / total * 100)); $l('lt') && ($l('lt').textContent = `بنفرش الكراسي، ${p}%`, $l('lb').style.width = p + '%'); };
async function pack(k) {
  for (let n = 0; ; n++) try {
    const r = await fetch(k + '.json'); if (!r.ok) throw Error(r.status); const rd = r.body.getReader(), parts = []; got[k] = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got[k] += value.length; bar(); }
    const o = JSON.parse(await new Blob(parts).text());
    for (const n in o) { const b = atob(o[n]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); F[n] = URL.createObjectURL(new Blob([u], { type: MT[n.split('.').pop()] })); }
    return;
  } catch (e) { if (n > 2) throw e; await new Promise(y => setTimeout(y, 1200)); }
}
async function start() {
  try {
    const q = core.slice(), run = async () => { while (q.length) await pack(q.shift()); };
    const [[g]] = await Promise.all([fetch('body.json').then(r => r.json()), run(), run(), run()]);
    const st = document.createElement('style'); st.textContent = R(g.css); document.head.append(st); document.body.innerHTML = g.body;
    for (const s of JS) await new Promise((y, n) => { const e = document.createElement('script'); e.src = s; e.onload = y; e.onerror = n; document.body.append(e); });
    for (const k of Object.keys(SZ)) if (k[0] === 'v') await pack(k).catch(() => 0);
  } catch (e) { const d = $l('ld'); if (d) { d.querySelector('p').textContent = 'النت قطع وإحنا بنفرش.'; d.insertAdjacentHTML('beforeend', '<button id="rt">جرّب تاني</button>'); $l('rt').onclick = () => location.reload(); } }
}
start();
}
''')
print({k: round(v / 1e6, 1) for k, v in sizes.items()})
