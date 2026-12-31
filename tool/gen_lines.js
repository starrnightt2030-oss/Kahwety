// بيجمّع كل كلام كل شخصية في assets/game/lines.js بترتيب ثابت. الجديد بيتضاف في الآخر عشان أرقام الملفات ماتتغيرش
const fs = require('fs'), G = __dirname + '/../assets/game/';
const { NIGHTS } = require(G + 'nights.js'), Q = require(G + 'quips.js'), VO = require(G + 'vo.js');
let old = {}; try { old = require(G + 'lines.js'); } catch (e) {}
const REC = fs.readdirSync(G + 'a').filter(f => /^v_\d\d-\d\.mp3$/.test(f)).map(f => f.slice(2, 6));
const out = {}, add = (k, t) => { if (!t) return; k = VO.SAME[k] || k; const l = out[k] = out[k] || (old[k] || []).slice(); if (!l.includes(t)) l.push(t); };
for (const k in VO.CUST) for (const g in VO.CUST[k]) VO.CUST[k][g].forEach(t => add(k, t));
for (const k in VO.STAFF) for (const g in VO.STAFF[k]) if (g !== 'order2') [].concat(typeof VO.STAFF[k][g] === 'object' && !Array.isArray(VO.STAFF[k][g]) ? Object.values(VO.STAFF[k][g]) : VO.STAFF[k][g]).forEach(t => add(k, t));
for (const k in VO.SELL) Object.values(VO.SELL[k]).forEach(t => add(k, t));
for (const k in VO.TALE) VO.TALE[k].forEach(t => add(k, t)); VO.ZAIM.fight.forEach(t => ['n1', 'n3', 'seller'].forEach(k => add(k, t))); VO.ZAIM.race.forEach(t => ['x8', 'samir', 'x5'].forEach(k => add(k, t))); VO.ZAIM.bet.forEach(t => ['x6', 'coal', 'miser'].forEach(k => add(k, t))); VO.ZAIM.emg.forEach(t => add('waiter', t));
for (const k in VO.LAW) Object.values(VO.LAW[k]).forEach(t => add(k, t));
Object.values(VO.STAFF.waiter.order2).flat().forEach(t => add('waiter', t));
NIGHTS.forEach((n, i) => n.l.forEach(([k, t], j) => { if (!REC.includes(String(i + 1).padStart(2, '0') + '-' + (j + 1))) add(k, t); }));
Q.night.forEach(r => r.forEach(([k, t]) => add(k, t))); Object.values(Q.visit).forEach(r => r.forEach(([k, t]) => add(k, t))); Object.values(Q.shop).forEach(t => add('waiter', t));
for (const k in VO.MIND) VO.MIND[k].forEach((t, i) => { const w = VO.MINDW[k]; add(typeof w === 'function' ? w(i) : w, t); });
const NEW0 = {}; for (const k in out) NEW0[k] = out[k].length; for (const k in VO.FATE) add(...VO.FATE[k]);
/* حوارات محافظات القوالب (من الجيزة): بتتبني من govs.js، وبتتضاف في الآخر */
const ctx = {}; ctx.window = ctx; require('vm').runInNewContext(['nights.js', 'govs.js'].map(f => fs.readFileSync(G + f, 'utf8')).join('\n;') + '\n;globalThis.ALLN = NIGHTS;', ctx); for (let i = NIGHTS.length; i < ctx.ALLN.length; i++) ctx.ALLN[i].l.forEach(([k, t]) => add(k, t));
/* ردود الشخصيات بعد قرار ليالي القاهرة، من story.js */
const qg = {}; require('vm').runInNewContext(fs.readFileSync(G + 'story.js', 'utf8').match(/const QG = (\[.*?\]);\r?\n/)[0] + ';globalThis.Q = QG;', qg); qg.Q.forEach(r => r.forEach(([k, t]) => add(k, t)));
fs.writeFileSync(G + 'lines.js', '// متولّد من tool/gen_lines.js. الملف: a/l_الشخصية_001.mp3 حسب ترتيب الجملة هنا\nconst LINES = ' + JSON.stringify(out, null, 1) + ";\nif (typeof module !== 'undefined') module.exports = LINES;\n");
let t = 0; for (const k in out) { t += out[k].length; console.log(k, out[k].length, out[k].join('').length); } console.log('all', t);
