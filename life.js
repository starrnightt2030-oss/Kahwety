// حياة القهوة: الصبيان، التموين، الدليفري، القهوة المنافسة، بطولة الحتة، ألبوم الزباين، وعروض الليلة
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)];
const L = cfg.life = Object.assign({ staff: {}, st: { tea: 60, coffee: 40, milk: 40, fruit: 40, coal: 30 }, auto: 1, sup: 0, bad: 0, rival: 20, beat: 0, alb: {}, got: {}, cup: { n: 0, r: 0 }, show: 0, biz: 0 }, cfg.life); L.st = Object.assign({ meat: 0, nuts: 0, ice: 0 }, L.st); cfg.wall = cfg.wall || [];
/* ===== الصبيان ===== */
const STAFF = { samir: ['سمير', 'جرسون تاني', 'بياخد الطلبات الزيادة ويوصّل الجاهز لوحده. جدع، بس بيغني وهو ماشي.', 400, 25, ['سريع', 'أسرع', 'طيارة']], bol: ['بلبل', 'صبي الشيشة', 'بيساعد عم صابر، والشيشة تجهز أسرع. كلامه كتير وفحمه مظبوط.', 250, 15, ['شاطر', 'أشطر', 'معلم فحم']], dahab: ['عم دهب', 'الكاشير', 'بيحاسب الزبون لوحده لو اتأخرت عليه. دقيق أوي، وبيعدّ الفلوس مرتين.', 500, 30, ['هادي', 'أسرع', 'آلة حاسبة']] }, train = l => 220 * l;
const crew = () => Object.keys(STAFF).filter(k => L.staff[k]), wage = k => __eco.wage(k);
/* ===== التموين ===== */
const OF = Econ.OF, unit = k => __eco.unit(k);
/* ===== العروض: كل ليلة عرض، بالدور، فكلهم لازم ييجوا ===== */
const SHOWS = ['zaffa', 'badria', 'dj', 'ara', 'fight', 'amthal', 'star'], BIZ = ['beg', 'buy', 'sup', 'sell', 'loan', 'gam', 'search', 'hawi', 'sell', 'beg', 'buy', 'loan'];
const SHOWN = { zaffa: ['ic_tabla', 'زفة العريس والعروسة'], badria: ['ic_mic', 'بدرية الحلواني بتغنّي'], dj: ['ic_speaker', 'كاسيتا بالكاسيت'], ara: ['ic_ara', 'الأراجوز وعرايسه'], fight: ['ic_slip', 'خناقة على الباب'], amthal: ['ic_book', 'ست أمثال وحكمها'], star: ['ic_star', 'النجم فايق نور'] };
const showOf = n => n < 1 ? null : n === 1 ? 'zaffa' : n === 2 ? 'dj' : SHOWS[(L.show || 0) % SHOWS.length];
function plan(n) { if (!n || NIGHTS[n].cfg.goal.k === 'drum') return []; /* ليلة الفرح للزفة بس، ومحدش ياخد دورها */ const s = showOf(n), o = [], k = n < 3 ? 1 : 2; for (let i = 0; i < k; i++) o.push(BIZ[(L.biz + i) % BIZ.length]); const at = [14, 58], pt = window.__party && __party.booked(n), tl = (window.__tale ? __tale.plan(n) : []).filter(x => !pt || x.v === 'zaim'), zm = tl.some(x => x.v === 'zaim'), lw = (window.__fate ? __fate.plan() : []).concat(window.__law && !zm && !pt ? __law.plan(n).filter(x => !(x.v === 'joda' && tl.some(q => q.v === 'tale'))) : []).concat(tl), mk = l => { const b = lw.some(x => !['joda', 'tale'].includes(x.v)), j = lw.some(x => ['joda', 'tale'].includes(x.v)); return l.filter((e, i) => !(i === 2 && b) && !(i === 1 && j)).concat(lw).sort((p, q) => p.at - q.at); }; if (pt) return lw; return mk([...([{ k: 'visit', v: s, at: (zm ? 46 : tl.some(x => x.k === 'emg') ? 36 : 30) + R() * 5 }]), ...o.map((v, i) => ({ k: 'visit', v, at: at[i] + R() * 5 }))]); }
const passed = v => { if (v === SHOWS[L.show % SHOWS.length]) L.show++; };
/* تأثير السمعة والمنافس والزحمة */
const repF = () => Math.min(1.18, Math.max(.9, 1.18 - cfg.rep / 640)), rivF = n => n < 6 ? 1 : 1 + L.rival / 260, CRW = ['يوم رايق', 'يوم عادي', 'زحمة'];
/* قد إيه الزباين أقل من العادي بسبب السمعة والمنافس: الهدف بينزل معاها */
const hard = n => (window.__rv ? __rv.ease(n) : 1) * Math.max(1, repF() * rivF(n) * (window.__mind && n > 1 ? 1.1 - .24 * __mind.M.sk : 1));
function tune(c, n) { window.__tale && __tale.tune(c, n); window.__mind && __mind.tune(c, n); c.gap *= repF() * rivF(n); if (L.sup > 0 && L.bad) { c.pat *= .9; c.tip *= .85; } if (L.staff.bol) c.shz = (c.shz || 1) * (.72 - .08 * L.staff.bol); return c; }
const info = n => { const c = crowdOf(n), s = window.__party && __party.booked(n) ? null : showOf(n), w = whyOf(n); return `<div class="nws cr${c}"><img src="a/ic_${['calm', 'tray', 'bolt'][c]}.png" alt=""><p><b>${CRW[c]}${w ? '، ' + w : ''}</b>${tablesOf(n) + (cfg.up.table || 0)} ترابيزات${n > 5 && L.rival > 35 ? `، و${__rv.cafe()} ساحبة زباين` : ''}</p></div>${s ? `<div class="nws"><img src="a/${SHOWN[s][0]}.png" alt=""><p><b>عرض الليلة</b>${SHOWN[s][1]}</p></div>` : ''}`; };
let S = null, N = 0, dl = null, dlN = 0, pays = 0;
function start(s, n) { S = s; N = n; dl = null; dlN = 0; if (L.staff.samir) s.w2 = Object.assign({ x: 60, y: 1590 + s.dz, h: 0, st: '' }, s.w2, { lv: L.staff.samir, path: null, st: '', o: s.w2 && s.w2.o || null }); }
/* ===== التليفون: طلبات برّه القهوة ===== */
const WHERE = ['ورشة الأسطى فتحي', 'محل عم نجيب', 'صالون لمعي', 'عيادة الدكتور', 'مدرسة البنات', 'مكتب المحامي', 'سطوح عم شعبان', 'محطة الأتوبيس'];
function phone(dt) {
  if (!S || N < 4 || S.over) return; let e = $('phn'); if (!e) { e = document.createElement('div'); e.id = 'phn'; $('shiftP').append(e); }
  if (!dl && dlN < 2 && S.t > 22 + dlN * 34 && S.t < S.dur - 26 && !S.ev) { dlN++; const n = 2 + Math.floor(R() * 2), items = Array.from({ length: n }, () => rnd(((m => m.length ? m : ['tea'])(Shift.avail(S, S.cfg.menu.filter(k => k !== 'shisha')))))), v = Math.round(items.reduce((a, k) => a + Shift.MENU[k].p, 0) * 1.7 / 5) * 5; dl = { items, v, to: rnd(WHERE), st: 'ring', left: 10 }; T.snd('bas'); const c = {}; items.forEach(k => { c[k] = (c[k] || 0) + 1; }); e.innerHTML = `<div><b>تليفون!</b><span>${dl.to}</span></div><div class="im">${Object.entries(c).map(([k, q]) => `<i><img src="a/ic_${k}.png" alt="${Shift.MENU[k].n}">${q > 1 ? '×' + q : ''}</i>`).join('')}<strong>${v} ج</strong></div><s><u></u></s><button class="btn">ابعته</button>`; e.querySelector('button').onclick = () => { if (!dl || dl.st !== 'ring') return; dl.st = 'cook'; dl.left = dl.all = 32; dl.id = -900 - dlN; dl.items.forEach(k => Shift.use(S, k, 1)); S.q.push({ id: dl.id, item: dl.items[0], items: dl.items.slice(), dl: 1 }); e.classList.add('ck'); e.querySelector('button').textContent = 'بيتجهّز'; T.snd('chk'); }; e.className = 'show'; }
  if (dl) { dl.left -= dt; e.querySelector('u').style.transform = `scaleX(${Math.max(0, dl.left / (dl.all || 10))})`; if (dl.st === 'ring' && dl.left <= 0) { dl = null; e.className = ''; } }
}
function ready(o) { const e = $('phn'); if (!dl || o.id !== dl.id) return null; const late = dl.left <= 0, v = late ? Math.round(dl.v * .5) : dl.v; S.money += v; S.served += dl.items.length; L.dl = (L.dl || 0) + 1; dl = null; e && (e.className = ''); T.snd('win'); return { v, late }; }
/* عم دهب بيحاسب اللي اتأخرت عليه */
function tick(dt) { phone(dt); window.__tale && S && __tale.tick(dt, S); if (S && L.staff.dahab) S.seats.forEach(x => { const c = x.c; if (!c || c.st !== 'pay') return; c.pw = (c.pw || 0) + dt; if (c.pw > 7 - 1.5 * L.staff.dahab && !$('cash').classList.contains('show')) { Shift.pay(S, x, .85); window.__play.flush(); } }); }
/* ===== آخر الليلة ===== */
function settle(ok, stars) {
  const o = window.__law ? __law.settle() : []; if (!S) return o; o.push(...__eco.settle(S, ok)); if (L.sup > 0 && --L.sup === 0) o.push(['عرض المورّد الرخيص خلص', '']); if (L.sup > 0 && L.bad && R() < .5) { cfg.rep = Math.max(0, cfg.rep - 3); o.push(['الناس حسّت إن الشاي مغشوش، سمعة -3', '']); }
  if (N > 5) { const b = L.rival; L.rival = Math.max(0, Math.min(70, L.rival + (ok ? -4 * stars : 9) + R() * 5 + Math.max(0, S.cfg.over || 0) * 40)); if (!L.rival && b > 0 && !L.beat) { L.beat = 1; cfg.rep += 15; cfg.m_prize += 300; o.push([`${__rv.cafe()} سابتلك زباين الشارع كله!`, 300]); } } Object.entries(S.fed || {}).forEach(([k, n]) => { if (ALB[k]) L.alb[k] = (L.alb[k] || 0) + n; }); L.biz += N < 3 ? 1 : 2; L.cup.n++; S = null; const e = $('phn'); if (e) e.className = ''; return o;
}
/* ===== ألبوم الزباين: 3 فصول لكل واحد ===== */
const ALB = {
  miser: ['عم قرني', ['سألته بيحوّش ليه. قال: عشان ماحتاجش أحوّش.', 'طلع بيدفع مصاريف تلات عيال في المدرسة، ومحلّفهم ما يقولوش لحد.', 'آخر الليل سابلي ظرف فيه 5 جنيه، ومكتوب عليه: للطوارئ فقط.']],
  regular: ['الحاجة زينات', ['بتيجي كل يوم عشان بيتها هادي زيادة عن اللزوم.', 'علّمت نص الحارة الكوتشينة، والنص التاني بيغش زيها.', 'جابت صينية بسبوسة وقالت: دي عيلتي الجديدة، وانتو مالكوش رأي.']],
  hurry: ['مدام شهيرة', ['دايمًا مستعجلة، ومحدش عارف رايحة فين.', 'طلعت بتجري تلحق حصة بيانو، بتتعلم من الصفر وهي عندها خمسين سنة.', 'عزمتنا على أول حفلة ليها. عزفت غلط مرتين، والقهوة كلها وقفت تسقّف.']],
  dither: ['حسام', ['قعد نص ساعة يختار كرسي، وفي الآخر وقف.', 'عنده عرضين شغل من سنة، ولسه بيفكر، والشركتين قفلوا.', 'أخيرًا قرر حاجة: قرر إن القهوة دي مكانه. وبعدها سأل: ولا إيه؟']],
  n1: ['عم بيومي', ['نجار، وكل ما يقعد يهز الترابيزة ويقول: مين اللي عاملها دي؟', 'عمل لحفيدته سرير على شكل مركب، ومن يومها وهي مش عايزة تنام غير فيه.', 'صلّح كل كراسي القهوة من غير ما يقول، وساب ورقة: على حساب المزاج.']],
  n2: ['أم كريم', ['بتسأل على سعر كل حاجة، وبعدها تقول: غالي، هاتوا اتنين.', 'بتطبخ كل خميس حلة كبيرة لعمال النضافة في الشارع.', 'كريم نجح، فدخلت القهوة بزغروطة خلّت القطة تستخبى يومين.']],
  n3: ['عم رجب', ['كان بحّار، وبيحكي عن موجة كانت أعلى من العمارة.. وكل مرة بتعلى دور.', 'لسه شايل صورة أول مركب اشتغل عليه في جيبه.', 'علّم زيكا يربط عقدة بحّارة، وزيكا لسه مربوط في الكرسي.']],
  n4: ['سلمى', ['بتذاكر هنا عشان الدوشة بتساعدها تركّز.', 'بترسم الزباين على المناديل، وعم قرني طلب نسخة ببلاش.', 'رسمت القهوة كلها، والرسمة كسبت مسابقة الجامعة.']],
  n5: ['كريم', ['بيشجع فريقه من ورا كرسي عشان بيقول إنه فال حلو.', 'فتح ورشة عجل صغيرة، وأول عجلة صلّحها كانت بتاعة بتاع العيش.', 'سمّى الورشة على اسم القهوة، وعلّق يافطة أكبر من الورشة.']],
  n6: ['ميدو', ['مش بيقعد، بيتنطّط.', 'عامل فرقة مع صحابه، والجيران عاملين فرقة ضدهم.', 'لعبوا في القهوة ليلة، والجيران طلعوا في البلكونات.. يسقّفوا!']],
  dj: ['كاسيتا', ['الكاسيت بتاعه من سنة 1991، وبيقول عليه: ده مش جهاز، ده أخويا.', 'عنده 400 شريط، ومرتبهم حسب المزاج.', 'سجّل صوت القهوة على شريط، وكتب عليه: أحلى أغنية عندي.']],
  seller: ['عم سمير', ['بيبيع لمبات موفّرة، وبيته لسه بلمبة صفرا عشان بتدفّي.', 'مرة نوّر فرح كامل من عربيته لما النور قطع.', 'ركّب لمبة على باب القهوة ببلاش، وقال: عشان اللي تايه يلاقيكم.']],
  guest: ['بدرية الحلواني', ['أول مرة غنّت كانت على سطح بيتهم، والجمهور كان الفراخ.', 'رفضت تسافر، وقالت: صوتي ده طينه من هنا.', 'كتبت غنوة عن القهوة، وزيكا بيقول إن الكوبليه التاني عنه.']],
  amthal: ['ست أمثال', ['بتقول إنها ورثت الأمثال عن جدتها، ومعاها الكشكول.', 'جدتها كانت بتكتب مثل عن كل واحد من الحارة، والحارة عارفة نفسها.', 'زوّدت مثل جديد في الكشكول: اللي يشرب من إيد زيكا، ينسى هو كان عايز إيه.']]
}, NEED = [3, 9, 18], GIFT = [40, 90, 180];
const ripe = () => Object.keys(ALB).reduce((s, k) => s + NEED.filter((n, i) => (L.alb[k] || 0) >= n && i >= (L.got[k] || 0)).length, 0), cupOn = () => !!(window.__cups && (__cups.cur || __cups.free())), due = () => ripe() + (cupOn() ? 1 : 0) + (window.__law ? __law.due() : 0);
/* ===== شاشة إدارة القهوة ===== */
let tab = 'week'; const no = p => p > cfg.money ? 'disabled' : '', TABS = [['week', 'الحسابات'], ['staff', 'العمال'], ['stock', 'الخامات'], ['bills', 'الفواتير'], ['loans', 'السلف'], ['price', 'الأسعار'], ['rep', 'السمعة'], ['cup', 'البطولة'], ['rival', 'المنافس'], ['law', 'التفتيش'], ['tale', 'الدروع'], ['album', 'الألبوم']];
const VIEW = {
  ...__eco.VIEW,
  rep: () => __fate.view(),
  law: () => __law.view(), tale: () => __tale.view(),
  staff: () => `${__eco.VIEW.staff()}<h3>تعيين وتدريب</h3>${Object.entries(STAFF).map(([k, [n, j, d, p, w, lv]]) => { const l = L.staff[k] || 0; return `<div class="lc"><img src="a/t_${k}_a.png" alt=""><div><b>${n}</b><em>${j}</em><p>${d}</p><small>${l ? `المستوى ${l}: ${lv[l - 1]}، يوميته ${wage(k)} ج` : `اليومية ${wage(k)} ج، والقبض آخر الأسبوع`}</small><div class="lb">${!l ? `<button class="btn" data-h="${k}" ${no(p)}>شغّله، ${p} ج</button>` : `${l < 3 ? `<button class="btn" data-u="${k}" ${no(train(l))}>درّبه، ${train(l)} ج</button>` : '<span class="ok">وصل لآخر مستوى</span>'}<button class="btn b" data-f="${k}">مشّيه</button>`}</div></div></div>`; }).join('')}`,
  cup: () => `<div class="cupH"><img src="a/ch_1.png" alt=""><div><h3>بطولات الترابيزة</h3><p>دومينو وطاولة وكوتشينة، على مشاريب أو كاس أو صندوق فلوس. والبطل صورته تتعلّق في القهوة.</p></div></div><button class="btn" data-cups="1">${window.__cups && __cups.cur ? 'كمّل البطولة' : 'شوف البطولات'}</button><h3>حيطة الأبطال</h3><div class="wall">${(cfg.champs || []).slice(-6).map(c => `<img src="${c.p}" alt="${c.n}">`).join('') || cfg.wall.slice(-6).map(k => `<img src="a/t_${k}_a.png" alt="">`).join('') || '<p class="nt2">لسه فاضية. أول صورة تبقى بتاعتك؟</p>'}</div>`,
  rival: () => __rv.view(),
  album: () => `${window.__album ? `<button class="btn" onclick="__album.open()">ألبوم صور المحافظات (${__album.count()})</button>` : ''}<p class="nt2">كل ما تخدم حد أكتر، حكايته بتتفتح. ولكل فصل هدية.</p>${Object.entries(ALB).map(([k, [n, ch]]) => { const v = L.alb[k] || 0, g = L.got[k] || 0, nx = NEED[g]; return `<div class="lc alb"><img src="a/t_${k}_${g > 1 ? 'b' : 'a'}.png" alt="" ${v ? '' : 'style="filter:brightness(.15)"'}><div><b>${v ? n : '؟؟؟'}</b><em>${v} زيارة</em>${ch.slice(0, g).map(t => `<p>${t}</p>`).join('')}${g < 3 ? v >= nx ? `<div class="lb"><button class="btn" data-a="${k}">افتح الفصل ${g + 1}، +${GIFT[g]} ج</button></div>` : `<small>الفصل ${g + 1} بعد ${nx - v} زيارة</small>` : ''}</div></div>`; }).join('')}`
};
function panel(t = tab) {
  tab = t; $('lfM').textContent = cfg.money.toLocaleString('en'); $('lfT').innerHTML = TABS.map(([k, n]) => `<button data-t="${k}" aria-pressed="${k === tab}">${n}${__eco.alerts().some(a => a.k === k) ? '<i class="dot">!</i>' : k === 'album' && ripe() ? `<i class="dot">${ripe()}</i>` : (k === 'cup' && cupOn()) || (k === 'law' && __law.due()) ? '<i class="dot">!</i>' : ''}</button>`).join(''); $('lfL').innerHTML = VIEW[tab](); $('lifeP').classList.add('show'); { const b = $('lfT').querySelector('[aria-pressed="true"]'); b && b.scrollIntoView({ inline: 'center', block: 'nearest' }); }
}
const again = s => { T.save(); T.snd(s || 'win'); const y = $('lfL').scrollTop; panel(); $('lfL').scrollTop = y; window.__play.lobby(); };
$('lfT').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { panel(b.dataset.t); $('lfL').scrollTop = $('lifeP').scrollTop = 0; } };
$('lfL').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.lw) { __law.act(d.lw); return again(); } if (d.h) { cfg.m_hire -= STAFF[d.h][3]; L.staff[d.h] = 1; again(); } if (d.u) { cfg.m_hire -= train(L.staff[d.u]); L.staff[d.u]++; again(); } if (d.f) T.modal(`<h2>تمشّي ${STAFF[d.f][0]}؟</h2><p style="text-align:center">هيمشي، ولو رجّعته هيبدأ من الأول وبسعره. متأكد؟</p><button class="btn b" id="mA">خليه</button><button class="btn" id="mB">يمشي</button>`), $('mA').onclick = T.shut, $('mB').onclick = () => { delete L.staff[d.f]; T.shut(); again('chk'); };
  if (d.e) { const s = __eco.act(d.e); if (s) again(s); return; } if (d.o) { cfg.m_petty -= +d.o; L.rival = Math.max(0, L.rival - d.v); again(); } if (d.a) { const g = L.got[d.a] || 0; L.got[d.a] = g + 1; cfg.m_prize += GIFT[g]; again(); }
  if (d.rv) { const s = __rv.press(d.rv); if (s && !T.shown()) again(s); return; } if (d.cups) { $('lifeP').classList.remove('show'); return __cups.hub(null, () => panel('cup')); } };
