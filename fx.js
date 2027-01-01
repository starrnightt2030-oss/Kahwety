// الإحساس: الاهتزاز، واللقطات البطيئة، واحتفال آخر الليلة
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, COL = ['#ffd25a', '#e8483a', '#35b6a4', '#fff3df', '#7a5cd0'], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let k = 1, shotT = 0, skip = null; const now = () => performance.now();
/* الاهتزاز: نبضات قصيرة، وبتقف من الإعدادات */
const PAT = { tap: 12, coin: 16, serve: 14, combo: [22, 40, 32], hit: 34, hurt: [60, 30, 60], ko: [40, 40, 130], win: [30, 60, 30, 60, 160], bad: [90], siren: [70, 90, 70] };
const buzz = p => { if (cfg.hap === false || !navigator.vibrate) return; try { navigator.vibrate(PAT[p] || p); } catch (e) {} };
/* لقطة: الكاميرا تقرّب على نقطة والوقت يبطأ، وبعدها كله يرجع لوحده */
function shot(o) {
  const sg = $('sg'), S = window.__play && __play.S; if (!sg || !S || calm || Fx.quick || shotT || $('fgt') || !E3.cur || !E3.cur.pr) return false; const [x, y] = E3.cur.pr(o.x, o.y, o.h || 1), z = o.z || 1.45, ms = o.ms || 1100;
  sg.style.transformOrigin = `${x.toFixed(0)}px ${y.toFixed(0)}px`; sg.classList.add('cin'); sg.style.transform = `scale(${z})`; k = o.k || .35; const b = document.createElement('div'); b.className = 'cinB'; b.innerHTML = o.t ? `<b>${o.t}</b>` : ''; $('app').append(b);
  shotT = setTimeout(() => { k = 1; sg.style.transform = ''; b.classList.add('off'); shotT = setTimeout(() => { sg.classList.remove('cin'); b.remove(); shotT = 0; }, 420); }, ms); return true;
}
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
  if (l.k === 'paid' && !S.hitG && S.t > 12 && !['lost', 'joy'].includes(S.cfg.goal.k) && Shift.goal(S)[2]) { S.hitG = 1; const x = l.seat; buzz('win'); if (x) shot({ x: x.x, y: x.y, h: .9, t: 'الهدف اتحقق!', ms: 1000 }); }
}
function ring(n) { const d = document.createElement('div'); d.className = 'cmb'; d.innerHTML = `<b>${n}</b><span>كومبو</span>`; $('app').append(d); setTimeout(() => d.remove(), 1000); }
const Fx = { buzz, shot, stop, party, night, hear, win: false, quick: false, get k() { return k; }, back() { if (!skip) return false; skip(); return true; }, clear() { if (skip) skip(); k = 1; if (shotT) { clearTimeout(shotT); shotT = 0; } const s = $('sg'); if (s) { s.classList.remove('cin'); s.style.transform = ''; } document.querySelectorAll('.cinB,.cmb').forEach(e => e.remove()); } };
window.__fx = Fx;
}
