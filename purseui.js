// شاشات الفلوس: حيل الزباين في الحساب (فصال، دفع ناقص، نوتة)، والنوتة نفسها، وكارت «الزباين بقت أذكى»
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, K = window.__cash, R = Math.random, f0 = v => Math.round(v).toLocaleString('en'), FK = () => Shift.FOLK, rnd = a => a[Math.floor(R() * a.length)];
const D = cfg.cash = Object.assign({ note: [], s0: null, seen: -1 }, cfg.cash);
/* الحفظ القديم: المطلوب في الشكل بيبدأ من شكل قهوته النهارده */
if (!D.s0) D.s0 = { at: cfg.level || 0, v: Econ.style(cfg.eco, cfg.dec) };
const because = (t, f) => (window.__fate ? __fate.because(t, f) : f()), she = k => ['regular', 'hurry', 'n2', 'n4'].includes(k);
/* ===== قدام الكاشير ===== */
const chips = v => K.split(v).map(n => K.face(n)).join('');
const SAY = { hag: ['كتير يا ريس! خلّيهم {} وأنا زبونك.', 'الحساب ده فيه {} وخلاص، اعمل بأصلك.', 'القهوة التانية أرخص.. هات بـ {}.'], short: ['اتفضل، الحساب أهو.', 'خد يا ريس، وخلّي الباقي عشانك!', 'حسابك مظبوط، سلام عليكم.'], note: ['النهارده مش معايا.. حطّهم في النوتة لحد القبض.', 'سجّلهم عليّا يا ريس، وأول الأسبوع أحاسبك.'] };
/* بترجّع true لو الزبون عمل حيلة والشاشة اتفتحت. o = { S, n, pay(x, mult), talk, next } */
function till(x, o) {
  const c = x.c, bill = c.bill; if (T.week || !bill) return false; if (c.trk === undefined) c.trk = K.trick(o.n, c.who, bill, R); const t = c.trk; if (!t) return false;
  const B = $('cash'), S = o.S, say = (s, ms) => (window.__snd && __snd.say(c.who, s)) | o.talk({ x: x.x, y: x.y, who: c.who }, s, ms), end = (m, s, v) => { B.classList.remove('show'); c.trk = null; const p = { x: x.x, y: x.y, who: c.who }; o.pay(x, m); s && o.talk(p, s, 2600); v && o.float(v, 0, 330); }, owe = D.note.filter(q => q.who === c.who).reduce((a, q) => a + q.v, 0);
  const q = t.q = t.q || rnd(SAY[t.k === 'even' ? 'short' : t.k]).replace('{}', f0(bill - (t.off || 0)) + ' ج'), BT = { hag: ['ماشي، عشان خاطرك', 'السعر ثابت'], note: ['ماشي، في النوتة', 'معلش، الدفع دلوقتي'], short: ['مظبوط، نوّرتنا', 'الحساب ناقص!'], even: ['مظبوط، نوّرتنا', 'الحساب ناقص!'] }[t.k];
  const cnt = {}; (c.all || c.items).forEach(k => { cnt[k] = (cnt[k] || 0) + 1; }); B.innerHTML = `<div class="cH"><img src="a/t_${window.__ev ? __ev.face(c.who) : c.who}_a.png" alt=""><div><h3>${FK()[c.who].n}</h3><p>${q}</p></div></div><div class="cR"><div class="cI">${Object.entries(cnt).map(([k, n]) => `<span><img src="a/ic_${k}.png" alt="${Shift.MENU[k].n}">${n > 1 ? `<b>×${n}</b>` : ''}</span>`).join('')}</div><div class="cT"><span>الحساب</span><b>${f0(bill)} ج</b></div></div>${t.pay ? `<div class="cqP"><small>اداك دول، عدّهم:</small><div>${chips(t.pay)}</div></div>` : t.k === 'note' ? `<p class="cqN">${owe ? `عليه في النوتة من قبل كده ${f0(owe)} ج.` : 'ممكن يرجّعهم بعد كام ليلة، وممكن يتأخر.'}</p>` : `<p class="cqN">هتنزّل له ${f0(t.off)} ج؟</p>`}<div class="cqB"><button class="btn" data-c="1">${BT[0]}</button><button class="btn b" data-c="0">${BT[1]}</button></div>`; B.classList.add('show'); B.classList.remove('bad');
  B.onclick = e => {
    const b = e.target.closest('[data-c]'); if (!b || !x.c) return; const yes = +b.dataset.c; T.snd('chk'); S.cash = S.cash || { lost: 0, got: 0 };
    if (t.k === 'hag') { if (yes) { c.bill -= t.off; c.tip = 0; S.cash.lost += t.off; Shift.calm(S, .05); return end(1, 'ربنا يكرمك يا ريس.'); } if (R() < (S.cfg.over > 0 ? .4 : .7)) { c.trk = null; c.tip *= .5; say('خلاص يا عم، اتفضل.'); B.classList.remove('show'); return o.next(x); } c.tip = 0; because('زبون اتضايق من السعر', () => { cfg.rep = Math.max(0, cfg.rep - 1); }); return end(1, 'ماشي.. بس مش جاي هنا تاني.', 'سمعة -1'); }
    if (t.k === 'short') { const d = bill - t.pay; if (yes) { c.bill = t.pay; c.tip = 0; S.cash.lost += d; S.wrong = (S.wrong || 0) + 1; T.snd('dice'); return end(1, '', `طلع ناقص ${f0(d)} ج!`); } c.tip = 0; S.cash.got += d; S.exact = (S.exact || 0) + 1; T.snd('win'); return end(1, 'آه معلش، ماخدتش بالي.', `عينك في وسط راسك! +${f0(d)}`); }
    if (t.k === 'even') { if (yes) { S.exact = (S.exact || 0) + 1; return end(1.25, 'تسلم إيدك.'); } c.tip = 0; because('شكّيت في حساب مظبوط', () => { cfg.rep = Math.max(0, cfg.rep - 2); }); T.snd('dice'); return end(1, 'عدّهم تاني يا ريس! أنا باكل حق حد؟', 'الحساب كان مظبوط، سمعة -2'); }
    if (yes) { D.note.push({ who: c.who, v: bill, d: 2 + Math.floor(R() * 4), t: 0 }); c.bill = 0; c.tip = 0; because(`حطّيت حساب ${FK()[c.who].n} في النوتة`, () => { cfg.rep += 1; }); return end(1, 'كتّر خيرك، دين في رقبتي.', 'اتكتب في النوتة'); }
    c.tip = 0; if (R() < .35) { because('رفضت النوتة', () => { cfg.rep = Math.max(0, cfg.rep - 1); }); return end(1, 'ماشي يا عم.. الدنيا بقت كده.', 'سمعة -1'); } return end(1, 'طيب، لقيت معايا أهو.');
  }; return true;
}
/* ===== النوتة ===== */
const sum = () => D.note.reduce((a, q) => a + q.v, 0);
function settle() {
  const out = []; for (const q of D.note.slice()) { if (--q.d > 0) continue; const n = FK()[q.who].n, f = she(q.who), gone = () => D.note.splice(D.note.indexOf(q), 1); if (R() < .7) { gone(); cfg.m_note += q.v; out.push([`${n} ${f ? 'دفعت' : 'دفع'} اللي في النوتة`, q.v]); } else if (q.t < 2) { q.t++; q.d = 3; } else { gone(); out.push([`${n} ${f ? 'غيّرت' : 'غيّر'} القهوة وساب ${f0(q.v)} ج في النوتة`, '']); } }
  if (cfg.mod) cfg.mod = cfg.mod.filter(m => m && m.n > 0).map(m => (m.n >= 900 ? m : { ...m, n: m.n - 1 })).filter(m => m.n > 0); return out;
}
function book() {
  const t = (cfg.eco || {}).t, L = D.note; T.modal(`<h2>النوتة</h2><p class="nt2">${L.length ? `ليك ${f0(sum())} ج عند الناس. التذكير مرة في الليلة، وفيه اللي بيزعل.` : 'مفيش حد عليه حاجة.'}</p>${L.map((q, i) => `<div class="ldR bl"><span><img src="a/t_${q.who}_a.png" alt="">${FK()[q.who].n}<small>${q.t ? 'اتأخر عن معاده' : 'لسه معاده ماجاش'}</small></span><b>${f0(q.v)}</b><button class="btn" data-q="${i}" ${q.ask === t ? 'disabled' : ''}>${q.ask === t ? 'اتفكّر' : 'فكّره'}</button></div>`).join('')}<button class="btn b" id="mB">رجوع</button>`);
  $('mB').onclick = () => { T.shut(); window.__play && __play.lobby(1); }; $('mbox').querySelectorAll('[data-q]').forEach(b => { b.onclick = () => { const q = L[+b.dataset.q]; q.ask = t; if (R() < (q.t ? .55 : .35)) { L.splice(L.indexOf(q), 1); cfg.m_note += q.v; T.snd('win'); } else { T.snd('dice'); if (R() < .4) because('فكّرت زبون باللي عليه', () => { cfg.rep = Math.max(0, cfg.rep - 1); }); } T.save(); book(); }; });
}
const alerts = () => (D.note.length ? [{ ic: 'ic_note', t: 'النوتة', d: `ليك ${f0(sum())} ج`, f: book, hot: D.note.some(q => q.t) }] : []);
/* ===== قبل الليلة ===== */
function news(i) {
  if (T.week) return ''; const t = K.tier(i), sty = Econ.style(cfg.eco, cfg.dec), l = K.lag(i, sty); let h = ''; if (t && K.TIER[t] === i) h += `<div class="nws tw"><img src="a/ic_head.png" alt=""><p><b>${K.SMART[t][0]}</b>${K.SMART[t][1]}</p></div>`;
  if (l > .12) h += `<div class="nws"><img src="a/ic_shop.png" alt=""><p><b>شكل القهوة أقل من اللي الناس مستنياه</b>معاك ${Math.round(sty)} نقطة شكل والمنتظر ${Math.ceil(K.wantSty(i))}. الزحمة أقل والبقشيش أقل لحد ما تجدّد الديكور</p></div>`; return h;
}
Object.assign(K, { till, settle, book, news, alerts, D });
}
