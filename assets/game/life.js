// حياة القهوة: عروض الليلة والزوار بالدور، الصبيان، التليفون، التموين، البطولة، القهوة المنافسة، وألبوم الزباين
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)], nights = () => Object.keys(cfg.stars || {}).filter(k => cfg.stars[k]).length, FK = Shift.FOLK, bar = p => `<span class="bar2"><i style="width:${Math.max(0, Math.min(100, p))}%"></i></span>`;
cfg.lf = Object.assign({ sh: 0, vi: 0, boost: '' }, cfg.lf); const L = cfg.lf;
cfg.stk = Object.assign({ tea: 60, bean: 40, fruit: 40, sweet: 25, coal: 40 }, cfg.stk); cfg.stf = Object.assign({}, cfg.stf); cfg.riv = cfg.riv ?? 30; cfg.alb = cfg.alb || {}; cfg.cup = Object.assign({ w: 0, r: 0, won: 0 }, cfg.cup);

/* ===== عرض الليلة: واحد كل ليلة بالدور، عشان كلهم ييجوا فعلًا ===== */
const ROTA = ['zaffa', 'badria', 'ara', 'star', 'amthal', 'dj', 'hawi'], NAME = { zaffa: ['الزفة البلدي', 'ic_tabla'], badria: ['بدرية الحلواني بتغنّي', 'ic_mic'], ara: ['الأراجوز وعرض العرايس', 'ic_ara'], star: ['نجم السينما عصام الوسيم', 'ic_star'], amthal: ['ست أمثال وحكاويها', 'ic_book'], dj: ['كاسيتا والكاسيت', 'ic_speaker'], hawi: ['الحاوي وكوباياته', 'ic_gift'] };
const VISIT = ['gam', 'beg', 'sup', 'buy', 'phone', 'loan', 'fight', 'sell', 'phone', 'search'];
const LINES = {
  ara: ['أنا الأراجوز، أبو طرطور! اللي مايضحكش يدفع الحساب!', 'مراتي قالتلي هات عيش. جبتلها عيش. قالتلي فين الغموس؟ قلتلها غمّسيه في بعضه!', 'العمدة قاللي اشتغل يا أراجوز. قلتله ما أنا شغّال.. شغّال أضحّك فيكم!', 'زيكا بيجري بالصينية، والشبشب بيجري وراه!', 'اللي معاه قرش يحيّره، واللي معاهوش.. ييجي يقعد جنبي!', 'سقفة للي بيضحك، وسقفتين للي بيدفع!'],
  star: ['مساء الفل يا جمهوري! النهارده مفيش كاميرات، فيه شاي.', 'أنا بدأت من قهوة زي دي، كنت بمثّل إن معايا فلوس!', 'حد عايز أوتوجراف؟ بالدور، والأطفال الأول.', 'هقول للناس كلها تيجي القهوة دي. الشاي هنا بطولة مطلقة!'],
  amthal: [1, 2, 3, 4], zaffa: null, dj: null, badria: null
};
const BYE = { zaffa: 'عقبال عندكم كلكم!', dj: VO.CUST.dj.party[1], badria: 'الله يسعدكم يا سمّيعة!', ara: 'مع السلامة يا حبايبي، والبهلوان ماينساش اللي ضحّكه!', star: 'نشوفكم في الفيلم الجاي!', amthal: 'اللي مالوش كبير يشتري له كبير. سلام!' };
function tonight(n, c) { if (!n) return null; const v = (c || NIGHTS[n].cfg).vip, dr = ((c || NIGHTS[n].cfg).evs || []).some(e => e.k === 'drum'), l = ROTA.filter(k => !(k === 'badria' && v === 'guest') && !(k === 'dj' && NIGHTS[n].cfg.folk[0] === 'dj') && !(dr && (k === 'zaffa'))); if (L.boost) return L.boost; for (let i = 0; i < ROTA.length; i++) { const k = ROTA[(L.sh + i) % ROTA.length]; if (l.includes(k)) return k; } }
function poster(n) { const k = tonight(n); return k ? `<div class="nws"><img src="a/${NAME[k][1]}.png" alt=""><p><b>عرض الليلة</b>${NAME[k][0]}</p></div>` : ''; }
function saw(k) { L.boost = ''; const i = ROTA.indexOf(k); if (i >= 0) L.sh = (i + 1) % ROTA.length; T.save(); }
function plan(n, c) {
  if (!n) return []; const k = tonight(n, c), B = window.__book.B, busyDay = c.day === 'busy', o = [{ k: 'visit', v: k, at: (c.evs || []).some(e => e.k === 'drum') ? 46 : 11 }]; if (k === 'hawi') saw('hawi');
  const take = () => { for (let i = 0; i < VISIT.length; i++) { const v = VISIT[(L.vi + i) % VISIT.length]; if ((v === 'fight' && n < 3) || (v === 'loan' && n < 3) || (v === 'sell' && !B.stock.length && R() < .6)) continue; L.vi = (L.vi + i + 1) % VISIT.length; return v; } return 'beg'; };
  o.push({ k: 'visit', v: take(), at: 31 + R() * 4 }); if (n > 1) o.push({ k: 'visit', v: B.stock.some(x => !x.paper) && R() < .5 ? 'owner' : take(), at: 54 + R() * 5 }); return o;
}

