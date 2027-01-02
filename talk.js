// كلام متنوع: كل محافظة بلهجتها وحكاياتها، وكل شخصية فاكرة قالت إيه وإمتى، فالجملة ماترجعش غير بعد ما غيرها يتقال وتعدّي ليالي.
// الكلام نفسه في tool/talk/*.txt وبيتبني في talkdata.js. لإضافة جمل: زوّدها هناك، مش هنا
{
const T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)], D = TALK, REC = new Set(TALKREC.split(' ').filter(Boolean));
const M = cfg.said = Object.assign({ n: 0, u: {} }, cfg.said); let g = 0, rev = null, A = null, S = null, next = 0, mine = new Set(); const GEN = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'], CUT = ['ask', 'ok', 'bad', 'again', 'wait', 'tip'];
/* رمز ثابت لكل جملة: بيتحسب من الشخصية والكلام، فترتيب الجمل ممكن يتغير والصوت يفضل مظبوط */
const id = (k, t) => { let h = 2166136261; for (const c of k + '|' + t) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h.toString(36); };
const HER = new Set(['boss', 'regular', 'hurry', 'guest', 'bride', 'n2', 'n4', 'x2', 'x4', 'x7', 'oil', 'veg', 'gam', 'awatef', 'samia', 'ummw', 'seha', 'amthal']); /* جملة بيقولها أي زبون: بتتسجل مرة بصوت راجل ومرة بصوت ست، باسم any_m و any_f */
const heard = (k, t) => !!(file(k, t) || (window.__snd && __snd.idx(k, t))); /* ليها تسجيل؟ */
const file = (k, t) => { const i = [VO.SAME[k] || k, HER.has(k) ? 'any_f' : 'any_m'].map(w => id(w, t)).find(x => REC.has(x)); return i ? `a/k_${i}.mp3` : ''; };
/* ===== الاختيار: اللي ماتقالش الأول، وبعده الأقدم. rest = أقل عدد ليالي قبل ما ترجع، ولو مفيش جملة ارتاحت بيسكت، إلا لو الكلام لازم (must) ===== */
/* الكلام صوت بس، فالجملة المتسجلة بتتقال الأول. TXT: كلام مكتوب في كروت */
const TXT = new Set(['quip', 'chat']);
function lru(k, l, rest = 0, must = 1) {
  if (!l.length) return ''; if (!cfg.sub && !TXT.has(k)) { const h = l.filter(t => heard(k, t)); if (h.length) l = h; } const age = t => { const u = M.u[id(k, t)]; return u === undefined ? 1e6 : M.n - u[0] + (M.q - u[1]) / 1e6; }, o = l.map(t => [age(t) + (age(t) === 1e6 ? R() : 0), t]).sort((a, b) => b[0] - a[0]);
  if (!must && o[0][0] < rest) return ''; const t = o[0][1]; M.q = (M.q || 0) + 1; M.u[id(k, t)] = [M.n, M.q]; return t;
}
const local = (k, e) => ((D.pack[D.map[g]] || {})[k] || {})[e] || [];
/* كل اللي الشخصية ممكن تقوله في الموقف ده هنا. أهل البلد بيتكلموا بلهجتها بس */
const pool = (k, e, base = []) => { const l = local(k, e), a = ((D.pack.all || {})[k] || {})[e] || []; return GEN.includes(k) && CUT.includes(e) && D.map[g] !== 'cairo' && l.length && (cfg.sub || l.some(t => heard(k, t))) ? l : [...new Set([...base, ...a, ...l])]; };
const pick = (k, e, base, rest = 4) => lru(k, pool(k, e, base || []), rest, (cfg.level || 0) < 2);
/* جملة ثابتة في الكود: بنعرف هي بتاعة أنهي موقف، ونرجّع واحدة من إخواتها */
function index() {
  rev = new Map(); const add = (k, e, t) => [].concat(t).forEach(x => x && rev.set(k + '|' + x, e)), W = VO.STAFF;
  for (const k in W) for (const e in W[k]) if (!['order', 'order2', 'day', 'intro', 'goal', 'grew'].includes(e)) add(k, e, W[k][e]); for (const i in W.waiter.order) add('waiter', 'o_' + i, [W.waiter.order[i], ...(W.waiter.order2[i] || [])]);
  for (const k in VO.MIND) { const w = VO.MINDW[k]; add(typeof w === 'function' ? w(0) : w, 'm_' + k, VO.MIND[k][0]); }
  for (const k in VO.FATE) if (/^d[A-Z]/.test(k)) add(VO.FATE[k][0], 'f_' + k, VO.FATE[k][1]);
}
const base = (k, e) => e.startsWith('f_') ? [VO.FATE[e.slice(2)][1]] : e.startsWith('m_') ? [VO.MIND[e.slice(2)][0], ...(D.mind[e.slice(2)] || [])] : e.startsWith('o_') ? [VO.STAFF.waiter.order[e.slice(2)], ...(VO.STAFF.waiter.order2[e.slice(2)] || [])] : [].concat(VO.STAFF[k][e]);
let cnt = {}; /* نفس الجملة ماتتقالش أكتر من مرتين في الليلة، حتى لو مفيش غيرها */
function v(k, t, must = 1) { if (!rev) index(); const e = rev.get(k + '|' + t); return e ? lru(k, pool(k, e, base(k, e)), 3, must || (cfg.level || 0) < 2) : t; }
const few = (k, t, must) => { const r = v(k, t, must), q = k + '|' + r; if (!r || (cfg.level || 0) < 2) return r; cnt[q] = (cnt[q] || 0) + 1; return cnt[q] > 2 ? '' : r; };
/* ===== حوارات الليالي: كل محافظة حكاياتها، بدل قالب واحد باسم مختلف ===== */
for (const q in D.sc) for (const i in D.sc[q]) { const n = NIGHTS[q * 12 + +i], s = D.sc[q][i]; if (!n) continue; if (s.t) n.t = s.t; n.l = +i ? s.l : [n.l[0], ...s.l]; }
NIGHTS.forEach((n, i) => { const q = Math.floor(i / 12), L = D.q[i % 12]; if (q < 2 || !L || !(q % 3)) return; const x = L[q % 3 - 1]; n.q = [x[0], [x[1], n.q[1][1]], [x[2], n.q[2][1]]]; }); Object.assign(NAMES, { n1: 'عم بيومي', n2: 'أم كريم', amthal: 'ست أمثال' });
const qg = (n, j) => { const q = Math.floor(n / 12) % 3, l = D.qg[n % 12]; return n >= 24 && q && l ? l[q - 1][j] : null; };
/* تعليق بعد كل زائر */
const quip = (k, i, old) => { const x = (D.quip[k] || [])[i]; if (!x || !old) return old; const t = lru('quip', [old[1], x[1]]); return t === x[1] ? x : old; };
/* ===== الدردشة: اتنين قاعدين أو واحد وزيكا بيتكلموا عن البلد، والوردية ماشية ===== */
const CREW = ['waiter', 'boss', 'coal'], seat = k => S.seats.find(x => x.c && (x.c.who === k || x.c.mates.includes(k)) && !['walk', 'pay'].includes(x.c.st)), here = k => CREW.includes(k) || !!seat(k), spot = k => { if (CREW.includes(k)) return { at: k, who: k }; const x = seat(k); return x && { x: x.x, y: x.y, who: k }; };
function begin(s, api, n) { g = Math.floor(n / 12); S = s; A = api; M.n++; cnt = {}; next = 12 + R() * 6; mine = new Set(); for (const k in M.u) if (M.n - M.u[k][0] > 60) delete M.u[k]; }
function chat() {
  const G = GOVS[g] || {}, l = (D.ban[g] || []).concat((G.hz || []).map(t => [['waiter', t]])).filter(b => !mine.has(b) && b.every(x => here(x[0]) && (cfg.sub || heard(x[0], x[1])))); if (!l.length) return false; const t = lru('chat', l.map(b => b[0][1]), 3, 0), b = l.find(b => b[0][1] === t); if (!b) return false; mine.add(b); const s = S; let at = 0;
  b.forEach(([k, x], i) => { setTimeout(() => { const p = S === s && !s.over && !T.paused && !T.shown() && spot(k); if (p) A.talk(p, x, 3000); }, at); at += Math.max(2600, x.length * 78); }); return true;
}
function tick(dt) { if (!S || S.over || S.shut) return; next -= dt; if (next > 0) return; next = A.busy() || S.ev || S.evn || document.querySelector('#mnB,.ask,.emg') || S.q.length > 4 || (window.__snd && __snd.talking) ? 3 : chat() ? 24 + R() * 10 : 6; }
/* الموقف الخاص بكل محافظة، بشكل مواقف mind.js */
const sits = (cash, rep, calm) => Object.entries(D.sit).map(([q, s]) => { const k = 'gov' + q; VO.MIND[k] = [s.t, s.o[0][2], s.o[1][2]]; return [k, s.ic, s.h, () => s.w, () => +q === g ? 2.6 : 0, s.o.map(([b, f], i) => [b, () => { if (f.c) cash(f.c); if (f.r) rep(f.r); if (f.k) calm(f.k); return i + 1; }])]; });
window.__talk = { id, file, heard, lru, pool, pick, v, few, qg, quip, begin, tick, chat, sits, no: a => lru('street', [...a, ...D.no]), D, M, REC, get g() { return g; }, set g(x) { g = x; } };
}
