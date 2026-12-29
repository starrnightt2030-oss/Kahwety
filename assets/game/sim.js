// محرك الوردية: زباين وطلبات وجرسون، من غير رسم
(function (root) {
const MENU = { tea: { n: 'شاي', p: 10, t: 2.4 }, coffee: { n: 'قهوة', p: 15, t: 3.2 }, lemon: { n: 'ليمون', p: 18, t: 2.8 }, shisha: { n: 'شيشة', p: 30, t: 5 }, mint: { n: 'شاي بالنعناع', p: 14, t: 2.8 }, sahlab: { n: 'سحلب', p: 25, t: 3.4 } };
const FOLK = { miser: { n: 'عم قرني', w: 1.1, tip: .3 }, hurry: { n: 'مدام شهيرة', w: .72, tip: 1.3 }, regular: { n: 'الحاجة زينات', w: 1.35, tip: 1 }, dither: { n: 'حسام', w: 1.15, tip: 1 }, guest: { n: 'بدرية الحلواني', w: 1, tip: 3 }, dj: { n: 'كاسيتا', w: 1, tip: 1.2 }, seller: { n: 'عم سمير', w: 1.1, tip: 1 }, groom: { n: 'العريس', w: 1.2, tip: 2 }, n1: { n: 'عم بيومي', w: 1.1, tip: 1 }, n2: { n: 'أم كريم', w: 1.05, tip: 1.1 }, n3: { n: 'عم رجب', w: 1.2, tip: .9 }, n4: { n: 'سلمى', w: .95, tip: 1.2 }, n5: { n: 'كريم', w: 1, tip: 1 }, n6: { n: 'ميدو', w: .9, tip: 1 } };
const TB = [[62, 352], [328, 352], [64, 468], [326, 468], [66, 584], [324, 584]], ORDER = [2, 3, 0, 1, 4, 5], BAR = [196, 296];
const EL = ['n4', 'n5', 'n6', 'dj', 'dither'];
function make(cfg, up = {}, rnd = Math.random) {
  const s = { cfg, up: Object.assign({ tray: 0, slip: 0, stove: 0, lantern: 0, table: 0 }, up), t: 0, dur: cfg.dur || 80, money: 0, tips: 0, served: 0, lost: 0, combo: 0, best: 0, perfect: 0, came: 0, joy: 0, joyN: 0, drum: 0, seats: [], q: [], bar: [], fire: [], tray: [], job: null, jobs: [], w: { x: 196, y: 420, dir: 1, go: false }, spawn: .6, ev: null, evs: (cfg.evs || []).map(e => ({ ...e })), charge: 0, fast: 0, calm: 0, big: 0, log: [], id: 1, over: null, used: {} };
  const n = Math.min(6, 4 + (s.up.table ? 1 : 0) + (cfg.seats || 0)); s.seats = ORDER.slice(0, n).map(i => ({ i, x: TB[i][0], y: TB[i][1], c: null })); s.rnd = rnd; return s;
}
const say = (s, k, d) => s.log.push({ k, ...d }), pick = (s, a) => a[Math.floor(s.rnd() * a.length)];
const cap = s => 2 + s.up.tray + (s.big > 0 ? 3 : 0), slots = s => 1 + s.up.stove + (s.cfg.fire || 0);
function arrive(s, seat, who) {
  const used = s.seats.filter(x => x.c).map(x => x.c.who), c0 = s.cfg, vip = c0.vip && !s.used.vip && s.came >= (c0.vipAt ?? 3); let k = who || (vip ? c0.vip : pick(s, c0.folk.filter(f => !used.includes(f)))); if (!k) return; if (vip) s.used.vip = 1;
  const isV = vip || who; let item = isV && c0.vipItem ? c0.vipItem : pick(s, c0.menu); const star = isV ? !!c0.vipStar : s.rnd() < (c0.star || 0);
  const full = 25 * FOLK[k].w * (c0.pat || 1); seat.c = { id: s.id++, who: k, item, star, st: 'want', p: full, full, vip: !!isV, wait: 0, t: 0, flip: k === 'dither' && s.rnd() < .7 }; s.came++; say(s, 'in', { c: seat.c });
}
function served(s, c, item, q) {
  c.st = 'drink'; c.t = 3.4; const r = c.p / c.full; s.served++; s.combo++; s.best = Math.max(s.best, s.combo); s.joy += .25 + .75 * Math.min(1, r * 1.45); s.joyN++; if (c.vip) s.vipWait = c.wait;
  c.pay = MENU[item].p * (c.vip && s.cfg.double ? 2 : 1); c.tip = Math.round((r > .3 ? MENU[item].p * .4 * r : 0) * FOLK[c.who].tip * (s.cfg.tip || 1) * (EL.includes(c.who) ? s.cfg.tipY || 1 : 1) + Math.min(8, s.combo) * .35 + (q === 2 ? 6 : 0)); if (s.combo % 4 === 0) { s.charge = Math.min(3, s.charge + 1); say(s, 'charge', {}); } say(s, 'served', { c, q });
}
const Shift = {
  MENU, FOLK, TB, BAR, make, cap,
  tap(s, seat) { // دوسة على ترابيزة
    const c = seat.c; if (!c) return; if (c.st === 'pay') { s.money += c.pay + c.tip; s.tips += c.tip; say(s, 'paid', { c, seat, v: c.pay + c.tip }); seat.c = null; s.spawn = Math.min(s.spawn, 1.2); return; }
    if (c.st === 'drink') return; const has = j => s.jobs.concat(s.job || []).some(x => x.k === j && x.id === c.id);
    if (c.st === 'want') { if (!has('take')) s.jobs.push({ k: 'take', id: c.id }); return; }
    if (has('give')) return; if (s.tray.some(o => o.id === c.id)) s.jobs.push({ k: 'give', id: c.id }); else if (s.bar.some(o => o.id === c.id)) { if (!s.jobs.some(j => j.k === 'pick')) s.jobs.push({ k: 'pick', want: c.id }); s.jobs.push({ k: 'give', id: c.id }); } else say(s, 'wait', { c });
  },
  bar(s) { if (!s.bar.length) return say(s, 'nobar', {}); if (s.tray.length >= cap(s)) return say(s, 'full', {}); if (!s.jobs.some(j => j.k === 'pick')) s.jobs.push({ k: 'pick' }); },
  power(s, k) { if (!s.charge) return false; s.charge--; if (k === 'fast') s.fast = 12; if (k === 'calm') s.seats.forEach(x => { if (x.c && x.c.p > 0) x.c.p = Math.min(x.c.full, x.c.p + x.c.full * .45); }); if (k === 'big') s.big = 16; return true; },
  poured(s, id, q) { const o = s.bar.find(x => x.id === id); if (o) { o.q = q; if (q === 2) s.perfect++; } },
  event(s, k, ok) { // نتيجة حدث
    if (k === 'ball') { if (ok) s.money += 10; else { s.seats.forEach(x => { if (x.c && x.c.st !== 'drink') x.c.p -= x.c.full * .18; }); } } if (k === 'cat' && !ok) { const o = s.tray.pop(); if (o) { const c = s.seats.map(x => x.c).find(c => c && c.id === o.id); if (c) { s.q.push({ id: c.id, item: c.item, star: c.star }); } } } if (k === 'drum') s.drum += ok; s.ev = null; },
  step(s, dt) {
    if (s.over) return; s.t += dt; s.fast = Math.max(0, s.fast - dt); s.big = Math.max(0, s.big - dt); const closing = s.t >= s.dur;
    s.spawn -= dt; if (!closing && s.spawn <= 0) { const free = s.seats.filter(x => !x.c); if (free.length) arrive(s, pick(s, free)); s.spawn = (s.cfg.gap || 4.6) * (.75 + s.rnd() * .5) * (s.t < 10 ? 1.25 : 1); }
    if (!s.ev && s.evs.length && s.t >= s.evs[0].at && !closing) { s.ev = { ...s.evs.shift(), left: 0 }; s.ev.left = { ball: 5.5, cat: 6, dark: 99, drum: 99, seller: 99 }[s.ev.k]; say(s, 'event', { e: s.ev }); }
    if (s.ev && (s.ev.k === 'ball' || s.ev.k === 'cat')) { s.ev.left -= dt; if (s.ev.left <= 0) { const k = s.ev.k; say(s, 'miss', { e: k }); Shift.event(s, k, false); } }
    const dark = s.ev && s.ev.k === 'dark' ? (s.up.lantern || s.cfg.torch ? 1.05 : 1.7) : 1;
    for (const x of s.seats) { const c = x.c; if (!c) continue; if (c.st === 'drink') { c.t -= dt; if (c.t <= 0) c.st = 'pay'; continue; } if (c.st === 'pay') { c.t += dt; continue; } c.wait += dt; c.p -= dt * dark;
      if (c.flip && c.st === 'ok' && c.wait > 4) { const i = s.q.findIndex(o => o.id === c.id); if (i >= 0) { const m = s.cfg.menu.filter(k => k !== c.item); c.item = pick(s, m.length ? m : [c.item]); s.q[i].item = c.item; say(s, 'flip', { c }); } c.flip = false; }
      if (c.p <= 0) { say(s, 'gone', { c, seat: x }); s.lost++; s.combo = 0; s.joyN++; s.q = s.q.filter(o => o.id !== c.id); s.fire = s.fire.filter(o => o.id !== c.id); s.bar = s.bar.filter(o => o.id !== c.id); s.tray = s.tray.filter(o => o.id !== c.id); s.jobs = s.jobs.filter(j => j.id !== c.id); if (s.job && s.job.id === c.id) s.job = null; if (c.vip) s.vipWait = 999; x.c = null; } }
    while (s.fire.length < slots(s) && s.q.length) { const o = s.q.shift(); s.fire.push({ ...o, l: MENU[o.item].t, T: MENU[o.item].t }); }
    for (const o of s.fire) o.l -= dt; for (const o of s.fire.filter(o => o.l <= 0)) { s.bar.push({ id: o.id, item: o.item, star: o.star, q: 1 }); say(s, 'ready', { o }); } s.fire = s.fire.filter(o => o.l > 0);
    // الجرسون
    if (!s.job && s.jobs.length) s.job = s.jobs.shift(); s.w.go = false;
    if (s.job) { const j = s.job, x = j.k === 'pick' ? null : s.seats.find(q => q.c && q.c.id === j.id); if (j.k !== 'pick' && !x) s.job = null; else { const tx = x ? (x.x < 195 ? x.x + 66 : x.x - 66) : BAR[0], ty = x ? x.y + 4 : BAR[1] + 22, dx = tx - s.w.x, dy = ty - s.w.y, d = Math.hypot(dx, dy), v = 175 * (1 + .16 * s.up.slip + (s.cfg.speed || 0)) * (s.fast > 0 ? 1.7 : 1) * dt; if (Math.abs(dx) > 2) s.w.dir = dx > 0 ? 1 : -1;
      if (d > v) { s.w.x += dx / d * v; s.w.y += dy / d * v; s.w.go = true; } else { s.w.x = tx; s.w.y = ty; s.job = null;
        if (j.k === 'take' && x.c.st === 'want') { x.c.st = 'ok'; x.c.p = Math.min(x.c.full, x.c.p + x.c.full * .22); s.q.push({ id: x.c.id, item: x.c.item, star: x.c.star }); say(s, 'took', { c: x.c }); }
        if (j.k === 'pick') { if (j.want) s.bar.sort((a, b) => (b.id === j.want) - (a.id === j.want)); let m = 0; while (s.bar.length && s.tray.length < cap(s)) { s.tray.push(s.bar.shift()); m++; } if (m) say(s, 'picked', { m }); }
        if (j.k === 'give') { const i = s.tray.findIndex(o => o.id === j.id); if (i >= 0 && x.c.st === 'ok') { const o = s.tray.splice(i, 1)[0]; served(s, x.c, o.item, o.q); } } } } }
    if (closing && !s.seats.some(x => x.c) && !s.ev) Shift.end(s); if (s.t > s.dur + 45) Shift.end(s);
  },
  goal: (s, g = s.cfg.goal) => ({ serve: () => [s.served, g.n, s.served >= g.n && s.lost <= (g.lost ?? 99)], money: () => [s.money, g.n, s.money >= g.n], perfect: () => [s.perfect, g.n, s.perfect >= g.n], vip: () => [s.vipWait === undefined ? 0 : Math.round(s.vipWait), g.n, s.vipWait !== undefined && s.vipWait <= g.n], lost: () => [s.lost, g.n, s.lost <= g.n && s.served > 5], drum: () => [s.drum, g.n, s.drum >= g.n], joy: () => [Math.round(100 * s.joy / Math.max(1, s.joyN)), g.n, 100 * s.joy / Math.max(1, s.joyN) >= g.n && s.served > 5] })[g.k](),
  end(s) { const joy = Math.round(100 * s.joy / Math.max(1, s.joyN)), ok = Shift.goal(s)[2]; s.over = { ok, joy, combo: s.best >= (s.cfg.combo || 8), happy: joy >= 80 }; s.over.stars = ok ? 1 + s.over.combo + s.over.happy : 0; say(s, 'over', {}); }
};
if (typeof module !== 'undefined') module.exports = Shift; else root.Shift = Shift;
})(this);