/* ===== الصبيان ===== */
const STAFF = {
  x5: { r: 'w2', n: 'سيد السريع', d: 'جرسون تاني. أسرع واحد في الحتة، بس بيكسّر كوبايات.', fee: 180, pay: 22, sp: 1.22, cl: .13 },
  x2: { r: 'w2', n: 'عم فتحي الهادي', d: 'جرسون تاني. على مهله، والناس بتحبه وبتزوّد البقشيش.', fee: 180, pay: 22, sp: .88, love: 1 },
  x8: { r: 'coal', n: 'وائل ولعة', d: 'صبي الشيشة. الحجر بيجهز أسرع، وعم صابر يرتاح.', fee: 140, pay: 16 },
  x6: { r: 'cash', n: 'الأستاذ نبيل', d: 'على الحساب. بيحاسب اللي يستنى كتير، والبقشيش أقل شوية.', fee: 240, pay: 26 }
};
const hired = r => Object.keys(STAFF).find(k => STAFF[k].r === r && cfg.stf[k] && cfg.stf[k].on), lvOf = k => (cfg.stf[k] || {}).lv || 0, wage = k => STAFF[k].pay + lvOf(k) * 6, wages = () => ['w2', 'coal', 'cash'].map(hired).filter(Boolean).reduce((a, k) => a + wage(k), 0);
/* ===== التموين: كل مشروب بياخد من المخزون. لو خلص، زيكا يجيب من البقال بالغالي ===== */
const STK = { tea: ['شاي وأعشاب', 'ic_tea', 60], bean: ['بن', 'ic_coffee', 60], fruit: ['فاكهة وسكر', 'ic_lemon', 60], sweet: ['حلويات', 'ic_basbosa', 40], coal: ['فحم ومعسّل', 'ic_shisha', 50] }, OF = { coffee: 'bean', mahwg: 'bean', nescafe: 'bean', capp: 'bean', icecof: 'bean', hotch: 'bean', shisha: 'coal', basbosa: 'sweet', omali: 'sweet', rozlaban: 'sweet', konafa: 'sweet', mahal: 'sweet', zalabia: 'sweet', fiteer: 'sweet', tea: 'tea', mint: 'tea', greent: 'tea', yansoon: 'tea', helba: 'tea', karkade: 'tea', cinn: 'tea', sahlab: 'tea' }, kind = i => OF[i] || 'fruit', stock = k => cfg.stk[k], add = (k, n) => { cfg.stk[k] = Math.min(200, cfg.stk[k] + n); }, UNIT = 2, DEAR = 4;
let S = null, spent = 0;
function use(items) { let v = 0; items.forEach(i => { const k = kind(i); if (cfg.stk[k] > 0) cfg.stk[k]--; else { v += DEAR; S.outK = k; } }); if (v) { S.money = Math.max(0, S.money - v); spent += v; if (!S.told) { S.told = 1; window.__play.float(`${STK[S.outK][0]} خلص! زيكا بيشتري بالغالي`, 0, 300); } } }

