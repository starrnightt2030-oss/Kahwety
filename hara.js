// حكايات الحتة: زبون عايز نصيحة ويرجعلك، فرح في الشارع، بطولة القهاوي، ليالي رمضان، وصورة قهوتك
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, rnd = a => a[Math.floor(R() * a.length)], five = v => Math.max(5, Math.round(v / 5) * 5), f0 = v => Math.round(v).toLocaleString('en');
const H = cfg.hara = Object.assign({ ad: 0, adG: 2, late: [], wd: 5, wn: 0, wed: null, cup: null, cupG: 6, cups: [], md: -1, mdA: -1 }, cfg.hara), lv = () => cfg.level || 0, U = () => window.__ev.U(), rep = (why, v) => window.__fate.because(why, () => { cfg.rep = Math.max(0, cfg.rep + v); }), pay = (v, c) => { cfg['m_' + c] -= Math.min(cfg.money, v); }, ln = (w, i) => (LINES[w] || [])[i] || '', say = (w, i) => window.__snd && __snd.say(w, ln(w, i), 1), lobby = () => window.__play.lobby();
/* ===== النصيحة: [مين، العنوان، الكلام، [[الاختيار، رده دلوقتي، السمعة، بعد كام ليلة يقول، السطر اللي تحت، مكافأة]]] ===== */
const ADV = [
  ['n5', 'كريم قلبه مشغول', 'يا معلم، بقالي سنة بحب بنت جيراننا، وكل ما أشوفها لساني بيتربط. أعمل إيه؟', [
    ['ادخل البيت من بابه، كلّم أبوها', 'هلبس البدلة وأروح النهارده.. لأ، بكرة!', 2, 'أبوها وافق يا معلم! وقال لي: اللي يدخل من الباب يتشال على الراس. إنت أول المعازيم!', 'كريم خطب. السمعة زادت', 7],
    ['اسألها هي الأول، بأدب', 'صح. يمكن هي مش عايزاني أصلًا.. ربنا يستر.', 2, 'سألتها. ضحكت وقالت لي: كنت مستنياك تتكلم من سنة! يعني ضيّعت سنة على الفاضي!', 'قاعدين دلوقتي على ترابيزة تلاتة مع مامتها', 7],
    ['شد حيلك ولاقي شغل الأول', 'عندك حق. هكلّم واحد صاحبي في المصنع.', 1, 'اشتغلت يا معلم! بس هي اتخطبت الأسبوع اللي فات. زعلت؟ آه. بس واقف على رجلي.', 'كريم قبض أول مرتب، وعزم القهوة كلها', 4]]],
  ['n3', 'عم رجب وأخوه', 'أخويا الصغير ما كلّمنيش من يوم ما قسمنا ورث أبونا. كل ده عشان نص قيراط يا معلم!', [
    ['سيبله نص القيراط، الأخ أغلى', 'صعبة على نفسي.. بس أبويا كان هيقول نفس الكلام.', 3, 'سيبتله النص قيراط. جه بعدها بيومين، ورجّعهولي، وقال: أنا كنت عايزك تسأل عليّا بس.', 'رجب وأخوه بيلعبوا طاولة على ترابيزة واحدة', 8],
    ['هاته هنا، وأنا أقعد بينكم', 'لو جه على كلمتك يبقى ليك الفضل.', 2, 'القعدة اللي عملتها عندك حلّت اللي المحاكم ما حلّتهوش. الحساب النهارده عليّا وعلى أخويا!', 'أهل الحتة بقوا ييجوا لك تصلّح بينهم', 7],
    ['حقك حقك، كمّل في المحكمة', 'وأنا قلت كده برضه.', -1, 'كسبت القضية يا معلم.. وخسرت أخويا. العيد اللي فات قعدت لوحدي.', 'النصيحة دي وجعت الاتنين', -3]]],
  ['n2', 'أم كريم وابنها الصغير', 'الواد عايز يسيب الجامعة ويفتح محل موبايلات! أنا وأبوه شقينا عشان يتعلم!', [
    ['خلّيه يجرّب في الإجازة بس', 'فكرة! لا كسرت نفسه، ولا ضيّع سنته.', 3, 'اشتغل شهرين، ورجع قال لي: يا ماما هكمّل، وأدرس إدارة أعمال عشان أكبّر المحل!', 'أم كريم جابت صينية بسبوسة للقهوة', 7],
    ['الشهادة الأول، وبعدها براحته', 'قلت له كده، وقفل الباب عليه.', 1, 'نجح يا معلم! بس مش من قلبه. قال لي: دي شهادتك إنتي.. دلوقتي أبتدي أنا.', 'على الأقل الباب اتفتح', 3],
    ['سيبيه، يمكن رزقه فيها', 'يا خوفي يا معلم.. حاضر، هجرّب.', 1, 'المحل ماشي والله! وبعد ما بيقفل، بيذاكر. قال لي: اللي صدّقني لازم أرفع راسه.', 'ابن أم كريم بيصلّح موبايلات القهوة ببلاش', 6]]],
  ['dither', 'حسام محتار كالعادة', 'جالي عقد سفر بمرتب كبير. بس أمي لوحدها، وأنا مش عارف أقرر حتى هاشرب إيه!', [
    ['سافر سنة واحدة، وارجع احسبها', 'سنة؟ سنة أعرف أعدّها.', 2, 'بكلّمك من هناك يا معلم! حوّلت لأمي فلوس العملية، وفاضل تمن شهور وأرجع.', 'حسام باعت للقهوة علبة بن محترم', 7],
    ['القعدة جنب أمك ما تتعوّضش', 'الكلمة دي كنت مستنيها من حد.', 2, 'قعدت. ولقيت شغل هنا، مرتبه أقل، بس كل يوم بتغدّى من إيد أمي.', 'حسام أول مرة يطلب من غير ما يغيّر', 6],
    ['اسأل أمك هي عايزة إيه', 'ما جاش في بالي خالص!', 3, 'سألتها. قالت لي: سافر يا عبيط، أنا وصاحباتي عاملين جمعية وهنطلع عمرة!', 'أم حسام بقت زبونة في القهوة', 8]]],
  ['hurry', 'مدام شهيرة مش بتلحق', 'عندي تلات اجتماعات كل يوم، وبنتي قالت لي امبارح: يا طنط. لبنتي أنا!', [
    ['اقفلي الموبايل بعد المغرب', 'من المغرب؟! طيب.. هجرّب يوم.', 3, 'قفلته أسبوع. الشركة ما وقعتش، وبنتي رسمتني وأنا بضحك. أول مرة ترسمني بضحك.', 'مدام شهيرة قاعدة من غير ما تبص في الساعة', 8],
    ['هاتيها معاكي هنا كل جمعة', 'هي فعلًا بتحب البسبوسة بتاعتكم.', 2, 'الجمعة بقت بتاعتنا. بتذاكر على الترابيزة دي، وأنا بشرب قهوتي سخنة.. سخنة يا معلم!', 'ترابيزة الجمعة محجوزة لشهيرة وبنتها', 7],
    ['بكرة تكبر وتفهم', 'يمكن..', -1, 'كبرت وفهمت يا معلم. فهمت إنها تتعوّد من غيري.', 'الكلمة دي فضلت في القهوة طول الليل', -3]]],
  ['n1', 'عم بيومي بعد المعاش', 'أربعين سنة شغل، وامبارح سلّموني درع وقالوا لي شكرًا. صحيت النهارده مش عارف ألبس ليه.', [
    ['علّم الشباب هنا صنعتك', 'حد لسه عايز يتعلّم نجارة؟', 3, 'عندي تلات صبيان دلوقتي! أوعرهم صنع كرسي امبارح. مايل شوية، بس بتاعه!', 'الكرسي المايل اتحط في القهوة، وبقى أشهر كرسي', 8],
    ['سافر وشوف اللي فاتك', 'أنا ما شفتش البحر من سنة تمانين.', 2, 'رحت إسكندرية! قعدت قدام البحر، وفهمت إن الوقت مش بيخلص، إحنا اللي بنجري.', 'عم بيومي جاب صدف لكل الترابيزات', 6],
    ['تعالى اقعد هنا كل يوم', 'هو ده اللي كنت عايز أسمعه.', 1, 'بقيت أفتح معاكم وأقفل معاكم. مراتي بتقول لي: إنت اتجوزت القهوة؟', 'لقيت له شغلانة: حكم الدومينو', 5]]],
  ['n6', 'ميدو مش عايز يروح المدرسة', 'فيه ولد كبير بياخد مصروفي كل يوم. ولو قلت لبابا هيقول لي خليك راجل.', [
    ['قول لبابا، الراجل اللي يتكلم', 'طيب.. بس تيجي معايا وأنا بقوله؟', 3, 'بابا ما زعقش! راح المدرسة معايا، وقال لي: أنا كنت زيك، وما لقيتش حد أقوله.', 'ميدو رفع راسه وهو بيطلب الليمون', 8],
    ['ما تمشيش لوحدك، لمّ صحابك', 'إحنا خمسة في الفصل بياخد مننا كلنا!', 2, 'وقفنا له الخمسة مع بعض. ما عملناش حاجة، وقفنا بس! ومن يومها بيلف من الناحية التانية.', 'الخمسة بقوا فريق كورة قدام القهوة', 7],
    ['خد المصروف ده بداله', 'شكرًا يا عمو..', 0, 'بقى ياخد المصروفين يا عمو. بس قلت لأبلة، وهي اللي حلّتها.', 'الفلوس ما حلّتش المشكلة', 1]]],
  ['n4', 'سلمى ومشروعها', 'عايزة أبيع أكل بيتي، وكل الناس بتقول لي: هتتعبي على الفاضي. إنت شايف إيه؟', [
    ['ابعتي لي عشر طلبات للقهوة', 'بجد؟! ده أنا هعملهم الليلة!', 3, 'العشر طلبات بقوا خمسين! وكل علبة مكتوب عليها: بدأنا من القهوة دي.', 'أول علبة جت لك مخصوص', 9],
    ['ابدئي بصنف واحد وظبّطيه', 'المحشي. محشي ماما ما حدش يعلى عليه.', 2, 'بقيت سلمى بتاعة المحشي! فيه واحدة جت من آخر البلد عشانه.', 'سلمى حاسبت على حسابها القديم كله', 7],
    ['استني لما الظروف تتحسن', 'هما برضه قالوا كده.', -1, 'واحدة صاحبتي خدت الفكرة وعملتها. مش زعلانة منك، زعلانة إني استنيت.', 'سلمى بدأت النهارده، متأخرة أحسن من مافيش', 1]]]
];
ADV.forEach(a => { LINES['ad_' + a[0]] = [a[2], ...a[3].map(o => o[3])]; });
Object.assign(LINES, {
  waf: ['يا معلم! فرح ابني بكرة في الشارع ده، وطلبات المعازيم كلها عليك. قلت إيه؟', 'الشربات يا معلم! المعازيم واقفة على رجليها!', 'تسلم إيدك! كده الفرح كمل!', 'كسفتني قدام الناس يا معلم.. خلاص، حصل خير.'],
  ummw: ['لولولولي! ألف نهار أبيض! العروسة وصلت!', 'ميلوا عليها بالشربات يا حبايب!'],
  hakam: ['أهلًا بيكم في بطولة القهاوي! تمن قهاوي، وكاس واحد!', 'الدور بدأ، ومحدش يبص في ورق غيره!', 'فايز! ويطلع للدور اللي بعده!', 'خسارة بشرف. المرة الجاية إن شاء الله.', 'بطل القهاوي! الكاس ده يتعلق على الحيطة!'],
  mesah: ['اصحى يا نايم! وحّد الدايم!', 'رمضان كريم يا أهل الحارة!', 'السحور يا عباد الله! قوموا لسحوركم!'],
  bos3: ['المدفع ضرب! كل سنة وإنتوا طيبين! هاتوا التمر الأول!', 'مائدة الرحمن الليلة علينا. الخير كتير، والباب مفتوح.']
});
/* ===== الكروت في القايمة ===== */
const hide = () => { $('mbox').onclick = null; T.shut(); lobby(); };
function card(p, title, text, o, im) { T.modal(`<h2>${title}</h2>${im ? `<img class="haI" src="a/${im}.webp" alt="">` : ''}<div class="vis"><img src="a/t_${p}_a.png" alt=""><p>${text}</p></div>${o.map(([l, , ok], i) => `<button class="btn ${i ? 'b' : ''}" data-o="${i}" ${ok === false ? 'disabled' : ''}>${l}</button>`).join('')}`); $('mbox').onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled) return; $('mbox').onclick = null; T.snd('chk'); const r = o[+b.dataset.o][1](); T.save(); r ? done(p, title, r) : hide(); }; }
function done(p, title, [t, s], m = 'b') { T.modal(`<h2>${title}</h2><div class="vis"><img src="a/t_${p}_${m}.png" alt="" onerror="this.src='a/t_${p}_a.png'"><p>${t}</p></div>${s ? `<p class="nt2">${s}</p>` : ''}<button class="btn" id="mA">تمام</button>`); $('mbox').onclick = null; $('mA').onclick = hide; }
const free = i => i === lv() && window.__ev.kind(i) === '' && NIGHTS[i].cfg.goal.k !== 'drum' && i % 12 !== 11 && !window.__fate.F.party, sea = i => window.__tale && __tale.season ? __tale.season(i) : null;
/* كارت واحد في المرة: النصيحة الراجعة، أبو العريس، مائدة الرحمن، أو زبون جديد محتاج كلمة */
function due() {
  if (T.week || lv() < 5 || T.shown()) return false; const i = lv(), L = H.late.find(x => x.n <= 0);
  if (L) { H.late.splice(H.late.indexOf(L), 1); const a = ADV[L.i], o = a[3][L.o], v = o[5]; rep(`نصيحتك لـ${Shift.FOLK[a[0]].n}`, v); if (v > 5) { const g = five(U() * .05); cfg.m_prize += g; } T.save(); say('ad_' + a[0], L.o + 1); done(a[0], `${Shift.FOLK[a[0]].n} ${/regular|n2|n4|hurry/.test(a[0]) ? 'رجعت' : 'رجع'} لك`, [o[3], `${o[4]}. السمعة ${v > 0 ? '+' : ''}${v}`], v > 0 ? 'b' : 'a'); return true; }
  if (sea(i) === 'ramadan' && H.mdA !== i) { H.mdA = i; const v = five(U() * .09); T.save(); say('bos3', 1); card('boss', 'مائدة الرحمن', ln('bos3', 1), [[`افتحوها، ${f0(v)} ج`, () => { pay(v, 'petty'); H.md = i; rep('مائدة الرحمن', 9); return ['ربنا يجعله في ميزانك. هنفرش ترابيزة للي معدّي وقت الفطار.', 'السمعة +9، والبقشيش أعلى الليلة']; }, cfg.money >= v], ['مش الليلة', () => null]]); return true; }
  if (!H.wed && H.wd <= 0 && lv() >= 8) { const k = H.wn % 2 ? 'saidi' : 'alex'; say('waf', 0); card('x6', k === 'alex' ? 'فرح إسكندراني في الشارع' : 'فرح صعيدي في الشارع', ln('waf', 0), [['ألف مبروك! الطلبات عليّا', () => { H.wed = { k }; return ['الله يكرمك! جهّز الشربات، والزفة هتعدّي عليك.', 'الفرح في أول ليلة فاضية عندك']; }], ['القهوة مش هتلحق يا حاج', () => { H.wd = 6; H.wn++; rep('اعتذرت عن فرح الشارع', -3); return ['خسارة. كنت عايز الفرحة تبقى من عندك.', 'السمعة -3']; }]], 'ev_z' + k); return true; }
  if (H.adG <= 0 && H.ad < ADV.length) { const n = H.ad++, a = ADV[n]; H.adG = 3; T.save(); say('ad_' + a[0], 0); card(a[0], a[1], a[2], a[3].map((o, j) => [o[0], () => { H.late.push({ i: n, o: j, n: 4 }); if (o[2]) cfg.rep = Math.max(0, cfg.rep + o[2]); return [o[1], 'هيرجع يقولك حصل إيه']; }])); return true; }
  if (!H.cup && H.cupG <= 0 && lv() >= 10) { H.cup = draw(); T.save(); say('hakam', 0); card('awad', 'بطولة القهاوي', ln('hakam', 0), [['ورّيني الجدول', () => { setTimeout(() => window.__ev.panel('cup'), 60); return null; }], ['بعدين', () => null]]); return true; }
  return false;
}
function settle() { H.late.forEach(l => l.n--); H.adG--; if (!H.wed) H.wd--; if (!H.cup) H.cupG--; else H.cup.got = 0; }
/* ===== بطولة القهاوي ===== */
const RIV = [['ragab', 'عم رجب الحريف', 'قهوة الحرية، طنطا', 'الدومينو دي بتاعتي من قبل ما تتولد.'], ['fekry', 'الأستاذ فكري', 'قهوة المثقفين، القاهرة', 'اللعب حسابات يا ابني، والحظ للكسالى.'], ['wahdan', 'الحاج وهدان', 'قهوة الساحة، أسيوط', 'العب براحتك، أنا مستني من الصبح.'], ['zaatar', 'الريس زعتر', 'قهوة البحر، إسكندرية', 'أيوه يا جدع! هات اللي عندك!'], ['miser', 'عم قرني', 'قهوة الحساب، المنيا', 'لو كسبتني، المشاريب عليك برضه.'], ['dj', 'كاسيتا', 'قهوة الفن، الجيزة', 'هلعب على الإيقاع، وهتخسر على الإيقاع.'], ['sultan', 'المعلم سلطان', 'قهوة السلطان', 'أخيرًا.. أنا وإنت، والحتة كلها شايفة.']], RN = ['ربع النهائي', 'نص النهائي', 'النهائي'];
const draw = () => { const g = H.cups.length % 2 ? 'tawla' : 'domino', l = RIV.slice(0, 6).sort(() => R() - .5).concat([RIV[6]]).map(r => RIV.indexOf(r)); return { g, r: 0, l, fee: five(U() * .08), got: 0, res: [] }; };
/* السلطان دايمًا في الناحية التانية، فبيقابلك في النهائي */
const foe = c => RIV[c.l[[0, 2, 6][c.r]]];
function cupView() {
  const c = H.cup, sh = H.cups.length ? `<h3>رف الكاسات</h3><div class="haC">${H.cups.map(x => `<span>${CUP}<b>${x === 'tawla' ? 'طاولة' : 'دومينو'}</b></span>`).join('')}</div>` : ''; if (!c) return `<div class="haH">${CUP}<b>بطولة القهاوي</b></div><p class="nt2">${lv() < 10 ? 'البطولة بتبدأ من الليلة 11.' : `البطولة الجاية بعد حوالي ${Math.max(1, H.cupG)} ليالي. تمن قهاوي، وتلات أدوار، وكاس واحد.`}</p>${sh}`;
  const f = foe(c), ok = !c.got && (c.r || cfg.money >= c.fee), nm = j => j === undefined ? '؟' : j < 0 ? 'قهوتك' : RIV[j][1], w = c.w || [], row = (a, b, me) => `<div class="haM ${me ? 'me' : ''}"><span>${nm(a)}</span><i>ضد</i><span>${nm(b)}</span></div>`;
  return `<div class="haH">${CUP}<b>بطولة ${c.g === 'tawla' ? 'الطاولة' : 'الدومينو'}</b><small>${RN[c.r]}</small></div>${c.r === 0 ? row(-1, c.l[0], 1) + row(c.l[1], c.l[2]) + row(c.l[3], c.l[4]) + row(c.l[5], c.l[6]) : c.r === 1 ? row(-1, c.l[2], 1) + row(w[0], c.l[6]) : row(-1, c.l[6], 1)}<div class="vis"><img src="${__foes.pic(__foes.F[f[0]])}" alt=""><p><b>${f[1]}</b><br><small>${f[2]}</small><br>${f[3]}</p></div><button class="btn" data-cup="1" ${ok ? '' : 'disabled'}>${c.got ? 'الدور الجاي بعد ورديتك' : c.r ? 'العب الدور' : `ادخل البطولة، ${f0(c.fee)} ج`}</button><p class="nt2">الجايزة ${f0(c.fee * 9)} ج والكاس. دور واحد كل ليلة، واللي يخسر يطلع.</p>${sh}`;
}
const CUP = '<svg viewBox="0 0 64 72" aria-hidden="true"><path d="M14 8H4c0 16 6 22 14 23M50 8h10c0 16-6 22-14 23" fill="none" stroke="#c98a1f" stroke-width="5"/><path d="M12 4h40c0 26-7 38-20 40C19 42 12 30 12 4z" fill="#f6c445" stroke="#a8701a" stroke-width="2.5"/><path d="M19 8c0 15 3 24 8 29" fill="none" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/><path d="M28 43h8v10h-8z" fill="#d9982a"/><path d="M18 53h28v6H18zM14 60h36v9H14z" fill="#7a3a1a"/></svg>';
function cupPlay() {
  const c = H.cup; if (!c || c.got) return; if (!c.r) { if (cfg.money < c.fee) return; pay(c.fee, 'game'); } const f = foe(c); c.got = 1; T.save(); $('evP').classList.remove('show'); say('hakam', 1); T.bet({ kind: c.g, mode: c.g === 'tawla' ? 'ada' : 'bal', n: 2, fix: [f[0]], cup: 1, crowd: cfg.gfx === 0 ? [] : ['n1', 'guest'], bo: c.r > 1 ? 3 : 1 }, win => {
    lobby(); if (win === null) { c.got = 0; if (!c.r) cfg.m_game += c.fee; T.save(); return window.__ev.panel('cup'); }
    if (!win) { H.cup = null; H.cupG = 8; rep('شرّفت الحتة في البطولة', 2 + c.r * 2); say('hakam', 3); T.save(); return done(__foes.F[f[0]].k, 'طلعت من البطولة', [ln('hakam', 3), `وصلت ${RN[c.r]}. السمعة +${2 + c.r * 2}`]); }
    c.w = c.r === 0 ? [rnd([c.l[3], c.l[4]])] : []; c.r++; if (c.r < 3) { rep('فوز في بطولة القهاوي', 3); say('hakam', 2); T.save(); return done(__foes.F[f[0]].k, `وصلت ${RN[c.r]}!`, [ln('hakam', 2), `كسبت ${f[1]}. الدور الجاي بعد ورديتك`], 'a'); }
    const v = c.fee * 9; cfg.m_prize += v; rep('بطل القهاوي', 18); H.cups.push(c.g); H.cup = null; H.cupG = 12; T.save(); say('hakam', 4); window.__fx && __fx.party(60); T.snd('win'); __cups.show({ k: 'waiter', n: 'بطل القهاوي', g: c.g, me: 1, t: `الجايزة ${f0(v)} ج، والكاس ليك`, ty: 'بطولة القهاوي', hang: 1 }, () => { T.modal(`<h2>بطل القهاوي!</h2><div class="haW">${CUP}</div><p style="text-align:center">${ln('hakam', 4)}</p><p class="nt2">الجايزة ${f0(v)} ج، والسمعة +18</p><button class="btn" id="mA">علّقوه!</button>`); $('mbox').onclick = null; $('mA').onclick = () => { T.shut(); window.__ev.panel('cup'); }; });
  });
}
/* ===== وسط الوردية: الفرح ورمضان ===== */
let S = null, A = null, mus = null, box = null, N = 0; const ALEX = { c: ['#35a7d9', '#fff3da', '#ffd34d'], t: 'فرح إسكندراني' }, SAID = { c: ['#c8432f', '#e2b45a', '#fff3da'], t: 'فرح صعيدي' };
const IT = [['شربات', 'karkade'], ['شاي', 'tea'], ['ليمون', 'lemon']], icon = k => `a/ic_${k}.png`;
const need = i => T.week ? [] : H.wed && free(i) ? ['groom', 'bride', ...TR[H.wed.k].map(x => x[0])] : sea(i) === 'ramadan' ? MES.map(x => x[0]) : [];
/* الفرقة: [مين، x، y، عازف؟] */
/* فرقة كل زفة: قدام العرسان وهي داخلة، وحواليهم لما يقفوا. الأول بيغنّي */
const TR = { alex: [['is_rayes', 0, 452], ['is_tabl', -112, 428], ['is_duff', 112, 428], ['is_mizmar', -160, 380], ['is_raqs', 112, 650]], saidi: [['sd_fannan', 0, 452], ['sd_tabl', -112, 428], ['sd_mizmar', 112, 428], ['sd_raqs1', -118, 660], ['sd_raqs2', 118, 640]] }, MES = [['ms_harati', -28, 420], ['ms_kid', 52, 440]];
function begin(s, api, i) { if (T.week) return;
  end(); S = s; A = api; N = i; const me = s; if (H.wed && free(i) && !s.evn && !s.pty) { s.wed = s.wed && s.wed.k ? { ...s.wed, st: s.wed.st === 'on' ? 'wait' : s.wed.st, w: 3 } : { k: H.wed.k, st: 'wait', w: 12 }; }
  if (s.cfg.season === 'ramadan') { if (!s.rm) s.rm = { c: 0, m: 0, g: s.t > 3 ? 1 : 0 }; lamps(); if (H.md === i) setTimeout(() => S === me && window.__street.gig([['x7', -428, 1000], ['x3', 428, 960], ['oil', -430, 860], ['gam', 430, 820]].map(([k, x, y], j) => ({ k, x, y, ry: x < 0 ? .9 : -.9, sit: 1, chair: 1, wait: j }))), 2500); }
}
function lamps() { const d = document.createElement('div'); d.className = 'haL'; d.innerHTML = Array.from({ length: 9 }, (_, i) => `<i style="left:${4 + i * 11.2}%;top:${Math.round(Math.sin(i / 8 * Math.PI) * 24)}px;animation-delay:${-i * .37}s">${i % 2 ? '<b></b>' : '<img src="a/ic_lantern.png" alt="">'}</i>`).join(''); $('sg').append(d); }
const track = (k, f) => { if (!cfg.snd) return null; const nt = window.NT || {}; if (!nt[k] && !f) return null; const a = new Audio(nt[k] ? `nt/${k}.mp3` : f); a.loop = true; a.volume = 0; a.play().catch(() => {}); return { a, v: 0, set(v) { this.v += (v - this.v) * .3; a.volume = Math.max(0, Math.min(1, this.v * cfg.vol.fx)); if (T.paused || document.hidden) a.pause(); else if (a.paused) a.play().catch(() => {}); }, stop() { a.pause(); a.src = ''; } }; };
function boom() { const ac = T.audio && cfg.snd && T.audio(); if (!ac) return; try { const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), b = ac.createBuffer(1, ac.sampleRate * 1.4, ac.sampleRate), d = b.getChannelData(0), n = ac.createBufferSource(), f = ac.createBiquadFilter(), h = ac.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(28, t + .5); g.gain.setValueAtTime(.9 * cfg.vol.fx, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.1); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 1.2); for (let i = 0; i < d.length; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / d.length, 3); n.buffer = b; f.type = 'lowpass'; f.frequency.value = 420; h.gain.value = .8 * cfg.vol.fx; n.connect(f).connect(h).connect(ac.destination); n.start(t); } catch (e) {} }
function tick(dt) {
  if (!S) return; if (mus) mus.set(__mix.mine('hara') ? mus.to || 0 : 0); if (S.over || S.shut) return hush(); if (S.rm) ramadan(dt); if (S.wed) wedding(dt);
}
const hush = () => { if (mus) { mus.stop(); mus = null; } if (box) { box.remove(); box = null; } };
function ramadan(dt) {
  const q = S.rm; if (!q.g && S.t > 3) { q.g = 1; boom(); A.float('مدفع الإفطار.. اضرب!', 0, 330); window.__fx && (__fx.buzz('win'), __fx.party(24)); setTimeout(() => S && S.rm === q && (A.talk({ at: 'boss' }, ln('bos3', 0), 3600), say('bos3', 0)), 900); q.gap = S.cfg.gap; S.cfg.gap *= .6; S.spawn = Math.min(S.spawn || 9, 1); Shift.calm(S, .2); } if (q.gap && S.t > 28) { S.cfg.gap = q.gap; q.gap = 0; }
  if (!q.m && S.t > S.dur - 26 && __mix.free('hara')) { q.m = 1; q.w = 20; q.n = 0; mus = track('mesah'); if (mus) mus.to = .9; window.__street.gig(MES.map(([k, x, y], i) => ({ k, x, y, gig: 1, sing: !i, v: 120, ry: 0, wait: i * .7 }))); A.float('المسحراتي داخل الحارة!', 0, 330); setTimeout(() => S && S.rm === q && (A.talk({ x: 0, y: 420, who: 'mesah' }, ln('mesah', 0), 3600), say('mesah', 0)), 2600); setTimeout(() => S && S.rm === q && window.__fx && !__fx.film && __fx.shot({ who: () => { const a = window.__street.gigOf('ms_harati'); return a ? [a.x + 30, a.y] : [0, 400]; }, s: 5, in: 1.4, out: 1.4, t: 'المسحراتي', keys: [[0, .3, 4, 1.5, 1.05, 34], [5, -.1, 3.3, 1.35, 1.1, 32]] }), 5200); box = document.createElement('button'); box.className = 'haD'; box.innerHTML = '<b>دُم!</b><small>طبّل معاه</small><i><u></u></i>'; box.onpointerdown = e => { e.preventDefault(); if (T.paused || T.shown() || q.n > 11) return; q.n++; T.snd('tile'); window.__fx && __fx.buzz('tap'); const u = box.querySelector('u'); u.style.transform = `scaleX(${q.n / 12})`; if (q.n === 12) { const v = five(U() * .04); S.tips += v; S.money += v; cfg.rep += 3; A.float(`الحارة صحيت! +${v}`, 0, 330); A.clap(4); T.snd('win'); setTimeout(() => S && S.rm === q && (A.talk({ x: 0, y: 420, who: 'mesah' }, ln('mesah', 2), 3600), say('mesah', 2)), 800); box.remove(); box = null; } }; $('sg').append(box); }
  if (q.m === 1) { q.w -= dt; if (q.w < 2 && mus) mus.to = 0; if (q.w <= 0) { q.m = 2; hush(); window.__street.gigOut(); } }
}
function wedding(dt) {
  const q = S.wed, K = q.k === 'alex' ? ALEX : SAID; q.w -= dt; if (q.st !== 'done' && S.t > S.dur - 2) S.dur += dt;
  if (q.st === 'wait') { if (q.w > 0 || !__mix.free('hara')) return; q.st = 'come'; q.w = 9; mus = track('zaffa_' + q.k, 'a/s_zaffa.mp3'); if (mus) mus.to = .9; A.float(`${K.t}!`, 0, 330); const L = [...TR[q.k].map(x => [...x, 1]), ['groom', -42, 560, 0], ['bride', 42, 566, 0]]; window.__street.gig(L.map(([k, x, y, g], i) => ({ k, x, y, ry: 0, gig: g, sing: !i, act: g ? '' : 'dance', v: 175, wait: i * .5 }))); confetti(40, K.c); setTimeout(() => S && S.wed === q && window.__fx && __fx.shot({ who: () => { const a = window.__street.gigOf('groom'); return a ? [a.x + 30, a.y] : [0, 400]; }, s: 6, in: 1.5, out: 1.5, t: K.t, keys: [[0, .6, 4.6, 2.1, 1, 36], [3, 0, 3.9, 1.7, 1.05, 34], [6, -.6, 3.6, 1.6, 1.1, 32]] }), 6200); setTimeout(() => S && S.wed === q && (A.talk({ x: 42, y: 566, who: 'bride' }, ln('ummw', 0), 3000), say('ummw', 0)), 7000); return; }
  if (q.st === 'come') { if (q.w > 0 || window.__fx && __fx.film) return; q.st = 'on'; q.w = q.all = 42; const m = Math.min(1.6, 1 + lv() / 60); q.o = IT.map((x, i) => Math.round([9, 7, 6][i] * m)); q.tot = q.o.reduce((a, b) => a + b, 0); q.dn = 0; A.talk({ x: 0, y: 420, who: 'x6' }, ln('waf', 1), 3600); say('waf', 1); order(q); return; }
  if (q.st === 'on') { if (!box) order(q); if (q.cd > 0) q.cd -= dt; const u = box.querySelector('i>u'); u.style.transform = `scaleX(${Math.max(0, q.w / q.all)})`; if (R() < dt * .5) confetti(5, K.c); if (q.w <= 0 || q.dn >= q.tot) fin(q, q.dn >= q.tot); return; }
  if (q.st === 'out' && q.w <= 0) { q.st = 'done'; hush(); } if (q.st === 'out' && q.w < 3 && mus) mus.to = 0;
}
/* طلبية المعازيم: دوس على الصنف يتصب، والصنف الواحد بياخد لحظة قبل ما يجهز تاني */
function order(q) {
  if (box) box.remove(); box = document.createElement('div'); box.className = 'haO'; box.innerHTML = `<b>طلبات المعازيم</b><i><u></u></i><div>${IT.map(([n, k], i) => `<button data-i="${i}" ${q.o[i] ? '' : 'disabled'}><img src="${icon(k)}" alt=""><span>${n}</span><em>${q.o[i]}</em></button>`).join('')}</div>`; $('sg').append(box); const cd = [0, 0, 0];
  box.onpointerdown = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled || T.paused || T.shown()) return; e.preventDefault(); const i = +b.dataset.i, t = performance.now(); if (t < cd[i]) return; cd[i] = t + 750; q.o[i]--; q.dn++; b.querySelector('em').textContent = q.o[i]; b.classList.remove('go'); void b.offsetWidth; b.classList.add('go'); if (!q.o[i]) b.disabled = true; T.snd('tile'); window.__fx && __fx.buzz('tap'); };
}
function fin(q, ok) {
  const v = five(U() * .22 * q.dn / q.tot), nq = ok ? five(U() * .1) : 0; S.money += v + nq; S.tips += nq; box && box.remove(); box = null; q.st = 'out'; q.w = 9; q.ok = ok; if (ok) { rep('فرح الشارع', 10); A.float(`الفرح كمل! +${f0(v + nq)}`, 0, 330); confetti(50, (q.k === 'alex' ? ALEX : SAID).c); window.__fx && __fx.party(30); A.clap(6); Shift.calm(S, .3); } else { rep('فرح الشارع اتأخرت عليه', -4); A.float(`اتأخرت على ${q.tot - q.dn} طلبات. +${f0(v)}`, 0, 330); } A.talk({ x: 0, y: 420, who: 'x6' }, ln('waf', ok ? 2 : 3), 3600); say('waf', ok ? 2 : 3); H.wed = null; H.wd = 7 + Math.floor(R() * 4); H.wn++; T.save(); setTimeout(() => S && S.wed === q && window.__street.gigOut(), 5200);
}
function confetti(n, c) { const h = $('sg'); for (let i = 0; i < (cfg.gfx === 0 ? n / 2 : n); i++) { const e = document.createElement('i'); e.className = 'ptP'; e.style.cssText = `left:${R() * 100}%;background:${c[i % 3]};--x:${R() * 90 - 45}px;animation-duration:${2.4 + R() * 1.6}s;animation-delay:${R() * .8}s`; h.append(e); setTimeout(() => e.remove(), 5000); } }
function end() { hush(); document.querySelectorAll('.haL,.haO,.haD').forEach(e => e.remove()); S = A = null; }
const nw = (i, h, t) => `<div class="nws tw"><img src="a/${i}.png" alt=""><p><b>${h}</b>${t}</p></div>`;
const news = i => (H.wed && free(i) ? nw('ic_tabla', H.wed.k === 'alex' ? 'الليلة: فرح إسكندراني في الشارع' : 'الليلة: فرح صعيدي في الشارع', 'الزفة هتقف عندك، وطلبات المعازيم لازم تطلع قبل ما الوقت يخلص.') : '') + (sea(i) === 'ramadan' ? nw('ic_lantern', 'ليلة رمضانية', 'زحمة بعد المدفع على طول، والمسحراتي في آخر الليل.') : '');
const hint = () => !S ? '' : S.wed && S.wed.st === 'on' ? 'طلّع طلبات الفرح قبل الوقت' : S.rm && S.rm.m === 1 && box ? 'طبّل مع المسحراتي' : '';
const alerts = () => H.cup ? [{ ic: 'ic_domino', t: 'بطولة القهاوي', d: H.cup.got ? 'الدور الجاي بعد ورديتك' : RN[H.cup.r], hot: !H.cup.got, f: () => window.__ev.panel('cup') }] : [];
/* ===== صورة قهوتك ===== */
function photo(cb) {
  const C = window.E3 && E3.cur; if (!S || !C || !C.cine || window.__fx && __fx.film) return false; const sg = $('sg'), p0 = T.paused; sg.classList.add('cin', 'pho'); let i = 0; const V = [[0, 8.6, 3.9, .9, 44, 690], [-.42, 7.4, 2.7, 1, 46, 640], [.42, 7.4, 2.7, 1, 46, 640], [0, 5.4, 2.1, 1.5, 48, 420]], go = () => { const v = V[i % 4], K = [[0, v[0], v[1], v[2], v[3], v[4]], [3600, v[0] + .01, v[1], v[2], v[3], v[4]]]; C.cn = null; C.cine({ keys: K, s: 3600, in: .9, out: .5, who: () => [0, v[5]] }); }; go();
  const d = document.createElement('div'); d.className = 'haP'; d.innerHTML = '<button data-a="x" aria-label="رجوع">رجوع</button><button data-a="s" class="sh" aria-label="صوّر"></button><button data-a="v" aria-label="غيّر الزاوية">زاوية</button>'; $('app').append(d); const out = () => { d.remove(); sg.classList.remove('cin', 'pho'); if (C.cn) C.cut(); cb && cb(); };
  d.onclick = e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'x') return out(); if (b.dataset.a === 'v') { i++; T.snd('chk'); return go(); } C.render(); const g = C.snap(1008, 1090); if (!g) return; const cv = frame(g); T.snd('win'); window.__fx && __fx.buzz('win'); window.__album && __album.add({ g: Math.floor(lv() / 12), k: 'me', cv, t: 'صورة القهوة' }); out(); show(cv); }; return true;
}
function frame(g) {
  const W = 1080, Hh = 1350, c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d'), r = W - 72, h = 1090, k = Math.max(r / g.width, h / g.height), sw = r / k, sh = h / k; x.fillStyle = '#f6e6c0'; x.fillRect(0, 0, W, Hh); x.drawImage(g, (g.width - sw) / 2, Math.max(0, (g.height - sh) * .42), sw, sh, 36, 36, r, h); x.strokeStyle = '#8a5a24'; x.lineWidth = 6; x.strokeRect(36, 36, r, h); x.lineWidth = 3; x.strokeRect(14, 14, W - 28, Hh - 28); x.direction = 'rtl'; x.textAlign = 'center'; x.fillStyle = '#8f2418'; x.font = '400 86px Rakkas,serif'; x.fillText(window.__eco && __eco.name || 'حكاوي القهاوي', W / 2, 1232, W - 120); x.fillStyle = '#5a3a1a'; x.font = '600 32px "Readex Pro",Tahoma,sans-serif'; x.fillText(`${GOVS[Math.floor(lv() / 12)].n}، الليلة ${lv() % 12 + 1}، سمعة ${Math.round(cfg.rep)}، من حكاوي القهاوي`, W / 2, 1292, W - 120); return c;
}
function show(c) {
  const u = c.toDataURL('image/jpeg', .9), can = !!window.KahwetyShare; T.modal(`<h2>صورة قهوتك</h2><img class="haI" src="${u}" alt="صورة القهوة">${can ? '<button class="btn" id="mA">ابعتها لأصحابك</button>' : '<p class="nt2">دوس مطوّل على الصورة أو خد لقطة شاشة عشان تبعتها.</p>'}<button class="btn b" id="mB">رجوع للقهوة</button>`); $('mbox').onclick = null; if (can) $('mA').onclick = () => window.KahwetyShare.postMessage(u.split(',')[1]); $('mB').onclick = T.shut;
}
__mix.add('hara', 4, () => !!S && (!!mus || !!S.wed && ['come', 'on'].includes(S.wed.st) || !!S.rm && S.rm.m === 1), () => !!S && !!S.wed && S.wed.st === 'wait');
window.__hara = { H, ADV, RIV, due, settle, begin, tick, end, need, news, hint, alerts, cupView, cupPlay, photo, TR, MES, free, draw, get wed() { return !!(S && S.wed); } };
}
