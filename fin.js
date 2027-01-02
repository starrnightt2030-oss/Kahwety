// ليلة ختام المحافظة: آخر ليلة من كل 12. سهرة كاملة: فقرات ومطربين وفرقة ونجم الليلة، والصورة التذكارية بعدها. امتحان المحافظة اللي بيفتح اللي بعدها
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, AC = window.__acts, five = v => Math.round(v / 5) * 5, f0 = v => Math.round(v).toLocaleString('en'), L2 = i => (LINES.pres2 || [])[i] || '', G = i => Math.floor(i / 12), is = i => i % 12 === 11 && !T.week;
cfg.fin = cfg.fin || {}; /* لكل محافظة {x: اللي اتدفع وبيفضل حتى لو خسرت، w: اتكسبت} */
const St = i => cfg.fin[G(i)] = cfg.fin[G(i)] || { x: {} }, by = k => window.SINGERS.find(s => s.k === k), U = () => window.__ev.U();
/* نجم الليلة والمطرب الأول والفقرة والفرقة بيتبدلوا من محافظة للتانية */
const HEAD = ['hakim', 'diab', 'shadia', 'mounir', 'warda', 'halim', 'bahaa', 'sherine', 'wadih', 'mayada', 'thoma'], FIRST = ['mottaleb', 'fathy', 'roshdy', 'ehab', 'aggag', 'fayza', 'helal', 'farid', 'mekawy', 'hany'], ACT = ['gor', 'leila', 'tahtib', 'sahr', 'tan', 'dj', 'dabke', 'nuba', 'mono'], TR = { 'بورسعيد': 'sems', 'السويس': 'sems', 'الإسماعيلية': 'sems', 'إسكندرية': 'alex', 'البحيرة': 'alex', 'كفر الشيخ': 'alex', 'دمياط': 'alex', 'مطروح': 'badw', 'شمال سينا': 'badw', 'جنوب سينا': 'badw', 'الوادي الجديد': 'badw', 'البحر الأحمر': 'badw' };
const nx = (L, i, no) => { for (let j = 0; j < L.length; j++) { const k = L[(i + j) % L.length]; if (!no.includes(k)) return k; } }, troupe = g => TR[GOVS[g].n.replace(/^محافظة /, '')] || ['saidi', 'alex', 'sems'][GOVS[g].sea ? 1 : g % 5 === 4 ? 2 : 0];
/* البنود المدفوعة: [الاسم، نسبة من سعر الليلة، صورة، وصف] */
const EX = { act2: ['فقرة زيادة', .16, 'ic_star', 'الناس تتبسط أكتر والليلة تطول'], sing2: ['مطرب تاني', .45, 'ic_mic', 'نجم كمان على المسرح'], tr2: ['فرقة تانية', .3, 'ic_tabla', 'رقص ومزيكا من محافظة تانية'], snd: ['مهندس صوت', .16, 'ic_speaker', 'الناس تندمج وتصبر أكتر'], post: ['أفيشات في المحافظة كلها', .12, 'ic_news', 'تذاكر أكتر لما تكسب'] };
function prog(i) {
  const g = G(i), x = St(i).x, a = ACT[g % ACT.length], t = troupe(g), h = g === GOVS.length - 1 ? 'thoma' : HEAD[g % HEAD.length], s = FIRST[g % FIRST.length], P = [['act', a, 2], ['sing', s, 4, 30], ['act', t, 3]];
  if (x.act2) P.push(['act', nx(ACT, g + 3, [a]), -1]); if (x.sing2) P.push(['sing', nx(FIRST, g + 4, [s, h]), 4, 30]); if (x.tr2) P.push(['act', nx(['saidi', 'alex', 'sems', 'badw'], g + 1, [t]), 3]); P.push(['sing', h, 5, 46]); return P;
}
const lenP = p => p[0] === 'sing' ? p[3] + 27 : AC.DEF[p[1]].len + 22, face = p => p[0] === 'sing' ? `a/ev_${by(p[1]).m.slice(3)}.webp` : AC.face(p[1]), name = p => p[0] === 'sing' ? by(p[1]).n : AC.DEF[p[1]].n, sub = (p, l) => p[0] !== 'sing' ? AC.DEF[p[1]].d : l ? 'نجم ليلة الختام' : by(p[1]).tag;
/* الوردية بتطول على قد البرنامج، والهدف بيتحسب على طولها، والخامات مابتخلصش بالدوبل */
function tune(c, i) {
  const d0 = c.dur || 96, P = prog(i), b = c.goal.k === 'serve' ? c.goal.n : 34; c.fin = 1; c.evn = 'show'; c.mz = 0; c.evs = (c.evs || []).filter(e => !['dark', 'drum', 'cat', 'ball'].includes(e.k)); c.dur = Math.round(24 + P.reduce((a, p) => a + lenP(p), 0)); const k = c.dur / d0; /* حد واحد للزعل: نفس حد الليالي العادية على قد طول السهرة */ const md = c.mad < 99 ? Math.ceil(c.mad * k) : Math.round(6 + (c.ease || 0)); if (c.mad < 99) c.mad = md; c.goal = { k: 'serve', n: Math.round(b * k * .7), lost: md }; c.use = Math.max(.34, 1 / k); c.gap *= 1.08; c.tip = (c.tip || 1) * 1.15; c.pat *= St(i).x.snd ? 1.14 : 1.06; return c;
}
const txt = c => `اخدم ${c.goal.n} طلب والسهرة شغالة، ومايمشيش أكتر من ${c.goal.lost} زباين`, goal = (i, c, t) => is(i) ? txt(tune({ ...c, evs: [] }, i)) : t;
const need = i => !is(i) ? [] : [...new Set(prog(i).flatMap(p => p[0] === 'sing' ? [by(p[1]).m] : AC.DEF[p[1]].crew.map(x => x[0])).concat('tk_oud', 'tk_violin', 'tk_tabla', 'tk_accordion', 'tk_riq', 'samia'))].filter(k => /^(oc|sd|ms|sg|tk|is|sm|bd|dk)_|samia/.test(k));
/* ===== كارت الليلة: البرنامج، والعدة كفاية ولا لأ، واللي تقدر تزوّده ===== */
const title = i => is(i) ? `ليلة ختام ${GOVS[G(i)].n}` : '';
function news(i) {
  if (!is(i)) return ''; const P = prog(i), s = St(i), u = U(), lost = (cfg.fl || {})[i];
  return `<div class="fnL">${P.map((p, j) => `<div class="${j === P.length - 1 ? 'hd1' : ''}"><img src="${face(p)}" alt=""><p><b>${name(p)}</b>${sub(p, j === P.length - 1)}</p></div>`).join('')}</div><p class="nt2">سهرة حوالي ${Math.round((24 + P.reduce((a, p) => a + lenP(p), 0)) / 60 * 2) / 2} دقايق، وبعدها صورة مع النجوم في ألبوم المحافظة.</p>${lost ? '<p class="nt2">كل اللي دفعته للسهرة لسه متجهز، مش هتدفعه تاني.</p>' : ''}<h3 style="font-size:24px;margin-top:8px">كبّر السهرة</h3>${Object.entries(EX).map(([k, q]) => { const v = five(u * q[1]); return `<div class="it"><span><img src="a/${q[2]}.png" alt=""></span><div><b>${q[0]}</b><p>${q[3]}</p></div><button class="btn" data-fx="${k}" ${s.x[k] || cfg.money < v ? 'disabled' : ''}>${s.x[k] ? 'جاهز' : f0(v) + ' ج'}</button></div>`; }).join('')}`;
}
function wire(i, f) { if (!is(i)) return; const b = $('mbox'); b.querySelectorAll('[data-fx]').forEach(e => { e.onclick = () => { const k = e.dataset.fx, v = five(U() * EX[k][1]), s = St(i); if (s.x[k] || cfg.money < v) return; cfg.m_party -= v; s.x[k] = 1; T.save(); T.snd('win'); const y = b.scrollTop; f(); b.scrollTop = y; }; }); }
/* ===== السهرة ===== */
let S = null, A = null, N = 0, F = null, E = null, wt = 0; const SP = () => Shift.spot(S);
function begin(s, api, i) {
  S = s; A = api; N = i; E = window.__ev.stage; const fresh = !S.fin; F = S.fin = S.fin && S.fin.P ? S.fin : { P: prog(i), i: 0, sc: [], nq: 0, w: 9 }; if (F.st !== 'done') { F.st = 'gap'; F.w = F.i ? 4 : 9; F.sp = 0; } E.decor(title(i), 'new'); E.dim(F.st === 'done' || fresh ? 0 : .6); const me = s;
  setTimeout(() => { if (S !== me) return; A.float(title(i) + '!', 0, 350); E.burst(40); crowd(); }, 1500); if (!F.i && F.st !== 'done') setTimeout(() => S === me && E.ann('مقدّم ليلة الختام', 0, 5600, 'pres2'), fresh && !(window.__fx && __fx.quick) ? 6600 : 2600); if (fresh && window.__fx) __fx.prep({ t: 'تجهيز مسرح الختام' });
}
/* الجمهور: قاعدين وواقفين على الجنبين */
function crowd() { const used = S.seats.flatMap(x => x.c ? [x.c.who, ...x.c.mates] : []), l = ['samia', 'x2', 'x3', 'x6', 'x7', 'x5', 'x4', 'x1', 'veg'].filter(k => !used.includes(k)).slice(0, [4, 7, 9][cfg.gfx ?? 1]), P = [[-428, 720], [428, 690], [-432, 860], [432, 830], [-430, 1000], [430, 970], [-432, 1130], [432, 1100], [-428, 580]]; window.__street.gig(l.map((k, i) => { const [x, y] = P[i]; return { k, x, y, ry: Math.atan2(-x, SP()[1] - y), sit: i < 6 && k !== 'samia', chair: i < 6 && k !== 'samia', wait: i * .9 }; })); }
function tick(dt) {
  if (!S || !F || S.over || S.shut) { if (AC.on) AC.end(); return; } if (F.st !== 'done' && S.t > S.dur - 2) S.dur += dt; AC.tick(dt); if (window.__fx && __fx.film) return;
  if (F.st === 'gap') {
    if ((F.w -= dt) > 0 || !__mix.free('fin')) return; const p = F.P[F.i]; if (!p) return close();
    if (!F.sp) { F.sp = 1; F.w = 3.4; E.dim(1); E.light(''); T.snd('bas'); const k = p[2] < 0 ? 1 : p[2]; if (p[0] === 'act') E.ann('مقدّم ليلة الختام', k, 3600, 'pres2'); else F.w = .1; return; }
    F.st = 'on'; F.sp = 0; const me = S, fin = (sc, nq) => { if (S !== me) return; F.sc.push(Math.max(0, Math.min(1, sc))); F.nq += nq || 0; F.i++; F.st = 'gap'; F.w = 2.6; E.light(''); E.burst(20); Shift.calm(S, .2); };
    if (p[0] === 'sing') E.seg(p[1], { max: p[3], pr: p[2], t: 'مقدّم ليلة الختام' }, fin); else { E.dim(1); if (AC.run(p[1], { S, A, at: SP(), stage: 1, calm: !AC.comic(F.P.map(p => p[1])), light: E.light, start: () => E.burst(24) }, fin) === false) fin(.5); }
  }
}
/* الختام: المقدم ينادي النجوم كلهم */
function close() { F.st = 'done'; E.ann('مقدّم ليلة الختام', 6, 5200, 'pres2'); E.burst(60); E.light('disco'); A.clap(8); window.__snd && __snd.fx('cheer', .9); window.__fx && __fx.party(60); const me = S; setTimeout(() => { if (S !== me) return; E.light(''); E.dim(0); A.float('السهرة خلصت، كمّل خدمة الناس', 0, 330); }, 7000); }
const score = () => F && F.sc.length ? F.sc.reduce((a, b) => a + b, 0) / F.sc.length : 0;
/* التذاكر أول مرة بس، والنقوط كل مرة */
function settle(o) {
  const out = []; if (!F) return out; const q = score(), s = St(N), tk = five(U() * (.9 + .8 * q + (s.x.post ? .32 : 0) + (F.P.length - 4) * .22)), nq = five(F.nq + U() * .1 * q); if (nq) { cfg.m_party += nq; out.push(['نقوط السهرة', nq]); }
  if (o.ok && !s.w) { s.w = 1; cfg.m_party += tk; out.push(['تذاكر ليلة الختام', tk]); window.__fate.because(title(N), () => { cfg.rep += 10 + Math.round(14 * q); }); } out.unshift([`${title(N)}: حماس الجمهور ${Math.round(q * 100)}%`, '']); return out;
}
function end() { if (AC.on) AC.end(); S = A = null; F = null; }
/* المسرح للمحرك */
let pho = 0; const view = () => { const c = AC.cur, out = c && c.D.out, a = c && !out && c.L && window.__street.gigOf(c.D.who); return { bpm: 104, gig: { kind: 'new', w: 5.6, x: SP()[0], y: SP()[1], h: .42, f: 1, dim: pho ? 0 : out ? .3 : F && F.st !== 'done' ? window.__ev.stage.dimV() : 0, on: !!pho || !!c && !out && c.st !== 'out' || !!F && F.st === 'gap' && F.sp === 1 }, fx: a ? [a.x, a.y] : null, face: pho || a && a.done ? { x: 0, z: (SP()[1] - 900) / 100 } : null }; };
const hint = () => { if (!S || !F || F.st === 'done') return S ? 'السهرة ولعت! كمّل خدمة الناس' : ''; if (AC.on) return AC.hint || ''; const p = F.P[F.i]; return p ? `اللي جاي: ${name(p)}` : ''; };
/* ===== الصورة التذكارية: كل النجوم وطاقم القهوة على المسرح ===== */
function after(s0, o, cb) {
  const C = window.E3 && E3.cur; if (!s0.cfg.fin || !o.ok || !C || !C.cine || window.__fx && __fx.quick) return cb(); const P = s0.fin && s0.fin.P || prog(N), g = G(N), St0 = window.__street, sg = $('sg'); S = s0; St0.wipe(1); C.side || C.flip(1); C.bare && C.bare(1); s0.w.x = -160; s0.w.y = 1430 + s0.dz; pho = 1;
  const sing = P.filter(p => p[0] === 'sing').map(p => by(p[1]).m).reverse(), acts = P.filter(p => p[0] === 'act').flatMap(p => { const D = AC.DEF[p[1]], l = D.crew.map(x => x[0]); return D.tr ? l.slice(0, 3) : D.out ? ['sd_mizmar'] : [D.who]; }), big = acts.includes('gor'), back = [...new Set(acts.filter(k => k !== 'gor'))], X = (n, w) => i => (i - (n - 1) / 2) * w;
  /* قدام: المعلمة والنجم في النص، وحواليهم المطربين وزيكا وعم صابر. ورا: الفقرات والفرقة */
  const fr = [sing[0], 'boss', ...sing.slice(1), 'waiter', 'coal'], ord = []; fr.forEach((k, i) => i % 2 ? ord.push(k) : ord.unshift(k)); const x1 = X(ord.length, 64), x2 = X(back.length, Math.min(66, 340 / back.length)), m = (x, y, ry = 0) => { const q = Shift.rel(s0, x, y, ry); return { x: q[0], y: q[1], ry: q[2] }; }, L = ord.map((k, i) => ({ k, ...m(x1(i), 30, -x1(i) / 900), now: 2, act: i % 3 === 1 ? 'pose' : 'smile' })).concat(back.map((k, i) => ({ k, ...m(x2(i) + (back.length % 2 === ord.length % 2 ? 32 : 0), -45, -x2(i) / 900), now: 2, act: 'smile' }))); if (big) L.push({ k: 'gor', ...m(0, -112), now: 2, act: 'pose' }); St0.gig(L);
  const V = [['الكل', [0, 5.0, 1.75, 1.12, 49, 0, -5]], ['النجم', [.06, 2.7, 1.5, 1.28, 36, x1(ord.indexOf(sing[0])), 30]], ['من الجنب', [-.5, 4.9, 1.7, 1.1, 49, 0, -5]], ['من فوق', [.28, 5.2, 3.2, 1.0, 46, 0, -15]]]; let v = 0, n = 0, busy = 1, dead = 0; /* المعاينة على الشاشة الطولية بتبعد شوية عشان اللي على الأطراف يبان، والصورة نفسها بكادرها */ const wide = () => v === 1 ? 1 : Math.max(1, Math.min(1.5, .84 / (sg.clientWidth / Math.max(1, sg.clientHeight)))), go = (m = wide(), cut = 0) => { const q = V[v][1], K = q.slice(0, 5); K[1] *= m; C.cn = null; C.cine({ keys: [[0, ...K], [3600, K[0] + .01, ...K.slice(1)]], s: 3600, in: n ? .7 : 1.4, out: .5, who: () => Shift.rel(s0, q[5], q[6]) }); if (cut) C.cn.T = 2; }; sg.classList.add('cin', 'pho');
  const d = document.createElement('div'); d.className = 'haP fnP'; d.innerHTML = '<button data-a="x">كمّل</button><button data-a="s" class="sh" aria-label="صوّر"></button><button data-a="v" aria-label="غيّر الزاوية">زاوية</button>'; $('app').append(d); const c3 = document.createElement('div'); c3.className = 'fnC'; $('app').append(c3); go();
  const shots = [], out = () => { if (dead) return; dead = 1; pho = 0; S = null; d.remove(); c3.remove(); sg.classList.remove('cin', 'pho'); if (C.cn) C.cut(); C.bare && C.bare(0); cb(); }, ttl = title(N), sub2 = `مع ${by(P[P.length - 1][1]).n}، ${new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const snap = () => { if (dead) return; go(1, 1); C.render(); const im = C.snap(1008, 1090); go(wide(), 1); if (!im) { busy = 0; return; } const cv = window.__album.frame(im, ttl, sub2), u = cv.toDataURL('image/jpeg', .86); n++; shots.push(u); window.__album.add({ g, k: 'fin', img: u, t: n > 1 ? `${ttl}، ${V[v][0]}` : ttl }); const f = document.createElement('i'); f.className = 'fnF'; $('app').append(f); setTimeout(() => f.remove(), 700); T.snd('win'); window.__fx && __fx.buzz('win'); window.__snd && __snd.fx('cheer', .5); const p = document.createElement('img'); p.src = u; p.alt = ttl; p.className = 'fnT'; d.querySelector('.fnT')?.remove(); d.append(p); p.onclick = e => { e.stopPropagation(); window.__album.big(u, ttl); }; setTimeout(() => { busy = 0; }, 500); };
  const count = (k = 3) => { if (dead) return; busy = 1; if (!k) { c3.textContent = ''; return snap(); } c3.innerHTML = `<b>${k}</b>`; T.snd('chk'); setTimeout(() => count(k - 1), 750); };
  setTimeout(() => { if (dead) return; window.__snd && __snd.say('pres2', L2(7), 1); c3.innerHTML = `<span>${L2(7)}</span>`; setTimeout(count, 2300); }, 1900);
  d.onclick = e => { const b = e.target.closest('[data-a]'); if (!b || dead) return; const a = b.dataset.a; if (a === 'x') { if (n) out(); else if (!busy) snap(); return; } if (busy) return; if (a === 'v') { v = (v + 1) % V.length; T.snd('chk'); b.textContent = V[v][0]; return go(); } count(2); };
}
/* دور الليلة مع منسّق الأصوات: وقت المطرب المسرح بيبقى بتاع الحفلة (ev) */
__mix.add('fin', 6, () => !!S && !!F && !S.over && F.st !== 'done' && !(F.st === 'on' && F.P[F.i] && F.P[F.i][0] === 'sing'));
window.__fin = { is, prog, tune, goal, need, title, news, wire, begin, tick, settle, end, view, hint, after, score, EX, get pho() { return pho; }, get on() { return !!F && F.st !== 'done'; }, get F() { return F; } };
}