/* ===== الوردية ===== */
function perks(c) { const w = hired('w2'), co = hired('coal'), ca = hired('cash'); if (co) c.coal = .62 - .06 * lvOf(co); if (ca) c.cash = 5.5 - .7 * lvOf(ca); c.gap *= 1 + Math.max(0, cfg.riv - 45) / 260; if (w) c.w2 = w; }
function begin(s, n, snap) { S = s; spent = 0; const w = s.cfg.w2; if (w) { const q = STAFF[w]; s.w2 = { who: w, x: Shift.stand(s)[0] - 36, y: Shift.stand(s)[1] + 44, dir: 1, go: false, job: null, path: null, tray: [], sp: q.sp * (1 + .07 * lvOf(w)), clumsy: q.cl ? Math.max(.02, q.cl - .03 * lvOf(w)) : 0, love: q.love }; } if (cfg.cup.won) setTimeout(() => { const sg = $('sg'); if (S === s && sg && !sg.querySelector('.frm')) { const i = new Image(); i.src = 'a/f_waiter.jpg'; i.className = 'frm'; i.alt = 'صورة زيكا بطل الدومينو'; sg.append(i); dispatchEvent(new Event('resize')); } }, 50); if (snap && snap.w2) delete snap.w2; }
function log(l, x) {
  if (l.k === 'served') { use(l.c.items); [l.c.who, ...l.c.mates].forEach(k => { if (ALB[k]) { const a = cfg.alb[k] = (cfg.alb[k] || 0) + 1; if (AT.includes(a)) { S.alb = (S.alb || []).concat([[k, AT.indexOf(a)]]); L.new = 1; window.__play.float(`حكاية جديدة: ${FK[k].n}`, 0, 270); } } }); }
  if (l.k === 'broke' && x) { window.__play.float('كسر كوباية! -5', x.x, x.y - 120); __snd.fx('crash', .4); } if (l.k === 'dlv') delivered(l.o);
  if (l.k === 'cashed') window.__play.float('نبيل حاسبه', l.seat.x, l.seat.y - 150);
}
let wk = 0, fc = 1, wx = null, wy = 0;
function draw(dt, sg, el, CX) {
  const w = S && S.w2; if (!w) return; let e = el.w2; if (!e) { e = el.w2 = document.createElement('div'); e.className = 'w2'; e.innerHTML = `<img src="a/k_${w.who}.png" alt="${STAFF[w.who].n}">` + [0, 1, 2, 3].map(i => `<img src="a/r_${w.who}_${i}.webp" alt="">`).join('') + '<span></span>'; sg.append(e); wx = w.x; wy = w.y; }
  const q = 1 - Math.exp(-dt * 13), ox = wx, oy = wy; wx += (w.x - wx) * q; wy += (w.y - wy) * q; const go = Math.hypot(wx - ox, wy - oy) / Math.max(.001, dt) > 20; if (go) wk += dt * 7.5; fc += (w.dir - fc) * Math.min(1, dt * 12); const fr = go ? 1 + Math.floor(wk) % 4 : 0, sc = .8 + .08 * Math.min(1, Math.max(0, (wy - 340) / 260));
  e.style.transform = `translate3d(${(CX + wx - 60).toFixed(1)}px,${(wy - 160 - (go ? Math.abs(Math.sin(wk * Math.PI)) * 2 : 0)).toFixed(1)}px,0) scale(${((Math.abs(fc) < .15 ? .15 * w.dir : fc) * sc).toFixed(3)},${sc.toFixed(3)})`; e.style.zIndex = Math.round(wy); for (let i = 0; i < 5; i++) { const o = i === fr ? 1 : 0; if (e.children[i]._o !== o) { e.children[i]._o = o; e.children[i].style.opacity = o; } }
  const t = w.tray.flatMap(o => o.items).slice(0, 4), k = t.join(); if (e._t !== k) { e._t = k; e.children[5].innerHTML = t.map(i => `<img src="a/ic_${i}.png" alt="">`).join(''); }
}

