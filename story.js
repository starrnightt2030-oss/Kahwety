{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg; cfg.night = cfg.night || 0;
// تسجيلات الأصوات الحقيقية: رقم الليلة ورقم الجملة، والملف في a/v_01-1.mp3
const REC = {}; ['01-1', '01-3', '02-1', '02-4', '03-2', '04-2', '05-2', '06-3', '07-4', '08-4', '09-2', '10-3', '11-3', '12-4', '01-2', '02-2', '03-1', '04-4', '05-1', '07-3', '09-1', '10-2', '11-2', '12-2', '01-4', '03-4', '06-4', '09-4', '10-4', '11-4', '02-3', '07-2', '10-1', '03-3', '11-1', '04-1', '04-3', '05-3', '05-4', '06-1', '09-3', '12-1', '12-3'].forEach(k => { REC[k] = `a/v_${k}.mp3`; });
const QG = [[['boss', 'كده الناس تعرف إننا أهل كرم.'], ['waiter', 'من أول دقيقة؟ طب أفطر الأول!']], [['regular', 'النعناع بيهضّم، والحساب بيهضّم الباقي.'], ['boss', 'ركّز يا زيكا، الدرج مستني.']], [['waiter', 'كرسي زيادة، يعني رجلين زيادة!'], ['coal', 'شاي قبل الصفارة، ومحدش يزعل.']], [['hurry', 'هدوء وذوق، هو ده الكلام.'], ['waiter', 'زيه زي غيره.. بس أنا هبتسم أكتر.']], [['guest', 'زفّة؟ ده أنا اللي بزفّ الناس!'], ['guest', 'الهدوء جميل، لحد ما أبدأ أغنّي.']], [['bride', 'الله على الشربات! والعريس بيقول شكرًا.'], ['groom', 'طبلة؟ وسّعوا، أنا برقص!']], [['seller', 'الفوانيس دي نورها رومانسي، وسعرها مش رومانسي.'], ['miser', 'الحكايات ببلاش، يبقى أنا قاعد.']], [['waiter', 'أنا بطلع حلو من اليمين.. ومن الشمال.. ومن ورا.'], ['boss', 'منيو بالصور؟ فكرة تتلف في شال.']], [['dj', 'روقان؟ حاضر، هوطّي نص درجة.'], ['dj', 'هيصة! قولوا للجيران آسفين مقدمًا.']], [['coal', 'نار زيادة، وأنا ليها.'], ['n3', 'حمص ببلاش؟ أنا جبت العيلة!']], [['miser', 'عرض؟ على إيه؟ وبكام؟ ومين اللي هيدفع؟'], ['boss', 'سعر واحد، وكلمة واحدة.']], [['regular', 'هتوحشونا والله، خدوا بالكم من نفسكم.'], ['waiter', 'لآخر نفس؟ ده أنا نفسي قصير يا معلمة!']]], quipOf = (n, j) => QUIPS.night[n] ? QUIPS.night[n][j] : __talk.qg(n, j) || QG[n % 12][j];
let N = 0, i = 0, timer = 0, full = '', typing = false, au = null;
const hush = () => { window.__snd && __snd.hush(); if (au) { au.pause(); au = null; } };
function speak(id, f) { hush(); if (cfg.snd && REC[id]) { const a = au = new Audio(REC[id]); a.onloadedmetadata = () => { if (au === a) f(a.duration); }; a.play().catch(() => {}); } else if (window.__snd) __snd.say(NIGHTS[N].l[i][0], NIGHTS[N].l[i][1], 1); }
/* الشخصيات مجسمات حية. الصور للموبايل اللي مفيهوش 3D بس */
let rd3 = 0, PR = [], live = null, raf = 0, lt = 0;
function run3(t) { raf = 0; if (!live || E3.cur !== live) return; const dt = Math.min(.05, (t - lt) / 1000 || .016); lt = t; if (!T.paused && !document.hidden) E3.frame(dt); raf = requestAnimationFrame(run3); }
function up3() { if (live || !E3.ok || !$('story').classList.contains('show')) return; $('stage').innerHTML = ''; $('stage').classList.add('d3'); live = E3.talk($('stage'), { q: cfg.gfx, all: [...new Set(NIGHTS[N].l.map(x => x[0]))], night: (SKY[NIGHTS[N].bg] || 'n') === 'n' }); if (PR.length) live.put(PR); if (typing) live.say(NIGHTS[N].l[i][0]); lt = performance.now(); if (!raf) raf = requestAnimationFrame(run3); }
function end3() { if (live && E3.cur === live) E3.stop(); live = null; cancelAnimationFrame(raf); raf = 0; $('stage').classList.remove('d3'); }
function cast(k) { // المتكلم واللي قدامه
  const l = NIGHTS[N].l, prev = l.slice(0, i).reverse().find(x => x[0] !== k), next = l.slice(i + 1).find(x => x[0] !== k), other = (prev || next)[0]; const pair = PR; let two = pair.includes(k) && pair.includes(other) ? pair : pair[0] === k || pair[1] === other ? [k, other] : pair[1] === k || pair[0] === other ? [other, k] : [k, other];
  PR = two; if (live) { live.put(two); return live.say(k); }
  $('stage').innerHTML = two.map(x => `<img data-k="${x}" src="a/t_${x}_a.png" alt="" class="${x === k ? 'on talk' : ''}">`).join('');
}
function done() { typing = false; clearInterval(timer); $('line').textContent = full; if (live) live.quiet(); const e = $('stage').querySelector('.on'); if (e) { e.classList.remove('talk'); e.src = `a/t_${e.dataset.k}_a.png`; } $('choice').innerHTML = `<button class="btn" id="nxB">${i < NIGHTS[N].l.length - 1 ? 'وبعدين؟' : 'يلا بينا'}</button>`; $('nxB').onclick = ev => { ev.stopPropagation(); step(); }; }
function line() {
  const [k, t] = NIGHTS[N].l[i]; full = t; typing = true; cast(k); $('who').style.display = ''; $('who').textContent = NAMES[k]; $('choice').innerHTML = ''; let c = 0; $('line').innerHTML = '';
  clearInterval(timer); const tick = () => { if (T.paused) return; c++; if (live) live.ch(t[c - 1]); $('line').innerHTML = ''; $('line').append(t.slice(0, c)); const r = document.createElement('span'); r.textContent = t.slice(c); $('line').append(r); const e = $('stage').querySelector('.on'); if (e && c % 3 === 0) e.src = `a/t_${k}_${c % 6 ? 'b' : 'a'}.png`; if (c >= t.length) done(); }; timer = setInterval(tick, 42);
  speak(String(N + 1).padStart(2, '0') + '-' + (i + 1), d => { if (!typing || full !== t) return; clearInterval(timer); timer = setInterval(tick, Math.max(25, d * 920 / t.length)); }); // الكتابة تمشي مع الصوت
}
function step() { hush(); i++; if (i < NIGHTS[N].l.length) return line(); ask(); }
function ask() { if (live) live.quiet(1); const [q, ...o] = NIGHTS[N].q; $('stage').querySelectorAll('img').forEach(e => { e.className = 'on'; }); $('who').textContent = 'القرار ليك'; $('line').textContent = q; $('choice').innerHTML = o.map((x, j) => `<button class="btn ${j ? 'b' : ''}" data-o="${j}">${x[0]}<small style="display:block;font:600 14px/1.5 'Readex Pro',Tahoma,sans-serif;text-shadow:none">${x[1]}</small></button>`).join(''); $('choice').querySelectorAll('[data-o]').forEach(b => { b.onclick = e => { e.stopPropagation(); goal(+b.dataset.o); }; }); }
function goal(j) {
  const n = NIGHTS[N], c = n.q[j + 1], k = nightCfg(N, j, cfg.carry === false), r = quipOf(N, j); T.modal(`<h2>${n.t}</h2><p style="text-align:center;font-size:17px">اخترت: ${c[0]}<br><span style="color:#ffd88a">${c[1]}</span></p><div class="vis"><img src="a/t_${r[0]}_b.png" alt="${NAMES[r[0]]}"><p>${r[1]}</p></div><div class="game" style="display:block"><h3 style="font-size:25px">هدف الليلة</h3><p style="font-size:17px">${goalText(N, k)}</p><h3 style="font-size:25px;margin-top:10px">لو كسبت</h3><p style="font-size:17px;color:#ffd88a">${n.win}</p></div><button class="btn" id="mA">افتح الباب</button>`);
  window.__snd && __snd.say(r[0], r[1], 1); $('mA').onclick = () => { T.shut(); close(); window.__play.begin(N, j); };
}
/* خلفية كل محافظة: نهار أو ليل، ومطرة أو فرح فوقها */
const SKY = { day: 'd', street: 'd', sea: 'd' }; function scene(n) { const g = Math.floor(n / 12), b = NIGHTS[n].bg, e = $('stBg'); e.className = b; e.style.backgroundImage = `url(a/g_${g}_${SKY[b] || 'n'}.webp)`; e.style.animation = 'none'; void e.offsetWidth; e.style.animation = ''; }
function open(n) { window.__street && __street.hush(); N = n; i = 0; PR = []; end3(); $('stage').innerHTML = ''; NIGHTS[n].l.forEach(([k]) => ['a', 'b'].forEach(m => { new Image().src = `a/t_${k}_${m}.png`; })); $('stT').textContent = `الليلة ${n % 12 + 1}: ${NIGHTS[n].t}`; scene(n); $('story').classList.add('show'); if (rd3) up3(); line(); if (!rd3) E3.ready.then(() => { rd3 = 1; up3(); }); }
function close() { hush(); end3(); clearInterval(timer); typing = false; $('story').classList.remove('show'); }
$('talk').onclick = () => { if (typing) done(); };
$('stX').onclick = () => { close(); window.__play.lobby(); };
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
window.__story = { hush, open, scene, sky: n => `a/g_${Math.floor(n / 12)}_${SKY[NIGHTS[n].bg] || 'n'}.webp` };
}
