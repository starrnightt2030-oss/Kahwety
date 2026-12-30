// الشارع قدام القهوة: الباب، والناس داخلة خارجة، والباعة اللي بيعدّوا، وأصواتهم
{
const T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)];
/* تسجيلات حقيقية: حط الملف في مجلد a واكتب اسمه هنا، واللي مالوش ملف بيشتغل بنغمة مؤقتة. at = الثانية اللي يبدأ منها */
const REAL = { hawi: { f: 'a/s_hawi.mp3' }, candy: { f: 'a/s_candy.mp3' }, gas: { f: 'a/s_gas.mp3' }, lamp: { f: 'a/s_motor.mp3', v: .5 }, roba: { f: 'a/s_hoof.mp3', v: .6 }, karo: { f: 'a/s_hoof.mp3', v: .6 }, erk: { f: 'a/s_erk.mp3', v: .7 }, fol: { f: 'a/s_fol.mp3', v: .7 }, open: { f: 'a/s_open.mp3', len: 6 }, zaffa: { f: 'a/s_zaffa.mp3' }, dj: { f: 'a/song_dj.mp3' }, badria: { f: 'a/song_b.mp3' }, oil: { f: 'a/s_oil.mp3', v: .7 }, lift: { f: 'a/s_lift.mp3', v: .7 } };
const WHO = {
  gas: { img: 'c_gas', w: 238, h: 136, v: 58, say: VO.SELL.gas.call }, lamp: { img: 'c_lamp', w: 223, h: 136, v: 44, say: VO.SELL.lamp.call }, roba: { img: 'c_roba', w: 255, h: 136, v: 40, say: VO.SELL.roba.call },
  karo: { img: 'c_karo', w: 255, h: 136, v: 40, say: VO.SELL.karo.call }, veg: { img: 'c_veg', w: 255, h: 136, v: 46, say: VO.SELL.veg.call },
  oil: { img: 'c_oil', w: 213, h: 136, v: 42, say: VO.SELL.oil.call }, lift: { img: 'c_lift', w: 255, h: 136, v: 42, say: VO.SELL.lift.call },
  erk: { img: 'v_erk', w: 146, h: 180, v: 44, say: VO.SELL.erk.call }, fol: { img: 'v_fol', w: 146, h: 180, v: 42, say: VO.SELL.fol.call }, candy: { img: 'v_candy', w: 146, h: 180, v: 70, say: VO.SELL.candy.call }, hawi: { img: 'v_hawi', w: 146, h: 180, v: 88, say: VO.SELL.hawi.call }
};
let c = null, A = [], next = 0, walkers = 0, traffic = 0, hi = null, list = [], id = 0, t = 0;
function voice(k) {
  if (!cfg.snd) return null; const own = window.__snd && __snd.own && __snd.own(k); if (own) return { set(v, q) { if (q) own.pause(); else { if (own.paused) own.play().catch(() => {}); own.volume = Math.max(0, Math.min(1, v * cfg.vol.fx)); } }, stop() { own.pause(); own.onended = null; } };
  const rec = REAL[k];
  if (rec) { const a = new Audio(rec.f); a.loop = true; a.volume = 0; if (rec.at) a.currentTime = rec.at; a.play().catch(() => {}); return { set(v, q) { if (q) a.pause(); else { if (a.paused) a.play().catch(() => {}); a.volume = Math.max(0, Math.min(1, v * (rec.v || 1) * cfg.vol.fx)); } }, stop() { a.pause(); a.src = ''; } }; }
  return null;
}
/* كل واحد ماشي: صورة ومسار. النقط بالنسبة لنص الباب */
function actor(o) {
  const e = document.createElement('div'); e.className = 'ac'; e.style.width = o.w + 'px'; e.style.height = o.h + 'px'; e.innerHTML = `<img src="a/${o.img}.png" alt="">`; c.sg.append(e); const a = { id: ++id, v: 90, seg: 0, wait: 0, dir: 1, ...o, e, x: o.path[0][0], y: o.path[0][1], t: 0 };
  if (a.st) { const s = document.createElement('div'); s.className = 'tk ts'; s.textContent = a.say; c.sg.append(s); a.s = s; if (a.k) a.snd = voice(a.k); } else if (a.k) { const b = document.createElement('button'); b.className = 'acB'; b.setAttribute('aria-label', WHO[a.k].say); b.innerHTML = '<img src="a/ic_coin.png" alt="">'; b.onclick = () => meet(a); c.sg.append(b); a.b = b; const s = document.createElement('div'); s.className = 'tk ts'; s.textContent = WHO[a.k].say; c.sg.append(s); a.s = s; a.snd = voice(a.k); }
  A.push(a); return a;
}
const kill = a => { a.tb && a.tb.remove(); a.e.remove(); a.b && a.b.remove(); a.s && a.s.remove(); a.askE && a.askE.remove(); a.snd && a.snd.stop(); A.splice(A.indexOf(a), 1); };
const NO = ['ماشي يا كبير، رزقي على الله', 'براحتكم، الشارع واسع', 'كده؟ طب سلام!', 'هعدّي عليكم بكرة'];
function ask(a) { // الزرارين فوق الضيف
  a.st = 'ask'; a.left = 11; const e = document.createElement('div'); e.className = 'ask'; e.innerHTML = '<button class="y">اتفضل</button><button class="n">مع السلامة</button>'; c.sg.append(e); a.askE = e; T.snd('chk');
  e.children[0].onclick = () => { a.st = 'in'; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], [c.D, 372]]; e.remove(); a.askE = null; T.snd('tile'); };
  e.children[1].onclick = () => { T.snd('chk'); a.no && a.no(); St.out(a, rnd(NO)); };
}
function door(a, dt) { if (a.st === 'ask') { a.left -= dt; a.go = false; if (a.left <= 0) { a.no && a.no(); St.out(a, 'محدش رد عليّ!'); } return; } if (a.st === 'talk') { a.go = false; return; } step(a, dt); if (!a.done || a.st === 'out') return; a.done = 0; if (a.st === 'come') ask(a); else if (a.yes(a)) a.st = 'talk'; }
function meet(a) { if (a.used || !c.meet(a.k)) return; a.used = 1; a.b.style.display = 'none'; }
function step(a, dt) {
  a.t += dt; if (a.wait > 0) { a.wait -= dt; a.go = false; return; } let v = a.v * dt; a.go = true;
  while (v > 0 && a.seg < a.path.length - 1) { const p = a.path[a.seg + 1], dx = p[0] - a.x, dy = p[1] - a.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 3) a.dir = dx > 0 ? 1 : -1; if (d > v) { a.x += dx / d * v; a.y += dy / d * v; v = 0; } else { a.x = p[0]; a.y = p[1]; v -= d; a.seg++; if (p[2]) { a.wait = p[2]; v = 0; } if (p[3]) p[3](a); } } 
  if (a.seg >= a.path.length - 1 && !a.wait) { a.done = 1; }
}
/* أبعاد المشهد: الأسفلت 256، والرصيف 290، وعتبة الباب 306. واللي بعيد بيصغر */
const ROAD = 260, PAVE = 291, SILL = 306, size = y => .72 + .28 * Math.min(1, Math.max(0, (y - 262) / 300));
function place(a, dt = .016) {
  const q = a.X === undefined ? 1 : 1 - Math.exp(-dt * 11); a.X = a.X === undefined ? a.x : a.X + (a.x - a.X) * q; a.Y = a.Y === undefined ? a.y : a.Y + (a.y - a.Y) * q;
  const X = c.CX + a.X, cart = a.img[0] === 'c', k = size(a.Y), bob = a.go ? (cart ? Math.sin(a.t * 8) * .7 : a.walk ? -Math.abs(Math.sin(a.t * 7)) * 1.6 : -Math.abs(Math.sin(a.t * 6.5)) * 4) : 0, tilt = a.go && !cart && !a.walk ? Math.sin(a.t * 6.5) * 2 : 0, foot = cart ? 10 : 8, h = a.h * k, w = a.w * k; if (a.im !== a.img) { a.e.firstChild.src = `a/${a.img}.${/^r_|_1$/.test(a.img) && !/^z_/.test(a.img) ? 'webp' : 'png'}`; a.im = a.img; }
  a.e.style.transform = `translate3d(${(X - a.w / 2).toFixed(1)}px,${(a.Y - a.h + foot * k + bob).toFixed(1)}px,0) scale(${k.toFixed(3)})`; a.e.firstChild.style.transform = `rotate(${(a.spin ? a.t * 900 : tilt).toFixed(2)}deg) scaleX(${(cart && a.dir > 0) || (a.walk && a.go && a.dir < 0) ? -1 : 1})`; a.e.style.zIndex = a.Y < SILL - 2 ? Math.max(1, Math.round((a.Y - 240) / 4)) : Math.round(a.Y);
  if (a.s) { const near = Math.max(0, 1 - Math.abs(a.X) / (c.CX + 90)), wide = a.s.offsetWidth; a.near = .12 + near * .88; if (a.k && !a.cried && near > .25) { a.cried = 1; window.__snd && !__snd.files.some(f => f.k === a.k) && __snd.say(a.k, WHO[a.k].say); } a.s.style.left = Math.max(6, Math.min(c.CX * 2 - wide - 6, X - wide / 2)) + 'px'; a.s.style.top = Math.max(a.askE ? 200 : 128, a.Y - h - (a.k && !a.st ? 44 : 14)) + 'px'; if (a.askE) { a.askE.style.left = Math.max(4, Math.min(c.CX * 2 - a.askE.offsetWidth - 4, X - a.askE.offsetWidth / 2)) + 'px'; const t = Math.max(172, a.Y - h - 6 - a.askE.offsetHeight); a.askE.style.top = t + 'px'; a.s.style.top = t - 5 - a.s.offsetHeight + 'px'; }
    a.s.style.opacity = near > .05 && (a.st === 'ask' || (a.st !== 'talk' && a.t % 5 < 3.2)) ? 1 : 0; if (a.b) { a.b.style.left = X - w / 2 + 'px'; a.b.style.top = a.Y - h + 6 + 'px'; a.b.style.width = w + 'px'; a.b.style.height = h + 'px'; } }
}
/* طريق الزبون: من الرصيف للباب، وبعدين في الممر جنب ترابيزته */
const road = (x, i = 2) => { const D = c.D, [gx, gy] = Shift.gate(x, i), [dx, dy] = Shift.CHAIR[i]; return [[D, PAVE], [D, 340], ...Shift.walk(c.S, D, 340, gx, gy), [x.x + dx, x.y + dy + 6]]; };
const along = (p, q) => { const d = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])); let l = d.reduce((a, b) => a + b, 0) * q; for (let i = 0; i < d.length; i++) { if (l <= d[i]) { const f = d[i] ? l / d[i] : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; } l -= d[i]; } return p[p.length - 1]; };
const TOUR = new Set(['miser', 'hurry', 'regular', 'dither', 'guest', 'dj', 'seller', 'groom', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'amthal', 'beg', 'gas', 'roba', 'karo', 'veg', 'erk', 'fol', 'candy', 'oil', 'lift', 'star', 'fal', 'nwa', 'sai', 'omh', 'bed', 'nub', 'nuf', 'sea', 'gam', 'sup']);
const folk = (who, path, v) => actor({ img: 'k_' + who, who, walk: 1, w: 104, h: 147, path, v }), DNK = { c_roba: 1, c_karo: 1, c_veg: 1, c_lift: 1 };
const St = {
  WHO, REAL, road,
  start(ctx, n) { St.stop(); St.hush(); c = ctx; t = 0; next = n ? 7 : 16; walkers = 1; traffic = 3; const all = n ? ['gas', 'lamp', 'roba', 'karo', 'veg', 'erk', 'fol', 'candy', 'oil', 'lift'] : ['gas', 'karo', 'veg']; list = all.sort(() => R() - .5); if (n === 1 && !cfg.stars[1]) list = ['candy', 'roba', 'lamp', 'gas']; },
  stop() { St.zaf = null; while (A.length) kill(A[0]); c = null; },
  /* زبون داخل: مكانه بيمشي مع عدّاد المحرك */
  enter(x) { const k = x.c; const all = [k.who, ...k.mates], P = Shift.places(all.length); let far = 0; all.forEach((q, i) => { const a = folk(q, [[0, 0], [0, 1]], 0); a.seat = x; a.c = k; a.nth = i; a.rd = road(x, P[i]); far = Math.max(far, a.rd.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - a.rd[j][0], b[1] - a.rd[j][1]), 0)); }); k.t = k.t0 = Math.max(1.6, far / 185) + (all.length - 1) * .28; },
  leave(who, x) { const s = R() < .5 ? -1 : 1; const all = [].concat(who), P = Shift.places(all.length); all.forEach((q, i) => { const p = road(x, P[i]).reverse(); p.push([s * (c.CX + 80), PAVE]); const a = folk(q, p, 175 - i * 14); a.wait = i * .45; }); },
  pass(k) { const W = WHO[k], far = c.CX + W.w * .5; if (A.some(a => a.k)) return null; if (W.img[0] !== 'c') return St.knock({ k, yes: a => c.meet(k, () => St.out(a)) }); return actor({ k, ...W, path: [[-far, ROAD], [far, ROAD]] }); },
  /* حد على الباب بيستأذن: يقف، ويطلع زرارين. yes لازم ترجّع true لما الكلام يبدأ */
  knock(o) { const s = R() < .5 ? -1 : 1, far = c.CX + 90, W = o.k ? WHO[o.k] : { img: 'k_' + o.who, w: 116, h: 164, v: 95 }; return actor({ ...W, ...o, v: 105, side: s, st: 'come', path: [[s * far, PAVE], [c.D, PAVE], [c.D, SILL + 6]] }); },
  out(a, t) { if (!A.includes(a) || a.st === 'out') return; a.st = 'out'; a.done = 0; a.wait = 0; a.seg = 0; a.path = [[a.x, a.y], [c.D, PAVE], [-a.side * (c.CX + 90), PAVE]]; a.askE && a.askE.remove(); a.askE = null; if (t && a.s) { a.s.textContent = t; a.t = 0; } },
  /* اتنين داخلين بيتخانقوا، وبعدين بيتكرشوا أو يمشوا متصالحين */
  duo(p, q) { return [[p, -1], [q, 1]].map(([k, s]) => { const a = folk(k, [[s * (c.CX + 90), PAVE], [c.D + s * 6, PAVE], [c.D + s * 26, 372, 99]], 135); a.hold = 1; return a; }); },
  /* الزفة: داخلين يرقصوا، وبيفضلوا لحد ما اللاعب يزفّهم على برّه */
  zaffa(kind = 'zaffa') { const D = c.D, H = c.S.L.w / 2, m = (kind === 'zaffa' ? [['groom', H - 142, 606], ['bride', H - 82, 610], ['miz', H - 190, 590], ['drum', H - 34, 588]] : kind === 'star' ? [['star', H - 112, 606], ['x3', H - 178, 596], ['x5', H - 48, 594]] : kind === 'ara' ? [['ara', H - 112, 600], ['x5', H - 190, 634], ['n4', H - 34, 632]] : [[{ dj: 'dj', badria: 'guest', amthal: 'amthal' }[kind], H - 110, 604]]).map(([k, x, y], i) => { const Zs = ['groom', 'bride', 'miz', 'drum', 'dj', 'guest', 'ara'].includes(k), a = actor(!Zs ? { img: 'k_' + k, who: k, walk: 1, w: 104, h: 147, v: 105, hold: 1, path: [[c.CX + 100 + i * 66, PAVE], [D, PAVE], [D, 344], ...Shift.walk(c.S, D, 344, x, y)] } : k === 'ara' ? { img: 'z_ara_0', z: 'ara', w: 146, h: 194, v: 95, hold: 1, path: [[c.CX + 100, PAVE], [D, PAVE], [D, 344], ...Shift.walk(c.S, D, 344, x, y)] } : { img: `z_${k}_0`, z: k, w: k === 'dj' ? 153 : 122, h: k === 'dj' ? 166 : 157, v: 105, hold: 1, path: [[c.CX + 100 + i * 66, PAVE], [D, PAVE], [D, 344], ...Shift.walk(c.S, D, 344, x, y)] }); if (Zs && k !== 'ara') a.e.classList.add('dnc'); a.e.firstChild.style.animationDelay = -i * .13 + 's'; return a; }); const q = m[0]; q.loud = 1; /* كاسيتا بيشغّل الكاسيت لما يوصل مكانه */ if (kind === 'badria') q.play = () => { q.play = null; q.snd = voice('badria') || null; }; else if (kind === 'dj') q.play = () => { q.play = null; T.snd('chk'); q.snd = voice('dj'); }; else if (kind === 'zaffa') q.snd = voice('zaffa'); St.zaf = m; return m; },
  zaffaOut() { (St.zaf || []).forEach((a, i) => { a.hold = 0; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 344), [c.D, PAVE], [-c.CX - 100 - i * 40, PAVE]]; a.v = 95; }); St.zaf = null; },
  kick(p, q, y, ok) { [[p, -1], [q, 1]].forEach(([k, s]) => { const a = folk(k, [[c.D + s * 30, y], [c.D + s * 8, 350], [c.D, PAVE], [s * (c.CX + 90), PAVE]], ok ? 95 : 330); a.spin = !ok; }); },
  /* الزائر جوه: بيلف بين الترابيزات وهو بيتكلم، والاختيارات تحت */
  tour(who, text) {
    if (!c || !TOUR.has(who)) return false; let a = A.find(q => q.tr); if (a && a.who !== who) { kill(a); a = null; } if (!a) a = A.find(q => q.st === 'talk' && (q.who === who || q.k === who)); if (a && !a.tr && a.k) { a.e.style.visibility = 'hidden'; a.hid = 1; a = null; }
    if (!a) { a = actor({ img: 'k_' + who, who, walk: 1, w: 104, h: 147, v: 74, path: [[c.D, 372], [c.D, 374]], hold: 1 }); a.own = 1; } a.walk = 1; a.v = 74; if (!a.tr) { const h = c.S.L.w / 2, ys = [...new Set(c.S.seats.map(x => x.y))], pts = [[c.D, 384], [Math.min(0, h - 262), 470], [h - 60, 600], [0, 612]]; ys.slice(1).forEach(y => { pts.push([0, y], [-h + 60, y + 92], [h - 60, y + 92], [0, y + 92]); }); pts.push([0, 612], [-h + 60, 574], [c.D, 384]); const P = [[a.x, a.y]]; let q = [a.x, Math.max(330, a.y)]; pts.forEach(z => { if (Shift.blocked(c.S, ...z)) return; P.push(...Shift.walk(c.S, q[0], q[1], z[0], z[1])); q = z; }); a.tr = P; a.path = P; a.seg = 0; a.done = 0; }
    if (!a.tb) { a.tb = document.createElement('div'); a.tb.className = 'tk tkv'; c.sg.append(a.tb); } a.tb.textContent = ''; a.tx = text; a.tc = 0; return true;
  },
  tourEnd() { const a = A.find(q => q.tr); A.filter(q => q.hid).forEach(q => { q.e.style.visibility = ''; q.hid = 0; }); if (!a) return; a.tb && a.tb.remove(); a.tb = null; a.tr = null; if (a.own) { a.hold = 0; a.done = 0; a.wait = 0; a.seg = 0; a.v = 130; a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 344), [c.D, PAVE], [(R() < .5 ? -1 : 1) * (c.CX + 90), PAVE]]; } },
  /* الواد طالع بالأوردر من عند النصبة لبرّه */
  run(who) { if (!c) return; const st = Shift.stand(c.S); folk(who, [[st[0] - 20, st[1] + 40], ...Shift.walk(c.S, st[0] - 20, st[1] + 40, c.D, 344), [c.D, PAVE], [c.CX + 90, PAVE]], 230); },
  hawi(yes, no) { A.filter(a => a.k).forEach(kill); return St.knock({ k: 'hawi', yes, no }); },
  /* صوت افتتاح اللعبة: مرة واحدة، ولو المتصفح مانع الصوت يستنى أول لمسة */
  hello() { if (!cfg.snd || hi) return; hi = voice('open'); if (!hi) return; hi.set(.6, false); setTimeout(() => St.hush(), REAL.open ? (REAL.open.len || 20) * 1000 : 5600); }, hush() { if (hi && hi !== 1) hi.stop(); hi = 1; },
  busyList: () => list, get at() { return A.find(a => a.st === 'ask' || a.st === 'come'); }, get actors() { return A; },
  mute(b) { if (b && hi && hi !== 1) St.hush(); A.forEach(a => a.snd && a.snd.set(0, b)); },
  frame(dt, run, quiet) {
    if (!c) return; if (run) { t += dt; next -= dt; walkers -= dt;
      if (walkers <= 0) { walkers = 4 + R() * 5; const used = c.S.seats.flatMap(x => x.c ? [x.c.who, ...x.c.mates] : []), k = rnd([...(c.S.cfg.gv ? c.S.cfg.folk.slice(0, 2) : []), 'x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'hurry', 'regular', 'miser', 'dither'].filter(x => !used.includes(x) && !A.some(a => a.who === x))); if (k && A.length < 7) { const s = R() < .5 ? -1 : 1, y = 282 + R() * 9; folk(k, [[s * (c.CX + 60), y], [-s * (c.CX + 60), y]], 48 + R() * 26); } }
      traffic -= dt; if (traffic <= 0 && !A.some(a => a.k && a.img[0] === 'c')) { traffic = 7 + R() * 7; const [img, w, h, v] = rnd([['c_tuk', 160, 126, 95], ['c_bus', 221, 136, 82], ['c_bread', 136, 175, 62], ['c_tuk', 160, 126, 105]]); actor({ img, w, h, v, path: [[c.CX + 140, 246], [-c.CX - 140, 246]] }); }
      if (next <= 0 && list.length && !c.S.ev && c.S.t < c.S.dur - 6) { if (!A.some(a => a.st) && St.pass(list[0])) { list.push(list.shift()); if (!cfg.met) { cfg.met = 1; c.float('دوس على البياع وهو معدّي', 0, 330); } next = 15 + R() * 6; } else next = 2; } }
    for (const a of A.slice()) {
      if (a.tr) { step(a, dt); if (a.done) { a.done = 0; a.seg = 0; a.path = a.tr.slice(1).concat([a.tr[1]]); a.x = a.path[0][0]; a.y = a.path[0][1]; } a.img = a.go ? `r_${a.who}_${Math.floor(a.t * 6) % 4}` : 'k_' + a.who; place(a, dt); if (a.tb) { a.tc += dt * 30; const n = Math.min(a.tx.length, Math.floor(a.tc)); if (a.tb._n !== n) { a.tb._n = n; a.tb.textContent = a.tx.slice(0, n); } const w = a.tb.offsetWidth, X = c.CX + a.x; a.tb.style.left = Math.max(6, Math.min(c.CX * 2 - w - 6, X - w / 2)) + 'px'; a.tb.style.top = Math.max(190, a.y - 150 - a.tb.offsetHeight) + 'px'; } continue; }
      if (a.seat) { const k = a.c; if (a.seat.c !== k || k.st !== 'walk') { kill(a); continue; } const nth = a.nth || 0, T0 = k.t0 || 3, el = T0 - k.t - nth * .28, q = Math.max(0, Math.min(1, el / (T0 - (k.mates.length) * .28 - .05))), p = along(a.rd || road(a.seat), q); a.dir = p[0] > a.x ? 1 : -1; a.x = p[0]; a.y = p[1]; a.go = true; if (run) a.t += dt; }
      else if (run) a.st ? door(a, dt) : step(a, dt); if (a.play && a.done) a.play(); if (a.z) a.img = `z_${a.z}_${Math.floor(performance.now() / 310 + (a.z === 'bride' ? 1 : 0)) % 2}`; if (a.walk) a.img = a.go ? `r_${a.who}_${Math.floor(a.t * 7.5) % 4}` : 'k_' + a.who; else if (DNK[a.base = a.base || a.img]) a.img = a.go && Math.floor(a.t * 4) % 2 ? a.base + '_1' : a.base; if (a.k === 'hawi') a.img = Math.floor((run ? a.t : performance.now() / 1000) / .5) % 2 ? 'v_hawi1' : 'v_hawi'; if (a.done && (!a.hold || a.done === 2)) { kill(a); continue; } place(a, dt); a.snd && a.snd.set(a.loud ? (a.x > c.CX || a.x < -c.CX ? .35 : 1) : (a.near || 0) * .85, quiet);
    }
  }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) St.mute(true); });
window.__street = St; { if (window.Kahwety) St.hello(); else addEventListener('pointerdown', () => St.hello(), { once: true }); }
}