/* ===== التليفون والديليفري ===== */
const CALL = [['hurry', 'مكتب مدام شهيرة: {n} على السريع، عندنا اجتماع!'], ['n2', 'أم كريم من فوق: عندي ضيوف، ابعتلي {n}.'], ['seller', 'عم سمير من المحل: {n} للعمال يا ريس.'], ['n4', 'سلمى من المكتبة: {n}، والامتحان بعد ساعة!'], ['n3', 'الورشة اللي جنبكم: {n} ساخنين، والحساب عند الباب.']];
function phone(done, A) {
  const s = S; let fr = 0; const free = () => { if (!fr) { fr = 1; clearTimeout(tm); b.remove(); done(); } }, b = document.createElement('button'); b.className = 'evb pulse'; b.innerHTML = '<img src="a/it_phone.png" alt="التليفون بيرن، دوس ترد">'; b.style.cssText = `width:86px;height:86px;left:${A.CX() + A.W() / 2 - 96}px;top:330px;z-index:956`; $('sg').append(b); A.float('التليفون بيرن! ردّ عليه', 0, 300); __snd.fx('coin', .5); let left = 9; const tk = setInterval(() => { if (S !== s || fr) return clearInterval(tk); if (T.paused || T.shown()) return; __snd.fx('spoon', .5); if (--left <= 0) { clearInterval(tk); A.float('قفل الخط، الأوردر راح', 0, 300); free(); } }, 1000), tm = 0;
  b.onclick = () => { if (T.shown() || $('cash').classList.contains('show')) return; clearInterval(tk); A.busy(1); const [k, t] = rnd(CALL), it = rnd(['tea', 'coffee', 'mint'].filter(i => s.cfg.menu.includes(i)).concat('tea')), n = 4 + Math.floor(R() * 3), v = Math.round((Shift.MENU[it].p * n * 1.35 + 20) / 5) * 5, nm = `${n} ${Shift.MENU[it].n}`;
    T.modal(`<h2>أوردر بالتليفون</h2><div class="vis"><img src="a/t_${k}_a.png" alt=""><p>${t.replace('{n}', nm)}</p></div><p class="nt2">النار هتتشغل بيه 13 ثانية، والواد يوصّله. تاخد ${v} ج وسمعة +2.</p><button class="btn" id="mA">ابعت الأوردر، ${v} ج</button><button class="btn b" id="mB">مش فاضيين دلوقتي</button>`);
    const end = () => { T.shut(); A.busy(-1); free(); }; $('mB').onclick = end; $('mA').onclick = () => { s.q.unshift({ id: -9000 - Math.floor(R() * 999), item: it, items: [it], dl: v, n, star: false }); s.dl = (s.dl || 0) + 1; end(); A.float(`${nm} على النار!`, 0, 300); }; };
}
function delivered(o) { S.money += o.dl; cfg.rep += 2; use(Array(o.n || 5).fill(o.item)); __snd.fx('coin', .7); window.__play.float(`الأوردر وصل! +${o.dl}`, 0, 300); window.__street && __street.run && __street.run('x5'); }

/* ===== آخر الليلة ===== */
function settle(s, o, led) {
  const w = wages(); if (w) { const p = Math.min(cfg.money, w); cfg.money -= p; led.push(['يومية الصبيان', -p]); } ['w2', 'coal', 'cash'].map(hired).filter(Boolean).forEach(k => { const q = cfg.stf[k]; q.xp = (q.xp || 0) + (o.ok ? 2 : 1); }); if (spent) led.push([`بضاعة ناقصة من البقال: ${spent} ج`, '']); if (s.dl) led.push([`أوردرات التليفون: ${s.dl}`, '']);
  const r0 = cfg.riv; if (nights() > 2) { cfg.riv = Math.max(0, Math.min(100, cfg.riv + 2 + s.lost - (o.ok ? [0, 3, 5, 8][o.stars] : -5))); if (cfg.riv <= 0) { cfg.riv = 40; cfg.money += 400; cfg.rep += 10; led.push(['قهوة الميدان علّقت يافطتنا! جايزة', 400]); } else led.push([`قهوة الميدان ${cfg.riv > r0 ? 'خدت' : 'خسرت'} زباين: قوتها ${cfg.riv}%`, '']); }
  (s.alb || []).forEach(([k]) => led.push([`حكاية جديدة في الألبوم: ${FK[k].n}`, ''])); dot();
}

/* ===== بطولة الحارة: كل أسبوع 3 أدوار ===== */
const week = () => Math.floor((Date.now() / 864e5 + 5) / 7), CUP = [['regular', 'basra', '', 'كوتشينة', 80, 'ربع النهائي'], ['coal', 'tawla', 'ada', 'طاولة', 140, 'نص النهائي'], ['miser', 'domino', 'bal', 'دومينو', 300, 'النهائي']];
const cup = () => { if (cfg.cup.w !== week()) { cfg.cup = { w: week(), r: 0, won: cfg.cup.won || 0, out: 0 }; T.save(); } return cfg.cup; };

