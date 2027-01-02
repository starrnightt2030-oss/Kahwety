// عقل الشارع: بيراقب الوردية، ويختار الموقف المناسب في وقته، ويفتكر اللي عملته، ويظبط الصعوبة على مستواك
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)];
const M = cfg.mind = Object.assign({ sk: .5, c: 0, f: {}, seen: {} }, cfg.mind), X = VO.MIND; let S = null, A = null, n = 0, next = 0, cnt = 0, live = null, used = [], base = 0, gapT = 0, gapM = 1, day = null, turned = 0;
const day0 = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
/* ===== الشارع حسب اليوم الحقيقي: الخميس غير الأربع، وأول الشهر غير آخره ===== */
const MOOD = {
  thu: ['ic_lantern', 'النهارده الخميس', 'سهرة: زباين أكتر وبقشيش أعلى', c => { c.gap *= .88; c.tip = (c.tip || 1) * 1.2; }],
  fri: ['ic_calm', 'النهارده الجمعة', 'الناس رايقة وصبورة، والشلل أكبر', c => { c.pat = (c.pat || 1) * 1.12; c.pals = .8; }],
  pay: ['ic_coin', 'القبض نزل', 'الناس معاها فلوس: البقشيش أعلى 30%', c => { c.tip = (c.tip || 1) * 1.3; }],
  dry: ['ic_book', 'آخر الشهر', 'الدنيا ناشفة: بقشيش أقل، وناس هتطلب على النوتة', c => { c.tip = (c.tip || 1) * .8; c.again = Math.min(.9, (c.again || .35) + .15); }],
  sat: ['ic_bolt', 'أول الأسبوع', 'كله رايح شغله ومستعجل', c => { c.pat = (c.pat || 1) * .94; c.gap *= .95; }]
};
function mood(d = new Date()) { const w = d.getDay(), m = d.getDate(); return w === 4 ? 'thu' : w === 5 ? 'fri' : m >= 27 || m <= 4 ? 'pay' : m >= 17 ? 'dry' : w === 6 || w === 0 ? 'sat' : null; }
const on = k => M.f[k] && M.f[k] <= M.c; /* أثر ليلة فاتت، بيشتغل في اللي بعدها */
const news = i => { if (i < 2) return ''; const k = mood(), o = k ? [[MOOD[k][0], MOOD[k][1], MOOD[k][2]]] : []; if (on('fame')) o.push(['ic_star', 'الفيديو انتشر!', 'ناس جديدة جاية تشوف القهوة اللي في الفيديو']); return o.map(x => `<div class="nws tw"><img src="a/${x[0]}.png" alt=""><p><b>${x[1]}</b>${x[2]}</p></div>`).join(''); };
/* الصعوبة بتتعلّم منك: لو بتكسب بسهولة الشارع بيزحم، ولو متعثر بيهدى */
function tune(c, i) { if (i < 2) return; const k = mood(); if (k) MOOD[k][3](c); c.gap *= 1.1 - .24 * M.sk; c.pat = (c.pat || 1) * (1.09 - .16 * M.sk); if (on('fame')) c.gap *= .86; if (on('mad')) c.tip = (c.tip || 1) * .92; }
const learn = s => { const o = s.over, v = (o.ok ? .4 : 0) + Math.max(0, (o.joy - 60) / 40) * .35 + Math.min(1, s.best / 20) * .25; M.sk = Math.max(0, Math.min(1, M.sk * .7 + v * .3)); };
/* ===== المواقف ===== */
const sit = (...w) => w.flat().map(k => S.seats.find(x => x.c && (x.c.who === k || x.c.mates.includes(k)) && !['walk'].includes(x.c.st)) && k).find(Boolean), any = () => { const l = S.seats.filter(x => x.c && x.c.st !== 'walk'); return l.length ? rnd(l).c.who : null; }, full = () => S.seats.filter(x => x.c).length / S.seats.length, group = () => { const x = S.seats.find(x => x.c && x.c.mates.length && x.c.st !== 'walk'); return x && [x.c.who, x.c.mates[0]]; };
const sad = () => used.includes('aza');
const cash = v => { if (v < 0) { const a = Math.min(-v, S.money); S.m_petty -= a; if (v + a) cfg.m_petty = Math.max(0, cfg.money + v + a); } else S.m_prize += v; }, rep = v => { cfg.rep = Math.max(0, cfg.rep + v); }, calm = v => Shift.calm(S, v), rush = (m, t) => { gapM = m; gapT = t; }, tipOf = (w, v) => { const x = S.seats.find(x => x.c && x.c.who === w); if (x) { x.c.tip = Math.max(0, x.c.tip + v); if (v > 0) x.c.p = x.c.full; } else if (v > 0) cash(v); }, lv = () => Math.min(40, cfg.level || 0);
/* [المفتاح، الأيقونة، العنوان، مين يتكلم (أو مايظهرش)، الأهمية دلوقتي، الاختيارات [الزرار، اللي يحصل -> رقم الرد]] ، رقم الرد لو سبته */
const SIT = [
  ['note', 'ic_book', 'على النوتة', () => sit('n1'), () => (mood() === 'dry' ? 3 : 1.2) * (M.f.note ? 0 : 1), [['اكتبها يا زيكا، الناس لبعضها', w => { cash(-15); rep(3); M.f.note = { w, at: M.c + 2 + Math.floor(R() * 3), v: 20 + Math.round(R() * 40), ok: R() < .8 }; return 1; }], ['الدفع كاش النهارده', w => { rep(-1); tipOf(w, -8); return 2; }]], 3],
  ['who', 'ic_coin', 'مين هيدفع؟', () => sit('n3'), () => 1.6, [['اللي حلف الأول يدفع', w => { tipOf(w, 12); calm(.06); return 1; }], ['كل واحد يدفع نصيبه', w => { tipOf(w, 3); return 2; }], ['المرة دي على القهوة', w => { cash(-20); rep(5); calm(.12); return 3; }]], 4],
  ['chair', 'ic_cush', 'الكراسي محجوزة', () => full() > .6 && sit('n5'), () => 2.2, [['خمس دقايق وبعدها نقعّد غيرهم', () => { rush(.85, 12); return 1; }], ['مفيش حجز، الناس واقفة', () => { rep(1); rush(.7, 14); return 2; }], ['احجز براحتك', () => { calm(-.06); rep(-1); return 3; }]], 0],
  ['charge', 'ic_bolt', 'عندكم شاحن؟', () => sit('dither') || 'dither', () => 1, [['اتفضل، والمشترك عندنا كبير', w => { tipOf(w, 10); if (window.__law) __law.L.load = 1; return 1; }], ['الشاحن بـ 5 ج', w => { cash(5); tipOf(w, -3); return 2; }]], 3],
  ['wifi', 'ic_screen', 'باسورد الواي فاي', () => sit('n6') || 'n6', () => 1.1, [['اطلب مشروب وخد الباسورد', () => { cash(15 + lv()); return 1; }], ['الباسورد: اطلب_شاي_الأول', () => { calm(.1); rep(1); return 2; }], ['ببلاش لكل الناس', () => { rep(3); rush(.8, 16); return 3; }]], 0],
  ['bag', 'ic_gift', 'شنطة منسية', () => 'waiter', () => (M.f.bag ? 0 : 1.1), [['شيلها جوه لحد ما صاحبها يرجع', () => { M.f.bag = { at: M.c + 1 + Math.floor(R() * 2) }; return 1; }], ['نفتحها ونشوف مين صاحبها', () => { if (R() < .5) { cash(30); rep(2); return 2; } rep(-1); return 3; }], ['نسلّمها للظابط', () => { rep(3); return 4; }]], 0],
  ['micro', 'ic_street', 'ميكروباص قافل الباب', () => 'waiter', () => 1.5, [['كوباية شاي للسواق ويتحرك', () => { cash(-5); rush(.7, 14); return 1; }], ['نستغلها: شاي للركاب من الشباك', () => { cash(25 + lv() * 2); return 2; }], ['نزعّق له', () => { calm(-.08); return 3; }]], 3],
  ['remote', 'ic_screen', 'خناقة على الريموت', () => sit('regular'), () => 1.3, [['الماتش طبعًا', () => { calm(.05); tipOf('regular', -6); return 1; }], ['المسلسل للحاجة', () => { tipOf('regular', 18); calm(-.04); return 2; }], ['شوط ماتش وحلقة مسلسل', () => { calm(.08); rep(2); return 3; }]], 0],
  ['change', 'ic_coin', 'مفيش فكة!', () => sit('miser'), () => 1.2 + (S.money > 200 ? .8 : 0), [['هات فكة من الكشك، بعمولة', () => { cash(-6); calm(.05); return 1; }], ['الباقي لبان وكبريت', w => { cash(8); rep(-2); return 2; }], ['الباقي عندك المرة الجاية', () => { rep(1); return 3; }]], 0],
  ['bread', 'ic_shop', 'العيش السخن وصل', () => 'waiter', () => 1, [['خد 20 رغيف للزباين', () => { cash(-20); calm(.2); rep(2); return 1; }], ['رغيفين لينا إحنا', () => { cash(-2); return 2; }]], 0],
  ['exam', 'ic_book', 'عندي امتحان بكرة', () => 'n4', () => 1, [['هدوء يا جماعة! وليها شاي هدية', w => { cash(-10); rep(4); calm(.05); M.f.exam = { w, at: M.c + 2 }; return 1; }], ['القهوة للكيف، والمذاكرة للبيت', w => { tipOf(w, -5); return 2; }]], 0],
  ['tok', 'ic_star', 'بيصوّروا فيديو', () => 'dj', () => 1.2, [['صوّروا، وبيّنوا اليافطة!', () => { calm(-.04); if (R() < .65) M.f.fame = M.c + 1; return 1; }], ['من غير تصوير، الناس قاعدة براحتها', () => { rep(2); calm(.06); return 2; }]], 0],
  ['tuk', 'ic_speaker', 'توكتوك ومهرجان', () => 'waiter', () => (sad() ? 0 : 1.3), [['وطّي شوية يا نجم', () => { calm(.04); return 1; }], ['علّي! نعمل زيطة', () => { calm(R() < .5 ? .14 : -.1); rush(.75, 12); return 2; }]], 3],
  ['cousin', 'ic_head', 'أنا قريب الريس فوزي', () => 'x6', () => (n > 5 ? 1.1 : 0), [['أهلًا وسهلًا، والحساب زي ما هو', () => { rep(2); if (R() < .3 && window.__law) __law.L.debt.hay = (__law.L.debt.hay || 0) + 20; return 1; }], ['المشاريب علينا يا باشا', () => { cash(-25); return 2; }]], 0],
  ['cake', 'ic_gift', 'عيد ميلاد مفاجئ', () => 'n5', () => (sad() ? 0 : 1), [['طفّوا النور وغنّوا!', w => { calm(.18); tipOf(w, 20); return 1; }], ['شمعة على بسبوسة', w => { cash(-12); tipOf(w, 25); rep(2); return 2; }]], 0],
  ['sleep', 'ic_lantern', 'زبون نايم', () => sit('seller'), () => 1 + full(), [['غطّيه وسيبه ساعة', w => { rep(3); tipOf(w, 10); return 1; }], ['صحّيه براحة بفنجان قهوة', w => { cash(12); return 2; }], ['صوت الصينية يصحّيه', () => { calm(-.05); rush(.8, 10); return 3; }]], 0],
  ['rain', 'ic_street', 'الناس مستخبية من المطرة', () => 'waiter', () => ([10, 11, 0, 1, 2].includes(new Date().getMonth()) ? 1.4 : 0), [['ادخلوا كلكم، الشاي بنص التمن', () => { rush(.5, 16); rep(4); return 1; }], ['اللي يقعد يطلب', () => { cash(15); rep(-1); return 2; }]], 0],
  ['heat', 'ic_ceil', 'الحر ولّع', () => sit('n1'), () => ([4, 5, 6, 7, 8].includes(new Date().getMonth()) ? 1.6 : 0), [['مية ساقعة ببلاش للكل', () => { cash(-10); calm(.25); rep(3); return 1; }], ['المروحة على الآخر', () => { calm(.12); if (window.__law) __law.L.load = 1; return 2; }]], 0],
  ['broker', 'ic_shop', 'سمسار عايز يشتري القهوة', () => (n > 11 ? 'x6' : null), () => (M.f.broker > 2 ? 0 : 1.1), [['القهوة مش للبيع', () => { rep(3); M.f.broker = (M.f.broker || 0) + 1; return 1; }], ['نسمع العرض ونزوّد عليه', () => { M.f.broker = (M.f.broker || 0) + 1; cash(R() < .5 ? 40 : 0); return 2; }]], 0],
  ['baby', 'ic_gift', 'سبوع في العمارة', () => 'boss', () => (sad() ? 0 : 1), [['نبعت شربات للبيت', () => { cash(-20); rep(6); M.f.baby = { at: M.c + 1 }; return 1; }], ['نهنّيهم من الشباك', () => { rep(1); return 2; }]], 0],
  ['aza', 'ic_heart', 'عزا في الشارع', () => 'boss', () => (used.length && !S.seats.some(x => x.c && x.c.who === 'groom') && !['cake', 'joke', 'tuk', 'baby'].some(k => used.includes(k)) && !['eid', 'mawlid'].includes(S.cfg.season) && S.cfg.goal.k !== 'drum' ? .7 : 0), [['قهوة سادة لأهل البيت، ونوطّي الصوت', () => { cash(-25); rep(8); calm(.05); return 1; }], ['نوطّي الصوت بس', () => { rep(3); return 2; }]], 0],
  ['taste', 'ic_tea', 'الشاي ده مش زي امبارح', () => sit('regular'), () => 1.2, [['نعملك غيره حالًا', w => { cash(-8); tipOf(w, 16); return 1; }], ['ده نفس الشاي يا حاجة', w => { tipOf(w, -6); if (R() < .4) M.f.mad = M.c + 1; return 2; }], ['دوق كده، زوّدنا نعناع', w => { tipOf(w, 8); return 3; }]], 0],
  ['park', 'ic_street', 'ركنة قدام الباب', () => 'waiter', () => 1.1, [['نشوف له مكان على الناصية', () => { rep(2); cash(10); return 1; }], ['الركنة للزباين بس', () => { cash(15); return 2; }]], 3],
  ['joke', 'ic_mic', 'مين يقول نكتة؟', () => sit('n6'), () => (sad() ? 0 : Shift.goal(S)[2] ? 1.4 : .8), [['اللي يضحّك القهوة، شايه علينا', () => { cash(-10); calm(.2); return 1; }], ['بعد الشغل يا حبايبي', () => 2]], 0]
];
SIT.push(...__talk.sits(cash, rep, calm)); /* موقف خاص بكل محافظة */
/* الراجع من ليالي فاتت */
const BACK = {
  note: f => ({ h: f.ok ? 'رجّع اللي على النوتة' : 'النوتة لسه مفتوحة', w: f.w, t: X.note[f.ok ? 4 : 5], o: f.ok ? [['تسلم، كنت متأكد', () => { cash(f.v); rep(2); M.f.note = 0; return 6; }]] : [['ولا يهمك، على راحتك', () => { rep(3); M.f.note = 0; return 7; }], ['نقسّمها على مرتين', () => { cash(10); M.f.note = 0; return 8; }]], k: 'note', ic: 'ic_book' }),
  bag: () => ({ h: 'صاحب الشنطة رجع', w: 'x6', t: X.bag[5], o: [['اتفضلها زي ما هي', () => { cash(50 + lv() * 2); rep(4); M.f.bag = 0; return 6; }], ['أوصافها إيه الأول؟', () => { cash(35); rep(5); M.f.bag = 0; return 7; }]], k: 'bag', ic: 'ic_gift' }),
  exam: f => ({ h: 'النتيجة ظهرت', w: f.w, t: X.exam[3], o: [['مبروك! الشربات علينا', () => { cash(-10); rep(6); rush(.7, 14); M.f.exam = 0; return 4; }]], k: 'exam', ic: 'ic_book' }),
  baby: () => ({ h: 'أبو المولود جاي يشكرك', w: 'x8', t: X.baby[3], o: [['يتربى في عزكم', () => { cash(45); rep(2); M.f.baby = 0; return 4; }]], k: 'baby', ic: 'ic_gift' })
};
function begin(s, api, i) { S = s; A = api; n = i; cnt = 0; used = []; live = null; next = i < 2 ? 1e9 : 9 + R() * 5; base = s.gap0 = s.gap0 || s.cfg.gap; gapT = 0; gapM = 1; turned = 0; document.querySelectorAll('#mnB,.mnR').forEach(e => e.remove()); }
/* مين الأنسب دلوقتي: الجديد أهم من المتكرر، والمناسب للحظة أهم من العشوائي */
function choose() {
  { const q = window.__fate && __fate.owe(S, used); if (q) return q; }
  for (const k in BACK) { const f = M.f[k]; if (f && f.at !== undefined && f.at <= M.c && !used.includes('b' + k)) { used.push('b' + k); const b = BACK[k](f); return { ...b, back: 1 }; } }
  const l = []; for (const q of SIT) { if (used.includes(q[0])) continue; const w = q[3](); if (!w) continue; let v = q[4](); if (v <= 0) continue; const ago = M.c - (M.seen[q[0]] ?? -99); v *= ago < 3 ? .03 : ago < 7 ? .3 : 1; l.push([v * (.55 + R() * .9), q, w]); } if (!l.length) return null; l.sort((a, b) => b[0] - a[0]); const [, q, w] = l[0]; used.push(q[0]); M.seen[q[0]] = M.c; return { k: q[0], ic: q[1], h: q[2], w, t: __talk.v(w, X[q[0]][0]), o: q[5], miss: q[6] };
}
const NM = { waiter: 'زيكا', boss: 'المعلمة نعمة', coal: 'عم صابر', x2: 'زبون', x5: 'شاب', x6: 'راجل ببدلة', x8: 'شاب من الحتة' }, nm = w => NM[w] || (Shift.FOLK[w] || {}).n || 'زبون';
function show(p) { // الفقاعة فوق صاحب الموقف. الشغل ماشي، وانت اللي تختار تدخل ولا تسيبها
  live = p; p.left = 15; const b = document.createElement('button'); b.id = 'mnB'; b.className = 'nwB mnB'; b.innerHTML = `<img src="a/${p.ic}.png" alt=""><b>${p.h}</b><i></i>`; $('sg').append(b); p.b = b; if (p.k === 'rain') { const r = document.createElement('div'); r.className = 'mnR'; $('sg').append(r); setTimeout(() => r.remove(), 22000); } T.snd('bas'); window.__snd && __snd.say(p.w, p.t);
  b.onclick = () => { if (!S || S.over || T.shown() || A.busy() || $('cash').classList.contains('show')) return; b.remove(); live = null; const img = w => `a/t_${w}_a.png`; T.modal(`<h2>${p.h}</h2><div class="vis"><img src="${img(p.w)}" alt="${nm(p.w)}"><p>${p.t}</p></div>${p.o.map((o, i) => `<button class="btn ${i ? 'b' : ''}" data-o="${i}">${o[0]}</button>`).join('')}`); window.__snd && __snd.say(p.w, p.t, 1);
    const m0 = () => S.money + cfg.money, s = S; $('mbox').querySelectorAll('[data-o]').forEach(e => { e.onclick = () => { if (S !== s) return T.shut(); const a = m0(), r = cfg.rep, i = p.o[+e.dataset.o][1](p.w), d = Math.round(m0() - a), q = cfg.rep - r, say = p.r ? p.r[i] : X[p.k][i]; cnt++; window.__x && __x.hit('guest'); T.save(); T.snd(q >= 0 ? 'tile' : 'dice'); T.modal(`<h2>${p.h}</h2><div class="vis"><img src="${img(p.w).replace('_a', '_b')}" alt=""><p>${say}</p></div>${d || q ? `<p class="nt2" style="font-size:18px">${[d ? `${d > 0 ? '+' : ''}${d} ج` : '', q ? `سمعة ${q > 0 ? '+' : ''}${q}` : ''].filter(Boolean).join('، ')}</p>` : ''}<button class="btn" id="mA">كمّل الشغل</button>`); window.__snd && __snd.say(p.w, say, 1); $('mA').onclick = T.shut; }; }); };
}
function tick(dt, s) {
  if (!S || s !== S || n < 2) return; const load = S.q.length + S.bar.length + S.seats.filter(x => x.c && x.c.st === 'want').length, low = S.seats.some(x => x.c && x.c.p < x.c.full * .3 && !['drink', 'pay', 'walk'].includes(x.c.st));
  /* المخرج: لو الشغل نايم يزوّد الزباين، ولو غرقان يدّيك نفس */
  if (gapT > 0) { gapT -= dt; if (gapT <= 0) gapM = 1; } S.cfg.gap = base * gapM * (load <= 1 && full() < .5 ? .82 : low && load > 5 ? 1.25 : 1);
  if (!turned && S.t > S.dur * .5 && n > 6 && (n * 13 + day0()) % 3 === 0) { turned = 1; const q = (n + day0()) % 3; if (q === 0) { rush(.6, 14); A.float('أتوبيس رحلة وقف قدام القهوة!', 0, 320); } else if (q === 1) { calm(.15); A.float('نسمة هوا حلوة، الناس راقت', 0, 320); } else { S.cfg.tip = (S.cfg.tip || 1) * 1.3; A.float('ناس كريمة داخلة، البقشيش أعلى', 0, 320); } }
  if (S.shut) { if (live) { live.b.remove(); live = null; } return; }
  if (live) { const p = live, x = S.seats.find(x => x.c && (x.c.who === p.w || x.c.mates.includes(p.w))), v = x ? [x.x, x.y] : p.w === 'waiter' ? [S.w.x, S.w.y] : p.w === 'boss' ? [-360, 1330 + S.dz] : [0, 420], [a, b] = A.at(v[0], v[1], x ? 1.75 : 2.3); p.b.style.left = Math.max(4, Math.min($('sg').clientWidth - 92, a - 44)) + 'px'; p.b.style.top = Math.max(document.querySelector('#phn.show') ? 276 : 80, b - 74) + 'px'; p.left -= dt; p.b.lastChild.style.transform = `scaleX(${Math.max(0, p.left / 15)})`; if (p.left <= 0) { p.b.remove(); live = null; if (p.miss) { calm(-.04); if (p.k === 'note') window.__snd && __snd.say(p.w, X.note[3]); A.float('الموقف عدّى من غيرك', 0, 300); } } return; }
  next -= dt * (low && load > 5 ? .25 : load <= 2 ? 1.5 : 1); if (next > 0 || cnt + used.length > 5 || S.ev || S.t > S.dur - 14 || document.querySelector('.ask,.emg,#rce,#phn.show') || A.busy()) return; const p = choose(); next = 15 + R() * 8; if (p) show(p);
}
function end(s) { learn(s); ['fame', 'mad'].forEach(k => { if (on(k)) M.f[k] = 0; }); M.c++; live = null; document.querySelectorAll('#mnB,.mnR').forEach(e => e.remove()); }
window.__mind = { M, tune, news, begin, tick, end, mood, SIT, BACK, choose, show, get live() { return live; } };
}
