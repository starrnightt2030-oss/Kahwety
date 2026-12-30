// محرك الوردية: زباين وطلبات وجرسون، من غير رسم. الصفر في نص القهوة بالعرض
(function (root) {
const MENU = { tea: { n: 'شاي', p: 10, t: 2.2 }, coffee: { n: 'قهوة', p: 15, t: 2.9 }, lemon: { n: 'ليمون', p: 20, t: 2.5 }, shisha: { n: 'شيشة', p: 30, t: 4.4 }, mint: { n: 'شاي بالنعناع', p: 15, t: 2.5 }, sahlab: { n: 'سحلب', p: 25, t: 3 },
  karkade: { n: 'كركديه', p: 25, t: 2.4 }, cinn: { n: 'قرفة بالحليب', p: 30, t: 2.8 }, sobia: { n: 'سوبيا', p: 30, t: 2.3 }, mango: { n: 'عصير مانجا', p: 35, t: 2.5 }, basbosa: { n: 'بسبوسة', p: 40, t: 1.8 }, omali: { n: 'أم علي', p: 50, t: 3.6 }, yansoon: { n: 'ينسون', p: 12, t: 2 }, helba: { n: 'حلبة', p: 16, t: 2.4 }, tamr: { n: 'تمر هندي', p: 20, t: 1.6 }, asab: { n: 'عصير قصب', p: 24, t: 2 }, gawafa: { n: 'جوافة بلبن', p: 29, t: 2.4 }, nescafe: { n: 'نسكافيه', p: 32, t: 2.4 }, farawla: { n: 'فراولة', p: 36, t: 2.5 }, capp: { n: 'كابتشينو', p: 42, t: 3 }, hotch: { n: 'هوت شوكليت', p: 48, t: 3 }, rozlaban: { n: 'رز بلبن', p: 54, t: 2.2 }, konafa: { n: 'كنافة', p: 64, t: 3.2 },
  greent: { n: 'شاي أخضر', p: 14, t: 2 }, kharoub: { n: 'خروب', p: 18, t: 1.6 }, erksous: { n: 'عرقسوس', p: 18, t: 1.6 }, mahwg: { n: 'قهوة محوّجة', p: 24, t: 3 }, batikh: { n: 'عصير بطيخ', p: 26, t: 2.2 }, portoqan: { n: 'عصير برتقال', p: 28, t: 2.2 }, zabado: { n: 'زبادي خلاط', p: 30, t: 2.4 }, moz: { n: 'موز بلبن', p: 34, t: 2.4 }, roman: { n: 'عصير رمان', p: 38, t: 2.4 }, mahal: { n: 'مهلبية', p: 40, t: 2 }, icecof: { n: 'آيس كوفي', p: 44, t: 2.4 }, zalabia: { n: 'لقمة القاضي', p: 46, t: 2.8 }, cocktail: { n: 'كوكتيل', p: 52, t: 2.8 }, fiteer: { n: 'فطير مشلتت', p: 70, t: 3.4 } };
const FOLK = { miser: { n: 'عم قرني', w: 1.1, tip: .3 }, hurry: { n: 'مدام شهيرة', w: .74, tip: 1.3 }, regular: { n: 'الحاجة زينات', w: 1.35, tip: 1 }, dither: { n: 'حسام', w: 1.15, tip: 1 }, guest: { n: 'بدرية الحلواني', w: 1, tip: 3 }, dj: { n: 'كاسيتا', w: 1, tip: 1.2 }, seller: { n: 'عم سمير', w: 1.1, tip: 1 }, groom: { n: 'العريس', w: 1.2, tip: 2 }, n1: { n: 'عم بيومي', w: 1.1, tip: 1 }, n2: { n: 'أم كريم', w: 1.05, tip: 1.1 }, n3: { n: 'عم رجب', w: 1.2, tip: .9 }, n4: { n: 'سلمى', w: .95, tip: 1.2 }, n5: { n: 'كريم', w: 1, tip: 1 }, n6: { n: 'ميدو', w: .9, tip: 1 }, amthal: { n: 'ست أمثال', w: 1.5, tip: 1.2 } };
/* الشلل: أصحاب، وراجل ومراته، وصاحبات. اللي في الأول هو اللي بيطلب */
const PALS = [['n5', 'n6'], ['n6', 'dither'], ['dither', 'x5'], ['n1', 'n3'], ['miser', 'x2'], ['n1', 'n2', 'w'], ['n3', 'x4', 'w'], ['n5', 'x1', 'w'], ['x6', 'hurry', 'w'], ['dither', 'x3', 'w'], ['n4', 'hurry'], ['regular', 'n2'], ['n4', 'x7'], ['n2', 'x1'], ['hurry', 'x7'], ['n4', 'x1', 'x3'], ['regular', 'x4', 'n2'], ['n5', 'n6', 'x5'], ['n1', 'x2', 'x6'], ['n3', 'miser', 'x2'], ['dither', 'x8', 'n6'], ['n5', 'n6', 'dither', 'x8'], ['n1', 'n3', 'x2', 'x6'], ['n4', 'hurry', 'x3', 'x7'], ['n1', 'n2', 'x8', 'x3', 'w']];
// المشهد: الشارع والباب فوق، والنصبة على اليمين (عرضها 206)، والترابيزات المربعة في الباقي. الصفر في النص. n = عدد الترابيزات
const LAY = [{ w: 610, n: 4, max: 7 }, { w: 640, n: 5, max: 8 }, { w: 690, n: 6, max: 10 }, { w: 740, n: 8, max: 12 }];
/* صفوف منظمة: جنب النصبة ترابيزتين في الصف، وتحتها صفوف بعرض القهوة، وبينهم ممرات لزيكا والزباين */
function arrange(w, n, end = 1000) {
  const a = w / 2 - 116, x2 = Math.min(w / 2 - 206 - 94, -a + 224), C = w >= 640 ? 3 : 2, col = { 1: [-a * .5], 2: [-a * .7, a * .7], 3: [-a, 0, a] };
  for (let e = end; e < 3000; e += 40) for (let R = 1; R < 9; R++) {
    const p = R > 1 ? Math.min(R < 3 ? 300 : 250, (e - 452) / (R - 1)) : 0; if (R > 1 && p < 172) break; const ys = Array.from({ length: R }, (_, i) => Math.round(452 + p * i)), cap = ys.map(y => y < 800 ? 2 : C); if (cap.reduce((q, v) => q + v, 0) < n) continue;
    const k = cap.slice(); let over = k.reduce((q, v) => q + v, 0) - n; for (let i = R - 1; over > 0; i = i ? i - 1 : R - 1) if (k[i] > 1) { k[i]--; over--; } const out = []; ys.forEach((y, i) => { const xs = y < 800 ? (k[i] > 1 ? [-a, x2] : [(-a + x2) / 2]) : col[k[i]]; xs.forEach(x => out.push([Math.round(x), y])); }); return out;
  }
}
const side = x => x > 40 ? -70 : 70, FRONT = 58;
/* مكان كل واحد حوالين الترابيزة: 0 شمال، 1 يمين، 2 قدّامك، 3 ضهره ليك */
const CHAIR = [[-74, 2], [74, 2], [0, -40], [0, 46]], places = n => [[2], [0, 1], [0, 1, 2], [0, 1, 2, 3]][Math.min(4, n) - 1];
const stand = s => [s.L.w / 2 - 224, 520], EL = ['n4', 'n5', 'n6', 'dj', 'dither'];
function make(cfg, up = {}, rnd = Math.random) {
  const L = LAY[cfg.size || 0], s = { cfg, L, up: Object.assign({ tray: 0, slip: 0, stove: 0, lantern: 0, table: 0, store: 0, grind: 0, ceil: 0, till: 0, cush: 0 }, up), auto: false, t: 0, dur: cfg.dur || 80, money: 0, tips: 0, served: 0, lost: 0, combo: 0, best: 0, perfect: 0, came: 0, joy: 0, joyN: 0, drum: 0, q: [], bar: [], fire: [], tray: [], job: null, jobs: [], w: { x: L.w / 2 - 224, y: 520, dir: 1, go: false }, path: [], spawn: .5, ev: null, evs: (cfg.evs || []).map(e => ({ ...e })).sort((a, b) => a.at - b.at), charge: 0, fast: 0, big: 0, log: [], id: 1, over: null, used: {}, rnd };
  const n = Math.min(L.max, L.n + s.up.table + Math.round((cfg.seats || 0) / 2)); s.seats = arrange(L.w, n).map((p, i) => ({ i, x: p[0], y: p[1], c: null })); return s;
}
const say = (s, k, d) => s.log.push({ k, ...d }), pick = (s, a) => a[Math.floor(s.rnd() * a.length)];
const cap = s => 2 + s.up.tray + (s.big > 0 ? 3 : 0), slots = s => 1 + s.up.stove + (s.cfg.fire || 0);
/* طلبات الترابيزة: كل واحد بصنف، وشيشة واحدة بالكتير */
function one(s, menu, n) { const o = []; for (let i = 0; i < n; i++) { let k = pick(s, menu); for (let q = 0; q < 6 && k === 'shisha' && o.includes('shisha'); q++) k = pick(s, menu); o.push(k); } return o; }
function arrive(s, seat) {
  const used = s.seats.filter(x => x.c).flatMap(x => [x.c.who, ...x.c.mates]), c0 = s.cfg, vip = c0.vip && !s.used.vip && s.came >= (c0.vipAt ?? 3), sing = !vip && c0.sing && !s.used.sing && s.came >= 2, host = !vip && !sing && c0.host && !s.used.host && s.came >= 1, P = !vip && !host && !sing && s.rnd() < (c0.pals ?? .6) ? pick(s, PALS.filter(p => c0.folk.includes(p[0]) && !p.some(q => used.includes(q)))) : null, k = vip ? c0.vip : sing ? 'guest' : host ? c0.host : P ? P[0] : pick(s, c0.folk.filter(f => !used.includes(f))); if (!k) return; const mates = P ? P.slice(1).filter(q => q !== 'w') : [], drinks = one(s, c0.menu, mates.length + 1); if (vip) s.used.vip = 1; if (host) s.used.host = 1; if (sing) s.used.sing = 1;
  const full = 30.5 * FOLK[k].w * (c0.pat || 1), more = vip ? 0 : host ? 2 : s.rnd() < (c0.again ?? .35) ? (s.rnd() < .3 ? 2 : 1) : 0;
  if (vip && c0.vipItem) drinks[0] = c0.vipItem;
  seat.c = { id: s.id++, who: k, mates, wife: !!(P && P.includes('w')), items: drinks, item: drinks[0], star: vip ? !!c0.vipStar : s.rnd() < (c0.star || 0), st: 'walk', p: full, full, vip: !!vip, wait: 0, t: 3, more, had: 0, bill: 0, tip: 0, flip: k === 'dither' && s.rnd() < .7 }; s.came++; say(s, 'in', { c: seat.c, seat });
}
function served(s, c, q) {
  c.st = 'drink'; c.t = c.items.includes('shisha') ? 6 : 3.6; c.had += c.items.length; c.all = (c.all || []).concat(c.items); const r = c.p / c.full, P = c.items.reduce((q, k) => q + MENU[k].p, 0); s.served += c.items.length; s.combo++; s.best = Math.max(s.best, s.combo); s.joy += .25 + .75 * Math.min(1, r * 1.45); s.joyN++; if (c.vip) s.vipWait = c.wait;
  c.bill += (s.cfg.plus || 0) * c.items.length + P * (c.vip && s.cfg.double ? 2 : 1); c.tip += (r > .3 ? P * .35 * r : 0) * FOLK[c.who].tip * (s.cfg.tip || 1) * (EL.includes(c.who) ? s.cfg.tipY || 1 : 1) + Math.min(8, s.combo) * .3 + (q === 2 ? 6 : 0); if (s.combo % 5 === 0) { s.charge = Math.min(3, s.charge + 1); say(s, 'charge', {}); } say(s, 'served', { c, q });
}
function route(s, tx, ty) { // بيمشي في الممرات بين الصفوف، مش من فوق الترابيزات
  const w = s.w; if (Math.abs(w.x - tx) < 18) return [[tx, ty]]; const rows = [...new Set(s.seats.map(x => x.y))], gaps = [352, ...rows.map(y => y + 74)], g = gaps.reduce((a, b) => Math.abs(b - w.y) + Math.abs(b - ty) < Math.abs(a - w.y) + Math.abs(a - ty) ? b : a); return [[w.x, g], [tx, g], [tx, ty]];
}
const Shift = {
  MENU, FOLK, LAY, CHAIR, FRONT, places, make, cap, stand, arrange, side,
  tap(s, seat) { // دوسة على ترابيزة. بترجع 'pay' لو الزبون عايز يحاسب
    const c = seat.c; if (!c || c.st === 'drink' || c.st === 'walk') return; if (c.st === 'pay') return 'pay'; const has = j => s.jobs.concat(s.job || []).some(x => x.k === j && x.id === c.id);
    if (c.st === 'want') { c.tk = 1; if (!has('take')) s.jobs.push({ k: 'take', id: c.id }); return; }
    if (has('give')) return; if (s.tray.some(o => o.id === c.id)) return void s.jobs.push({ k: 'give', id: c.id });
    if (s.bar.some(o => o.id === c.id) && !s.auto) say(s, 'onbar', { c }); else say(s, 'wait', { c });
  },
  bar(s, id) { if (!s.bar.length) return say(s, 'nobar', {}); const waiting = s.jobs.concat(s.job || []).filter(j => j.k === 'pick'); if (s.tray.length + waiting.length >= cap(s)) return say(s, 'full', {}); const o = s.bar.find(o => (!id || o.id === id) && !waiting.some(j => j.want === o.id)); if (o) s.jobs.push({ k: 'pick', id: -o.id, want: o.id }); },
  pay(s, seat, mult = 1) { const c = seat.c; if (!c || c.st !== 'pay') return 0; const tip = Math.round(c.tip * mult); s.money += c.bill + tip; s.tips += tip; say(s, 'paid', { c, seat, v: c.bill, tip }); seat.c = null; s.spawn = Math.min(s.spawn, 1.2); return tip; },
  next(s) { // زيكا بيشتغل لوحده: ياخد الطلبات، يشيل الجاهز، ويوصّل
    const full = s.tray.length >= cap(s), out = s.tray.map(o => s.seats.find(x => x.c && x.c.id === o.id)).filter(Boolean), near = out.sort((a, b) => Math.hypot(a.x - s.w.x, a.y - s.w.y) - Math.hypot(b.x - s.w.x, b.y - s.w.y))[0], old = near && Math.min(...out.map(x => x.c.p / x.c.full)) < .35;
    s.jobs = s.jobs.filter(j => j.k === 'take'); if (near && (full || old || (!s.jobs.length && !s.bar.length))) s.jobs.unshift({ k: 'give', id: near.c.id }); else if (!s.jobs.length && s.bar.length && !full) s.jobs.push({ k: 'pick', id: -s.bar[0].id, want: s.bar[0].id });
  },
  calm(s, v) { s.seats.forEach(x => { if (x.c && x.c.p > 0) x.c.p = Math.max(x.c.full * .08, Math.min(x.c.full, x.c.p + x.c.full * v)); }); },
  power(s, k) { if (!s.charge) return false; s.charge--; if (k === 'fast') s.fast = 12; if (k === 'calm') Shift.calm(s, .45); if (k === 'big') s.big = 16; return true; },
  poured(s, id, q) { const o = s.bar.find(x => x.id === id); if (o) { o.q = q; if (q === 2) s.perfect++; } },
  event(s, k, ok) {
    if (k === 'ball' && !ok) s.seats.forEach(x => { if (x.c && x.c.st !== 'drink' && x.c.st !== 'walk') x.c.p -= x.c.full * .16; }); if (k === 'ball' && ok) s.money += 10;
    if (k === 'cat' && !ok) { const o = s.tray.pop(), c = o && s.seats.map(x => x.c).find(c => c && c.id === o.id); if (c) s.q.push({ id: c.id, item: c.item, items: c.items.slice(), star: c.star }); } if (k === 'drum') s.drum += ok; s.ev = null;
  },
  step(s, dt) {
    if (s.over) return; s.t += dt; s.fast = Math.max(0, s.fast - dt); s.big = Math.max(0, s.big - dt); const closing = s.t >= s.dur;
    s.spawn -= dt; if (!closing && s.spawn <= 0) { const free = s.seats.filter(x => !x.c); if (free.length) arrive(s, pick(s, free)); s.spawn = (s.cfg.gap || 4.6) * (.75 + s.rnd() * .5) * (s.t < 10 ? 1.25 : 1); }
    if (!s.ev && s.evs.length && s.t >= s.evs[0].at && !closing) { s.ev = { ...s.evs.shift() }; s.ev.left = { ball: 5.5, cat: 6 }[s.ev.k] || 99; say(s, 'event', { e: s.ev }); }
    if (s.ev && s.ev.left < 90) { s.ev.left -= dt; if (s.ev.left <= 0) { const k = s.ev.k; say(s, 'miss', { e: k }); Shift.event(s, k, false); } }
    const dark = s.ev && s.ev.k === 'dark' ? (s.up.lantern || s.cfg.torch ? 1.05 : 1.7) : 1;
    for (const x of s.seats) { const c = x.c; if (!c) continue; if (c.st === 'walk') { c.t -= dt; if (c.t <= 0) { c.tk = 0, c.st = 'want'; say(s, 'sat', { c }); } continue; } if (c.st === 'drink') { c.t -= dt; if (c.t <= 0) { if (c.more && s.t < s.dur - 4) { c.more--; c.items = one(s, s.cfg.menu, c.items.length); c.item = c.items[0]; c.star = false; c.tk = 0, c.st = 'want'; c.p = c.full; c.wait = 0; say(s, 'again', { c }); } else c.st = 'pay'; } continue; } if (c.st === 'pay') continue; c.wait += dt; c.p -= dt * dark;
      if (c.flip && c.st === 'ok' && c.wait > 4) { const i = s.q.findIndex(o => o.id === c.id); if (i >= 0) { const m = s.cfg.menu.filter(k => k !== c.item); c.item = c.items[0] = pick(s, m.length ? m : [c.item]); s.q[i].item = c.item; s.q[i].items = c.items.slice(); say(s, 'flip', { c }); } c.flip = false; }
      if (c.p <= 0) { const id = c.id, not = o => o.id !== id; s.q = s.q.filter(not); s.fire = s.fire.filter(not); s.bar = s.bar.filter(not); s.tray = s.tray.filter(not); s.jobs = s.jobs.filter(j => Math.abs(j.id) !== id); if (s.job && Math.abs(s.job.id) === id) s.job = null; s.combo = 0; if (c.had) { c.st = 'pay'; c.tip = 0; say(s, 'sulk', { c }); continue; } say(s, 'gone', { c, seat: x }); s.lost++; s.joyN++; if (c.vip) s.vipWait = 999; x.c = null; } }
    while (s.fire.length < slots(s) && s.q.length) { const o = s.q.shift(); const t = Math.max(...o.items.map(k => MENU[k].t)) * (1 + .2 * (o.items.length - 1)) * (1 - .13 * s.up.grind); s.fire.push({ ...o, l: t, T: t }); }
    for (const o of s.fire) o.l -= dt; for (const o of s.fire.filter(o => o.l <= 0)) { s.bar.push({ id: o.id, item: o.item, items: o.items, star: o.star, q: 1 }); say(s, 'ready', { o }); } s.fire = s.fire.filter(o => o.l > 0);
    s.w.go = false; if (s.auto && !s.job) Shift.next(s); if (!s.job && s.jobs.length) { s.job = s.jobs.shift(); s.path = null; }
    if (s.job) { const j = s.job, x = j.k === 'pick' ? null : s.seats.find(q => q.c && q.c.id === j.id); if (j.k !== 'pick' && !x) { s.job = null; return; }
      if (!s.path) { const [tx, ty] = x ? [x.x + side(x.x), x.y + FRONT] : stand(s); s.path = route(s, tx, ty); }
      let v = 190 * (1 + .16 * s.up.slip + (s.cfg.speed || 0) + .07 * (s.cfg.size || 0)) * (s.fast > 0 ? 1.7 : 1) * dt;
      while (v > 0 && s.path.length) { const [tx, ty] = s.path[0], dx = tx - s.w.x, dy = ty - s.w.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 2) s.w.dir = dx > 0 ? 1 : -1; if (d > v) { s.w.x += dx / d * v; s.w.y += dy / d * v; s.w.go = true; v = 0; } else { s.w.x = tx; s.w.y = ty; v -= d; s.path.shift(); } }
      if (!s.path.length) { s.job = null; s.path = null;
        if (j.k === 'take' && x.c.st === 'want') { x.c.st = 'ok'; x.c.p = Math.min(x.c.full, x.c.p + x.c.full * .22); s.q.push({ id: x.c.id, item: x.c.item, items: x.c.items.slice(), star: x.c.star }); say(s, 'took', { c: x.c }); }
        if (j.k === 'pick') { const i = s.bar.findIndex(o => o.id === j.want); if (i >= 0 && s.tray.length < cap(s)) { s.tray.push(s.bar.splice(i, 1)[0]); say(s, 'picked', {}); } if (s.auto) while (s.bar.length && s.tray.length < cap(s)) s.tray.push(s.bar.shift()); }
        if (j.k === 'give') { const i = s.tray.findIndex(o => o.id === j.id); if (i >= 0 && x.c.st === 'ok') served(s, x.c, s.tray.splice(i, 1)[0].q); } } }
    if (closing) { // آخر الليلة: اللي شرب بيحاسب لوحده، واللي لسه مستني بياخد فرصة قصيرة، والتقرير يطلع على طول
      s.seats.forEach(x => { if (x.c && x.c.st === 'pay' && s.t > s.dur + 1) Shift.pay(s, x); else if (x.c && x.c.st === 'walk') x.c = null; }); if (!s.seats.some(x => x.c)) Shift.end(s); else if (s.t > s.dur + 7) { s.seats.forEach(x => { if (!x.c) return; if (x.c.had) { x.c.st = 'pay'; Shift.pay(s, x); } else x.c = null; }); Shift.end(s); } }
  },
  goal: (s, g = s.cfg.goal) => ({ serve: () => [s.served, g.n, s.served >= g.n && s.lost <= (g.lost ?? 99)], money: () => [s.money, g.n, s.money >= g.n], perfect: () => [s.perfect, g.n, s.perfect >= g.n], vip: () => [s.vipWait === undefined ? 0 : Math.round(s.vipWait), g.n, s.vipWait !== undefined && s.vipWait <= g.n], lost: () => [s.lost, g.n, s.lost <= g.n && s.served > 5], drum: () => [s.drum, g.n, s.drum >= g.n], joy: () => [Math.round(100 * s.joy / Math.max(1, s.joyN)), g.n, 100 * s.joy / Math.max(1, s.joyN) >= g.n && s.served > 5] })[g.k](),
  end(s) { if (s.over) return; const joy = Math.round(100 * s.joy / Math.max(1, s.joyN)), ok = Shift.goal(s)[2]; s.over = { ok, joy, combo: s.best >= (s.cfg.combo || 8), happy: joy >= 80 }; s.over.stars = ok ? 1 + s.over.combo + s.over.happy : 0; say(s, 'over', {}); }
};
if (typeof module !== 'undefined') module.exports = Shift; else root.Shift = Shift;
})(this);