/* ===== زوار جداد: المورّد، وأم الجمعية ===== */
const V = {
  sup(k) { const bad = R() < .4; k.talk('sup', 'مورّد جديد', 'معايا شاي وبن أرخص من السوق بالنص! خد مني 4 ورديات وشوف الفرق.', [['ماشي، هات البضاعة', () => { L.sup = 4; L.bad = bad ? 1 : 0; return 'اتفقنا! وأي حاجة مش عاجباك.. ماتقوليش.'; }], ['اعمل لي كوباية الأول', () => { const right = R() < .8, seem = right ? bad : !bad; setTimeout(() => k.next('sup', 'الدوق بيحكم', seem ? 'شربت بق.. الطعم فيه نشارة. هو بيبص في السقف!' : 'شربت بق.. طعمه مظبوط، ولونه عنّابي.', [['ناخد البضاعة', () => { L.sup = 4; L.bad = bad ? 1 : 0; return 'نوّرت دفترنا!'; }], ['لأ، شكرًا', () => 'براحتك، بكرة تيجي تدوّر عليّا.']]), 30); return true; }], ['موردنا الأصلي تمام', () => 'الأصالة حلوة، بس الرخص أحلى. سلام!']]); },
  gam(k) { const B = k.B; if (B.gam) return k.talk('gam', 'صاحبة الجمعية', 'بطمّن بس إن القسط ماشي. الناس كلها مبسوطة منك!', [['تسلمي يا ست الكل', () => { cfg.rep += 2; return 'ربنا يوسّع رزقك. سمعتك سابقاك.'; }]]); const v = __eco.gamVals()[cfg.money > 1500 ? 1 : 0], n = 6; k.talk('gam', 'جمعية جديدة', `بعمل جمعية ${n} أفراد من العمال والجيران، القسط ${v} ج كل أسبوع، وتقبض ${v * n} ج مرة واحدة. تدخل معانا؟`, [['أدخل، وأقبض في النص', () => { B.gam = __eco.gamNew(n, v, 1); return 'على بركة الله! القسط مع حساب الأسبوع، واكتبها في الكراسة.'; }], ['أقبض آخر واحد', () => { B.gam = __eco.gamNew(n, v, 2); cfg.rep += 3; return 'أصيل! محدش بيرضى بالآخر. سمعتك عليت.'; }], ['مش المرة دي', () => 'ولا يهمك، الدور الجاي إن شاء الله.']]); }
};
__eco.init();
window.__life = { hard, unit, OF, STAFF, L, crew, start, tick, ready, settle, plan, passed, info, tune, panel, due, V, ALB, SHOWN };
}
