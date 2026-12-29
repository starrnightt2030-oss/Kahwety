// الشارع قدام القهوة: الباب، والناس داخلة خارجة، والباعة اللي بيعدّوا، وأصواتهم
{
const T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)];
/* تسجيلات حقيقية: حط الملف في مجلد a واكتب اسمه هنا، واللي مالوش ملف بيشتغل بنغمة مؤقتة. at = الثانية اللي يبدأ منها */
const REAL = { /* hawi: { f: 'a/s_hawi.mp3', at: 0 } */ };
const WHO = {
  gas: { img: 'c_gas', w: 204, h: 136, v: 62, say: 'أنابيييب!' }, lamp: { img: 'c_lamp', w: 204, h: 136, v: 46, say: 'اللمبات الموفّرة! نوّر بيتك ووفّر فاتورتك!' }, roba: { img: 'c_roba', w: 204, h: 136, v: 48, say: 'روبابيكيااا! بيكيا!' },
  karo: { img: 'c_karo', w: 255, h: 136, v: 40, say: 'بطيخ على السكين! حااا يا مشمش!' }, veg: { img: 'c_veg', w: 204, h: 136, v: 46, say: 'مجنونة يا قوطة! الخضار طازة!' },
  erk: { img: 'v_erk', w: 146, h: 180, v: 44, say: 'شفا وخمير يا عرقسوس!' }, fol: { img: 'v_fol', w: 146, h: 180, v: 42, say: 'الفل والياسمين!' }, candy: { img: 'v_candy', w: 146, h: 180, v: 70, say: 'غزل البنات!' }, hawi: { img: 'v_hawi', w: 146, h: 180, v: 88, say: 'جلا جلا! الحاوي وصل!' }
};
/* نغمات مؤقتة من تأليفنا: [الوقت، التردد، الطول، نوع الصوت] */
const n = (l, ty, st, d = .9) => l.map((f, i) => [i * st, f, st * d, ty]).filter(x => x[1]);
const TUNE = {
  karo: [1.8, [0, .3, .6, .9, 1.2, 1.5].map((t, i) => [t, i % 2 ? 150 : 190, .09, 'drum']).concat([[.6, 2093, .1, 'clank'], [1.5, 2093, .1, 'clank']])], veg: [3.8, n([392, 440, 494, 440, 392, 0], 'pipe', .26, .85)],
  open: [6, n([294, 370, 440, 392, 370, 311, 294, 0, 294, 370, 440, 587, 466, 440, 440], 'oud', .24, 1.8).concat([0, .72, .96, 1.92, 2.64, 2.88].map((t, i) => [t, i % 3 ? 210 : 95, .13, 'drum']))],
  hawi: [3.2, n([294, 311, 370, 392, 440, 392, 370, 311, 294, 370, 311, 294, 440, 466, 440, 392], 'reed', .2, .95).concat([0, .4, .6, 1.2, 1.6, 2, 2.2, 2.8].map((t, i) => [t, i % 3 ? 210 : 95, .13, 'drum']))],
  candy: [3.6, n([1175, 1319, 1175, 0, 1175, 1319, 1568, 1319, 1175, 0, 0, 0], 'pipe', .19, .8)],
  gas: [2.6, [0, .28, .42, .56, .98, 1.12].map(t => [t, 1480, .22, 'clank'])], roba: [3.4, [[0, 620, .12, 'clank'], [.2, 620, .12, 'clank'], [.5, 440, .3, 'pipe'], [.85, 330, .5, 'pipe']]],
  lamp: [4, n([523, 659, 784, 659, 1047], 'pipe', .16, .7)], erk: [1.6, [0, .2, .4, .8, 1, 1.2].map((t, i) => [t, i % 3 === 2 ? 3100 : 2600, .16, 'clank'])], fol: [5, n([659, 587, 523, 587], 'pipe', .3, .9)]
};
let c = null, A = [], next = 0, walkers = 0, hi = null, list = [], id = 0, t = 0;
function voice(k) {
  if (!cfg.snd) return null; const rec = REAL[k];
  if (rec) { const a = new Audio(rec.f); a.loop = true; a.volume = 0; if (rec.at) a.currentTime = rec.at; a.play().catch(() => {}); return { set(v, q) { if (q) a.pause(); else { if (a.paused) a.play().catch(() => {}); a.volume = Math.max(0, Math.min(1, v)); } }, stop() { a.pause(); a.src = ''; } }; }
  const ac = T.audio(); if (!ac || !TUNE[k]) return null; const g = ac.createGain(); g.gain.value = 0; g.connect(ac.destination); const [len, notes] = TUNE[k]; let s0 = ac.currentTime + .1, i = 0;
  const one = ([, f, d, ty], at) => { const e = ac.createGain(), lv = { reed: .1, pipe: .12, clank: .1, drum: .4, oud: .34 }[ty]; e.connect(g); e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(lv, at + .012); if (ty === 'reed' || ty === 'pipe') e.gain.setValueAtTime(lv, at + d * .7); e.gain.exponentialRampToValueAtTime(.0008, at + d); (ty === 'clank' ? [1, 1.51, 2.37] : [1]).forEach(m => { const o = ac.createOscillator(); o.type = { reed: 'sawtooth', pipe: 'triangle', clank: 'sine', drum: 'sine', oud: 'triangle' }[ty]; o.frequency.setValueAtTime(f * m, at); if (ty === 'drum') o.frequency.exponentialRampToValueAtTime(f * .55, at + d); if (ty === 'reed') { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 6; lg.gain.value = f * .012; l.connect(lg); lg.connect(o.frequency); l.start(at); l.stop(at + d); } o.connect(e); o.start(at); o.stop(at + d + .02); }); };
  const w = setInterval(() => { if (s0 < ac.currentTime - 1) { s0 = ac.currentTime + .1; i = 0; } while (s0 + notes[i][0] < ac.currentTime + .5) { one(notes[i], Math.max(ac.currentTime, s0 + notes[i][0])); if (++i >= notes.length) { i = 0; s0 += len; } } }, 160); notes.sort((a, b) => a[0] - b[0]);
  return { set(v, q) { g.gain.setTargetAtTime(q ? 0 : v, ac.currentTime, .08); }, stop() { clearInterval(w); g.gain.setTargetAtTime(0, ac.currentTime, .05); setTimeout(() => g.disconnect(), 400); } };
}
/* كل واحد ماشي: صورة ومسار. النقط بالنسبة لنص الباب */
function actor(o) {
  const e = document.createElement('div'); e.className = 'ac'; e.style.width = o.w + 'px'; e.style.height = o.h + 'px'; e.innerHTML = `<img src="a/${o.img}.png" alt="">`; c.sg.append(e); const a = { id: ++id, v: 90, seg: 0, wait: 0, dir: 1, ...o, e, x: o.path[0][0], y: o.path[0][1], t: 0 };
  if (a.st) { const s = document.createElement('div'); s.className = 'tk ts'; s.textContent = a.say; c.sg.append(s); a.s = s; if (a.k) a.snd = voice(a.k); } else if (a.k) { const b = document.createElement('button'); b.className = 'acB'; b.setAttribute('aria-label', WHO[a.k].say); b.innerHTML = '<img src="a/ic_coin.png" alt="">'; b.onclick = () => meet(a); c.sg.append(b); a.b = b; const s = document.createElement('div'); s.className = 'tk ts'; s.textContent = WHO[a.k].say; c.sg.append(s); a.s = s; a.snd = voice(a.k); }
  A.push(a); return a;
}
const kill = a => { a.e.remove(); a.b && a.b.remove(); a.s && a.s.remove(); a.askE && a.askE.remove(); a.snd && a.snd.stop(); A.splice(A.indexOf(a), 1); };
const NO = ['ماشي يا كبير، رزقي على الله', 'براحتكم، الشارع واسع', 'كده؟ طب سلام!', 'هعدّي عليكم بكرة'];
function ask(a) { // الزرارين فوق الضيف
  a.st = 'ask'; a.left = 11; const e = document.createElement('div'); e.className = 'ask'; e.innerHTML = '<button class="y">اتفضل</button><button class="n">مع السلامة</button>'; c.sg.append(e); a.askE = e; T.snd('chk');
  e.children[0].onclick = () => { a.st = 'in'; a.done = 0; a.seg = 0; a.path = [[a.x, a.y], [0, c.wall - 60]]; e.remove(); a.askE = null; T.snd('tile'); };
  e.children[1].onclick = () => { T.snd('chk'); a.no && a.no(); St.out(a, rnd(NO)); };
}
function door(a, dt) { if (a.st === 'ask') { a.left -= dt; a.go = false; if (a.left <= 0) { a.no && a.no(); St.out(a, 'محدش رد عليّ!'); } return; } if (a.st === 'talk') { a.go = false; return; } step(a, dt); if (!a.done || a.st === 'out') return; a.done = 0; if (a.st === 'come') ask(a); else if (a.yes(a)) a.st = 'talk'; }
function meet(a) { if (a.used || !c.meet(a.k)) return; a.used = 1; a.b.style.display = 'none'; }
function step(a, dt) {
  a.t += dt; if (a.wait > 0) { a.wait -= dt; a.go = false; return; } let v = a.v * dt; a.go = true;
  while (v > 0 && a.seg < a.path.length - 1) { const p = a.path[a.seg + 1], dx = p[0] - a.x, dy = p[1] - a.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 3) a.dir = dx > 0 ? 1 : -1; if (d > v) { a.x += dx / d * v; a.y += dy / d * v; v = 0; } else { a.x = p[0]; a.y = p[1]; v -= d; a.seg++; if (p[2]) { a.wait = p[2]; v = 0; } if (p[3]) p[3](a); } } 
  if (a.seg >= a.path.length - 1 && !a.wait) { a.done = 1; }
}
function place(a) {
  const X = c.CX + a.x, cart = a.img[0] === 'c', bob = a.go ? Math.sin(a.t * (cart ? 9 : 11)) * (cart ? 1 : 2.5) : 0, tilt = a.go && !cart ? Math.sin(a.t * 11) * 2.5 : 0, foot = cart ? 10 : 8, out = a.y > c.wall + 4; if (a.im !== a.img) { a.e.firstChild.src = `a/${a.img}.png`; a.im = a.img; }
  a.e.style.transform = `translate(${X - a.w * (a.ax || .5)}px,${a.y - a.h + foot + bob}px)`; a.e.firstChild.style.transform = `rotate(${tilt}deg) scaleX(${cart && a.dir > 0 ? -1 : 1})`; a.e.style.zIndex = out ? (cart ? 875 : 864) : Math.round(a.y);
  if (a.s) { const near = Math.max(0, 1 - Math.abs(a.x) / (c.CX + 90)), wide = a.s.offsetWidth; a.s.style.left = Math.max(6, Math.min(c.CX * 2 - wide - 6, X - wide / 2)) + 'px'; a.s.style.top = a.y - a.h - 22 + 'px'; if (a.askE) { a.askE.style.left = Math.max(4, Math.min(c.CX * 2 - a.askE.offsetWidth - 4, X - a.askE.offsetWidth / 2)) + 'px'; a.askE.style.top = a.y - a.h - 26 + 'px'; a.s.style.top = a.y - a.h - 32 - a.s.offsetHeight + 'px'; } a.s.style.opacity = near > .05 && (a.st === 'ask' || (a.st !== 'talk' && a.t % 5 < 3.2)) ? 1 : 0; a.near = .12 + near * .88; if (a.b) { a.b.style.left = X - a.w / 2 + 'px'; a.b.style.top = a.y - a.h + 10 + 'px'; a.b.style.width = a.w + 'px'; a.b.style.height = a.h + 'px'; } }
}
/* طريق الزبون من الباب للترابيزة: من الرصيف، يعدّي الباب، ويمشي في الممر */
const road = x => { const a = (x.x < 0 ? -1 : 1) * (x.x ? Math.abs(x.x) * .52 : 84), w = c.wall; return [[0, w + 56], [0, w + 8], [a * .5, w - 14], [a, w - 34 < x.y + 6 ? x.y + 6 : w - 34], [a, x.y + 6], [x.x + (x.x < 0 ? 34 : -34), x.y + 4]]; };
const along = (p, q) => { const d = p.slice(1).map((b, i) => Math.hypot(b[0] - p[i][0], b[1] - p[i][1])); let l = d.reduce((a, b) => a + b, 0) * q; for (let i = 0; i < d.length; i++) { if (l <= d[i]) { const f = d[i] ? l / d[i] : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; } l -= d[i]; } return p[p.length - 1]; };
const folk = (who, path, v) => actor({ img: 'k_' + who, who, w: 104, h: 147, path, v });
const St = {
  WHO, REAL, road,
  start(ctx, n) { St.stop(); St.hush(); c = ctx; t = 0; next = n ? 7 : 16; walkers = 1; const all = n ? ['gas', 'lamp', 'roba', 'karo', 'veg', 'erk', 'fol', 'candy'] : ['gas', 'karo', 'veg']; list = all.sort(() => R() - .5); if (n === 1 && !cfg.stars[1]) list = ['candy', 'roba', 'lamp', 'gas']; },
  stop() { while (A.length) kill(A[0]); c = null; },
  /* زبون داخل: مكانه بيمشي مع عدّاد المحرك */
  enter(x) { const k = x.c, a = folk(k.who, [[0, 0], [0, 1]], 0); a.seat = x; a.c = k; },
  leave(who, x) { const s = R() < .5 ? -1 : 1, p = road(x).reverse(); p.pop(); p.push([0, c.wall + 56], [s * (c.CX + 80), c.wall + 60]); folk(who, p, 175); },
  pass(k) { const W = WHO[k], w = c.wall, s = R() < .5 ? -1 : 1, far = c.CX + W.w * .6; if (A.some(a => a.k)) return null; if (W.img[0] !== 'c') return St.knock({ k, yes: a => c.meet(k, () => St.out(a)) }); return actor({ k, ...W, path: [[s * far, w + 106], [-s * far, w + 106]] }); },
  /* حد على الباب بيستأذن: يقف، ويطلع زرارين. yes لازم ترجّع true لما الكلام يبدأ */
  knock(o) { const w = c.wall, s = R() < .5 ? -1 : 1, far = c.CX + 90, W = o.k ? WHO[o.k] : { img: 'k_' + o.who, w: 116, h: 164, v: 95 }; return actor({ ...W, ...o, v: 105, side: s, st: 'come', path: [[s * far, w + 62], [0, w + 60]] }); },
  out(a, t) { if (!A.includes(a) || a.st === 'out') return; const w = c.wall; a.st = 'out'; a.done = 0; a.wait = 0; a.seg = 0; a.path = [[a.x, a.y], [0, w + 60], [-a.side * (c.CX + 90), w + 62]]; if (a.y > w) a.path.splice(1, 1); a.askE && a.askE.remove(); a.askE = null; if (t && a.s) { a.s.textContent = t; a.t = 0; } },
  hawi(yes, no) { A.filter(a => a.k).forEach(kill); return St.knock({ k: 'hawi', yes, no }); },
  /* صوت افتتاح اللعبة: مرة واحدة، ولو المتصفح مانع الصوت يستنى أول لمسة */
  hello() { if (!cfg.snd || hi) return; hi = voice('open'); if (!hi) return; hi.set(.6, false); setTimeout(() => St.hush(), REAL.open ? (REAL.open.len || 20) * 1000 : 5600); }, hush() { if (hi && hi !== 1) hi.stop(); hi = 1; },
  busyList: () => list, get at() { return A.find(a => a.st === 'ask' || a.st === 'come'); }, get actors() { return A; },
  mute(b) { if (b && hi && hi !== 1) St.hush(); A.forEach(a => a.snd && a.snd.set(0, b)); },
  frame(dt, run, quiet) {
    if (!c) return; if (run) { t += dt; next -= dt; walkers -= dt;
      if (walkers <= 0) { walkers = 4 + R() * 5; const used = c.S.seats.map(x => x.c && x.c.who), k = rnd(['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'hurry', 'regular', 'miser', 'dither'].filter(x => !used.includes(x) && !A.some(a => a.who === x))); if (k && A.length < 7) { const s = R() < .5 ? -1 : 1, y = c.wall + 58 + R() * 6; folk(k, [[s * (c.CX + 60), y], [-s * (c.CX + 60), y]], 48 + R() * 26); } }
      if (next <= 0 && list.length && !c.S.ev && c.S.t < c.S.dur - 6) { if (!A.some(a => a.st) && St.pass(list[0])) { list.push(list.shift()); if (!cfg.met) { cfg.met = 1; c.float('دوس على البياع وهو معدّي', 0, c.wall - 40); } next = 15 + R() * 6; } else next = 2; } }
    for (const a of A.slice()) {
      if (a.seat) { const k = a.c; if (a.seat.c !== k || k.st !== 'walk') { kill(a); continue; } const q = 1 - k.t / 2, p = along(road(a.seat), q); a.dir = p[0] > a.x ? 1 : -1; a.x = p[0]; a.y = p[1]; a.go = true; if (run) a.t += dt; }
      else if (run) a.st ? door(a, dt) : step(a, dt); if (a.k === 'hawi') a.img = Math.floor((run ? a.t : performance.now() / 1000) / .5) % 2 ? 'v_hawi1' : 'v_hawi'; if (a.done) { kill(a); continue; } place(a); a.snd && a.snd.set((a.near || 0) * .85, quiet);
    }
  }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) St.mute(true); });
window.__street = St; { const ac = T.audio(); if (window.Kahwety || (ac && ac.state === 'running')) { ac && ac.resume(); St.hello(); } else addEventListener('pointerdown', () => { const a = T.audio(); a && a.resume(); St.hello(); }, { once: true }); }
}
