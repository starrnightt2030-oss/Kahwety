// الإحساس: الاهتزاز، واللقطات البطيئة، واحتفال آخر الليلة
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, COL = ['#ffd25a', '#e8483a', '#35b6a4', '#fff3df', '#7a5cd0'], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let k = 1, skip = null; const now = () => performance.now();
/* الاهتزاز: نبضات قصيرة، وبتقف من الإعدادات */
const PAT = { tap: 12, coin: 16, serve: 14, combo: [22, 40, 32], hit: 34, hurt: [60, 30, 60], ko: [40, 40, 130], win: [30, 60, 30, 60, 160], bad: [90], siren: [70, 90, 70] };
const buzz = p => { if (cfg.hap === false || !navigator.vibrate) return; try { navigator.vibrate(PAT[p] || p); } catch (e) {} };
/* لقطة سينما: الكاميرا الحقيقية تنزل وتلف حوالين صاحب اللقطة، والشغل واقف لحد ما ترجع. دوسة تعدّيها.
   o.who دالة بترجّع مكانه، أو x وy. o.keys مسار جاهز، أو لفة خفيفة لوحدها */
let film = 0, filmB = null; function shot(o) {
  const sg = $('sg'), S = window.__play && __play.S, C = window.E3 && E3.cur; if (!sg || !S || calm || Fx.quick || film || $('fgt') || !C || !C.cine) return false; const ms = o.ms || 1100, s = o.s || ms / 1000 + 2, d = o.d || (R() < .5 ? -1 : 1), r = o.r || 3.4, h = o.h || 1.2;
  const keys = o.keys || [[0, .62 * d, r * 1.15, h + .75, h, 30], [s * .5, .12 * d, r, h + .4, h, 27], [s, -.34 * d, r * .94, h + .3, h, 26]]; film = 1; sg.classList.add('cin'); if (o.cut) { veil(1, 450); setTimeout(() => film && veil(0, 380), s * 1000 - 400); } const b = filmB = document.createElement('button'); b.className = 'cinB'; b.setAttribute('aria-label', 'عدّي اللقطة'); b.innerHTML = o.t ? `<b>${o.t}</b>` : ''; $('app').append(b);
  const end = () => { if (!film) return; film = 0; sg.classList.remove('cin'); b.classList.add('off'); setTimeout(() => b.remove(), 400); if (filmB === b) filmB = null; if (o.cut) veil(1, 420); o.end && o.end(); }; C.cine({ keys, s, flip: o.flip, solo: o.solo, in: o.in, out: o.out, who: o.who || (() => [o.x, o.y]), end }); const g = now(); b.onclick = () => { if (now() - g > 500) { C.cut(1); b.classList.add('off'); } }; setTimeout(() => b.isConnected && b.classList.add('off'), Math.max(600, (s - (o.out ?? 1.4)) * 1000 + 250)); return true;
}
/* ستارة سودا بين لقطتين: on = بتفتح، وصفر = بتقفل */
function veil(on, ms) { const e = document.createElement('i'); e.style.cssText = 'position:absolute;inset:0;background:#0a0406;z-index:1390;pointer-events:none'; $('app').append(e); e.animate([{ opacity: on ? 1 : 0 }, { opacity: on ? 0 : 1 }], { duration: ms, easing: 'ease-in-out', fill: 'both' }); setTimeout(() => e.remove(), on ? ms : ms + 120); }
/* ===== مسرح المناسبات: التجهيز قبل السهرة، ولفة الكاميرا مع أول داخل، والفك والرجوع بعدها ===== */
const E0 = () => window.E3 && E3.cur && E3.cur.turn ? E3.cur : null, lay = () => { $('app').classList.toggle('s1', !!(E0() && E0().side)); dispatchEvent(new Event('resize')); };
function turn(side, o = {}) {
  const C = E0(), sg = $('sg'), S = window.__play && __play.S, fin = () => o.end && o.end(); if (!C || !sg || !S || C.side === side) { fin(); return false; } if (film) { setTimeout(() => { if (window.__play && __play.S === S && E0() === C) turn(side, o); }, 220); return true; }
  if (calm || Fx.quick || E3.skip || document.hidden) { C.flip(side); calm && !Fx.quick && veil(1, 500); lay(); fin(); return false; }
  film = 1; sg.classList.add('cin'); const b = filmB = document.createElement('button'); b.className = 'cinB'; b.setAttribute('aria-label', 'عدّي اللقطة'); b.innerHTML = o.t ? `<b>${o.t}</b>` : ''; $('app').append(b); const s = o.s || 7.5, g = now();
  C.turn(side, { s, wide: o.wide, d: o.d || (R() < .5 ? -1 : 1), who: o.who, end() { if (!film) return; film = 0; lay(); sg.classList.remove('cin'); b.classList.add('off'); setTimeout(() => b.remove(), 400); if (filmB === b) filmB = null; fin(); } });
  b.onclick = () => { if (now() - g > 500) { C.cut(1); b.classList.add('off'); } }; setTimeout(() => b.isConnected && b.classList.add('off'), (s - 1.2) * 1000); return true;
}
const has = () => { const S = window.__play && __play.S, C = E0(); return S && S.stg && C && C.set ? C : null; };
/* المسرح بيتركّب قدام اللاعب في أول الليلة، وبعدين الكاميرا ترجع لمكانها العادي */
function prep(o = {}) {
  const C = has(), S = window.__play && __play.S; if (!C) return false; if (calm || Fx.quick || E3.skip || film) { C.build(1, .01); return false; }
  C.set.set(0); setTimeout(() => has() === C && C.build(1, 3.4), 500); if (!shot({ who: () => Shift.spot(S), flip: 1, cut: 1, solo: 1, in: 0, out: 0, s: 5.4, t: o.t || '', keys: [[0, .42, 11.5, 4.6, 1.2, 42], [2.8, .16, 10.2, 3.3, 1.55, 42], [5.4, -.06, 8.8, 2.4, 1.7, 41]], end: o.end })) { C.build(1, .6); return false; } T.snd('bas'); return true;
}
/* أول واحد يدخل من الباب: الكاميرا تلف معاه لحد المسرح. بترجّع صح لو اللفة بدأت */
const enter = (who, o = {}) => { const C = has(); return !!C && !C.side && !film && turn(1, { ...o, who }); };
/* السهرة خلصت: المسرح يتفكّ، والكاميرا ترجع، والقهوة زي ما كانت */
function strike(f) { const C = has(), S = window.__play && __play.S; if (!C) { f && f(); return; } const end = () => { S.stg = 0; turn(0, { s: 5.5, wide: 1, who: () => [0, 1080 + S.dz], end: f }); }; if (Fx.quick || E3.skip) { C.build(0, .01); return end(); } T.snd('bas'); C.build(0, 2.6, () => has() === C && end()); }
/* وقفة خفيفة وقت الضربة */
function stop(ms, v = .12) { if (calm || Fx.quick) return; const q = v; k = q; setTimeout(() => { if (k === q) k = 1; }, ms); }
/* قصاقيص ملونة على الشاشة كلها */
function party(n = 46) { if (calm) return; const b = document.createElement('div'); b.className = 'fxP'; b.innerHTML = Array.from({ length: cfg.gfx ? n : n / 2 | 0 }, (_, i) => `<i style="left:${R() * 100}%;background:${COL[i % 5]};--x:${R() * 120 - 60}px;--r:${R() * 900 + 300}deg;animation-duration:${1.8 + R() * 1.5}s;animation-delay:${R() * .7}s"></i>`).join(''); $('app').append(b); setTimeout(() => b.remove(), 4200); buzz('win'); }
/* احتفال آخر الليلة: القهوة كلها ترقص، والنجوم تنزل واحدة واحدة، والمكسب يعدّ. دوسة تعدّيه */
function night(S, o, x, f) {
  if (!o.ok || Fx.quick) return f(); const big = o.stars === 3 || x.first, dur = calm ? 1500 : big ? 4600 : 3000, dz = S.dz, C = window.__street, box = document.createElement('div'); let end = 0, raf = 0; const t0 = now();
  Fx.win = true; C.crowd([['n1', -150, 1010 + dz, 'clap'], ['n4', 160, 1000 + dz, 'dance'], ['n6', -40, 930 + dz, 'dance'], ['regular', 60, 1090 + dz, 'clap'], ...(big ? [['guest', -210, 1150 + dz, 'dance'], ['n5', 230, 1130 + dz, 'clap']] : [])]);
  const song = cfg.snd ? C.voice('farah') : null; box.className = 'fxN'; box.setAttribute('role', 'button'); box.setAttribute('aria-label', 'كمّل'); box.innerHTML = `<b>${big && o.stars === 3 ? 'ليلة تتحكي!' : x.first ? 'نوّرتوا الشارع!' : 'ليلة حلوة!'}</b><div>${[0, 1, 2].map(i => `<img src="a/ic_star${i < o.stars ? '' : 'Off'}.png" alt="" style="animation-delay:${.45 + i * .42}s">`).join('')}</div><span><img src="a/ic_coin.png" alt=""><em>0</em></span>`; $('app').append(box);
  party(big ? 90 : 46); for (let i = 0; i < o.stars; i++) setTimeout(() => { if (!end) { T.snd('tile'); buzz('coin'); } }, 620 + i * 420); if (big && !calm) setTimeout(() => !end && party(60), 1900);
  const e = box.querySelector('em'), step = () => { if (end) return; const q = Math.min(1, Math.max(0, (now() - t0 - 700) / 1200)); e.textContent = Math.round(S.money * (1 - (1 - q) ** 3)).toLocaleString('en'); song && song.set(.7 * Math.min(1, (t0 + dur - now()) / 700), T.paused || document.hidden); raf = requestAnimationFrame(step); }; step();
  const fin = () => { if (end) return; end = 1; cancelAnimationFrame(raf); clearTimeout(w); skip = null; song && song.stop(); Fx.win = false; box.remove(); f(); }, w = setTimeout(fin, dur); skip = fin; box.onclick = () => { if (now() - t0 > 500) fin(); };
}
/* بيسمع أحداث الوردية */
function hear(l, S) {
  if (l.k === 'served') { if (S.combo && S.combo % 5 === 0) { buzz('combo'); ring(S.combo); } else buzz('serve'); } if (l.k === 'paid') buzz('coin'); if (l.k === 'gone') buzz('bad');
  if (l.k === 'paid' && !S.hitG && S.t > 12 && !['lost', 'joy'].includes(S.cfg.goal.k) && Shift.goal(S)[2]) { S.hitG = 1; const x = l.seat; buzz('win'); if (x) shot({ who: () => [S.w.x, S.w.y], t: 'الهدف اتحقق!', s: 3.2, keys: [[0, .6, 4.2, 2.1, 1.05, 32], [1.6, .28, 3.7, 1.85, 1.12, 30], [3.2, -.05, 3.4, 1.7, 1.15, 29]] }); }
}
function ring(n) { const d = document.createElement('div'); d.className = 'cmb'; d.innerHTML = `<b>${n}</b><span>كومبو</span>`; $('app').append(d); setTimeout(() => d.remove(), 1000); }
const Fx = { buzz, shot, turn, prep, enter, strike, veil, get side() { const C = E0(); return C ? C.side || 0 : 0; }, stop, party, night, hear, win: false, quick: false, get k() { return k; }, get film() { return film; }, back() { if (!skip) return false; skip(); return true; }, clear() { if (skip) skip(); k = 1; film = 0; filmB = null; if (window.E3 && E3.cur && E3.cur.cn) { E3.cur.cn.end = null; E3.cur.cut(); } const s = $('sg'); if (s) s.classList.remove('cin'); document.querySelectorAll('.cinB,.cmb').forEach(e => e.remove()); } };
window.__fx = Fx;
}
