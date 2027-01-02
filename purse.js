// الفلوس بجد: كل دخل جانبي على قد مرحلة القهوة، والزباين بتبقى أذكى محافظة بعد محافظة، وباقة النت. من غير شاشات، عشان المحاكاة تقدر تجرّبه
(function (root) {
const node = typeof module !== 'undefined', C = node ? require('./econ.js') : root.Econ;
const five = v => Math.max(5, Math.round(v / 5) * 5), cfg = () => (root.__t ? root.__t.cfg : null), E0 = () => (cfg() && cfg().eco) || { stage: 0 }, lv0 = () => (cfg() && cfg().level) || 0;
/* x ليلة مكسب صافي في المرحلة دي. أي غرامة أو جايزة أو مكيدة تتحسب بيها، عشان الرقم يفضل له معنى طول اللعبة */
const u = (x = 1, n = lv0(), E = E0()) => five(x * .3 * (320 + 6.5 * Math.min(n, 60)) * C.base(E, n));
/* الهدايا الصغيرة: في الأول نصها تقريبًا، وبتكبر مع القهوة */
const gift = (v, n = lv0(), E = E0()) => five(v * (.3 + .2 * C.base(E, n)));
/* جايزة أول مرة تكسب الليلة */
const prize = n => (n === 11 ? 250 : n === 23 ? 400 : n < 12 ? 60 + n * 10 : Math.round((150 + (n - 12) * .9) / 5) * 5);
/* الرهان على التلات نجوم، والدور اللي على المشاريب */
const bet3 = (n, E = E0()) => five(u(.3, n, E)), stake = (n, E = E0()) => five(u(.1, n, E));
/* وقت الضيقة: اللي فلوسه قليلة على مرحلته، الليلة المتعادة بتتحسب له كاملة والضرايب بتخفّ، عشان يقدر يقوم تاني ومايدخلش في دوّامة */
const tight = (money, n = lv0(), E = E0()) => money < u(1.5, n, E), share = (money, n, E) => (tight(money, n, E) ? 1 : .8);
/* ===== الفروع: كل فرع بيكسب أقل من اللي قبله، لأنك مش قادر تتابعهم كلهم ===== */
const brIn = g => 50 + 14 * g, brCost = g => 2000 + 700 * g;
const branches = mg => Object.keys(mg || {}).filter(g => mg[g]).map(g => brIn(+g)).sort((a, b) => b - a).reduce((a, v, i) => a + v * Math.pow(.75, i), 0), brSum = mg => Math.round(branches(mg)), brAdd = (mg, g) => Math.round(branches({ ...mg, [g]: 1 }) - branches(mg));
/* ===== الزباين بتتعلم: الدرجة بتزيد مع الطريق ===== */
const TIER = [0, 12, 24, 48, 84, 132, 204], tier = n => TIER.reduce((a, x, i) => (n >= x ? i : a), 0);
const SMART = [
  ['الناس لسه على فطرتها', 'بيشربوا ويدفعوا من غير سؤال'],
  ['الزباين بدأت تسأل عن السعر', 'لو سعرك أعلى من السوق بيلاحظوا أسرع، وفيه اللي بيفاصل'],
  ['فيه زبون بيدفع ناقص ويسكت', 'بص على الفلوس كويس قبل ما تقول مع السلامة'],
  ['الناس بتقارن بينك وبين القهوة التانية', 'الديكور القديم بقى يبان، والزبون بيروح للأحلى'],
  ['الشباب مايقعدش من غير نت', 'باقة خلصانة في عز الزحمة يعني كراسي فاضية'],
  ['زباين واخدة على الغالي', 'عايزين خدمة وشكل على قد السعر، والفصال بقى فن'],
  ['زباين مدن كبيرة', 'مفيش حاجة بتعدّي عليهم: السعر والحساب والشكل والنت']
];
/* شكل القهوة اللي الناس مستنياه في الليلة دي. الحفظ القديم بيبدأ من شكله ويزيد بالراحة */
const wantSty = n => { if (n < 24) return 0; const S = C.STAGES; let i = C.stageAt(n); const a = S[i], b = S[i + 1]; const v = (b ? a.sty + (b.sty - a.sty) * (n - a.lv) / (b.lv - a.lv) : a.sty) * .55 * Math.min(1, (n - 24) / 24), top = S[Math.min(S.length - 1, (E0().stage || 0) + 1)].sty * .8, c = cfg(), s = c && c.cash && c.cash.s0; return Math.min(v, top, s ? s.v + 1.5 * Math.max(0, n - s.at) : v); };
const lag = (n, sty) => { const w = wantSty(n); return w ? Math.max(0, 1 - sty / w) : 0; };
/* بتتنادى من آخر Econ.tune: تحمّل السعر بيقل مع الذكاء، والقرارات المؤقتة بتشتغل من cfg.mod */
const mods = () => ((cfg() || {}).mod || []).filter(m => m && m.n > 0);
const tolAdj = (n, sty) => -.012 * tier(n) - .08 * lag(n, sty) + mods().reduce((a, m) => a + (+m.tol || 0), 0);
function tune(c, n, sty) {
  const l = lag(n, sty); c.tier = tier(n); c.lag = l; if (l) { c.gap *= 1 + .3 * l; c.tip = (c.tip || 1) * (1 - .35 * l); } for (const m of mods()) { if (+m.gap) c.gap *= +m.gap; if (+m.tip) c.tip = (c.tip || 1) * +m.tip; }
  const w = netOn(); if (n >= 24 && !w) { c.gap *= 1 + .02 * tier(n); } return c;
}
/* ===== حيل الحساب. بترجع null أو {k} ===== */
const ODD = n => { const t = tier(n); return n < 6 ? { note: 0, hag: 0, short: 0 } : { note: .035, hag: t ? .025 + .012 * t : 0, short: t > 1 ? .03 + .011 * (t - 1) : 0 }; };
function trick(n, who, bill, rnd = Math.random) {
  if (bill < 12 || ['guest', 'amthal', 'star', 'groom', 'dj'].includes(who)) return null; const o = ODD(n), m = who === 'miser' ? 1.8 : 1, x = rnd(); let a = o.hag * m;
  if (x < a) return { k: 'hag', off: Math.max(2, Math.round(bill * (.12 + rnd() * .1))) };
  if (x < (a += o.short * m)) return { k: 'short', pay: bill - Math.max(1, bill < 40 ? 1 + Math.floor(rnd() * 4) : 5 * (1 + Math.floor(rnd() * Math.max(1, bill * .03)))) };
  if (x < (a += o.short * 1.3)) return { k: 'even', pay: bill }; if (who !== 'miser' && x < a + o.note) return { k: 'note' }; return null;
}
/* ===== النت ===== */
const NP = n => (n >= 150 ? 2 : n >= 60 ? 1 : 0), GB = [[15, 45, 120], [40, 120, 300], [80, 240, 600]], DAYS = [5, 12, 18], PGB = [1.3, 1, .82], PN = ['باقة صغيرة', 'باقة وسط', 'باقة كبيرة'], ROUTER = (n = lv0(), E = E0()) => five(90 * C.base(E, n));
const px = (E = E0()) => C.STAGES[E.stage || 0].px, pkg = (i, n = lv0(), E = E0(), f = 1) => ({ i, n: PN[i], gb: GB[NP(n)][i], d: DAYS[i], v: five(GB[NP(n)][i] * 3.5 * px(E) * PGB[i] * f) });
/* سعر الكارت: رخيص بيجيب طلب أكتر واستهلاك أتقل */
const CARD = [['رخيص', .7, 1.4, 1.2], ['عادي', 1, 1, 1], ['غالي', 1.45, .6, .9]], cardPx = (i, E = E0()) => Math.max(3, Math.round(10 * px(E) * CARD[i][1]));
const YOUNG = { n4: 1, n5: 1, n6: 1.1, dither: .9, hurry: .8, dj: .8, seller: .35, regular: .2, n2: .3, n3: .2, n1: .12, miser: .08 };
const ask = (who, n, i = 1) => (n < 6 ? 0 : Math.min(.85, (YOUNG[who] || 0) * (.3 + Math.min(.35, n * .0035)) * CARD[i][2]));
/* بيعمل إيه على النت وبيسحب كام جيجا */
const USE = [['بيكلّم البيت فيديو', .8, 3], ['بيتفرّج على فيديوهات', 1.6, 4], ['بيلعب أونلاين مع أصحابه', 1.1, 3], ['بيذاكر على الموبايل', .5, 2], ['بيحمّل مسلسل كامل', 4, 1.2], ['بيتفرّج على ماتش بث مباشر', 2.6, 1.6]];
const use = (n, i = 1, rnd = Math.random) => { let x = rnd() * USE.reduce((a, q) => a + q[2], 0), k = 0; while ((x -= USE[k][2]) > 0 && k < USE.length - 1) k++; return { t: USE[k][0], gb: Math.round(16 * USE[k][1] * (1 + Math.min(1, n / 200)) * CARD[i][3] * (.7 + rnd() * .6)) / 10 }; };
const netOn = () => { const c = cfg(), w = c && c.wifi; return !!(w && w.on && w.gb > 0); };
const API = { u, tight, share, gift, prize, bet3, stake, brIn, brCost, brSum, brAdd, TIER, tier, SMART, wantSty, lag, tolAdj, tune, mods, ODD, trick, PN, pkg, ROUTER, CARD, cardPx, ask, use, YOUNG, netOn, five };
if (node) module.exports = API; root.__cash = API;
})(typeof window !== 'undefined' ? window : globalThis);
