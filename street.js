// الشارع قدام القهوة: الباب، والناس داخلة خارجة، والباعة اللي بيعدّوا، وأصواتهم
{
const T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)];
/* تسجيلات حقيقية: حط الملف في مجلد a واكتب اسمه هنا، واللي مالوش ملف بيشتغل بنغمة مؤقتة. at = الثانية اللي يبدأ منها */
const REAL = { hawi: { f: 'a/s_hawi.mp3' }, candy: { f: 'a/s_candy.mp3' }, gas: { f: 'a/s_gas.mp3' }, lamp: { f: 'a/s_motor.mp3', v: .5 }, van: { f: 'a/s_motor.mp3', v: .5 }, roba: { f: 'a/s_hoof.mp3', v: .6 }, karo: { f: 'a/s_hoof.mp3', v: .6 }, erk: { f: 'a/s_erk.mp3', v: .7 }, fol: { f: 'a/s_fol.mp3', v: .7 }, open: { f: 'a/s_open.mp3', len: 6 }, zaffa: { f: 'a/s_zaffa.mp3' }, badria: { f: 'a/song_b.mp3' }, dj: { f: 'a/song_dj.mp3' }, oil: { f: 'a/s_oil.mp3', v: .7 }, lift: { f: 'a/s_lift.mp3', v: .7 }, gor: { f: 'a/m_gor.mp3' }, nuba: { f: 'a/m_nuba.mp3' }, shaby: { f: 'a/m_farah.mp3' }, grad: { f: 'a/m_farah.mp3' }, eidmilad: { f: 'a/m_birth.mp3' }, eidom: { f: 'a/m_mom.mp3' }, sebou: { f: 'a/m_sebou.mp3' } };
/* إيقاع مؤقت لحد ما تسجيلك ييجي: د = دُم، ت = تك */
const BEAT = { gor: ['د.تتد.ت.', 128, 1], nuba: ['د.ت.ت.د.ت.ت.', 176, 1.35], shaby: ['د.د.تتد.', 118, .9], eidmilad: ['د..ت..', 150, 1.2], eidom: ['د...ت...', 84, 1.1], sebou: ['د.د.ت.د.', 140, 1.7], grad: ['د.تتد.ت.', 132, 1.1] }; let AC = null;
function beat([p, bpm, f]) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } const G = AC.createGain(); G.gain.value = 0; G.connect(AC.destination); let i = 0, nx = AC.currentTime + .05, dead = 0; const hit = (t, lo) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime((lo ? 150 : 420) * f, t); o.frequency.exponentialRampToValueAtTime((lo ? 62 : 240) * f, t + .12); g.gain.setValueAtTime(lo ? .9 : .4, t); g.gain.exponentialRampToValueAtTime(.001, t + (lo ? .28 : .09)); o.connect(g).connect(G); o.start(t); o.stop(t + .3); }, w = setInterval(() => { if (dead) return clearInterval(w); while (nx < AC.currentTime + .25) { const c = p[i++ % p.length]; if (c !== '.') hit(nx, c === 'د'); nx += 30 / bpm; } if (nx < AC.currentTime) nx = AC.currentTime + .05; }, 90); AC.resume && AC.resume(); return { set(v, q) { G.gain.value = q ? 0 : Math.max(0, Math.min(.8, v * cfg.vol.fx * .6)); }, stop() { dead = 1; clearInterval(w); G.gain.value = 0; } }; }
const ALT = { gor: 'farah', shaby: 'farah', farah: 'zaffa', grad: 'farah' };
const WHO = {
  gas: { img: 'c_gas', w: 238, h: 136, v: 58, say: VO.SELL.gas.call }, lamp: { img: 'c_lamp', w: 223, h: 136, v: 44, say: VO.SELL.lamp.call }, roba: { img: 'c_roba', w: 255, h: 136, v: 40, say: VO.SELL.roba.call },
  karo: { img: 'c_karo', w: 255, h: 136, v: 40, say: VO.SELL.karo.call }, veg: { img: 'c_veg', w: 255, h: 136, v: 46, say: VO.SELL.veg.call },
  oil: { img: 'c_oil', w: 213, h: 136, v: 42, say: VO.SELL.oil.call }, lift: { img: 'c_lift', w: 255, h: 136, v: 42, say: VO.SELL.lift.call },
  erk: { img: 'v_erk', w: 146, h: 180, v: 44, say: VO.SELL.erk.call }, fol: { img: 'v_fol', w: 146, h: 180, v: 42, say: VO.SELL.fol.call }, candy: { img: 'v_candy', w: 146, h: 180, v: 70, say: VO.SELL.candy.call }, hawi: { img: 'v_hawi', w: 146, h: 180, v: 88, say: VO.SELL.hawi.call }
};
let c = null, A = [], next = 0, walkers = 0, traffic = 0, hi = null, list = [], id = 0, t = 0;
function voice(k) {
  if (!cfg.snd) return null; const own = window.__snd && __snd.own && (__snd.own(k) || (ALT[k] && __snd.own(ALT[k]))); if (own) return { set(v, q) { if (q) own.pause(); else { if (own.paused) own.play().catch(() => {}); own.volume = Math.max(0, Math.min(1, v * cfg.vol.fx)); } }, stop() { own.pause(); own.onended = null; } };
  const rec = REAL[k] || (k === 'farah' && REAL.zaffa);
  if (rec) { const a = new Audio(rec.f); a.loop = true; a.volume = 0; if (rec.at) a.currentTime = rec.at; a.play().catch(() => {}); return { set(v, q) { if (q) a.pause(); else { if (a.paused) a.play().catch(() => {}); a.volume = Math.max(0, Math.min(1, v * (rec.v || 1) * cfg.vol.fx)); } }, stop() { a.pause(); a.src = ''; } }; }
  return BEAT[k] ? beat(BEAT[k]) : null;
}
/* كل واحد ماشي: صورة ومسار. النقط بالنسبة لنص الباب */
function actor(o) {
  const e = document.createElement('div'); e.className = 'ac'; e.style.width = o.w + 'px'; e.style.height = o.h + 'px'; e.innerHTML = '<i></i>'; const a = { id: ++id, v: 90, seg: 0, wait: 0, dir: 1, ...o, e, x: o.path[0][0], y: o.path[0][1], t: 0 };
  if (a.st) { const s = document.createElement('div'); s.className = 'tk ts'; s.hidden = !cfg.sub; s.textContent = a.say; c.sg.append(s); a.s = s; if (a.k) a.snd = voice(a.k); } else if (a.k) { const b = document.createElement('button'); b.className = 'acB'; b.setAttribute('aria-label', WHO[a.k].say); b.innerHTML = '<img src="a/ic_coin.png" alt="">'; b.onclick = () => meet(a); c.sg.append(b); a.b = b; const s = document.createElement('div'); s.className = 'tk ts'; s.hidden = !cfg.sub; s.textContent = WHO[a.k].say; c.sg.append(s); a.s = s; a.snd = voice(a.k); }
  A.push(a); return a;
}
/* سرينة قصيرة */
function chirp() { if (!cfg.snd) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(620, t); for (let i = 0; i < 3; i++) { o.frequency.linearRampToValueAtTime(1180, t + .2 + i * .4); o.frequency.linearRampToValueAtTime(620, t + .4 + i * .4); } g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09 * cfg.vol.fx, t + .05); g.gain.setValueAtTime(.09 * cfg.vol.fx, t + 1.05); g.gain.linearRampToValueAtTime(0, t + 1.2); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + 1.25); } catch (e) {} }
const kill = a => { a.tb && a.tb.remove(); a.e.remove(); a.b && a.b.remove(); a.s && a.s.remove(); a.askE && a.askE.remove(); a.snd && a.snd.stop(); A.splice(A.indexOf(a), 1); };
const NO = ['ماشي يا كبير، رزقي على الله', 'براحتكم، الشارع واسع', 'كده؟ طب سلام!', 'هعدّي عليكم بكرة'];
function ask(a) { // الزرارين فوق الضيف. والتفتيش بيدخل من غير استئذان
  if (!a.k && a.who && window.__snd) __snd.say(a.who, a.say); if (a.must) { a.st = 'in'; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], [c.D, 420]]; T.snd('bas'); return; }
  a.st = 'ask'; a.left = 11; const e = document.createElement('div'); e.className = 'ask'; e.innerHTML = '<button class="y">اتفضل</button><button class="n">مع السلامة</button>'; c.sg.append(e); a.askE = e; T.snd('chk');
  e.children[0].onclick = () => { a.st = 'in'; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], [c.D, 420]]; e.remove(); a.askE = null; T.snd('tile'); };
  e.children[1].onclick = () => { T.snd('chk'); a.no && a.no(); const no = __talk.no(NO); window.__snd && __snd.say('hawk', no); St.out(a, no); };
}
function door(a, dt) { if (a.st === 'ask') { a.left -= dt; a.go = false; if (a.left <= 0) { a.no && a.no(); St.out(a, 'محدش رد عليّ!'); } return; } if (a.st === 'talk') { a.go = false; return; } step(a, dt); if (!a.done || a.st === 'out') return; a.done = 0; if (a.st === 'come') ask(a); else { const q = a.st; a.st = 'talk'; if (!a.yes(a)) a.st = q; } }
function meet(a) { if (a.used || !c.meet(a.k)) return; a.used = 1; a.b.style.display = 'none'; }
function step(a, dt) {
  a.t += dt; if (a.wait > 0) { a.wait -= dt; a.go = false; return; } let v = a.v * dt; a.go = true;
  while (v > 0 && a.seg < a.path.length - 1) { const p = a.path[a.seg + 1], dx = p[0] - a.x, dy = p[1] - a.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 3) a.dir = dx > 0 ? 1 : -1; if (d > v) { a.x += dx / d * v; a.y += dy / d * v; v = 0; } else { a.x = p[0]; a.y = p[1]; v -= d; a.seg++; if (p[2]) { a.wait = p[2]; v = 0; } if (p[3]) p[3](a); } } 
  if (a.seg >= a.path.length - 1 && !(a.wait > 0)) { a.done = 1; }
}
/* أبعاد المشهد: الأسفلت 256، والرصيف 290، وعتبة الباب 306. واللي بعيد بيصغر */
const ROAD = -165, PAVE = 120, SILL = 215;
function place(a, dt = .016) { // الرسم في المحرك، وهنا الكلام والزراير فوق كل واحد
  if (!a.s) return; const cart = a.img[0] === 'c', W = c.W, near = Math.max(0, 1 - Math.abs(a.x) / 620), [X, Yt] = c.P3(a.x, a.y, cart ? 2.5 : 2.35), mz = a.mz && a.t - a.mt < .6 && a.t >= a.mt && a.mh === a.askE ? a.mz : (a.mt = a.t, a.mh = a.askE, a.mz = [a.s.offsetWidth, a.s.offsetHeight, a.askE ? a.askE.offsetHeight : 0, a.askE ? a.askE.offsetWidth : 0]) /* قياس النص كل شوية مش كل كادر */, wide = mz[0]; a.near = .12 + near * .88; if (a.k && !a.cried && near > .25) { a.cried = 1; window.__snd && !__snd.files.some(f => f.k === a.k) && __snd.say(a.k, WHO[a.k].say); }
  let top = Math.max(88, Yt - mz[1]); if (a.askE) { const h = mz[2], w = mz[3], t = Math.max(92 + mz[1] + 5, Yt - h); a.askE.style.left = Math.max(4, Math.min(W - w - 4, X - w / 2)) + 'px'; a.askE.style.top = t + 'px'; top = t - 5 - mz[1]; } a.s.style.left = Math.max(6, Math.min(W - wide - 6, X - wide / 2)) + 'px'; a.s.style.top = top + 'px'; a.s.style.opacity = near > .05 && (a.st === 'ask' || (a.st !== 'talk' && a.t % 5 < 3.2)) ? 1 : 0;
  if (a.b) { const [bx, by] = c.P3(a.x, a.y, 0), h = Math.max(56, by - Yt), w = cart ? h * 1.5 : 70; a.b.style.left = X - w / 2 + 'px'; a.b.style.top = by - h + 'px'; a.b.style.width = w + 'px'; a.b.style.height = h + 'px'; }
}
/* طريق الزبون: من الرصيف للباب، وبعدين في الممر جنب ترابيزته */
const road = (x, i = 2) => { const D = c.D, [gx, gy] = Shift.gate(x, i), [dx, dy] = Shift.CHAIR[i]; return [[D, PAVE], [D, 330], ...Shift.walk(c.S, D, 330, gx, gy), [x.x + dx * .97, x.y + dy * .97]]; };
const along = (p, q) => { const d = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])); let l = d.reduce((a, b) => a + b, 0) * q; for (let i = 0; i < d.length; i++) { if (l <= d[i]) { const f = d[i] ? l / d[i] : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; } l -= d[i]; } return p[p.length - 1]; };
const TOUR = new Set(['miser', 'hurry', 'regular', 'dither', 'guest', 'dj', 'seller', 'groom', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'amthal', 'beg', 'gas', 'roba', 'karo', 'veg', 'erk', 'fol', 'candy', 'oil', 'lift', 'sup', 'gam', 'hay', 'seha', 'kahr', 'dabet', 'x8', 'x5', 'x6', 'samir', 'coal', 'awad', 'sultan', 'harb', 'rv_mersi', 'rv_dalal', 'rv_ramy', 'rv_majed', 'rv_oweis', 'rv_salim', 'rv_bakri']);
const folk = (who, path, v) => actor({ img: 'k_' + who, who, walk: 1, w: 104, h: 147, path, v }), DNK = { c_roba: 1, c_karo: 1, c_veg: 1, c_lift: 1 };
const St = {
  voice, WHO, REAL, road,
  start(ctx, n) { St.stop(); St.hush(); c = ctx; t = 0; next = n ? 7 : 16; walkers = 1; traffic = 3; const all = n ? ['gas', 'lamp', 'roba', 'karo', 'veg', 'erk', 'fol', 'candy', 'oil', 'lift'] : ['gas', 'karo', 'veg']; list = all.sort(() => R() - .5); if (n === 1 && !cfg.stars[1]) list = ['candy', 'roba', 'lamp', 'gas']; },
  stop() { St.zaf = null; while (A.length) kill(A[0]); c = null; },
  /* زبون داخل: مكانه بيمشي مع عدّاد المحرك */
  enter(x) { const k = x.c; const all = [k.who, ...k.mates], P = Shift.places(all.length); let far = 0; all.forEach((q, i) => { const a = folk(q, [[0, 0], [0, 1]], 0); a.seat = x; a.c = k; a.nth = i; a.rd = road(x, P[i]); far = Math.max(far, a.rd.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - a.rd[j][0], b[1] - a.rd[j][1]), 0)); }); k.t = k.t0 = Math.max(1.6, far / 230) + (all.length - 1) * .28; },
  leave(who, x) { const s = R() < .5 ? -1 : 1; const all = [].concat(who), P = Shift.places(all.length); all.forEach((q, i) => { const p = road(x, P[i]).reverse(); p.push([s * (c.CX + 80), PAVE]); const a = folk(q, p, 200 - i * 14); a.wait = i * .45; }); },
  pass(k) { const W = WHO[k], far = c.CX + 120; if (A.some(a => a.k || a.box)) return null; if (W.img[0] !== 'c') return St.knock({ k, yes: a => c.meet(k, () => St.out(a)) }); return actor({ k, ...W, v: W.v * 2.1, path: [[-far, ROAD], [far, ROAD]] }); },
  /* حد على الباب بيستأذن: يقف، ويطلع زرارين. yes لازم ترجّع true لما الكلام يبدأ */
  knock(o) { const s = R() < .5 ? -1 : 1, far = c.CX + 90, W = o.k ? WHO[o.k] : { img: 'k_' + o.who, w: 116, h: 164, v: 95 }; return actor({ ...W, ...o, v: 165, side: s, st: 'come', path: [[s * far, PAVE], [c.D, PAVE], [c.D, SILL]] }); },
  out(a, t) { if (!A.includes(a) || a.st === 'out') return; if (a.tk) return St.boxOut(a); a.st = 'out'; a.done = 0; a.wait = 0; a.seg = 0; a.path = [[a.x, a.y], [c.D, PAVE], [-a.side * (c.CX + 90), PAVE]]; a.askE && a.askE.remove(); a.askE = null; if (t && a.s) { a.s.textContent = t; a.t = 0; } },
  /* اتنين داخلين بيتخانقوا، وبعدين بيتكرشوا أو يمشوا متصالحين */
  duo(p, q) { return [[p, -1], [q, 1]].map(([k, s]) => { const a = folk(k, [[s * (c.CX + 90), PAVE], [c.D + s * 6, PAVE], [c.D + s * 42, 420, 99]], 135); a.hold = 1; return a; }); },
  /* الزفة: داخلين يرقصوا، وبيفضلوا لحد ما اللاعب يزفّهم على برّه */