/* ===== ألبوم الزباين: كل زبون ليه 3 حكايات بتتفتح مع الزيارات ===== */
const AT = [4, 12, 26], ALB = {
  n1: ['عم بيومي بيطلب واحد مظبوط، ويسيب الكرسي اللي جنبه فاضي. كل يوم.', 'الكرسي ده لصاحبه رشدي، سافر من تلاتين سنة وقاله «استناني على القهوة».', 'امبارح جه جواب من رشدي: راجع الشهر الجاي. عم بيومي طلب اتنين مظبوط.'],
  n2: ['أم كريم بتقول «خمس دقايق» وبتقعد ساعة. دي الساعة بتاعتها هي.', 'كانت أول بنت في الحارة تسوق عربية نقل، وبتعرف كل طرق مصر.', 'علّمت كريم السواقة على العربية القديمة. وقع في المكوجي، والمكوجي سامح.'],
  n3: ['الريس رجب بيحكي عن سمكة طولها متر. كل أسبوع بتطوّل شبر.', 'السمكة حقيقية. سابها ترجع البحر عشان كانت أم.', 'سمّى مركبه على اسم بنته، وكل ليلة بيقولها تصبحي على خير بالكشاف.'],
  n4: ['سلمى بتذاكر على الترابيزة اللي ورا، والكتاب ريحته شاي.', 'هي أول واحدة في عيلتها تدخل الجامعة. المعلمة نعمة بتخصملها من غير ما تقول.', 'نجحت بتقدير! وعزمت القهوة كلها، ودفعت بالقسط.'],
  n5: ['كريم بيقول إنه مش بيطلب حاجة معينة. بيطلب نفس الحاجة كل يوم.', 'بيكتب شعر على ضهر الفواتير، وزيكا بيلمّها في علبة.', 'العلبة اتطبعت كتاب. أول إهداء فيه: «لزيكا، اللي ماكانش بيرمي حاجة».'],
  n6: ['ميدو بيشجع بصوت أعلى من المعلّق.', 'كان ناشئ في نادي كبير، ووقع على ركبته في آخر اختبار.', 'دلوقتي بيدرّب عيال الحارة، والعيال كسبوا دوري المدارس.'],
  miser: ['عم قرني عدّ الباقي مرتين، ورجّع نص جنيه زيادة.', 'بيحوّش في علبة مكتوب عليها «مهم». محدش يعرف فيها إيه.', 'العلبة طلعت مصاريف مدرسة تلات أيتام. وقال لو حد عرف هيزعل.'],
  regular: ['الحاجة زينات بتنادي كل الناس «يا حبيبي»، حتى القطة.', 'الترابيزة دي اللي اتخطبت عليها. طلبلها شاي بالنعناع من غير ما يسأل.', 'كل عيد جواز بتطلب كوبايتين، وبتشرب واحدة، والتانية بتسيبها تبرد على مهلها.'],
  hurry: ['مدام شهيرة مستعجلة. دايمًا. على إيه؟ محدش لحق يسألها.', 'اتأخرت مرة واحدة في حياتها، وفاتها قطر كان فيه اللي بتحبه.', 'اللي بتحبه قاعد دلوقتي على ترابيزة ستة. بقالها أسبوع بتقعد بالراحة.'],
  dither: ['حسام طلب شاي، وبعدها قهوة، وبعدها سأل زيكا يشرب إيه.', 'محتار بين شغلانتين من سنة. الاتنين اتقفلوا.', 'فتح محل اسمه «يا ده يا ده»، بيبيع حاجتين بس. وناجح!'],
  guest: ['بدرية بتشرب ينسون قبل الغُنا، وبتقول للناس إنه سر الصنعة.', 'أول مرة غنّت كانت هنا، وهي عندها تمن سنين، فوق كرسي خشب.', 'الكرسي لسه موجود. كل ما تيجي بتلمسه قبل ما تغنّي.'],
  dj: ['كاسيتا عنده تلتميت شريط، وكلهم مكتوب عليهم «منوعات».', 'السماعة الأولى جمّعها من روبابيكيا، وكانت بتشتغل بخبطة.', 'سجّل صوت أمه بتناديه للغدا، وبيشغّله لما يسافر.'],
  seller: ['عم سمير بيقول إن النور هيقطع. النور بيقطع. هو بيعرف منين؟', 'كان كهربائي في السد، ونوّر قرى بحالها.', 'كل ليلة بيعدّي على بيت أرملة صاحبه يغيّرلها اللمبة ببلاش.'],
  amthal: ['ست أمثال عندها مثل لكل حاجة. سألناها عن الواي فاي، قالت: «البعيد عن العين».', 'بتكتب الأمثال في كشكول من أيام جدتها، والكشكول وصل لتالت جيل.', 'آخر صفحة في الكشكول فاضية. قالت: دي بتاعتكم إنتوا.'],
  fal: ['عم عوض بيعرف الجو من ريحة الأرض، ومابيغلطش.', 'زرع شجرة يوم ما ابنه سافر، وكل ما يكلّمه يقوله طولها كام.', 'الواد رجع، ولقى الشجرة أطول منه. قعدوا تحتها لحد المغرب.'],
  nwa: ['الست نواعم بتيجي ومعاها عيش سخن للقهوة كلها.', 'فرنها البلدي شغّال من أيام أمها، والنار ماطفتش يوم.', 'فتحت مدرسة خبيز لبنات البلد. أول شهادة علّقتها فوق الفرن.'],
  sai: ['الحاج همّام صوته واطي، والكل بيسكت لما يتكلم.', 'صالح عيلتين بكوباية شاي ونص ساعة سكوت.', 'العصاية اللي معاه عمره ما ضرب بيها حد. بيسند عليها اللي تعبان.'],
  omh: ['أم حسنين بتطلب للكل قبل ما تطلب لنفسها.', 'ربّت خمس عيال، والسادس لقته على باب الجامع.', 'السادس بقى دكتور، وبييجي كل جمعة يقيسلها الضغط.'],
  bed: ['الشيخ سالم بيشرب تلات فناجين، ومابيقولش أكتر من تلات كلمات.', 'لقى سياح تايهين في الجبل، ومشى بيهم يومين.', 'كل سنة بيجيله كروت من تمن بلاد، ومعلّقهم في الخيمة.'],
  nub: ['عم إدريس بيقول «مسكاجنا» لكل اللي داخل، حتى المفتش.', 'بيته القديم تحت المية، ولسه فاكر لون بابه.', 'لوّن باب بيته الجديد بنفس اللون، وكل أولاده عملوا زيه.'],
  nuf: ['حنان بترسم على أي حيطة تقابلها. حيطتنا التالية في القايمة.', 'أول رسمة كانت شمس، عشان أختها الصغيرة كانت بتخاف من الضلمة.', 'القرية كلها بقت ألوان، والناس بتيجي مخصوص تتصوّر.'],
  sea: ['الريس حودة بيسمّي كل موجة. الموجة دي اسمها فتحية.', 'أنقذ مركب في نوّة، ورجع يكمّل كوباية الشاي بتاعته.', 'الناس عملتله حفلة. قال: «أنا رجعت عشان الشاي».']
};
const stage = k => AT.filter(a => (cfg.alb[k] || 0) >= a).length;

