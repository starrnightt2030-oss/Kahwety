// العدة المطلوبة لكل ليلة: كل محافظة أكبر من اللي قبلها، والعدة القديمة ماتلاحقش عليها. من غير شاشات، عشان المحاكاة تقدر تجرّبه
(function (root) {
const node = typeof module !== 'undefined';
/* لكل معدّة: الليلة اللي الدرجة 1، 2، 3.. بتبقى مطلوبة فيها. متحسوبة من tool/need_plan.js على قد دخل اللاعب */
const PLAN = {
  stove: [17, 41, 94, 170, 284], kan: [5, 20, 44, 77, 134, 224], grind: [14, 32, 50, 101, 178, 238], shi: [8, 29, 56, 106, 188, 254],
  tray: [5, 14, 29, 70, 122, 197, 269], slip: [5, 10, 26, 62, 128, 214], table: [22, 38, 65, 113, 206], ceil: [17, 34, 82, 146], cush: [22, 46, 89, 158]
};
/* [الاسم للاعب، الصورة، ليه مهمة، كام في الليلة بيأثر] */
const INFO = {
  stove: ['البوابير', 'ic_stove', 'الطلبات هتقف طابور قدام النار', 1.5], kan: ['الكنكة والبرّاد', 'ic_coffee', 'الشاي والقهوة هيتأخروا', 1], grind: ['المطحنة', 'ic_grind', 'كل الطلبات هتجهز ببطء', 1], shi: ['طقم الشيشة', 'ic_shisha', 'الشيشة هتعطّل النار', .8],
  tray: ['الصينية', 'ic_tray', 'زيكا هيروح وييجي كتير', 1], slip: ['رجل زيكا', 'ic_slip', 'زيكا مش هيلحق الترابيزات', 1], table: ['ترابيزة وكراسي', 'ic_table', 'الزباين هتلاقي القهوة مليانة وتمشي', 1], ceil: ['التهوية', 'ic_ceil', 'الحر هيزهّق الناس بسرعة', 1], cush: ['القعدة', 'ic_cush', 'الناس مش هترتاح في القعدة', 1]
}, KEYS = Object.keys(PLAN), FIRE = ['stove', 'kan', 'grind', 'shi'], LEGS = ['tray', 'slip'], CALM = ['ceil', 'cush'];
const raw = (k, n) => PLAN[k].filter(x => x <= n).length;
const cfg = () => (root.__t ? root.__t.cfg : null);
/* الحفظ القديم: المطلوب بيبدأ من عدتك إنت. اللي متأخر عن محافظته بيلحق درجة كل ليلتين، واللي سابقها بتتطلب منه درجة جديدة كل 5 ليالي */
const START = (c, lv) => { if (!c.nd) { c.nd = { at: lv, u: {} }; KEYS.forEach(k => { c.nd.u[k] = (c.up || {})[k] || 0; }); } return c.nd; };
/* عشان محدش يقف للأبد: بعد 3 خسارات في نفس الليلة (أو واحدة لو فلوسه قليلة)، كل خسارة زيادة بتشيل درجة من المطلوب فيها */
function req(n) {
  const o = base(n), c = cfg(), f = c && ((c.fl || {})[n] || 0) - (root.__cash && c.money < root.__cash.u(3, n) ? 1 : 3); if (!(f > 0)) return o; const u = c.up || {};
  for (let i = 0; i < f; i++) { const k = KEYS.filter(k => o[k] > (u[k] || 0)).sort((a, b) => (o[b] - (u[b] || 0)) - (o[a] - (u[a] || 0)))[0]; if (!k) break; o[k]--; } return o;
}
function base(n) {
  const c = cfg(), d = c && c.nd, o = {}; for (const k of KEYS) o[k] = raw(k, n); if (!d || !d.at) return o;
  if (n < d.at) { for (const k of KEYS) o[k] = Math.min(o[k], d.u[k] || 0); return o; }
  const now = [], next = [], E = root.Econ; for (const k of KEYS) { const h = d.u[k] || 0; PLAN[k].forEach((x, v) => { if (v >= h) (x <= n ? now : !E || E.late(k, v) < n ? next : []).push([x, k]); }); o[k] = Math.min(h, PLAN[k].length); }
  const s = (a, b) => a[0] - b[0], add = ([, k]) => { o[k]++; }, t = n - d.at, a = Math.ceil(t / 2); now.sort(s).slice(0, a).forEach(add); if (a >= now.length) next.sort(s).slice(0, Math.max(0, Math.floor(t / 5) - now.length)).forEach(add); return o;
}
/* الناقص: [{k, lv المطلوب، have اللي معاك، n كام درجة ناقصة}] والأهم الأول */
const lack = (n, up) => { const u = up || (cfg() || {}).up || {}, r = req(n); return KEYS.filter(k => (u[k] || 0) < r[k]).map(k => ({ k, lv: r[k], have: u[k] || 0, n: r[k] - (u[k] || 0), why: INFO[k][2] })).sort((a, b) => b.n * INFO[b.k][3] - a.n * INFO[a.k][3]); };
const ok = (n, up) => !lack(n, up).length, miss = (l, g, max = 99) => Math.min(max, l.filter(x => g.includes(x.k)).reduce((a, x) => a + x.n * INFO[x.k][3], 0));
/* حمل الليلة. اللي عدته على القد بيلاقيها صعبة بس تتكسب، واللي ناقصه بيحس بالنقص في مكانه بالظبط */
function tune(c, n, up, E) {
  if (n < 5) return c; const r = req(n), l = lack(n, up), m = Math.min(1, (n - 4) / 20);
  const K = { a: 1.78, b: 1.1, f: .34, c: .36, l: .2, x: 1.25 }, lam = (K.a + (K.b - K.a) * Math.min(1, n / 160)) * (n % 12 === 11 ? K.x : 1);
  const slots = 1 + r.stove, fast = (1 - .06 * r.kan) * (1 - .13 * Math.min(3, r.grind) - .05 * Math.max(0, r.grind - 3)), calm = 1 + (E ? E.eff(r.ceil, 3, .07, .04) : .07 * r.ceil);
  c.prep = (c.prep || 1) * (1 + (lam * (.55 + .45 * slots / 4) / fast - 1) * m) * (1 + K.f * miss(l, FIRE, 2)); c.shz = (c.shz || 1) / (1 - .05 * r.shi);
  c.pat = (c.pat || 1) / calm / (1 + K.c * miss(l, CALM, 1.5)) / (1 + .2 * miss(l, ['table'], 2)); c.speed = (c.speed || 0) - K.l * miss(l, LEGS, 3); return c;
}
/* أكتر عدد يمشي زعلان والليلة تفضل محسوبة */
const cap = n => (n < 5 ? 99 : n < 12 ? 5 : n < 36 ? 4 : 3);
/* ===== للشاشات ===== */
const gov = g => { const o = {}; for (let i = g * 12; i < g * 12 + 12; i++) { const r = req(i); for (const k of KEYS) o[k] = Math.max(o[k] || 0, r[k]); } return KEYS.filter(k => o[k]).map(k => ({ k, lv: o[k], why: INFO[k][2] })); };
const check = i => { const l = lack(i); return { ok: !l.length, lack: l, level: l.length ? (l.reduce((a, x) => a + x.n * INFO[x.k][3], 0) > 3 ? 2 : 1) : 0 }; };
const soon = (n, m = 6) => { const o = [], u = (cfg() || {}).up || {}, seen = {}; for (let i = n + 1; i <= n + m; i++) for (const x of lack(i)) if (!seen[x.k] && x.have >= req(n)[x.k]) { seen[x.k] = 1; o.push({ ...x, at: i }); } return o; };
const API = { PLAN, INFO, KEYS, raw, req, lack, ok, tune, cap, gov, check, soon, START };
if (node) module.exports = API; root.__need = API;
})(typeof window !== 'undefined' ? window : globalThis);
