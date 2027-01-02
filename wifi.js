// النت: راوتر وباقة بتخلص حسب الكروت اللي الزباين بتطلبها. اللي يخلص عنده النت في عز الزحمة بيخسر ناس
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, K = window.__cash, R = Math.random, f0 = v => Math.round(v).toLocaleString('en'), OPEN = 8;
const W = cfg.wifi = Object.assign({ on: 0, gb: 0, max: 0, d: 0, px: 1, auto: 0, avg: 0, sold: 0 }, cfg.wifi), lv = () => cfg.level || 0, g1 = v => (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10), nights = n => (n === 1 ? 'ليلة واحدة' : n === 2 ? 'ليلتين' : n < 11 ? `${n} ليالي` : `${n} ليلة`);
const left = () => (W.avg > .5 ? Math.max(1, Math.min(W.d, Math.floor(W.gb / W.avg))) : W.d), open = () => lv() >= OPEN || W.on;
let S = null, A = null, N = 0, used = 0, sold = 0, cash = 0, no = 0, box = null, say = 0; const el = new Map();
/* الدفع: من الخزنة الأول، ولو مش مكفّية من درج الليلة */
const can = v => cfg.money + (S ? S.money : 0) >= v; function take(v) { const a = Math.min(cfg.money, v); cfg.m_net -= a; if (v > a && S) S.m_net -= v - a; }
function buy(i, f = 1) { const p = K.pkg(i, lv(), undefined, f); if (!can(p.v)) return false; take(p.v); W.gb = Math.round((W.gb + p.gb) * 10) / 10; W.max = Math.max(p.gb, W.gb); W.d = Math.max(W.d, p.d); W.last = i; if (S) back(); T.save(); T.snd('win'); return true; }
/* ===== شاشة النت ===== */
const FAST = 1.2;
function panel(done) {
  const live = !!S, f = live ? FAST : 1, fin = () => { T.shut(); done ? done() : live || window.__play.lobby(1); }, again = () => panel(done), bar = Math.min(100, W.gb / Math.max(1, W.max) * 100);
  if (!W.on) { const v = K.ROUTER(); T.modal(`<h2>نت للقهوة</h2><div class="rays"><img src="a/ic_wifi.png" alt=""></div><p style="text-align:center">الشباب بقت تسأل: فيه نت هنا؟ ركّب راوتر، وبيع كروت بالساعة. كل كارت بيسحب من الباقة، ولما تخلص لازم تجدّد.</p><button class="btn" id="mA" ${can(v) ? '' : 'disabled'}>ركّب الراوتر، ${f0(v)} ج</button><button class="btn b" id="mB">مش دلوقتي</button>`); $('mA').onclick = () => { take(v); W.on = 1; W.gb = 5; W.max = 5; W.d = 3; T.save(); T.snd('win'); again(); }; $('mB').onclick = fin; return; }
  T.modal(`<h2>نت القهوة</h2><div class="wfG"><img src="a/ic_wifi.png" alt=""><div><b>${W.gb > 0 ? `فاضل ${g1(W.gb)} جيجا` : 'الباقة خلصت'}</b><i><u style="width:${bar}%" class="${bar < 25 ? 'lo' : ''}"></u></i><small>${W.gb > 0 ? `تنتهي بعد ${nights(W.d)}${W.avg > .5 ? `. بتسحب حوالي ${g1(W.avg)} جيجا في الليلة، يعني تكفّي ${nights(left())}` : ''}` : 'مفيش كروت هتتباع لحد ما تجدّد'}</small></div></div><h3>${live ? 'تجديد مستعجل، أغلى 20%' : 'جدّد الباقة'}</h3><div class="wfP">${[0, 1, 2].map(i => { const p = K.pkg(i, lv(), undefined, f); return `<button data-p="${i}" ${can(p.v) ? '' : 'disabled'}><b>${p.gb} جيجا</b><small>${p.n}، ${nights(p.d)}</small><em>${f0(p.v)} ج</em></button>`; }).join('')}</div>${live ? '' : `<h3>سعر الكارت</h3><div class="seg" id="wfC">${K.CARD.map((c, i) => `<button data-c="${i}" aria-pressed="${W.px === i}">${c[0]}، ${K.cardPx(i)} ج</button>`).join('')}</div><p class="nt2">${['الطلب أكتر والاستهلاك أتقل، والباقة تخلص بسرعة.', 'طلب معقول واستهلاك معقول.', 'الطلب أقل، بس كل كارت مكسبه أعلى.'][W.px]}</p><label class="swt"><input type="checkbox" id="wfA" ${W.auto ? 'checked' : ''}><b>جدّد لوحدك</b><span>أول ما تخلص يشتري آخر باقة، أغلى 10%.</span></label>`}<button class="btn b" id="mB">رجوع</button>`);
  $('mB').onclick = fin; $('mbox').querySelectorAll('[data-p]').forEach(b => { b.onclick = () => { if (buy(+b.dataset.p, f)) live ? fin() : again(); }; }); if ($('wfC')) $('wfC').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { W.px = +b.dataset.c; T.save(); T.snd('chk'); again(); } }; if ($('wfA')) $('wfA').onchange = e => { W.auto = e.target.checked ? 1 : 0; T.save(); T.snd('chk'); };
}
/* ===== جوه الوردية ===== */
const users = k => (S ? S.seats.filter(x => x.c && x.c.wf && x.c.wf.s === k) : []);
function start(s, n, api) { stop(); if (T.week) return; S = s; A = api; N = n; used = sold = cash = no = say = 0; if (!W.on) return; box = document.createElement('button'); box.className = 'wfH'; $('sg').append(box); box.onclick = ask; }
function stop() { el.forEach(e => e.remove()); el.clear(); if (box) box.remove(); box = null; S = null; }
function ask() { if (!S || S.over || A.busy() || T.shown()) return; A.hold(1); panel(() => A && A.hold(-1)); }
/* اشتغل تاني بعد التجديد */
function back() { users('off').forEach(x => { x.c.wf.s = 'on'; x.c.p = Math.min(x.c.full, x.c.p + x.c.full * .25); }); A && A.float('النت رجع!', 0, 330); }
function cut() { W.gb = 0; const l = users('on'); if (W.auto) { const v = K.pkg(W.last || 0, lv(), undefined, 1.1); if (can(v.v)) { buy(W.last || 0, 1.1); return; } } l.forEach(x => { x.c.wf.s = 'off'; x.c.wf.t = 12; x.c.p *= .75; }); T.snd('dice'); A.float(l.length ? 'الباقة خلصت والناس قاعدة! جدّد' : 'باقة النت خلصت! جدّد', 0, 330); l[0] && A.talk && A.talk(l[0], 'يا ريس! النت فصل وأنا في نص الماتش!', 2600); }
function sell(x) { const c = x.c; if (!c || !c.wf || c.wf.s !== 'ask') return; if (W.gb <= 0) return ask(); const v = K.cardPx(W.px); S.m_net += v; cash += v; sold++; c.wf.s = 'on'; c.p = Math.min(c.full, c.p + c.full * .2); if (R() < .35) c.more = (c.more || 0) + 1; T.snd('chk'); A.float(`كارت نت +${v}`, 0, 320); }
/* زعل: مالقاش نت، أو فصل عليه ومارجعش */
function mad(c) { const w = c.wf; w.s = 'no'; no++; c.tip *= .5; if (c.st !== 'pay' && c.st !== 'drink') c.p -= c.full * .3; else c.more = 0; }
function tick(dt, P3) {
  if (!S || T.week) return; if (S.over || S.shut) { el.forEach(e => e.remove()); el.clear(); if (box) box.hidden = true; return; } const live = new Set();
  for (const x of S.seats) { const c = x.c; if (!c || c.st === 'walk') continue;
    if (!c.wf) { const u = R() < K.ask(c.who, N, W.px) ? K.use(N, W.px) : null; c.wf = u ? { s: 'wait', t: 1.5 + R() * 5, gb: u.gb, r: u.gb / 13, w: u.t } : { s: 'x' }; }
    const w = c.wf; if (w.s === 'x' || w.s === 'no' || w.s === 'end') continue;
    if (w.s === 'wait') { w.t -= dt; if (w.t > 0 || c.st === 'pay') continue; if (!W.on) { w.s = 'x'; if (N >= 12 && say++ < 2) A.talk && A.talk(x, 'مفيش نت هنا؟ طيب.. المرة الجاية بقى.', 2400); continue; } w.s = 'ask'; w.t = 15; }
    if (w.s === 'ask' || w.s === 'off') { if (c.st === 'pay') { w.s = 'end'; continue; } w.t -= dt; if (w.t <= 0) { mad(c); continue; } live.add(x); }
    else if (w.s === 'on') { const g = Math.min(w.gb, w.r * dt, W.gb); w.gb -= g; W.gb -= g; used += g; if (w.gb <= .01) { w.s = 'end'; continue; } if (W.gb <= .001) { cut(); } live.add(x); } }
  el.forEach((e, x) => { if (!live.has(x)) { e.remove(); el.delete(x); } });
  live.forEach(x => { const w = x.c.wf; let e = el.get(x); if (!e) { e = document.createElement('button'); e.onclick = () => (x.c && x.c.wf && x.c.wf.s === 'ask' && W.gb > 0 ? sell(x) : x.c && x.c.wf && x.c.wf.s !== 'on' && ask()); $('sg').append(e); el.set(x, e); } const k = w.s + (W.gb > 0 ? 1 : 0); if (e._k !== k) { e._k = k; e.className = 'wfB ' + (w.s === 'on' ? 'on' : w.s === 'off' || W.gb <= 0 ? 'off' : ''); e.setAttribute('aria-label', w.s === 'ask' ? 'عايز كارت نت' : w.s === 'off' ? 'النت فصل عنده' : 'شغّال نت'); e.innerHTML = `<img src="a/ic_wifi.png" alt="">${w.s === 'ask' ? '<b>كارت</b>' : ''}`; } const [a, b] = P3(x.x, x.y, 1.05); e.style.left = a + 30 + 'px'; e.style.top = b - 16 + 'px'; });
  if (box) { const t = `<img src="a/ic_wifi.png" alt=""><span>${W.gb > 0 ? g1(W.gb) + ' جيجا' : 'جدّد'}</span>`, lo = W.gb <= 0 ? 'off' : W.gb < Math.max(3, W.max * .15) ? 'lo' : ''; if (box._h !== t) { box._h = t; box.innerHTML = t; } if (box._l !== lo) { box._l = lo; box.className = 'wfH ' + lo; } }
}
function settle() { const out = []; if (T.week) return out; if (W.on) { W.gb = Math.max(0, Math.round(W.gb * 10) / 10); W.avg = W.avg ? W.avg * .6 + used * .4 : used; W.sold += sold; if (sold) out.push([`${sold} كارت نت سحبوا ${g1(used)} جيجا`, '']); if (no) out.push([`${no} زعلوا من النت`, '']); if (W.d > 0 && --W.d <= 0) { if (W.auto && W.last !== undefined && can(K.pkg(W.last, lv(), undefined, 1.1).v)) buy(W.last, 1.1); else if (W.gb > 0) { out.push([`مدة باقة النت انتهت وضاع ${g1(W.gb)} جيجا`, '']); W.gb = 0; } } } stop(); return out; }
/* ===== القايمة وكارت الليلة ===== */
const alerts = () => (!open() ? [] : !W.on ? [{ ic: 'ic_wifi', t: 'الناس عايزة نت', d: `راوتر بـ ${f0(K.ROUTER())} ج`, f: () => panel() }] : W.gb <= 0 ? [{ ic: 'ic_wifi', t: 'النت خلص', d: 'جدّد الباقة', f: () => panel(), hot: 1 }] : [{ ic: 'ic_wifi', t: 'النت', d: left() < 2 ? `آخر ليلة، ${g1(W.gb)} جيجا` : `${g1(W.gb)} جيجا، حوالي ${nights(left())}`, f: () => panel(), hot: left() < 2 }]);
const news = i => (T.week || i < OPEN || !W.on ? '' : W.gb <= 0 || left() < 2 ? `<div class="nws"><img src="a/ic_wifi.png" alt=""><p><b>${W.gb <= 0 ? 'باقة النت خلصانة' : 'باقة النت على آخرها'}</b>${W.gb <= 0 ? 'الشباب هيسألوا على نت ومش هيلاقوا' : `فاضل ${g1(W.gb)} جيجا، وممكن تفصل في عز الزحمة`}</p><button class="btn wfN" data-wf="1">جدّد</button></div>` : '');
const wire = f => document.querySelectorAll('[data-wf]').forEach(b => { b.onclick = () => panel(f); });
window.__wifi = { W, panel, start, stop, tick, settle, alerts, news, wire, sell, get S() { return S; } };
}
