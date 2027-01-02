/* الترابيزة المجسمة: بتاخد حالة اللعبة من ui.js وترصّها قدام الخصوم الحقيقيين (E3.table)، وفوقها أماكن الدوس وفقاعة الكلام والأصوات.
   لو الموبايل مابيشغّلش المجسم، B3.on بترجع false والرسم القديم بيشتغل زي ما هو */
(function () {
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, FO = window.__foes, PI = Math.PI, TOP = .9;
let tb = null, cur = null, sig = '', raf = 0, last = 0, hot = 0, rot = 0, lay = null, bub = null, bubAt = 1, lag = 0, rollN = 0, rollS = '', seen = '', taker = -1, was = null, rn = 0, rdy = false, fitF = null;
const can = () => !!(window.E3 && E3.ok && E3.table && cfg.tb3 !== 0), on = () => !!tb, W = () => $('felt').clientWidth;
/* ===== الصوت: عينات قصيرة جوه الكود، بتتلعب فورًا وبدرجات مختلفة كل مرة ===== */
const buf = {}; let ac = null, dec = 0; function prime() { if (dec || !window.TSND) return; ac = T.audio(); if (!ac) return; dec = 1; for (const k in TSND) { const b = atob(TSND[k]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); ac.decodeAudioData(u.buffer, x => { buf[k] = x; }, () => {}); } }
function play(n, v = 1, r = .06, at = 0) { if (!cfg.snd || T.paused || !ac) return; if (ac.state === 'suspended') ac.resume(); const x = buf[n]; if (!x) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = x; s.playbackRate.value = 1 + (Math.random() - .5) * 2 * r; g.gain.value = v * ((cfg.vol && cfg.vol.fx) ?? .8); s.connect(g).connect(ac.destination); s.start(ac.currentTime + at); }
const one = (n, k) => n + (1 + Math.floor(Math.random() * k));
function hit(t, v) {
  if (t === 'bone') v > .7 ? play(one('slam', 3), Math.min(1, .55 + v * .4)) : play(one('bone', 4), .45 + v * .5);
  if (t === 'card') v > .9 ? play('cslam', .8) : play(one('card', 3), .5 + v * .4); if (t === 'ck') v > .9 ? play('ckh', .9) : play(one('ck', 3), .55 + v * .4); if (t === 'die') play(one('die', 3), .25 + .6 * v, .09); if (t === 'bang') play('fist', .85);
  if (v > .9 && t !== 'die' && navigator.vibrate && cfg.snd) try { navigator.vibrate(v > 1.1 ? 30 : 16); } catch (e) { }
}
/* ===== الفتح والقفل ===== */
const KIND = k => k === 'basra' || k === 'shayeb' ? 'cards' : k;
function open(g) {
  if (!can()) { close(); return false; } const n = g.kind === 'shayeb' ? 4 : g.kind === 'domino' ? g.n : 2, f = []; for (let i = 1; i < n; i++) f.push(T.who3(g, i)); const s = [KIND(g.kind), n, f, g.cup ? 1 : 0, g.crowd ? 1 : 0].join(); cur = g; prime(); const fe = $('felt'); fe.classList.add('b3'); $('play').classList.add('b3');
  if (tb && s === sig && fe.contains(E3.canvas)) { clean(); tb.crownOff && tb.crownOff(); tb.play(); rollS = ''; return true; }
  try { if (tb) E3.untable(); tb = E3.table(fe, { kind: KIND(g.kind), n, f, q: cfg.gfx, crowd: g.crowd, cup: !!g.cup, photos: (cfg.champs || []).filter(c => /^data:/.test(c.p)).slice(-3).map(c => ({ p: c.p, n: c.n, t: 'بطل ' + ({ domino: 'الدومينو', tawla: 'الطاولة', basra: 'الكوتشينة' }[c.g] || '') })), intro: 0 }); } catch (e) { console.warn('table', e && e.stack); tb = null; cfg.tb3 = 0; try { E3.untable(); } catch (x) { } fe.classList.remove('b3'); $('play').classList.remove('b3'); return false; }
  sig = s; rdy = false; tb.hit = hit; lay = document.createElement('div'); lay.className = 'b3L'; fe.append(lay); bub = document.createElement('div'); bub.className = 'b3B'; fe.append(bub); rollS = ''; tb.onfit = () => { clearTimeout(fitF); fitF = setTimeout(() => { if (cur && tb && cur.s) T.GAMES[cur.kind].draw(cur); }, 30); };
  const veil = document.createElement('div'); veil.className = 'b3V'; fe.append(veil); const v0 = performance.now(), m = n > 2 ? 2 : 1, tk = tb, chk = setInterval(() => { const p = tk.P[m]; if (tb !== tk) return clearInterval(chk); if ((p && (!p.m || p.m.visible)) || performance.now() - v0 > 3500) { clearInterval(chk); veil.classList.add('off'); rdy = true; setTimeout(() => veil.remove(), 500); if (!g.net && p) { const at1 = g.kind === 'domino' || g.kind === 'shayeb' ? 1 : m; tk.cw = 1; tk.face(at1, 1, KIND(g.kind) === 'cards' ? 1.7 : 1.45); lay.style.opacity = 0; setTimeout(() => { if (tb === tk) { tk.play(); lay.style.opacity = ''; } }, 2100); } } }, 60);
  last = performance.now(); hot = last + 4000; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); return true;
}
function close() { cancelAnimationFrame(raf); clearTimeout(rot); if (tb) { tb = null; try { E3.untable(); } catch (e) { } } cur = null; sig = ''; lay && lay.remove(); bub && bub.remove(); lay = bub = null; $('felt').classList.remove('b3'); $('play').classList.remove('b3'); document.querySelectorAll('.b3V').forEach(e => e.remove()); }
function loop(t) { if (!tb) return; raf = requestAnimationFrame(loop); const d = t - last; if (document.hidden || T.paused || d < (t < hot ? 12 : 30)) return; last = t; const h = $('felt'); if (h.clientWidth !== E3.tw || h.clientHeight !== E3.th) E3.tsize(); E3.tframe(Math.min(.1, d / 1000)); if (bub && bub.classList.contains('on')) { const [x, y] = tb.head(bubAt), w = bub.offsetWidth, hh = bub.offsetHeight, X = Math.max(6, Math.min(W() - w - 6, x - w / 2)); bub.style.transform = `translate(${X}px,${Math.max(4, y - hh - 10)}px)`; bub.style.setProperty('--ax', Math.max(18, Math.min(w - 18, x - X)) + 'px'); } }
const clean = () => { if (lay) lay.innerHTML = ''; };
const put = (L, o) => { const e = tb.put(L, o); lag = performance.now() + e * 1000; hot = Math.max(hot, lag + 700); return e; };
/* قد إيه فاضل على آخر حركة، عشان الدور اللي بعده يستنى */
const wait = () => tb ? Math.max(0, lag - performance.now()) : 0;
const btn = (c, r, f, l) => { const b = document.createElement('button'); b.className = c; b.style.cssText = `left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`; b.setAttribute('aria-label', l); b.onclick = f; lay.append(b); return b; };
const tag = (t, x, z, c = '') => { const [a, b] = tb.pr(x, z); lay.insertAdjacentHTML('beforeend', `<div class="b3T ${c}" style="left:${a}px;top:${b}px">${t}</div>`); };
const names = g => { if (tb.n < 3) return; for (let i = 1; i < tb.n; i++) { const s = tb.seat[i], a = tb.pr(s[0], s[1] + .06, 1.80); lay.insertAdjacentHTML('beforeend', `<div class="b3N ${tb.turn === i ? 'on' : ''}" style="left:${Math.max(38, Math.min(W() - 38, a[0]))}px;top:${Math.max(14, a[1])}px">${T.nick(g, i)}</div>`); } };
/* أول رسمة في الدور: أونلاين الحالة بتتجدد كل حركة، فالعلامة على القعدة نفسها */
const fst = (g, s) => { const f = g.net ? !g.sh3 : g.sh3 !== s; g.sh3 = g.net ? 1 : s; return f; };
/* ===== الدومينو ===== */
const key = t => t && t.length ? 'm' + Math.min(...t) + Math.max(...t) : '';
function domino(g, L, go) {
  const s = g.s, { out, tips } = L, n = tb.n, hz = tb.hz, hx = tb.hx, ys = out.map(o => o.y), y0 = Math.min(-.5, ...ys) - 1.3, y1 = Math.max(.5, ...ys) + 1.3, z0 = -hz + (n > 2 ? .20 : .17), z1 = hz - (n > 2 ? .05 : .16), u = Math.min((2 * hx - (n > 2 ? .30 : .05)) / 13.1, (z1 - z0) / (y1 - y0)), cz = (z0 + z1) / 2 - (y0 + y1) / 2 * u, A = [], mixT = fst(g, s) && !s.main.length ? 1.15 : 0; {  if (mixT) { tb.put([], { now: 1 }); setTimeout(() => tb && play('shuf', .8, .03), 60); } } tb.turn = s.done ? -1 : s.turn; clean();
  const U = .068, lastK = g.lastK;
  for (const o of out) { const k = key(o.t), mine = g.by === 0 && k === lastK; A.push({ k, t: 'bone', v: o.t, x: o.x * u, z: cz + o.y * u, ry: -o.r * PI / 180, s: u, slam: k === lastK ? g.slam || .5 : 0, by: k === lastK && g.by > 0 ? g.by : undefined, from: mine ? 0 : k === lastK && g.by > 0 ? g.by : undefined, d: k === lastK && g.by > 0 ? .7 : .42 }); }
  for (let p = 1; p < n; p++) { const h = s.hands[p], m = h.length, st = Math.min(U * 1.06, (n > 2 && p !== 2 ? .66 : .9) / Math.max(1, m)), side = n > 2 && p !== 2, show = !!s.done; h.forEach((t, i) => { const q = (i - (m - 1) / 2) * (show ? Math.max(st, U * 1.06) : st), k = key(t) || 'h' + p + '_' + i, r = { k, t: 'bone', s: show ? U * .92 : U, v: show && t.length ? t : undefined }; if (!side) Object.assign(r, { x: q, z: -hz + .085, ry: 0 }); else Object.assign(r, p === 1 ? { x: hx - .085, z: -.06 + q, ry: -PI / 2 } : { x: -hx + .085, z: -.06 - q, ry: PI / 2 }); if (show) Object.assign(r, { y: TOP, tl: 0, d: .5, h: .03, dl: .1 * p + i * .05, snd: 1, ry: r.ry }); else Object.assign(r, { y: TOP + U * .98, tl: -1.4 }); if (mixT) r.mix = mixT + i * .03; A.push(r); }); }
  const S = s.stock || [], us = .062; S.forEach((t, i) => { const c = Math.floor(i / 3), l = i % 3; A.push({ k: key(t) || 's' + i, t: 'bone', dn: 1, s: us, x: -hx + .06 + c * us * 1.07, z: hz - .085, y: TOP + l * us * .37, ry: .02 * (i % 2), mix: mixT ? mixT + i * .02 : 0 }); });
  put(A, { to: a => a.dn || a.mix ? [0, hz + .45, TOP + .2] : null }); if (n > 2) names(g);
  if (n === 2 && S.length) { const r = tb.rect(-hx + .02, hz - .17, -hx + .09 + Math.ceil(S.length / 3) * us * 1.07, hz - .01, TOP); const b = btn('b3S' + ($('dr') ? ' on' : ''), r, () => $('dr') && $('dr').click(), 'السوق'); b.innerHTML = `<i>السوق ${S.length}</i>`; } else if (n === 2 && s.main.length) tag('السوق خلص', -hx + .16, hz - .07, 'q');
  if (g.mode === 'am') tag('الأطراف ' + Rules.Dom.open(s), hx - .17, hz - .06, 'q');
  if (go) for (const m of go) { const t = tips[m.e]; if (!t) continue; const h = Math.abs(t.r % 180) === 90, w = (h ? 1.05 : .55) * u, d = (h ? .55 : 1.05) * u, x = t.x * u, z = cz + t.y * u; btn('b3G', tb.rect(x - w, z - d, x + w, z + d, TOP + .02), () => T.GAMES.domino.put(g, m), 'نزّل هنا'); }
}
/* ===== الطاولة: لوحة الأماكن 372×452 ===== */
const BX = .00268, BZ = .00222, bx = x => (x - 186) * BX, bz = y => (y - 226) * BZ; let at = {};
const box = (x, y, w, h) => tb.rect(bx(x), bz(y), bx(x + w), bz(y + h), TOP + .012);
function tawla(g, from, sel) {
  const s = g.s, A = [], now = {}; tb.turn = s.done ? -1 : s.turn === 'w' ? 0 : 1; clean(); const col = T.GAMES.tawla; if (was !== g || rn !== g.rn) { at = {}; was = g; rn = g.rn; rollS = ''; }
  const gr = {}; g.ck.forEach(o => { (gr[(o.at >= 1 && o.at <= 24 ? '' : o.c) + o.at] = gr[(o.at >= 1 && o.at <= 24 ? '' : o.c) + o.at] || []).push(o); });
  for (const o of g.ck) { const k = col.pos(g, o)[2], r = { k: 'c' + o.id, t: 'ck', v: o.c }; now[o.id] = o.at; const n = gr[(o.at >= 1 && o.at <= 24 ? '' : o.c) + o.at].length;
    if (o.at >= 1 && o.at <= 24) { const row = k % 5, l = Math.floor(k / 5), q = .0655; r.x = bx(col.colX(o.at)); r.z = o.at <= 12 ? .412 - row * q - (l ? .012 : 0) : -.412 + row * q + (l ? .012 : 0); r.y = TOP + .0055 + l * .0178; }
    else if (o.at === 0) { const l = Math.floor(k / 3); r.x = 0; r.z = (o.c === 'w' ? 1 : -1) * (.07 + (k % 3) * .067); r.y = TOP + .0335 + l * .0178; }
    else { r.x = -.45 + k * .021; r.z = o.c === 'w' ? .487 : -.487; r.y = TOP + .0325; r.tl = PI / 2; r.ry = PI / 2; }
    const moved = at[o.id] !== undefined && at[o.id] !== o.at; if (moved) { const hitB = o.at === 0; r.slam = hitB ? 0 : o.at === 99 ? .3 : g.hitN ? 1.2 : .55; r.d = o.c === 'b' ? .5 : .36; if (o.c === 'b' && !hitB) r.by = 1; if (hitB) { r.d = .5; r.h = .16; r.dl = .22; } }
    const top = o.at !== 99 && k === n - 1; if (o.c === 'w' && top && from && from.has(o.at)) r.gl = sel === o.at ? 2 : 1; if (sel === o.at && o.c === 'w' && top) { r.y += .03; } A.push(r); }
  g.hitN = 0; at = now;
  if (s.rolled.length) { const q = s.rolled, sg = q + '|' + s.turn + '|'; if (sg !== rollS) { rollS = sg; rollN++; play('rattle', .8); } const left = s.dice.slice(), dbl = q[0] === q[1], me = s.turn === 'w', sd = (rollN * 37 % 10) / 10; q.forEach((v, i) => { let used; if (dbl) used = left.length <= (i ? 0 : 2); else { const j = left.indexOf(v); used = j < 0; if (!used) left.splice(j, 1); } const z = [-.035, .03][i] + (sd - .5) * .05; A.push({ k: 'd' + rollN + i, t: 'die', v, x: (me ? .25 : -.25) + (i ? .05 : -.05), z, y: TOP + .0265, ry: .4 + i * 1.3 + sd * 2, s: used ? .62 : 1, from: me ? [.1, tb.hz + .3, TOP + .3] : [-.05, -tb.hz - .15, TOP + .3], roll: 1, dl: .42 + i * .07, d: .8 }); }); if (dbl && left.length) tag('فاضل ' + left.length, me ? .25 : -.25, .085, 'q'); } else rollS = '';
  put(A, {});
}
/* ===== الكوتشينة ===== */
const ck = (c, d) => c && c.r ? 'c' + c.r + c.s : d; const DK = [-.43, .02], PL = [[.43, .36], [.43, -.34]];
const fan = (p, a, show, lift = 0) => { const s = tb.seat[p], r = s[2], n = a.length, st = Math.min(.046, .30 / Math.max(1, n)), fx = Math.sin(r), fz = Math.cos(r), rx = fz, rz = -fx; return a.map((c, i) => { const q = i - (n - 1) / 2; return { k: ck(c, 'h' + p + '_' + i), t: 'card', v: show ? c : undefined, x: s[0] + fx * (.40 + lift) + rx * q * st, z: s[1] + fz * (.40 + lift) + rz * q * st, y: 1.20 - Math.abs(q) * Math.abs(q) * .0016 + i * .0006, ry: r, tl: -1.35, ro: -q * Math.min(.16, .9 / Math.max(1, n)) }; }); };
function basra(g, lit) {
  const s = g.s, A = [], fl = g.show ? s.floor.concat(g.show.card) : s.floor, n = fl.length, rows = Math.max(1, Math.ceil(n / 4)), z = rows < 3 ? 1 : rows === 3 ? .9 : rows === 4 ? .7 : .58, gx = .172 * z, gz = .238 * z, first = fst(g, s); tb.turn = s.done ? -1 : s.turn; clean(); if (first && !s.done) setTimeout(() => tb && play('riff', .8, .03), 250);
  if (g.show) taker = g.show.idx.length ? s.turn : -1; let nw = 0;
  fl.forEach((c, i) => { const r = Math.floor(i / 4), inr = Math.min(4, n - r * 4), last1 = g.show && i === n - 1, k = ck(c, 'f' + i), had = tb.B.has(k); A.push({ k, t: 'card', v: c, x: -.02 + ((i % 4) - (inr - 1) / 2) * gx, z: .06 + (r - (rows - 1) / 2) * gz, y: TOP + .003 + i * .0005, ry: ((c.r * 7 + c.s.charCodeAt(0)) % 7 - 3) * .018, s: z, gl: lit.has(i) ? 1 : 0, from: last1 && s.turn === 0 && !had ? 0 : !had && !g.show ? [DK[0], DK[1], TOP + .04] : undefined, slam: last1 ? (g.show.bas ? 1.3 : g.show.idx.length ? .8 : .35) : 0, by: last1 && s.turn ? 1 : undefined, dl: !had && !g.show ? .25 + .09 * nw++ : 0, snd: !had }); });
  const h = s.hands[1].filter(c => !(g.show && s.turn === 1 && ck(c) === ck(g.show.card))); fan(1, h, false).forEach((r, i) => { if (!tb.B.has(r.k)) { r.from = [DK[0], DK[1], TOP + .04]; r.dl = .1 * i; r.d = .4; } A.push(r); });
  if (s.deck.length) A.push({ k: 'deck', t: 'pack', n: s.deck.length, x: DK[0], z: DK[1], y: TOP, ry: .04 });
  [0, 1].forEach(p => { const m = s.piles[p].length; if (m) A.push({ k: 'pl' + p, t: 'pack', n: m, x: PL[p][0], z: PL[p][1], y: TOP, ry: p ? -.06 : .05 }); for (let i = 0; i < Math.min(4, s.basra[p]); i++) A.push({ k: 'bs' + p + i, t: 'card', dn: 1, x: PL[p][0] - .03 * i - .02, z: PL[p][1], y: TOP + .004 + m * .0009 + i * .001, ry: PI / 2 + .05 * i }); });
  put(A, { to: a => taker >= 0 && a.v && a.y < 1.1 ? [PL[taker][0], PL[taker][1], TOP + .05, .9, .05] : null });
  if (s.deck.length) tag('الباقي ' + s.deck.length, DK[0] + .01, DK[1] + .15, 'q'); [0, 1].forEach(p => s.piles[p].length && tag(s.piles[p].length + (s.basra[p] ? `، بصرة ${s.basra[p]}` : ''), PL[p][0] - .02, PL[p][1] + .145, 'q'));
}
function shayeb(g, from, take) {
  const s = g.s, A = [], first = fst(g, s); tb.turn = s.done ? -1 : s.turn; clean(); if (first) setTimeout(() => tb && play('riff', .8, .03), 250);
  for (let p = 1; p < 4; p++) { const a = s.hands[p], off = p === from && s.turn === 0 && !g.show && !s.done; if (!off) { fan(p, a, !!s.done).forEach((r, i) => { if (first) { r.from = [0, .1, TOP + .1]; r.dl = i * .07 + p * .05; } A.push(r); }); continue; }
    const n = a.length, sc = n > 9 ? .92 : 1.12, st = Math.min(CW * sc + .012, .98 / Math.max(1, n)); a.forEach((c, i) => { const q = i - (n - 1) / 2, x = q * st, z = .17 + Math.abs(q) * .006; A.push({ k: ck(c, 'h' + p + '_' + i), t: 'card', x, z, y: TOP + .10 + i * .0008, tl: -2.4, ro: q * .02, s: sc, ry: 0, d: .45, lift: 1 }); const r = tb.rect(x - st / 2, z - .02, x + st / 2, z + .02, TOP + .10), t = tb.pr(x, z - .09, TOP + .19)[1], b = tb.pr(x, z + .09, TOP + .01)[1]; btn('b3C', [r[0], t, r[2], b - t], () => T.GAMES.shayeb.take(g, i), `اسحب ورقة ${i + 1}`).dataset.d = i; }); }
  if (g.show) g.show.forEach((c, i) => A.push({ k: ck(c, 'x' + i), t: 'card', v: c, x: (i - (g.show.length - 1) / 2) * .2, z: .08, y: TOP + .004 + i * .001, s: 1.15, gl: 1, ry: .05 - i * .1, slam: g.show.length > 1 ? .8 : .3}));
  const out = 52 - 3 - s.hands.reduce((x, h) => x + h.length, 0) - (g.show && g.show.length > 1 ? 2 : 0); if (out > 1) A.push({ k: 'out', t: 'pack', n: out, x: -.06, z: -.16, y: TOP, ry: .3 }); put(A, { to: a => a.v ? [-.06, -.16, TOP + .03, .95] : [0, tb.hz + .4, TOP + .25] }); names(g);
}
const CW = .158;
/* ===== الكلام والانفعال ===== */
function say(i, t, sec) { if (!tb) return; bubAt = i; bub.textContent = t; bub.classList.toggle('on', !!t); tb.say(i, sec); hot = Math.max(hot, performance.now() + 300); clearTimeout(rot); rot = setTimeout(() => bub && bub.classList.remove('on'), sec * 1000); }
const mood = (i, a, sec) => tb && tb.mood(i, a, sec), look = (i, w = .8) => { if (!tb) return; hot = performance.now() + 2500; if (w) { lay.style.opacity = 0; tb.face(i, w, 1.6); } else { lay.style.opacity = ''; tb.play(); } };
const hush = () => { clearTimeout(rot); bub && bub.classList.remove('on'); };
const keep = g => on() && $('felt').contains(E3.canvas) && g && sig.startsWith([KIND(g.kind), g.kind === 'shayeb' ? 4 : g.kind === 'domino' ? g.n : 2, [...Array((g.kind === 'shayeb' ? 4 : g.kind === 'domino' ? g.n : 2) - 1)].map((_, i) => T.who3(g, i + 1))].join());
window.B3 = { on, keep, get ready() { return !tb || rdy; }, can, open, close, domino, tawla, basra, shayeb, box, btn, say, mood, look, wait, hush, play, prime, get tb() { return tb; }, mute: k => on() && ['tile', 'chk', 'card', 'dice'].includes(k), draw1() { if (tb) play('slide', .8); } };
})();
