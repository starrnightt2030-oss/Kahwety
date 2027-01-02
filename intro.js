// المقدمة: باب القهوة الصاج وعليه اسم اللعبة، بيترفع وأهل القهوة بيطلعوا، ونفس المشهد بيفضل هو صورة القايمة بشكل قهوة اللاعب واسمها.
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, P = window.__play, C = window.Econ, F = $('frt'), O = $('inO'), on3 = !!(window.E3 && E3.ok), night = () => { const h = new Date().getHours(); return h < 6 || h > 17; }, still = n => `url(a/op_open_${n ? 'n' : 'd'}${innerWidth > innerHeight ? 'w' : ''}.webp)`;
let c = null, sig = '', raf = 0, last = 0, acc = 0, snapT = 0, url = '', busy = 0, IV = T.week ? null : window.__iv, intro = !!IV, mus = false, idle = 0;
const seen = id => { const e = $(id); return !!e && e.classList.contains('show'); }, home = () => !P.S && !T.G && !T.week && $('lobby').style.display !== 'none', mine = () => !!c && E3.cur === c;
const key = () => { const g = Math.min(GOVS.length - 1, Math.floor(P.open() / 12)); return JSON.stringify([g, night(), cfg.gfx, window.__eco.name, C.lookOf(cfg.eco), cfg.dec, cfg.up.cush]); };
const plan = at => { const g = Math.min(GOVS.length - 1, Math.floor(P.open() / 12)), sim = Shift.make({ n: 6, menu: ['tea'], folk: ['n1'] }, cfg.up); return { at, ...place(), q: cfg.gfx, g, st: GOVS[g].st || 0, night: night(), look: C.lookOf(cfg.eco), name: window.__eco.name, dec: cfg.dec, up: cfg.up, tables: sim.seats.map(x => [x.x / 100, (x.y - 900) / 100]), dz: sim.dz / 100 }; };
/* المشهد بيترفع عشان أهل القهوة يبقوا في الجزء اللي فوق القايمة */
/* القايمة بالعرض: أهل القهوة بيتظبطوا جوه مستطيل #hero أيًا كان مكانه (we = عرض الكادر بالبكسل، ox/off = إزاحته) */
function place() { const l = $('lobby').getBoundingClientRect(), h = $('hero').getBoundingClientRect(); if (!h.height) return { off: 0, ox: 0, we: 0 }; const b = h.bottom - l.top, wide = l.width > l.height, we = wide ? Math.min(h.width, b * 1.15) : l.width; F.style.setProperty('--hb', (wide && b > l.height * .8 ? l.height + 96 : b) + 'px'); return { we: wide ? we : 0, ox: wide ? Math.round(l.width / 2 - (h.left + h.width / 2 - l.left)) : 0, off: Math.round(l.height / 2 - Math.max((b + 16) / 2, Math.min(57 + .386 * we, b * .66))) }; }
if (!IV && window.__iv) { window.__iv.end(); document.body.classList.remove('ini'); $('lobby').classList.remove('inn'); O.hidden = true; } document.body.classList.add('h3d'); if (!IV) F.style.backgroundImage = still(night());
function make(at) { sig = key(); last = acc = 0; const p = plan(at); try { localStorage.introSign = JSON.stringify([p.name || 'حكاوي القهاوي', __sign.color(p.look.sign) === __sign.color('') ? '' : p.look.sign]); } catch (e) {} c = E3.front(F, p); return c; }
/* القايمة: اللي واقفين بس هم اللي بيترسموا، 30 مرة في الثانية، وبيقف خالص لو فيه شاشة فوقها */
const hid = () => document.hidden || T.shown() || !!document.querySelector('.scr.show,#story.show,#opn,#dkV');
function loop(t) { raf = 0; if (!mine() || intro) return; const dt = Math.min(.1, (t - last) / 1000 || .03); last = t; if (F.firstChild && home() && (!hid() || !c.done && !document.hidden) && (acc += dt) > .005) { E3.frame(Math.min(acc, .08)); acc = 0; F.firstChild.style.opacity = 1; reveal(); if (snapT && --snapT === 0) snap(); /* والقايمة هادية بنحضّر الخريطة في الخلفية */ if (!snapT && !hid() && (idle += dt) > .8) { idle = -2; window.__scr && __scr.pre(); E3.soon(P.soon(P.open())); } } raf = requestAnimationFrame(loop); }
const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
/* صورة من آخر كادر بتفضل ورا لحد ما المشهد يتبني تاني بعد الوردية */
function snap() { const v = F.querySelector('canvas'); if (!v) return; const k = sig, o = document.createElement('canvas'), m = Math.min(1, 1080 / v.width); o.width = v.width * m; o.height = v.height * m; E3.frame(.001); o.getContext('2d').drawImage(v, 0, 0, o.width, o.height); o.toBlob(b => { if (!b || k !== sig) return; url && URL.revokeObjectURL(url); url = URL.createObjectURL(b); F.style.backgroundImage = `url(${url})`; }, 'image/jpeg', .88); }
/* المشهد الحي جاهز تحت الفيديو: أول ما الفيديو يوصل لنفس الوقفة بيتبدلوا من غير ما يبان */
function reveal() { if (!IV || IV.dead || IV.gone || IV.v.currentTime < IV.hold) return; IV.gone = 1; IV.w.classList.add('off'); setTimeout(() => IV.end(), 700); }
async function back(pre) { if (busy || !on3) return; busy = 1; try { await E3.ready; await document.fonts.load('40px Rakkas').catch(() => {}); if (!home() || !pre && hid() || (E3.cur && !mine())) return; if (mine() && sig !== key()) { E3.stop(); } if (mine()) return; if (c && sig === key() && E3.resume(F, c)) { Object.assign(c, place()); last = acc = 0; idle = 0; E3.frame(.001); F.firstChild.style.opacity = 1; run(); return; } const k = make(1); F.firstChild.style.opacity = 0; await E3.allReady(); if (!mine() || c !== k) return; k.warm(); try { E3.soon(P.soon(P.open())); } catch (e) { console.warn(e); } snapT = 12; if (!intro) run(); } catch (e) { console.warn(e); } finally { busy = 0; } }
setInterval(() => { if (!intro && home() && !hid() && !E3.cur) back(); else if (!intro && mine() && home() && !hid()) { if (sig !== key()) back(); else run(); } }, 350);
/* أي تغيير في مقاس المكان (لفّة الموبايل، أو المشهد دخل القايمة) بيظبط الكادر من جديد */
let szs = ''; const refit = () => { const r = $('hero').getBoundingClientRect(), k = [F.clientWidth, F.clientHeight, r.left, r.top, r.width, r.height].map(Math.round).join(); if (k === szs || !F.clientWidth) return; szs = k; if (!mine()) { if (!url && (!IV || IV.dead)) F.style.backgroundImage = still(night()); return; } Object.assign(c, place()); E3.size(); E3.frame(.001); snapT = 12; }; { const o = new ResizeObserver(refit); o.observe(F); o.observe($('hero')); addEventListener('resize', refit); }
/* ===== أول ما اللعبة تفتح: الفيديو شغال من intro0.js، وهنا بنحضّر المشهد الحي وراه وننزل على القايمة ===== */
function land() { if (!intro) return; intro = false; mus = true; O.onclick = null; O.classList.add('bye', 'z'); document.body.classList.remove('ini'); document.body.classList.add('inh'); setTimeout(() => O.remove(), 400); setTimeout(() => document.body.classList.remove('inh'), 2000); $('lobby').classList.remove('inn'); if (mine()) { snapT = 90; run(); } }
/* الفيديو بيكبر ويترفع لنفس كادر القايمة بالظبط. الحركة على كارت الشاشة، فمابتقفش واللعبة بتحمّل */
function settle(ms) {
  const q = place(), W = F.clientWidth, H = F.clientHeight, w = IV.w, we = q.we || W, s = IV.wide ? we / (1.126 * IV.H) : we / (IV.H * .4615), cx = IV.wide ? IV.W / 2 - .52 * IV.H : IV.W / 2, cy = IV.wide ? IV.H / 2 + .073 * IV.H : IV.H / 2, to = `translate(${(W / 2 - q.ox - IV.L - s * cx).toFixed(1)}px,${(H / 2 - q.off - IV.T - s * cy).toFixed(1)}px) scale(${s.toFixed(4)})`;
  const from = getComputedStyle(w).transform; w.getAnimations().forEach(a => a.cancel()); w.style.transform = to; if (ms > 50) w.animate([{ transform: from === 'none' ? 'translate(0px,0px) scale(1)' : from }, { transform: to }], { duration: ms, easing: 'cubic-bezier(.37,0,.63,1)' });
}
async function open() {
  const v = IV.v; let fast = 0, set = 0, done = 0; IV.hold = 9.75; O.onclick = () => { fast = 1; O.classList.add('z'); }; if (on3) setTimeout(() => back(1), 60);
  const jump = () => { done = 1; mus = true; O.onclick = null; IV.hold = -1; IV.jump(); settle(650); land(); };
  const ok = await IV.ok; if (!ok) return jump(); /* الموبايل مابيشغّلش الفيديو: صورة الأبطال بتسلّم للمشهد الحي */
  addEventListener('resize', () => { if (!IV.dead && set) settle(0); if (intro && (innerWidth > innerHeight) !== IV.wide) fast = 1; });
  const tick = () => { if (done) return; const t = v.currentTime; if (T.paused) { v.paused || v.pause(); } else if (v.paused && !v.ended && !document.hidden) v.play().catch(() => {}); if (t > 4.2) mus = true;
    if (fast && intro) return jump();
    if (t > 7.05 && !set) { set = 1; settle(Math.max(900, (9.8 - t) * 1000)); } if (t > 7.2) O.classList.add('z'); if (t > 8.5 || v.ended) { done = 1; land(); return; } setTimeout(tick, 60); }; tick();
}
window.__intro = { wake() { back(1); }, get on() { return intro; }, get mus() { return mus; }, mine, skip() { land(); }, get c() { return c; } };
if (intro) open(); else { O.remove(); $('lobby').classList.remove('inn'); }
}
