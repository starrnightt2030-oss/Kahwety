// دماغ المنافس: لكل كام محافظة معلم بطبعه. بيدوّر على أضعف حاجة عندك، يحضّر مكيدة، تبان علامة، وبعدها تضرب أو تتقفش. ملف حساب بس من غير شاشة
(root => {
  const TERR = { sultan: [0, 2], rv_mersi: [1, 6, 9], rv_dalal: [3, 4, 5, 8], rv_ramy: [7, 10, 11, 12], rv_majed: [13, 15, 24], rv_oweis: [16, 17, 18, 19, 20], rv_salim: [14, 25, 26], rv_bakri: [21, 22, 23] };
  const ORD = Object.keys(TERR), home = g => ORD.find(k => TERR[k].includes(g)) || 'sultan', out3 = ['own', 'ally', 'foe'],
    /* لو معلم المحافظة وقع أو بقى حليفك، اللي بعده بيطمع في مكانه */
    who = (g, s) => { const k = home(g); if (!s || !s.r[k] || !out3.includes(s.r[k].st) || s.n < (s.r[k].at || 0) + 5) return k; const i = ORD.indexOf(k); for (let j = 0; j < 7; j++) { const q = ORD[(i + (j + g) % 7 + 1) % 8]; if (!s.r[q] || !out3.includes(s.r[q].st)) return q; } return k; },
     START = 5, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  /* طبع كل واحد: بيميل لأنهي مكايد، وبيغدر في الصلح قد إيه */
  const TEMP = {
    sultan: { w: { rumor: 2, poach: 1.6, price: 1.2, show: 1, sabot: 1.4, report: 1 }, lie: .2 },
    rv_mersi: { w: { choke: 2.4, price: 1.5, debt: 1.5, rumor: .8, fake: 1, copy: .8 }, lie: .35 },
    rv_dalal: { w: { poach: 2.4, rumor: 2, copy: 1.6, show: .8, rent: 1 }, lie: .3 },
    rv_ramy: { w: { review: 2.6, price: 1.2, copy: 1.4, fake: 1.4, show: 1, poach: .8 }, lie: .25 },
    rv_majed: { w: { show: 2.6, fake: 1.4, poach: 1.2, review: 1.4, price: .8 }, lie: .2 },
    rv_oweis: { w: { report: 2.4, rent: 2.2, debt: 1.2, rumor: 1, choke: .8 }, lie: .15 },
    rv_salim: { w: { price: 1.4, show: 1.4, choke: 1, rumor: .6, poach: .8 }, lie: 0 },
    rv_bakri: { w: { copy: 2.4, show: 1.5, rumor: 1, poach: 1, fake: 1 }, lie: .1 }
  };
  /* المكايد: غرامة أو خسارة مرة واحدة (بالليالي)، أو أثر كذا ليلة. ok = الاحتياط الصح */
  const PLOT = {
    rumor: { ok: 'open', no: ['guard', 'paper'], rep: -5, fx: { gap: 1.12, n: 3 } },
    poach: { ok: 'team', no: ['loyal', 'open'], fx: { speed: -.12, off: 1, n: 3 } },
    report: { ok: 'paper', no: ['team', 'stock'], c: ['fine', .5], rep: -4, fx: { gap: 1.05, n: 1 } },
    choke: { ok: 'stock', no: ['guard', 'loyal'], fx: { flat: -.22, cat: 'stock', n: 3 } },
    price: { ok: 'loyal', no: ['stock', 'open'], fx: { gap: 1.08, tol: -.05, n: 4 } },
    sabot: { ok: 'guard', no: ['paper', 'team'], c: ['repair', .7], fx: { speed: -.06, n: 1 }, hot: 5 },
    show: { ok: 'party', no: ['loyal', 'guard'], fx: { gap: 1.16, n: 2 } },
    copy: { ok: 'secret', no: ['loyal', 'party'], fx: { gap: 1.05, tip: .93, n: 4 } },
    rent: { ok: 'owner', no: ['paper', 'team'], c: ['rent', .6] },
    fake: { ok: 'depo', no: ['stock', 'open'], c: ['stock', .5], rep: -2 },
    review: { ok: 'folks', no: ['party', 'depo'], fx: { gap: 1.1, tip: .96, n: 3 } },
    debt: { ok: 'settle', no: ['owner', 'guard'], c: ['debt', .65] }
  };
  const GCOST = { open: .12, team: .2, paper: .14, stock: .16, loyal: .16, guard: .12, party: .22, secret: .08, owner: .14, depo: .05, folks: .1, settle: .18 };
  const fresh = () => ({ n: 0, r: {}, cur: null, cool: 2, fx: [], path: { asl: 0, tagr: 0, fah: 0 }, done: [], dg: 3, late: [], q: [], log: [], at: -1, sh: -1, hit: 0, dodge: 0 });
  const init = s => { const f = fresh(); for (const k in f) if (s[k] === undefined) s[k] = f[k]; return s; };
  const R = (s, k) => s.r[k] || (s.r[k] = { pow: 42, heat: 2, st: 'on', ev: 0, met: {}, mem: {}, mood: 'new', seen: {} });
  const foes = s => Object.values(s.r).filter(x => x.st === 'foe').length;
  /* ذكاء ينمو: أول محافظة هادي وواضح، وبعد كده أسرع وبيموّه */
  const iq = (s, g) => clamp(g / 12 + foes(s) * .1, 0, 1.4);
  /* الطريق اللي اخترته: 3 مستويات لكل طبع */
  const hurt = (s, g, r, v) => { r.pow = clamp(r.pow - v * (1.12 - iq(s, g) * .33), 0, 100); };
  const LV = v => v >= 30 ? 3 : v >= 14 ? 2 : v >= 5 ? 1 : 0, road = s => Object.fromEntries(Object.entries(s.path).map(([k, v]) => [k, LV(v)])), main = s => Object.keys(s.path).reduce((a, k) => s.path[k] > s.path[a] ? k : a, 'asl');
  const PERK = {
    asl: [{}, { tip: 1.04 }, { tip: 1.07, flat: -.02 }, { tip: 1.1, flat: -.04, gap: .97 }],
    tagr: [{}, { flat: .03 }, { flat: .07, tip: .98 }, { flat: .12, tip: .96 }],
    fah: [{}, { flat: .05 }, { flat: .1, gap: 1.02 }, { flat: .16, gap: 1.035 }]
  };
  const live = (s, g) => s.fx.filter(f => f.n > 0 && (!f.r || f.r === home(g) || f.r === who(g, s)) && (f.g === undefined || f.g === g));
  /* كل الآثار مجموعة في رقم واحد، وبسقف عشان محدش يقع في دوّامة */
  function sum(s, g) { const o = { gap: 1, tip: 1, tol: 0, speed: 0, pat: 1, cut: 0, flat: 0 }, rd = road(s), add = f => { o.gap *= f.gap || 1; o.tip *= f.tip || 1; o.pat *= f.pat || 1; o.tol += f.tol || 0; o.speed += f.speed || 0; o.cut += f.cut || 0; if (!f.cat) o.flat += f.flat || 0; }; live(s, g).forEach(add); add(PERK[main(s)][rd[main(s)]]); o.gap = clamp(o.gap, .9, 1.22); o.tip = clamp(o.tip, .84, 1.22); o.tol = clamp(o.tol, -.1, .08); o.speed = clamp(o.speed, -.2, .12); o.cut = clamp(o.cut, 0, .25); o.pat = clamp(o.pat, .85, 1.15); return o; }
  const addFx = (s, f) => { s.fx = s.fx.filter(x => x.k !== f.k); s.fx.push({ ...f }); };
  const note = (s, t) => { s.log.unshift({ n: s.n, t }); s.log.length = Math.min(24, s.log.length); };
  /* نقط ضعفك: f = {rep, mood, crew, stock, over, law, debt, cash, show} */
  const WEAK = { rumor: f => f.rep < 100 ? 1.6 : .9, poach: f => !f.crew ? 0 : f.mood < 55 ? 2.2 : 1, report: f => f.law ? 2.4 : .8, choke: f => f.stock < 35 ? 1.9 : 1, price: f => f.over > 0 ? 2 : 1, sabot: () => 1.2, show: f => f.show ? .3 : 1, copy: f => f.rep > 80 ? 1.4 : .8, rent: () => 1, fake: f => f.rep > 60 ? 1.2 : .7, review: f => f.rep > 50 ? 1.2 : .8, debt: f => f.debt ? 2 : f.cash < 2 ? 1.2 : .6 };
  function choose(s, k, g, f, rnd) {
    const r = R(s, k), w = TEMP[k].w, L = Object.keys(w).filter(p => (!PLOT[p].hot || r.heat >= PLOT[p].hot) && r.lastP !== p && (g > 0 || !['rent', 'fake', 'debt'].includes(p))).map(p => [p, w[p] * Math.pow(WEAK[p](f), .5 + iq(s, g)) * (r.mem[p] || 1)]).filter(x => x[1] > 0);
    let t = L.reduce((a, x) => a + x[1], 0) * rnd(); for (const [p, v] of L) if ((t -= v) <= 0) return p; return L[0][0];
  }
  const push = (s, x) => { s.q.push(x); };
  /* ليلة عدّت. c = {g, i, ok, stars, f, rnd, H}. H بيدفع ويقبض: pay(x, cat), get(x, cat), rep(v, why) */
  function turn(s, c) {
    const { g, i, ok, stars = 0, f, rnd, H } = c, k = who(g, s), r = R(s, k), out = [], base = i >= START; s.n++;
    /* أثر الليلة على الفلوس */
    const a = sum(s, g); live(s, g).forEach(x => { if (x.cat && x.flat) out.push([x.t, -H.pay(-x.flat, x.cat)]); }); if (a.flat > .005) { const v = H.get(a.flat, 'other'); v && out.push(['رزق طريقك وقراراتك', v]); } else if (a.flat < -.005) { const v = H.pay(-a.flat, 'petty'); v && out.push(['مصاريف قراراتك', -v]); } if (a.cut > 0) { const v = H.cut(a.cut); v && out.push(['نصيب الشريك', -v]); }
    s.fx.forEach(x => { if (x.n < 900) x.n--; }); s.fx = s.fx.filter(x => x.n > 0); s.late.forEach(l => l.n--);
    { const l = s.late.find(l => l.n <= 0); if (l) { s.late.splice(s.late.indexOf(l), 1); push(s, { t: 'late', d: l.d, o: l.o, y: rnd() < l.p }); } }
    if (!base) return out;
    if (s.at !== k) { s.at = k; s.cur = null; s.q = s.q.filter(q => !['sign', 'hit', 'block'].includes(q.t)); s.cool = g ? 2 : 1; }
    if (!r.met[g]) { r.met[g] = 1; if (Object.keys(r.met).length > 1) { r.pow = clamp(r.pow + 14, 30, 90); if (r.st === 'peace') r.st = 'on'; } else r.pow = clamp(40 + g * .8, 40, 62); s.vis = { k: 'come', g }; }
    r.pow = clamp(r.pow + (ok ? -1 * stars : 4) + 1.5, 0, 100); if (r.st === 'peace' && --r.pn <= 0) { if (rnd() < TEMP[k].lie) { r.st = 'on'; r.heat = 5; s.cool = 1; note(s, 'الهدنة اتكسرت'); s.vis = { k: 'lie' }; } else r.pn = 6; }
    if (r.st !== 'on') { if (!s.cur) dec(s, c); return out; }
    if (s.cur) { const q = s.cur; q.left--; if (q.left === 1) push(s, { t: 'sign' }); else if (q.left <= 0) { s.cur = null; r.lastP = q.k; s.cool = Math.max(1, Math.round(3 - iq(s, g) * 1.6 + rnd())); if (q.guard === PLOT[q.k].ok) { r.mem[q.k] = (r.mem[q.k] || 1) * .4; r.ev++; hurt(s, c.g, r, 11); s.dodge++; H.rep(4, 'كشفت مكيدة قبل ما تحصل'); push(s, { t: 'block', k: q.k }); note(s, 'قفشت مكيدة قبل ما تحصل'); } else hit(s, c, q, out); } }
    else if (r.pow <= 0) { r.st = 'gone'; push(s, { t: 'fall', r: k }); }
    else if (--s.cool <= 0 && !c.tight) { /* المزنوق مايتضربش وهو واقع */ const p = choose(s, k, g, f, rnd), L = Object.keys(TEMP[k].w).filter(x => x !== p), ally = Object.values(s.r).some(x => x.st === 'ally'); s.cur = { k: p, left: 2, c: Math.floor(rnd() * 3), fake: !ally && g >= 9 && rnd() < .28 ? L[Math.floor(rnd() * L.length)] : '', g: [PLOT[p].ok, ...PLOT[p].no].sort(() => rnd() - .5), sure: ally ? 1 : 0 }; }
    else dec(s, c); return out;
  }
  function hit(s, c, q, out) {
    const k = who(c.g, s), r = R(s, k), P = PLOT[q.k], m = clamp(.8 + r.pow / 200 + iq(s, c.g) * .3 + Math.min(.2, foes(s) * .1), .8, 1.6), x = { t: 'hit', k: q.k, v: 0 }; s.hit++;
    r.mem[q.k] = Math.min(2.5, (r.mem[q.k] || 1) * 1.5); r.pow = clamp(r.pow + 8, 0, 100); if (P.c) { x.v = c.H.pay(P.c[1] * m * (c.tight ? .5 : 1), P.c[0]); } const guarded = road(s).asl >= 2 && (q.k === 'rumor' || q.k === 'report'); if (P.rep) c.H.rep(guarded ? Math.ceil(P.rep / 2) : P.rep, 'مكيدة من المنافس'); if (P.fx) { const F = P.fx, e = { ...F, k: 'p_' + q.k, p: q.k, r: k }; if (F.gap) e.gap = 1 + (F.gap - 1) * m * (guarded ? .5 : 1); if (F.flat) e.flat = F.flat * m; e.t = c.H.name(q.k); addFx(s, e); } s.last = { k: q.k, v: x.v }; push(s, x); note(s, 'المنافس ضرب ضربته');
  }
  /* الردود بعد الضربة */
  function answer(s, c, a, x) {
    const k = who(c.g, s), r = R(s, k), e = s.fx.find(f => f.k === 'p_' + x.k), cut = n => { if (e) { e.n -= n; if (e.n <= 0) s.fx.splice(s.fx.indexOf(e), 1); } }; let v = 0;
    if (a === 'expose') { r.ev = Math.max(0, r.ev - 1); cut(99); hurt(s, c.g, r, 17); r.heat = clamp(r.heat + 1, 0, 10); c.H.rep(7, 'فضحت المنافس قدام الناس'); if (x.v) v = c.H.back(x.v * .5); r.mood = 'mad'; s.path.asl++; }
    if (a === 'revenge') { c.H.pay(.25, 'petty'); cut(1); hurt(s, c.g, r, 15); r.heat = clamp(r.heat + 2, 0, 10); s.path.fah++; r.mood = 'mad'; if (c.rnd() < .3) s.cool = 1; }
    if (a === 'talk') { cut(1); r.heat = clamp(r.heat - 3, 0, 10); r.pow = clamp(r.pow + 2, 0, 100); s.path.asl++; r.mood = 'soft'; }
    if (a === 'work') { r.mood = 'proud'; hurt(s, c.g, r, 3); }
    return v;
  }
  function blocked(s, c, a) { const r = R(s, who(c.g, s)); if (a === 'shame') { hurt(s, c.g, r, 9); r.heat = clamp(r.heat + 2, 0, 10); c.H.rep(4, 'المكيدة اتقفشت والحتة كلها عرفت'); r.mood = 'mad'; } if (a === 'quiet') { r.heat = clamp(r.heat - 3, 0, 10); s.path.asl++; r.mood = 'soft'; } if (a === 'sell') { r.ev = Math.max(0, r.ev - 1); r.heat = clamp(r.heat + 1, 0, 10); s.path.fah++; r.mood = 'mad'; return c.H.get(.7, 'prize'); } return 0; }
  const guard = (s, c, g) => { s.cur.guard = g; if (g) c.H.pay(GCOST[g], 'petty'); };
  /* قعدة صلح */
  const odds = (s, g) => { const r = R(s, who(g, s)); return clamp(.55 + road(s).asl * .12 - r.heat * .06 - (r.pow - 40) / 200, .08, .95); };
  function sulh(s, c) { const k = who(c.g, s), r = R(s, k); r.try = s.n + 3; c.H.pay(.4, 'petty'); if (c.rnd() > odds(s, c.g)) { r.heat = clamp(r.heat - 1, 0, 10); return false; } r.st = 'peace'; r.pn = road(s).asl >= 2 ? 14 : 8; r.heat = 0; r.at = s.n; s.cur = null; s.fx = s.fx.filter(f => !(f.r === k && f.p)); s.q = s.q.filter(q => !['sign', 'hit', 'block'].includes(q.t)); s.path.asl += 2; addFx(s, { k: 'pal_' + k, r: k, gap: .97, n: 999, t: 'pal' }); note(s, 'اتصالحتوا'); return true; }
  /* المنافس وقع: تشتري ولا تساعد ولا تقفلها في وشه */
  const FALL = { buy: [4, 'grow'], help: [1.5, 'petty'], kill: [0, ''] };
  function fall(s, c, a, k) { const r = R(s, k); r.at = s.n; if (a === 'buy') { c.H.pay(4, 'grow'); r.st = 'own'; addFx(s, { k: 'own_' + k, flat: .07, n: 999, t: 'own' }); s.path.tagr += 3; } if (a === 'help') { c.H.pay(1.5, 'petty'); r.st = 'ally'; r.heat = 0; r.pow = 20; addFx(s, { k: 'pal_' + k, r: k, gap: .96, tip: 1.02, n: 999, t: 'pal' }); s.path.asl += 4; c.H.rep(12, 'وقفت مع منافسك وقت وقعته'); } if (a === 'kill') { r.st = 'foe'; r.heat = 10; addFx(s, { k: 'win_' + k, r: k, gap: .94, n: 14, t: 'win' }); s.path.fah += 3; c.H.rep(-8, 'قفلت باب رزق منافسك'); } s.vis = null; note(s, a === 'buy' ? 'اشتريت قهوة المنافس' : a === 'help' ? 'وقفت مع المنافس لما وقع' : 'قفلت قهوة المنافس'); }
  /* القرارات: واحد كل كام ليلة، بتاع المحافظة الأول */
  let DEC = []; const setDec = l => { DEC = l; };
  function dec(s, c) { if (--s.dg > 0 || s.q.length) return; const l = DEC.filter(d => !s.done.includes(d.id) && (!d.g || d.g.includes(c.g)) && (!d.if || d.if(s, c.f))); if (!l.length) return; const own = l.filter(d => d.g), d = (own.length ? own : l)[Math.floor(c.rnd() * (own.length || l.length))]; s.done.push(d.id); s.dg = 3; push(s, { t: 'dec', d: d.id }); }
  /* أثر أي اختيار أو نتيجة */
  function apply(s, c, e, id, oi) { let v = 0; const k = who(c.g, s), r = R(s, k); if (e.c) v = e.c[1] < 0 ? -c.H.pay(-e.c[1], e.c[0]) : c.H.get(e.c[1], e.c[0]); if (e.rep) c.H.rep(e.rep, e.why || 'قرار أخدته'); for (const p of ['asl', 'tagr', 'fah']) if (e[p]) s.path[p] += e[p]; if (e.heat) r.heat = clamp(r.heat + e.heat, 0, 10); if (e.pow) r.pow = clamp(r.pow + e.pow, 1, 100); if (e.mood) c.H.mood(e.mood); if (e.fx) { const f = { k: id, ...e.fx }; if (f.here) { f.g = c.g; delete f.here; } addFx(s, f); } if (e.end) s.fx = s.fx.filter(f => f.k !== e.end); if (e.late) s.late.push({ n: e.late[0], p: e.late[1], d: id, o: oi }); return v; }
  const API = { TERR, TEMP, PLOT, GCOST, FALL, PERK, START, who, home, init, R, iq, foes, road, LV, main, live, sum, turn, answer, blocked, guard, odds, sulh, fall, apply, addFx, setDec, choose, note, clamp, get DEC() { return DEC; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.__rvc = API;
})(typeof window !== 'undefined' ? window : globalThis);
