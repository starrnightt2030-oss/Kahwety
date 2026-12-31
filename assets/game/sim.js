// محرك الوردية: زباين وطلبات وجرسون، من غير رسم. الصفر في نص القهوة بالعرض
(function (root) {
const MENU = { tea: { n: 'شاي', p: 10, t: 2.2 }, coffee: { n: 'قهوة', p: 15, t: 2.9 }, lemon: { n: 'ليمون', p: 20, t: 2.5 }, shisha: { n: 'شيشة', p: 30, t: 4.4 }, mint: { n: 'شاي بالنعناع', p: 15, t: 2.5 }, sahlab: { n: 'سحلب', p: 25, t: 3 },
  karkade: { n: 'كركديه', p: 25, t: 2.4 }, cinn: { n: 'قرفة بالحليب', p: 30, t: 2.8 }, sobia: { n: 'سوبيا', p: 30, t: 2.3 }, mango: { n: 'عصير مانجا', p: 35, t: 2.5 }, basbosa: { n: 'بسبوسة', p: 40, t: 1.8 }, omali: { n: 'أم علي', p: 50, t: 3.6 }, yansoon: { n: 'ينسون', p: 12, t: 2 }, helba: { n: 'حلبة', p: 16, t: 2.4 }, tamr: { n: 'تمر هندي', p: 20, t: 1.6 }, asab: { n: 'عصير قصب', p: 24, t: 2 }, gawafa: { n: 'جوافة بلبن', p: 29, t: 2.4 }, nescafe: { n: 'نسكافيه', p: 32, t: 2.4 }, farawla: { n: 'فراولة', p: 36, t: 2.5 }, capp: { n: 'كابتشينو', p: 42, t: 3 }, hotch: { n: 'هوت شوكليت', p: 48, t: 3 }, rozlaban: { n: 'رز بلبن', p: 54, t: 2.2 }, konafa: { n: 'كنافة', p: 64, t: 3.2 },
  greent: { n: 'شاي أخضر', p: 14, t: 2 }, kharoub: { n: 'خروب', p: 18, t: 1.6 }, erksous: { n: 'عرقسوس', p: 18, t: 1.6 }, mahwg: { n: 'قهوة محوّجة', p: 24, t: 3 }, batikh: { n: 'عصير بطيخ', p: 26, t: 2.2 }, portoqan: { n: 'عصير برتقال', p: 28, t: 2.2 }, zabado: { n: 'زبادي خلاط', p: 30, t: 2.4 }, moz: { n: 'موز بلبن', p: 34, t: 2.4 }, roman: { n: 'عصير رمان', p: 38, t: 2.4 }, mahal: { n: 'مهلبية', p: 40, t: 2 }, icecof: { n: 'آيس كوفي', p: 44, t: 2.4 }, zalabia: { n: 'لقمة القاضي', p: 46, t: 2.8 }, cocktail: { n: 'كوكتيل', p: 52, t: 2.8 }, fiteer: { n: 'فطير مشلتت', p: 70, t: 3.4 },
  hawawshi: { n: 'حواوشي', p: 45, t: 3.4 }, sogok: { n: 'سجق', p: 55, t: 3.6 }, kofta: { n: 'كفتة', p: 75, t: 4.2 }, kebda: { n: 'كبدة إسكندراني', p: 40, t: 3 }, shish: { n: 'شيش طاووق', p: 80, t: 4.4 }, farkha: { n: 'نص فرخة', p: 130, t: 5.4 }, kebab: { n: 'كباب', p: 110, t: 5 }, lebb: { n: 'لب', p: 10, t: 1.2 }, termes: { n: 'ترمس', p: 12, t: 1.3 }, feshar: { n: 'فشار', p: 18, t: 1.6 }, mokas: { n: 'مكسرات', p: 35, t: 1.4 }, icecream: { n: 'آيس كريم', p: 45, t: 1.8 }, torta: { n: 'تورتة', p: 60, t: 1.6 } };
const FOLK = { miser: { n: 'عم قرني', w: 1.1, tip: .3 }, hurry: { n: 'مدام شهيرة', w: .74, tip: 1.3 }, regular: { n: 'الحاجة زينات', w: 1.35, tip: 1 }, dither: { n: 'حسام', w: 1.15, tip: 1 }, guest: { n: 'بدرية الحلواني', w: 1, tip: 3 }, dj: { n: 'كاسيتا', w: 1, tip: 1.2 }, seller: { n: 'عم سمير', w: 1.1, tip: 1 }, groom: { n: 'العريس', w: 1.2, tip: 2 }, n1: { n: 'عم بيومي', w: 1.1, tip: 1 }, n2: { n: 'أم كريم', w: 1.05, tip: 1.1 }, n3: { n: 'عم رجب', w: 1.2, tip: .9 }, n4: { n: 'سلمى', w: .95, tip: 1.2 }, n5: { n: 'كريم', w: 1, tip: 1 }, n6: { n: 'ميدو', w: .9, tip: 1 }, amthal: { n: 'ست أمثال', w: 1.5, tip: 1.2 } };
/* الشلل: أصحاب، وراجل ومراته، وصاحبات. اللي في الأول هو اللي بيطلب */
const PALS = [['n5', 'n6'], ['n6', 'dither'], ['dither', 'x5'], ['n1', 'n3'], ['miser', 'x2'], ['n1', 'n2', 'w'], ['n3', 'x4', 'w'], ['n5', 'x1', 'w'], ['x6', 'hurry', 'w'], ['dither', 'x3', 'w'], ['n4', 'hurry'], ['regular', 'n2'], ['n4', 'x7'], ['n2', 'x1'], ['hurry', 'x7'], ['n4', 'x1', 'x3'], ['regular', 'x4', 'n2'], ['n5', 'n6', 'x5'], ['n1', 'x2', 'x6'], ['n3', 'miser', 'x2'], ['dither', 'x8', 'n6'], ['n5', 'n6', 'dither', 'x8'], ['n1', 'n3', 'x2', 'x6'], ['n4', 'hurry', 'x3', 'x7'], ['n1', 'n2', 'x8', 'x3', 'w']];
// القهوة: 100 وحدة = متر. الصفر في نص العرض، والباب عند y = 240، والنصبة شمال تحت، وركن الشيشة يمين
const MAXT = 8, ROWS = { 1: [[-150], 0], 2: [[-320, 40], 0], 3: [[-390, -75, 240], 0], 4: [[-430, -160, 110, 380], 140] };
function arrange(n) { const R = Math.ceil(n / 2), [zs, dz] = ROWS[R], out = []; zs.forEach((z, i) => { const l = n - i * 2; if (l > 1) out.push([-250, 900 + z], [250, 900 + z]); else out.push([i % 2 ? 250 : -250, 900 + z]); }); out.dz = dz; return out; }
const side = x => x > 0 ? -97 : 97, FRONT = 82;
/* الطريق: شبكة فيها أماكن الترابيزات والكراسي والنصبة، وأقصر طريق في الممرات، وبعدين الخط بيتنعّم */
const NG = 20, NX = 46, NY0 = 60;
function net(s) {
  const key = s.seats.map(t => t.x + ',' + t.y).join() + s.dz; if (s.nav && s.nav.key === key) return s.nav; const H = Math.ceil((1700 + s.dz - NY0) / NG), g = new Uint8Array(NX * H), box = (x, y, w, h, p) => { for (let j = 0; j < H; j++) for (let i = 0; i < NX; i++) if (Math.abs(-460 + (i + .5) * NG - x) < w + p && Math.abs(NY0 + (j + .5) * NG - y) < h + p) g[j * NX + i] = 1; };
  for (const t of s.seats) { box(t.x, t.y, 58, 58, 25); CHAIR.forEach(([a, b]) => box(t.x + a, t.y + b, 20, 20, 16)); } const d = s.dz; box(-285, 1460 + d, 80, 155, 24); box(375, 1510 + d, 50, 125, 24); box(230, 1420 + d, 32, 32, 24); box(-335, 240, 145, 14, 20); box(335, 240, 145, 14, 20); box(405, 325, 48, 55, 18); box(-420, 330, 20, 20, 12); box(-175, 180, 18, 18, 10); box(175, 180, 18, 18, 10); if (s.fount) box(0, 1655 + d, 66, 66, 18);
  const n = { key, g, H }; Object.defineProperty(s, 'nav', { value: n, enumerable: false, configurable: true, writable: true }); return n;
}
const nid = (n, x, y) => Math.max(0, Math.min(n.H - 1, Math.floor((y - NY0) / NG))) * NX + Math.max(0, Math.min(NX - 1, Math.floor((x + 460) / NG)));
function blocked(s, x, y) { const n = net(s); return !!n.g[nid(n, x, y)]; }
function walk(s, x0, y0, x1, y1) {
  const n = net(s), g = n.g, N = NX * n.H, X = i => -460 + (i % NX + .5) * NG, Y = i => NY0 + (Math.floor(i / NX) + .5) * NG, near = (x, y) => { const q = nid(n, x, y); if (!g[q]) return q; let b = q, m = 1e9; for (let i = 0; i < N; i++) if (!g[i]) { const d = (X(i) - x) ** 2 + (Y(i) - y) ** 2; if (d < m) { m = d; b = i; } } return b; }, see = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.ceil(d / 7); for (let i = 1; i < k; i++) if (g[nid(n, a[0] + (b[0] - a[0]) * i / k, a[1] + (b[1] - a[1]) * i / k)]) return false; return true; };
  const A = near(x0, y0), B = near(x1, y1), f = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), open = [A], h = i => { const a = Math.abs(i % NX - B % NX), b = Math.abs(Math.floor(i / NX) - Math.floor(B / NX)); return Math.max(a, b) + .414 * Math.min(a, b); }, shut = new Uint8Array(N); f[A] = 0;
  while (open.length) { let q = 0; for (let i = 1; i < open.length; i++) if (f[open[i]] + h(open[i]) < f[open[q]] + h(open[q])) q = i; const c = open[q]; open[q] = open[open.length - 1]; open.pop(); if (c === B) break; if (shut[c]) continue; shut[c] = 1; const cx = c % NX, cy = Math.floor(c / NX); for (let dy = -1; dy < 2; dy++) for (let dx = -1; dx < 2; dx++) { if (!dx && !dy) continue; const i = cx + dx, j = cy + dy; if (i < 0 || j < 0 || i >= NX || j >= n.H) continue; const m = j * NX + i; if (g[m] || shut[m] || (dx && dy && (g[cy * NX + i] || g[j * NX + cx]))) continue; const v = f[c] + (dx && dy ? 1.414 : 1); if (v < f[m]) { f[m] = v; from[m] = c; open.push(m); } } }
  const P = []; for (let i = B; i >= 0; i = from[i]) P.unshift([X(i), Y(i)]); if (!g[nid(n, x0, y0)]) P[0] = [x0, y0]; const out = [P[0]]; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !see(P[i], P[j])) j--; out.push(P[j]); i = j; } if (g[nid(n, x1, y1)]) out.push([x1, y1]); else out[out.length - 1] = [x1, y1]; const r = out.slice(1); return r.length ? r : [[x1, y1]];
}
const gate = (x, i) => [x.x + CHAIR[i][0] * 1.45, x.y + CHAIR[i][1] * 1.45];
/* مكان كل واحد حوالين الترابيزة: 0 شمال، 1 يمين، 2 وشه ليك، 3 ضهره ليك */
const CHAIR = [[-100, 0], [100, 0], [0, -100], [0, 100]], places = n => [[2], [0, 1], [0, 1, 2], [0, 1, 2, 3]][Math.min(4, n) - 1];
const stand = s => [-160, 1430 + s.dz], EL = ['n4', 'n5', 'n6', 'dj', 'dither'];
function make(cfg, up = {}, rnd = Math.random) {
  const nT = Math.max(2, Math.min(MAXT, (cfg.n || 3) + (up.table || 0) + (cfg.seats || 0))), AR = arrange(nT), s = { cfg, dz: AR.dz, up: Object.assign({ tray: 0, slip: 0, stove: 0, lantern: 0, table: 0, store: 0, grind: 0, ceil: 0, till: 0, cush: 0 }, up), auto: false, t: 0, dur: cfg.dur || 80, money: 0, tips: 0, served: 0, lost: 0, combo: 0, best: 0, perfect: 0, came: 0, joy: 0, joyN: 0, drum: 0, q: [], bar: [], fire: [], tray: [], job: null, jobs: [], w: { x: -160, y: 1430 + AR.dz, dir: 1, go: false }, hold: 0, face: null, path: [], spawn: .5, ev: null, evs: (cfg.evs || []).map(e => ({ ...e })).sort((a, b) => a.at - b.at), charge: 0, fast: 0, big: 0, log: [], id: 1, over: null, used: {}, rnd };
  s.seats = AR.map((p, i) => ({ i, x: p[0], y: p[1], c: null })); return s;
}
const say = (s, k, d) => s.log.push({ k, ...d }), pick = (s, a) => a[Math.floor(s.rnd() * a.length)];
const cap = s => 2 + s.up.tray + (s.big > 0 ? 3 : 0), slots = s => 1 + s.up.stove + (s.cfg.fire || 0);
/* طلبات الترابيزة: كل واحد بصنف، وشيشة واحدة بالكتير */
function one(s, menu, n) { const o = []; for (let i = 0; i < n; i++) { let k = pick(s, menu); for (let q = 0; q < 6 && k === 'shisha' && o.includes('shisha'); q++) k = pick(s, menu); o.push(k); } return o; }
function arrive(s, seat) {
  const used = s.seats.filter(x => x.c).flatMap(x => [x.c.who, ...x.c.mates]), c0 = s.cfg, vip = c0.vip && !s.used.vip && s.came >= (c0.vipAt ?? 3), sing = !vip && c0.sing && !s.used.sing && s.came >= 2, host = !vip && !sing && c0.host && !s.used.host && s.came >= 1, P = !vip && !host && !sing && s.rnd() < (c0.pals ?? .6) ? pick(s, PALS.filter(p => c0.folk.includes(p[0]) && !p.some(q => used.includes(q)))) : null, k = vip ? c0.vip : sing ? 'guest' : host ? c0.host : P ? P[0] : pick(s, c0.folk.filter(f => !used.includes(f))); if (!k) return; const mates = P ? P.slice(1).filter(q => q !== 'w') : [], drinks = one(s, c0.menu, mates.length + 1); if (vip) s.used.vip = 1; if (host) s.used.host = 1; if (sing) s.used.sing = 1;
  const full = 30.5 * FOLK[k].w * (c0.pat || 1), more = vip ? 0 : host ? 2 : s.rnd() < (c0.again ?? .35) ? (s.rnd() < .3 ? 2 : 1) : 0;
  if (vip && c0.vipItem) drinks[0] = c0.vipItem;
  const sh = drinks[0] === 'shisha';
  seat.c = { id: s.id++, who: k, mates, wife: !!(P && P.includes('w')), items: drinks, item: drinks[0], star: sh && !c0.mz ? false : vip ? !!c0.vipStar : s.rnd() < (c0.star || 0), st: 'walk', p: full, full, vip: !!vip, wait: 0, t: 3, more, had: 0, bill: 0, tip: 0, flip: k === 'dither' && s.rnd() < .7 }; s.came++; say(s, 'in', { c: seat.c, seat });
}
function served(s, c, q) {
  c.st = 'drink'; c.t = c.items.includes('shisha') ? 6 : 3.6; c.had += c.items.length; c.all = (c.all || []).concat(c.items); const r = c.p / c.full, P = c.items.reduce((q, k) => q + MENU[k].p, 0); s.served += c.items.length; s.sold = s.sold || {}; s.fed = s.fed || {}; c.items.forEach(k => { s.sold[k] = (s.sold[k] || 0) + 1; }); [c.who, ...c.mates].forEach(k => { s.fed[k] = (s.fed[k] || 0) + 1; }); s.combo++; s.best = Math.max(s.best, s.combo); s.joy += .25 + .75 * Math.min(1, r * 1.45); s.joyN++; if (c.vip) s.vipWait = c.wait;
  c.bill += (s.cfg.plus || 0) * c.items.length + P * (c.vip && s.cfg.double ? 2 : 1); c.tip += (r > .3 ? P * .35 * r : 0) * FOLK[c.who].tip * (s.cfg.tip || 1) * (EL.includes(c.who) ? s.cfg.tipY || 1 : 1) + Math.min(8, s.combo) * .3 + (q === 2 ? 6 : 0); if (s.combo % 5 === 0) { s.charge = Math.min(3, s.charge + 1); say(s, 'charge', {}); } say(s, 'served', { c, q });
}
const route = (s, tx, ty) => walk(s, s.w.x, s.w.y, tx, ty);
/* سمير: جرسون تاني بيشتغل لوحده. بياخد الطلبات الزيادة ويوصّل الجاهز */
function second(s, dt) {
  const w = s.w2, go = (x, y) => { w.path = walk(s, w.x, w.y, x, y); }; if (w.h > 0) { w.h -= dt; return; } if (w.path && w.path.length) { let v = (205 + 28 * w.lv) * dt; while (v > 0 && w.path.length) { const [tx, ty] = w.path[0], d = Math.hypot(tx - w.x, ty - w.y); if (d > v) { w.x += (tx - w.x) / d * v; w.y += (ty - w.y) / d * v; v = 0; } else { w.x = tx; w.y = ty; v -= d; w.path.shift(); } } if (w.path.length) return; w.h = .3; return; }
  if (w.st === 'bar') { w.st = ''; const o = s.bar.length ? s.bar.shift() : null; if (o) { w.o = o; const x = s.seats.find(x => x.c && x.c.id === o.id); if (x) { w.st = 'give'; go(x.x + side(x.x), x.y + FRONT); } else w.o = null; } return; }
  if (w.st === 'give') { w.st = ''; const x = s.seats.find(x => x.c && w.o && x.c.id === w.o.id); if (x && x.c.st === 'ok') served(s, x.c, w.o.q); w.o = null; return; }
  if (w.st === 'take') { w.st = ''; const x = s.seats.find(x => x.c && x.c.id === w.id); if (x && x.c.st === 'want') order(s, x.c); return; }
  if (s.jobs.filter(j => j.k === 'take').length > (s.job ? 0 : 1)) { const j = s.jobs.splice(s.jobs.map(j => j.k).lastIndexOf('take'), 1)[0], x = s.seats.find(x => x.c && x.c.id === j.id); if (x) { w.st = 'take'; w.id = j.id; go(x.x + side(x.x), x.y + FRONT); } return; }
  if (s.bar.length && s.auto) { w.st = 'bar'; const [x, y] = stand(s); go(x + 45, y - 70); return; } if (Math.hypot(w.x - 60, w.y - 1590 - s.dz) > 40) go(60, 1590 + s.dz);
}
const order = (s, c) => { c.st = 'ok'; c.p = Math.min(c.full, c.p + c.full * .22); s.q.push({ id: c.id, item: c.item, items: c.items.slice(), star: c.star }); say(s, 'took', { c }); };
const Shift = {
  served, MENU, FOLK, MAXT, CHAIR, FRONT, places, walk, gate, blocked, make, cap, stand, arrange, side,
  tap(s, seat) { // دوسة على ترابيزة. بترجع 'pay' لو الزبون عايز يحاسب
    const c = seat.c; if (!c || c.st === 'drink' || c.st === 'walk') return; if (c.st === 'pay') return 'pay'; const has = j => s.jobs.concat(s.job || []).some(x => x.k === j && x.id === c.id) || (j === 'take' && s.w2 && s.w2.st === 'take' && s.w2.id === c.id);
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
    if (s.over) return; if (!s.open && (s.t > 0 || s.seats.some(x => x.c && x.c.st !== 'walk'))) s.open = 1; if (s.open) s.t += dt; /* الوقت بيبدأ مع أول زبون يقعد */ s.fast = Math.max(0, s.fast - dt); s.big = Math.max(0, s.big - dt); const closing = s.t >= s.dur;
    s.spawn -= dt; if (!closing && s.spawn <= 0) { const free = s.seats.filter(x => !x.c); if (free.length) arrive(s, pick(s, free)); const f = s.t / s.dur, rush = s.cfg.rush !== 0 && ((f > .3 && f < .46) || (f > .7 && f < .84)); if (rush && !s.rushOn) say(s, 'rush', {}); s.rushOn = rush; s.spawn = (s.cfg.gap || 4.6) * (.75 + s.rnd() * .5) * (s.t < 6 ? .6 : !s.cfg.rush ? 1.1 : rush ? .62 : 1.3); }
    if (!s.ev && s.evs.length && s.t >= s.evs[0].at && !closing) { s.ev = { ...s.evs.shift() }; s.ev.left = { ball: 5.5, cat: 6 }[s.ev.k] || 99; say(s, 'event', { e: s.ev }); }
    if (s.ev && s.ev.left < 90) { s.ev.left -= dt; if (s.ev.left <= 0) { const k = s.ev.k; say(s, 'miss', { e: k }); Shift.event(s, k, false); } }
    const dark = s.ev && s.ev.k === 'dark' ? (s.up.lantern || s.cfg.torch ? 1.05 : 1.7) : s.slowT > 0 || (s.ev && s.ev.k === 'emg' && s.ev.v !== 'rain') ? 1.45 : 1;
    for (const x of s.seats) { const c = x.c; if (!c) continue; if (c.st === 'walk') { c.t -= dt; if (c.t <= 0) { c.tk = 0, c.st = 'want'; say(s, 'sat', { c }); } continue; } if (c.st === 'drink') { c.t -= dt; if (c.t <= 0) { if (c.more && s.t < s.dur - 4) { c.more--; c.items = one(s, s.cfg.menu, c.items.length); c.item = c.items[0]; c.star = !!s.cfg.mz; c.tk = 0, c.st = 'want'; c.p = c.full; c.wait = 0; say(s, 'again', { c }); } else c.st = 'pay'; } continue; } if (c.st === 'pay') continue; c.wait += dt; c.p -= dt * dark;
      if (c.flip && c.st === 'ok' && c.wait > 4) { const i = s.q.findIndex(o => o.id === c.id); if (i >= 0) { const m = s.cfg.menu.filter(k => k !== c.item); c.item = c.items[0] = pick(s, m.length ? m : [c.item]); s.q[i].item = c.item; s.q[i].items = c.items.slice(); say(s, 'flip', { c }); } c.flip = false; }
      if (c.p <= 0) { const id = c.id, not = o => o.id !== id; s.q = s.q.filter(not); s.fire = s.fire.filter(not); s.bar = s.bar.filter(not); s.tray = s.tray.filter(not); if (s.w2 && s.w2.o && s.w2.o.id === id) s.w2.o = null; s.jobs = s.jobs.filter(j => Math.abs(j.id) !== id); if (s.job && Math.abs(s.job.id) === id) s.job = null; s.combo = 0; if (c.had) { c.st = 'pay'; c.tip = 0; say(s, 'sulk', { c }); continue; } say(s, 'gone', { c, seat: x }); s.lost++; s.joyN++; if (c.vip) s.vipWait = 999; x.c = null; } }
    while (s.fire.length < slots(s) && s.q.length) { const o = s.q.shift(); const t = Math.max(...o.items.map(k => MENU[k].t)) * (1 + .2 * (o.items.length - 1)) * (1 - .13 * s.up.grind) * (s.cfg.prep || 1) * (o.items.includes('shisha') ? s.cfg.shz || 1 : 1); s.fire.push({ ...o, l: t, T: t }); }
    for (const o of s.fire) o.l -= dt; for (const o of s.fire.filter(o => o.l <= 0)) { if (o.dl) { say(s, 'dlv', { o }); continue; } s.bar.push({ id: o.id, item: o.item, items: o.items, star: o.star, q: 1 }); say(s, 'ready', { o }); } s.fire = s.fire.filter(o => o.l > 0);
    if (s.w2) second(s, dt);
    s.w.go = false; if (s.auto && !s.job) Shift.next(s); if (!s.job && s.jobs.length) { s.job = s.jobs.shift(); s.path = null; }
    if (s.job) { const j = s.job, x = j.k === 'pick' ? null : s.seats.find(q => q.c && q.c.id === j.id); if (j.k !== 'pick' && !x) { s.job = null; return; }
      if (!s.path) { const [tx, ty] = x ? [x.x + side(x.x), x.y + FRONT] : stand(s); s.path = route(s, tx, ty); }
      let v = 300 * (1 + .16 * s.up.slip + (s.cfg.speed || 0) + .03 * s.seats.length) * (s.fast > 0 ? 1.7 : 1) * dt;
      while (v > 0 && s.path.length) { const [tx, ty] = s.path[0], dx = tx - s.w.x, dy = ty - s.w.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 2) s.w.dir = dx > 0 ? 1 : -1; if (d > v) { s.w.x += dx / d * v; s.w.y += dy / d * v; s.w.go = true; v = 0; } else { s.w.x = tx; s.w.y = ty; v -= d; s.path.shift(); } }
      if (!s.path.length && !j.held) { j.held = 1; s.hold = j.k === 'pick' ? .16 : j.k === 'give' ? .34 : .22; s.face = x ? [x.x, x.y] : [-285, 1450 + s.dz]; }
      if (!s.path.length && s.hold > 0) s.hold -= dt; else if (!s.path.length) { s.job = null; s.path = null; s.face = null;
        if (j.k === 'take' && x.c.st === 'want') order(s, x.c);
        if (j.k === 'pick') { const i = s.bar.findIndex(o => o.id === j.want); if (i >= 0 && s.tray.length < cap(s)) { s.tray.push(s.bar.splice(i, 1)[0]); say(s, 'picked', {}); } if (s.auto) while (s.bar.length && s.tray.length < cap(s)) s.tray.push(s.bar.shift()); }
        if (j.k === 'give') { const i = s.tray.findIndex(o => o.id === j.id); if (i >= 0 && x.c.st === 'ok') served(s, x.c, s.tray.splice(i, 1)[0].q); } } }
    if (closing) { // آخر الليلة: اللي شرب بيحاسب لوحده، واللي لسه مستني بياخد فرصة قصيرة، والتقرير يطلع على طول
      const q = s.t - s.dur; if (!s.shut) { s.shut = 1; s.ev = null; s.job = null; s.jobs = []; const rdy = s.tray.concat(s.bar, s.w2 && s.w2.o ? [s.w2.o] : []); s.seats.forEach(x => { const c = x.c; if (!c) return; const o = c.st === 'ok' && rdy.find(o => o.id === c.id); if (o) served(s, c, o.q); if (c.had) c.st = 'pay'; else x.c = null; }); s.q = []; s.fire = []; s.bar = []; s.tray = []; if (s.w2) s.w2.o = null; say(s, 'close', {}); }
      s.seats.forEach((x, i) => { if (x.c && q > .25 + i * .13) Shift.pay(s, x); }); if (q > 1.5 || (q > .5 && !s.seats.some(x => x.c))) { s.seats.forEach(x => { if (x.c) Shift.pay(s, x); }); Shift.end(s); } }
  },
  goal: (s, g = s.cfg.goal) => ({ serve: () => [s.served, g.n, s.served >= g.n && s.lost <= (g.lost ?? 99)], money: () => [s.money, g.n, s.money >= g.n], perfect: () => [s.perfect, g.n, s.perfect >= g.n], vip: () => [s.vipWait === undefined ? 0 : Math.round(s.vipWait), g.n, s.vipWait !== undefined && s.vipWait <= g.n], lost: () => [s.lost, g.n, s.lost <= g.n && s.served > 5], drum: () => [s.drum, g.n, s.drum >= g.n], joy: () => [Math.round(100 * s.joy / Math.max(1, s.joyN)), g.n, 100 * s.joy / Math.max(1, s.joyN) >= g.n && s.served > 5] })[g.k](),
  end(s) { if (s.over) return; const joy = Math.round(100 * s.joy / Math.max(1, s.joyN)), ok = Shift.goal(s)[2]; s.over = { ok, joy, combo: s.best >= (s.cfg.combo || 8), happy: joy >= (s.cfg.joy || 80) }; s.over.stars = ok ? 1 + s.over.combo + s.over.happy : 0; say(s, 'over', {}); }
};
if (typeof module !== 'undefined') module.exports = Shift; else root.Shift = Shift;
})(this);