/* ===== شاشة إدارة القهوة ===== */
let tab = 'staff';
function dot() { const n = (L.new ? 1 : 0) + (Object.values(cfg.stk).some(v => v < 12) && nights() > 1 ? 1 : 0) + (nights() > 3 && cup().r < 3 && !cup().out ? 1 : 0); const e = $('huDot'); if (e) { e.hidden = !n; e.textContent = n; } const h = $('tHub'); if (h) h.style.display = nights() > 0 ? '' : 'none'; }
function hub(t = tab) {
  tab = t; $('huM').textContent = cfg.money.toLocaleString('en'); $('huT').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === tab)); const H = $('huL'), no = v => cfg.money < v ? 'disabled' : ''; H.onclick = null; let h = '';
  if (tab === 'staff') h = `<p class="nt2">بيشتغلوا معاك من الوردية الجاية، ويوميتهم بتتخصم آخر الليل. دلوقتي: ${wages()} ج في الليلة.</p>` + Object.entries(STAFF).map(([k, q]) => { const m = cfg.stf[k], on = m && m.on, lv = lvOf(k), need = 6 + lv * 6, tr = 100 + lv * 120; return `<div class="stf"><img src="a/k_${k}.png" alt=""><div><b>${q.n}</b><p>${q.d}</p>${m ? `<p>المهارة ${lv} من 4${lv < 4 ? `، الخبرة ${Math.min(need, m.xp || 0)} من ${need}` : ''}</p>${bar(lv < 4 ? (m.xp || 0) / need * 100 : 100)}` : ''}</div><div class="row">${m ? `<button class="btn ${on ? 'b' : ''}" data-on="${k}">${on ? 'يرتاح شوية' : 'شغّله، ' + wage(k) + ' ج في الليلة'}</button>${lv < 4 ? `<button class="btn" data-tr="${k}" ${(m.xp || 0) < need ? 'disabled' : no(tr)}>درّبه، ${tr} ج</button>` : ''}` : `<button class="btn" data-hr="${k}" ${no(q.fee)}>وظّفه، ${q.fee} ج</button>`}</div></div>`; }).join('');
  if (tab === 'stock') { const all = Object.keys(STK).reduce((a, k) => a + Math.max(0, STK[k][2] - cfg.stk[k]) * UNIT, 0); h = `<p class="nt2">كل مشروب بياخد وحدة. لو الصنف خلص وسط الوردية، زيكا بيجيبه من البقال بضعف التمن.</p>` + Object.entries(STK).map(([k, [n, ic, m]]) => `<div class="it"><span><img src="a/${ic}.png" alt=""></span><div><b>${n}</b><p>${cfg.stk[k]} كوباية${cfg.stk[k] < 12 ? '، قرّب يخلص' : ''}</p>${bar(cfg.stk[k] / m * 100)}</div><button class="btn" data-st="${k}" ${no(20 * UNIT)}>+20، ${20 * UNIT} ج</button></div>`).join('') + `<button class="btn" data-all="1" ${all ? no(all) : 'disabled'}>${all ? `كمّل كل المخزون، ${all} ج` : 'المخزون كامل'}</button>`; }
  if (tab === 'cup') { const c = cup(); h = `<section class="sec"><h3>بطولة الحارة</h3><p>كل أسبوع 3 أدوار. اللي يكسب صورته تتعلّق في القهوة، والخسران يستنى الأسبوع الجاي. ${c.won ? `كسبتها ${c.won} مرة.` : ''}</p></section>` + CUP.map(([k, , , g, v, t], i) => `<div class="stf"><img src="a/t_${k}_a.png" alt=""><div><b>${t}: ${g}</b><p>قدام ${NAMES[k]}، والجايزة ${v} ج</p></div><div class="row"><button class="btn" data-cp="${i}" ${c.r === i && !c.out && nights() > 2 ? '' : 'disabled'}>${c.r > i ? 'كسبت' : c.out && c.r === i ? 'خرجت، الأسبوع الجاي' : nights() < 3 ? 'بعد الليلة التالتة' : c.r === i ? 'العب الدور' : 'لسه'}</button></div></div>`).join(''); }
  if (tab === 'rival') { const r = cfg.riv; h = `<section class="sec"><h3>قهوة الميدان</h3><p>كل ما زبون يمشي زعلان، بيروح عندهم. وكل ليلة حلوة بترجّع زباين. لو قوتهم وصلت صفر، يعلّقوا يافطتنا وتاخد 400 ج.</p>${bar(r)}<p style="color:#ffd88a">قوتهم ${r}%. ${r > 45 ? `بيخطفوا حوالي ${Math.round((r - 45) / 2.6)}% من زباينك.` : 'مش مأثّرين عليك دلوقتي.'}</p></section>` + [['cup', 'ic_tea', 'الكوباية التانية علينا', 'عرض يوم واحد، قوتهم تنزل 10', 90, 10], ['fest', 'ic_mic', 'بدرية تغنّي الليلة الجاية', 'عرض الليلة يبقى بدرية، وقوتهم تنزل 18', 200, 18], ['star', 'ic_star', 'اعزم نجم السينما', 'عصام الوسيم ييجي الليلة الجاية، وقوتهم تنزل 28', 380, 28]].map(([k, ic, n, d, p]) => `<div class="it"><span><img src="a/${ic}.png" alt=""></span><div><b>${n}</b><p>${d}</p></div><button class="btn" data-rv="${k}" ${no(p)}>${p} ج</button></div>`).join(''); }
  if (tab === 'album') { L.new = 0; h = `<p class="nt2">كل زبون بتخدمه بتفتح حكايته على 3 مرات. دوس على حد تقرا حكايته.</p><div class="alb">${Object.keys(ALB).map(k => { const s = stage(k), v = cfg.alb[k]; return `<button class="${v ? '' : 'no'}" data-al="${k}"><img src="a/t_${k}_a.png" alt=""><span>${v ? FK[k].n : 'لسه ماجاش'}</span><u>${'●'.repeat(s)}${'○'.repeat(3 - s)}</u></button>`; }).join('')}</div>`; }
  H.innerHTML = h; $('hubP').classList.add('show'); dot();
  H.onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, y = H.scrollTop, again = () => { T.save(); hub(); H.scrollTop = y; window.__play.lobby(); };
    if (d.hr) { cfg.money -= STAFF[d.hr].fee; Object.keys(STAFF).forEach(k => { if (STAFF[k].r === STAFF[d.hr].r && cfg.stf[k]) cfg.stf[k].on = 0; }); cfg.stf[d.hr] = { on: 1, lv: 0, xp: 0 }; T.snd('win'); return again(); }
    if (d.on) { const m = cfg.stf[d.on]; if (!m.on) Object.keys(STAFF).forEach(k => { if (STAFF[k].r === STAFF[d.on].r && cfg.stf[k]) cfg.stf[k].on = 0; }); m.on = m.on ? 0 : 1; T.snd('chk'); return again(); }
    if (d.tr) { const m = cfg.stf[d.tr]; cfg.money -= 100 + m.lv * 120; m.lv++; m.xp = 0; T.snd('win'); return again(); }
    if (d.st) { cfg.money -= 20 * UNIT; add(d.st, 20); T.snd('chk'); return again(); }
    if (d.all) { Object.keys(STK).forEach(k => { const q = Math.max(0, STK[k][2] - cfg.stk[k]); cfg.money -= q * UNIT; cfg.stk[k] += q; }); T.snd('win'); return again(); }
    if (d.rv) { const p = { cup: [90, 10], fest: [200, 18], star: [380, 28] }[d.rv]; cfg.money -= p[0]; cfg.riv = Math.max(1, cfg.riv - p[1]); if (d.rv === 'fest') L.boost = 'badria'; if (d.rv === 'star') L.boost = 'star'; T.snd('win'); return again(); }
    if (d.al) { const k = d.al, s = stage(k), v = cfg.alb[k] || 0; T.modal(`<h2>${v ? FK[k].n : 'زبون لسه ماجاش'}</h2><div style="display:flex;justify-content:center"><img src="a/t_${k}_a.png" alt="" style="height:150px;${v ? '' : 'filter:brightness(0);opacity:.5'}"></div>${ALB[k].map((t, i) => `<div class="nws"><p>${i < s ? t : `الحكاية ${i + 1} بتتفتح بعد ${AT[i]} زيارة. زارك ${v}.`}</p></div>`).join('')}<button class="btn" id="mA">رجوع</button>`); $('mA').onclick = T.shut; return; }
    if (d.cp) { const i = +d.cp, [k, kind, mode, g, v] = CUP[i]; $('hubP').classList.remove('show'); T.bet({ kind, mode, n: 2 }, win => { const c = cup(); if (win) { c.r = i + 1; cfg.money += v; if (c.r === 3) { c.won = (c.won || 0) + 1; cfg.rep += 12; } T.snd('win'); } else if (win === false) c.out = 1; T.save(); window.__play.lobby(); hub('cup'); if (win) { T.modal(`<h2>${c.r === 3 ? 'بطل الحارة!' : 'كسبت الدور!'}</h2><div style="display:flex;justify-content:center"><img src="a/${c.r === 3 ? 'f_waiter.jpg' : `t_${k}_b.png`}" alt="" style="height:150px;border-radius:14px"></div><p style="text-align:center">${c.r === 3 ? 'صورة زيكا اتعلّقت في القهوة، وسمعة +12.' : 'الدور الجاي مستنيك.'} خدت ${v} ج.</p><button class="btn" id="mA">الله ينوّر</button>`); $('mA').onclick = T.shut; } }); } };
}
$('huT').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { hub(b.dataset.t); $('huL').scrollTop = 0; } }; $('tHub').onclick = () => hub();
window.__life = { dot, poster, plan, tonight, saw, begin, perks, log, draw, phone, settle, stock, add, hub, LINES, BYE, STAFF, ALB, CUP, get S() { return S; } };
}