zaffa(kind = 'zaffa', v = 150) { const D = c.D, Y = 1345 + c.S.dz, m = ({ zaffa: [['groom', -35, Y], ['bride', 55, Y + 6], ['miz', -105, Y - 80], ['drum', 130, Y - 76]], ara: [['ara', 40, Y]], star: [['star', 30, Y - 10]], amthal: [['amthal', 40, Y]], shaby: [['shaby', 40, Y]], gor: [['gor', 40, Y]], nuba: [['nub', 40, Y + 10], ['nub2', -80, Y - 60], ['nub2', 150, Y - 60]] }[kind] || [[kind === 'dj' ? 'dj' : 'guest', 40, Y]]).map(([k, x, y], i) => { const a = actor({ img: `z_${k}_0`, z: k, w: 122, h: 157, v, hold: 1, path: [[700 + i * 80, PAVE], [D, PAVE], [D, 330], ...Shift.walk(c.S, D, 330, x, y)] }); a.e.classList.add('dnc'); a.e.firstChild.style.animationDelay = -i * .13 + 's'; return a; }); const q = m[0]; q.loud = 1; /* كاسيتا بيشغّل الكاسيت لما يوصل مكانه */ if (['star', 'amthal'].includes(kind)) q.snd = null; else if (kind === 'badria') q.play = () => { q.play = null; q.snd = voice('badria') || null; }; else if (kind === 'dj') q.play = () => { q.play = null; T.snd('chk'); q.snd = voice('dj'); }; else q.snd = voice(kind); St.zaf = m; return m; },
  /* أصحاب المناسبة: داخلين يقفوا جنب التورتة لآخر الليلة */
  hosts(l) { if (!c) return []; return l.map(([k, x, y, act, o = {}], i) => { const path = [[(c.CX + 90) * (i % 2 ? 1 : -1), PAVE], [c.D, PAVE], [c.D, 330], ...Shift.walk(c.S, c.D, 330, x, y)]; if (c.S.stg) for (let j = 1; j < path.length - 1; j++) path[j] = [path[j][0] + (i ? i % 2 ? 36 : -36 : l.length > 1 ? -36 : 0), path[j][1]]; const a = act === 'z' ? actor({ img: `z_${k}_0`, z: k, w: 122, h: 157, v: 230, hold: 1, path }) : folk(k, path, 230); a.hold = 1; a.host = 1; Object.assign(a, o); if (o.gig) a.g0 = o.gig; if (act && act !== 'z') a.play = () => { a.act = act; a.play = null; }; return a; }); },
  /* أصحاب المناسبة بيروّحوا بعد الحفلة */
  hostsOut() { if (c) A.filter(a => a.host && !a.gg).forEach((a, i) => { a.host = a.hold = a.act = a.sit = a.gig = 0; a.done = 0; a.seg = 0; a.wait = i * .5; a.v = 170; a.ry = undefined; a.play = null; if (a.z) { a.who = a.z; a.z = 0; } a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 330), [c.D, PAVE], [(i % 2 ? 1 : -1) * (c.CX + 100), PAVE]]; }); },
  /* نجوم الحفلة والفرقة والجمهور: كل واحد لمكانه، ولما الملف بتاعه يحمّل بس */
  gig(l) { const me = c; if (!me) return; l.forEach((o, i) => { E3.near([o.k]).then(() => { if (c !== me) return; const path = o.now ? [[o.x, o.y], [o.x, o.y + 1]] : o.out ? [[(c.CX + 90) * (o.x < 0 ? -1 : 1), o.y], [o.x, o.y]] : [[(c.CX + 90) * (o.x < 0 ? -1 : 1), PAVE], [c.D, PAVE], [c.D, 330], ...Shift.walk(c.S, c.D, 330, o.x, o.y)], a = folk(o.k, path, o.v || 215); a.hold = a.host = a.gg = 1; a.ry = o.ry; a.gig = o.gig; a.act = o.act; a.sing = o.sing; a.sit = o.sit; a.chair = o.chair; a.side = o.side; a.bpm = o.bpm; a.pose = o.pose; a.out = o.out; if (o.now > 1) { a.done = 1; a.seg = 1; } a.wait = o.now ? 0 : o.wait || 0; a.clp = 0; }); }); },
  gigOf(k) { return A.find(a => a.gg && a.who === k && a.v); },
  gigOut(k) { if (!c) return; A.filter(a => a.gg && a.seg < 90 && (!k || a.who === k)).forEach((a, i) => { a.gg = 0; a.gig = 0; a.act = 0; a.sit = 0; a.chair = 0; a.sing = 0; a.clp = 0; a.hold = 0; a.done = 0; a.seg = 0; a.wait = i * .5; a.v = 170; a.ry = undefined; a.path = a.out ? [[a.x, a.y], [(a.x < 0 ? -1 : 1) * (c.CX + 120), a.y]] : [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 330), [c.D, PAVE], [(i % 2 ? 1 : -1) * (c.CX + 100), PAVE]]; }); },
  /* شيل كل الضيوف الواقفين مرة واحدة: قبل الصورة التذكارية */
  wipe(all) { A.filter(a => all || a.host || a.gg).forEach(kill); St.zaf = null; },
  zaffaOut() { (St.zaf || []).forEach((a, i) => { if (a.snd) { a.snd.stop(); a.snd = null; } a.play = null; a.hold = 0; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 330), [c.D, PAVE], [-c.CX - 100 - i * 40, PAVE]]; a.v = 170; }); St.zaf = null; },
  kick(p, q, y, ok) { [[p, -1], [q, 1]].forEach(([k, s]) => { const a = folk(k, [[c.D + s * 40, y], [c.D + s * 8, 330], [c.D, PAVE], [s * (c.CX + 90), PAVE]], ok ? 95 : 330); a.spin = !ok; }); },
  /* الزائر جوه: بيلف بين الترابيزات وهو بيتكلم، والاختيارات تحت */
  tour(who, text) {
    if (!c || !TOUR.has(who)) return false; let a = A.find(q => q.tr); if (a && a.who !== who) { kill(a); a = null; } if (!a) a = A.find(q => q.st === 'talk' && (q.who === who || q.k === who)); if (a && !a.tr && a.k) { a.e.style.visibility = 'hidden'; a.hid = 1; a = null; }
    if (!a) { a = actor({ img: 'k_' + who, who, walk: 1, w: 104, h: 147, v: 74, path: [[c.D, 420], [c.D, 422]], hold: 1 }); a.own = 1; } a.walk = 1; a.v = 115; if (!a.tr) { const ys = [...new Set(c.S.seats.map(x => x.y))], pts = [[0, 420]]; ys.forEach((y, i) => { pts.push([0, y], [i % 2 ? 60 : -60, y + 100]); }); pts.push([40, 1290 + c.S.dz]); ys.slice().reverse().forEach((y, i) => pts.push([i % 2 ? -70 : 70, y])); const P = [[a.x, a.y]]; let q = [a.x, Math.max(300, a.y)]; pts.forEach(z => { if (Shift.blocked(c.S, ...z)) return; P.push(...Shift.walk(c.S, q[0], q[1], z[0], z[1])); q = z; }); a.tr = P; a.path = P; a.seg = 0; a.done = 0; }
    if (!a.tb) { a.tb = document.createElement('div'); a.tb.className = 'tk tkv'; c.sg.append(a.tb); } a.tb.textContent = ''; a.tx = text; a.tc = 0; return true;
  },
  tourEnd() { const a = A.find(q => q.tr); A.filter(q => q.hid).forEach(q => { q.e.style.visibility = ''; q.hid = 0; }); if (!a) return; a.tb && a.tb.remove(); a.tb = null; a.tr = null; if (a.own) { a.hold = 0; a.done = 0; a.wait = 0; a.seg = 0; a.v = 130; a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, c.D, 330), [c.D, PAVE], [(R() < .5 ? -1 : 1) * (c.CX + 90), PAVE]]; } },
  /* البوكس: بيركن قدام الباب، وينزل الظابط ومعاه عسكريين يلفّوا بين الترابيزات، ولو لقوا المطلوب يركّبوه ويمشوا */
  /* كلام المأمورية: كل جملة بتطلع بصوتها لو متسجلة، ومكتوبة فوق الناس في كل الأحوال */
  cop(l, x, y) { l.forEach(([at, k, i]) => setTimeout(() => { if (!c || !LINES[k] || !LINES[k][i]) return; window.__snd && __snd.say(k, LINES[k][i], 1); c.float(LINES[k][i], x, y); }, at)); },
  box(o) {
    A.filter(a => a.k).forEach(kill); St.nab = null; const far = c.CX + 260, X = c.D + 40, D = c.D, tk = actor({ img: 'c_box', w: 240, h: 150, v: 300, hold: 1, box: 1, loud: 1, path: [[far, ROAD], [X, ROAD]] }); tk.snd = voice('van'); chirp();
    tk.play = () => { tk.play = null; tk.snd && tk.snd.stop(); tk.snd = null; T.snd('bas'); if (window.__fx) { __fx.buzz('siren'); __fx.shot({ x: D, y: PAVE, h: 1.5, z: 1.65, k: .5, ms: 1500, t: 'الشرطة!' }); } St.cop([[900, 'dabet', 15]], D, 300); const cab = [X - 90, ROAD + 95], back = [X + 175, ROAD + 95];
      const a = actor({ img: 'k_dabet', who: 'dabet', w: 116, h: 164, v: 165, side: 1, st: 'come', ...o, must: 1, path: [cab, [D, PAVE], [D, SILL]] }); a.tk = tk; a.wait = .5;
      a.sq = [['askari', -1], ['askari2', 1]].map(([w, s], i) => { const p = [D + s * 105, 440], g = folk(w, [back, [D + s * 26, PAVE], [D + s * 22, 330], ...Shift.walk(c.S, D + s * 22, 330, ...p)], 235); g.wait = i * .35; g.hold = g.host = 1; g.play = () => { g.play = null; g.pt = 1; }; return g; }); };
    return tk;
  },
  /* أهل القهوة بيحتفلوا في النص */
  crowd(l) { if (!c) return; l.forEach(([w, x, y, act]) => { if (Shift.blocked(c.S, x, y)) { x = x < 0 ? -40 : 40; y += 45; } const a = folk(w, [[x, y], [x, y + 1]], 60); a.hold = a.host = a.done = 1; a.walk = 0; a.act = act; }); },
  boxOut(a) {
    const tk = a.tk, D = c.D, back = [tk.x + 175, ROAD + 95], q = a.sq.slice(), who = St.nab; St.nab = null; if (who) { const m = folk(who, [[D + 70, 520], [D + 70, 521]], 150); m.host = 1; q.splice(1, 0, m); }
    q.forEach((g, i) => { g.pt = 0; g.play = null; g.hold = 0; g.done = 0; g.seg = 0; g.v = 175; g.wait = i * .42; g.path = [[g.x, g.y], ...Shift.walk(c.S, g.x, g.y, D, 330), [D, PAVE], back]; });
    a.st = 'out'; a.done = 0; a.seg = 0; a.wait = q.length * .42; a.path = [[a.x, a.y], [D, PAVE], [tk.x - 90, ROAD + 95]]; tk.wt = q.concat(a); if (who) { St.cop([[100, 'askari', 1], [2300, 'want', R() < .5 ? 0 : 1], [4900, 'askari', 2]], D, 330); setTimeout(() => c && A.includes(tk) && window.__fx && __fx.shot({ x: D, y: 330, h: 1.2, z: 1.6, k: .45, ms: 1500, t: 'اتقبض عليه!' }), 700); } else St.cop([[200, 'dabet', 18], [2900, 'askari', 0]], D, 330);
  },
  hawi(yes, no) { A.filter(a => a.k).forEach(kill); return St.knock({ k: 'hawi', yes, no }); },
  /* صوت افتتاح اللعبة: مرة واحدة، ولو المتصفح مانع الصوت يستنى أول لمسة */
  hello() { if (!cfg.snd || hi) return; hi = voice('open'); if (!hi) return; hi.set(.6, false); setTimeout(() => St.hush(), REAL.open ? (REAL.open.len || 20) * 1000 : 5600); }, hush() { if (hi && hi !== 1) hi.stop(); hi = 1; },
  busyList: () => list, get at() { return A.find(a => a.st === 'ask' || a.st === 'come'); }, get actors() { return A; },
  mute(b) { if (b && hi && hi !== 1) St.hush(); A.forEach(a => a.snd && a.snd.set(0, b)); },
  frame(dt, run, quiet) {
    if (!c) return; if (run) { t += dt; next -= dt; walkers -= dt;
      if (walkers <= 0) { walkers = 4 + R() * 5; const used = c.S.seats.flatMap(x => x.c ? [x.c.who, ...x.c.mates] : []), k = rnd(['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'hurry', 'regular', 'miser', 'dither'].filter(x => !used.includes(x) && !A.some(a => a.who === x))); if (k && A.filter(a => !a.host).length < 7) { const s = R() < .5 ? -1 : 1, y = 60 + R() * 90; folk(k, [[s * (c.CX + 60), y], [-s * (c.CX + 60), y]], 105 + R() * 45); } }
      traffic -= dt; if (traffic <= 0 && !A.some(a => (a.k || a.box) && a.img[0] === 'c')) { traffic = 7 + R() * 7; const [img, w, h, v] = rnd([['c_tuk', 160, 126, 330], ['c_bus', 221, 136, 300], ['c_bread', 136, 175, 190], ['c_tuk', 160, 126, 370]]); actor({ img, w, h, v, path: [[c.CX + 240, -245], [-c.CX - 240, -245]] }); }
      if (next <= 0 && list.length && !c.S.ev && !(c.S.evn && c.S.evn.dim) && c.S.t < c.S.dur - 6) { if (!A.some(a => a.st || a.box) && St.pass(list[0])) { list.push(list.shift()); if (!cfg.met) { cfg.met = 1; c.float('دوس على البياع وهو معدّي', 0, 330); } next = 15 + R() * 6; } else next = 2; } }
    for (const a of A.slice()) {
      if (a.tr) { step(a, dt); if (a.done) { a.done = 0; a.seg = 0; a.path = a.tr.slice(1).concat([a.tr[1]]); a.x = a.path[0][0]; a.y = a.path[0][1]; } a.img = a.go ? `r_${a.who}_${Math.floor(a.t * 6) % 4}` : 'k_' + a.who; place(a, dt); if (a.tb) { a.tc += dt * 30; const n = Math.min(a.tx.length, Math.floor(a.tc)); if (a.tb._n !== n) { a.tb._n = n; a.tb.textContent = a.tx.slice(0, n); } const w = a.tb.offsetWidth, [X, Yt] = c.P3(a.x, a.y, 2.35); a.tb.style.left = Math.max(6, Math.min(c.W - w - 6, X - w / 2)) + 'px'; a.tb.style.top = Math.max(96, Yt - a.tb.offsetHeight) + 'px'; } continue; }
      if (a.seat) { const k = a.c; if (a.seat.c !== k || k.st !== 'walk') { kill(a); continue; } const nth = a.nth || 0, T0 = k.t0 || 3, el = T0 - k.t - nth * .28, q = Math.max(0, Math.min(1, el / (T0 - (k.mates.length) * .28 - .05))), p = along(a.rd || road(a.seat), q); a.dir = p[0] > a.x ? 1 : -1; a.x = p[0]; a.y = p[1]; a.go = true; if (run) a.t += dt; }
      else if (run) a.st ? door(a, dt) : step(a, dt); else if (a.pt || (a.host && a.play)) step(a, dt);
      if (a.pt && a.done) { const x = rnd(c.S.seats), s = R() < .5 ? -1 : 1; let g = [x.x + s * 105, x.y + 60]; if (Shift.blocked(c.S, ...g)) g = [0, x.y + 70]; a.done = 0; a.seg = 0; a.v = 105; a.wait = .7 + R(); a.path = [[a.x, a.y], ...Shift.walk(c.S, a.x, a.y, ...g)]; }
      if (a.wt && !a.wt.some(g => A.includes(g))) { a.wt = null; a.hold = 0; a.done = 0; a.seg = 0; a.v = 300; a.path = [[a.x, a.y], [-c.CX - 280, ROAD]]; a.snd = voice('van'); chirp(); } if (a.play && a.done) a.play(); if (a.z) a.img = `z_${a.z}_${Math.floor(performance.now() / 310 + (a.z === 'bride' ? 1 : 0)) % 2}`; if (a.walk) a.img = a.go ? `r_${a.who}_${Math.floor(a.t * 7.5) % 4}` : 'k_' + a.who; else if (DNK[a.base = a.base || a.img]) a.img = a.go && Math.floor(a.t * 4) % 2 ? a.base + '_1' : a.base; if (a.k === 'hawi') a.img = Math.floor((run ? a.t : performance.now() / 1000) / .5) % 2 ? 'v_hawi1' : 'v_hawi'; if (a.done && (!a.hold || a.done === 2)) { kill(a); continue; } place(a, dt); a.snd && a.snd.set(a.z && !__mix.mine('zaf') ? 0 : a.loud ? (window.__snd && __snd.talking ? .3 : Math.abs(a.x) > 500 ? .35 : 1) : (a.near || 0) * .85 * (window.__party && __party.on || __mix.live ? .1 : 1), quiet);
    }
  }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) St.mute(true); });
window.__street = St; }
