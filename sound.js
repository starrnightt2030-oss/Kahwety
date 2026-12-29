// صوت اللعبة: جو القهوة، والمؤثرات، والراديو، وكلام الشخصيات
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg; cfg.vol = Object.assign({ amb: .7, rad: .45, fx: .85 }, cfg.vol); cfg.rad = Object.assign({ on: true, i: 0, my: false }, cfg.rad);
const TR = [['r_2', 'قعدة طرب', 'كمنجات وقانون وناي، مقام راست'], ['r_1', 'تقسيم عود', 'عود لوحده، مقام بياتي'], ['r_4', 'ليلة على البحر', 'سمسمية وناي'], ['r_3', 'بلدي يا واد', 'أكورديون وطبلة']];
/* البث المباشر بتاع كل محطة، بيشتغل جوه اللعبة على طول من غير صفحات. [الاسم، الأيقونة، البث] */
const LIVE = [['القرآن الكريم', 'ic_quran', 'https://stream.radiojar.com/8s5u5tpdtwzuv'], ['نغم إف إم', 'ic_kawkab', 'https://ahmsamir.radioca.st/stream'], ['راديو 9090', 'ic_mic', 'https://9090streaming.mobtada.com/9090FMEGYPT'], ['شعبي إف إم', 'ic_tabla', 'https://radio95.radioca.st/;'], ['راديو هيتس', 'ic_note', 'https://radiohits882.radioca.st/;'], ['نايل إف إم', 'ic_head', 'https://audio.nrpstream.com/listen/nile_fm/radio.mp3'], ['أون سبورت', 'ic_ball', 'https://carina.streamerr.co:2020/stream/OnSportFM']];
const app = () => !!window.Kahwety, canLive = () => !!window.KahwetyRadio2;
let ready = false, amb = null, rad = null, lv = null, live = LIVE.some(x => x[0] === cfg.rad.live) ? cfg.rad.live : '', my = [], url = null, voice = null, vEnd = 0; const mk = (f, loop) => { const a = new Audio(f); a.loop = !!loop; a.preload = 'auto'; a.volume = 0; return a; };
const go = a => a && a.paused && a.play().catch(() => {}), fade = (a, v) => { const d = v - a.volume; a.volume = Math.max(0, Math.min(1, Math.abs(d) < .02 ? v : a.volume + d * .3)); if (a.volume <= .005 && v === 0) a.pause(); else go(a); };
/* مؤثرات */
const pool = {}; function fx(n, v = 1) { if (!cfg.snd || T.paused) return; const p = pool[n] = pool[n] || { i: 0, l: [0, 1, 2].map(() => new Audio(`a/s_${n}.mp3`)) }; const a = p.l[p.i++ % 3]; a.volume = Math.min(1, v * cfg.vol.fx); try { a.currentTime = 0; } catch (e) {} a.play().catch(() => {}); }
const MAP = { tile: ['glass', .5], chk: ['clink', .4], bas: ['coin', .7], win: ['win', .7], dice: ['dice', .7], card: ['card', .6] };
/* كلام الشخصيات: عدد الجُمل اللي اتسجلت من أول قايمة كل شخصية في lines.js */
const HAS = {};
const idx = (k, t) => { k = VO.SAME[k] || k; const i = (LINES[k] || []).indexOf(t); return i >= 0 && i < (HAS[k] || 0) ? `a/l_${k}_${String(i + 1).padStart(3, '0')}.mp3` : ''; };
function say(k, t, force) { const f = idx(k, t); if (!f || !cfg.snd || T.paused) return false; if (voice && !voice.paused && !force) return false; hush(); voice = new Audio(f); voice.volume = Math.min(1, cfg.vol.fx * 1.1); voice.play().catch(() => {}); return true; }
const hush = () => { if (voice) { voice.pause(); voice = null; } };
/* الجو: نسختين فوق بعض عشان التكرار مايبانش */
function ambience(kind, v) { if (!amb || amb.kind !== kind) { if (amb) [amb.a, amb.b].forEach(x => x.pause()); amb = { kind, a: mk(`a/s_amb${kind}.mp3`), b: mk(`a/s_amb${kind}.mp3`), cur: 'a' }; } const c = amb[amb.cur], o = amb[amb.cur === 'a' ? 'b' : 'a']; if (c.duration && c.currentTime > c.duration - 1.8) { o.currentTime = 0; amb.cur = amb.cur === 'a' ? 'b' : 'a'; } fade(amb[amb.cur], v); fade(amb[amb.cur === 'a' ? 'b' : 'a'], 0); }
const list = () => cfg.rad.my && my.length ? my.map(x => [x.id, x.name]) : TR;
function tune(i) { const l = list(); cfg.rad.i = (i + l.length) % l.length; T.save(); if (rad) rad.pause(); if (url) URL.revokeObjectURL(url); url = null; const src = l === TR || !cfg.rad.my ? `a/${l[cfg.rad.i][0]}.mp3` : url = URL.createObjectURL(my[cfg.rad.i].blob); rad = mk(src); rad.onended = () => tune(cfg.rad.i + 1); rad.onerror = () => { if (cfg.rad.my) { cfg.rad.my = false; tune(0); } }; }
/* أصواتي: ملفات اللاعب بيحطها من موبايله مكان أصوات اللعبة. بتتخزن على جهازه بس ومابتطلعش برّه */
const OWN = { theme: 'مقدمة اللعبة', zaffa: 'زفة الفرح', call: 'نداء القهوجي', lamp: 'بتاع اللمبات', candy: 'غزل البنات', roba: 'الروبابيكيا', gas: 'الأنابيب', oil: 'الزيت المستعمل', lift: 'بتاع اللفت', karo: 'البطيخ', veg: 'الخضار', erk: 'العرقسوس', fol: 'الفل', hawi: 'الحاوي', none: 'مش مستعمل' };
const GUESS = [['zaffa', /زف[ةه]/], ['call', /قهوجي/], ['lamp', /لمب/], ['candy', /غزل/], ['roba', /روبا|بيكيا|كراكيب/], ['oil', /زيت/], ['lift', /لفت/], ['gas', /[أا]نابيب|[أا]نبوب/], ['erk', /سوس/], ['karo', /بطيخ|كارو/], ['veg', /خضار|قوط[ةه]/], ['hawi', /حاوي/], ['theme', /مقدم[ةه]|تتر|القهو[ةه]/]], guess = n => (GUESS.find(x => x[1].test(n)) || ['none'])[0];
let own = [], dbOk = false; const ownUrl = x => x.url = x.url || URL.createObjectURL(x.blob);
function ownPlay(k, one) { const l = one ? [one] : own.filter(x => x.k === k); if (!l.length) return null; const x = l[Math.floor(Math.random() * l.length)], a = new Audio(ownUrl(x)), go0 = () => { try { a.currentTime = Math.min(x.at || 0, Math.max(0, (a.duration || 1e9) - .5)); } catch (e) {} }; a.volume = 0; a.onloadedmetadata = go0; a.onended = () => { go0(); a.play().catch(() => {}); }; return a; }
const ownSave = async x => { const { id, k, name, blob, at } = x; try { await tx('readwrite', q => q.put({ id, k, name, blob, at, own: 1 })); } catch (e) {} };
async function ownAdd(files) { for (const f of files) { const x = { id: 'own:' + Date.now() + ':' + Math.random().toString(36).slice(2, 7), k: guess(f.name), name: f.name.replace(/\.[^.]+$/, '').replace(/_+/g, ' ').trim().slice(0, 70), blob: f, at: 0 }; own.push(x); await ownSave(x); } if (own.some(x => x.k === 'theme')) reTheme(); }
/* نداء القهوجي: 4 ثواني من التسجيل مع كل طلب */
let shoutA = null; function shout() { if (!cfg.snd || T.paused || (shoutA && !shoutA.paused)) return false; const a = ownPlay('call'); if (!a) return false; shoutA = a; a.volume = cfg.vol.fx; a.onended = null; a.play().catch(() => {}); setTimeout(() => a.pause(), 4000); return true; }
/* مقدمة اللعبة: بتبدأ من أولها أول ما اللعبة تفتح وكل ما ترجع للقائمة الرئيسية. ممكن تتبدل بملف من الموبايل، وبيفضل على الجهاز بس */
let thm = null, thHome = false, thMute = false, said = false;
function theme(off, d) {
  const home = !(window.__play && __play.S) && !T.G && !$('story').classList.contains('show'); if (!dbOk) return home;
  if (home && !thHome) { thMute = false; if (thm) reTheme(); if (!said) { said = true; setTimeout(() => say('coal', VO.STAFF.coal.intro), 1500); } } thHome = home;
  const on = home && !thMute && cfg.thm !== false; if (on && !thm) thm = ownPlay('theme') || mk('a/theme.mp3', 1); if (thm) fade(thm, on && !off ? Math.min(1, cfg.vol.rad * 1.7) * d : 0); return on;
}
function reTheme() { if (thm) { thm.onended = null; thm.pause(); } thm = null; }
function tick() {
  if (!ready) return; const S = window.__play && __play.S, story = $('story').classList.contains('show'), off = !cfg.snd || T.paused || document.hidden, talk = (voice && !voice.paused) || story, d = talk ? .4 : 1;
  ambience(S && S.cfg.room[0] === 'a' ? 1 : 0, off ? 0 : cfg.vol.amb * d * (S ? .8 : .35)); const zf = !!(window.__street && __street.zaf), th = theme(off, d) || zf; if (!th && cfg.rad.on && !live && !rad) tune(cfg.rad.i); liveTick(off || th, cfg.vol.rad * d * (story ? .4 : 1)); if (rad) fade(rad, off || th || !cfg.rad.on || live ? 0 : cfg.vol.rad * d * (story ? .4 : 1));
}
setInterval(tick, 90); const wake = () => { ready = true; tick(); }; if (app()) wake(); else addEventListener('pointerdown', wake, { once: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) { [amb && amb.a, amb && amb.b, rad, voice, thm].forEach(a => a && a.pause()); lvEnd(); } });
/* أغانيك من الموبايل: بتتحفظ على جهازك إنت بس */
const db = () => new Promise((y, n) => { const r = indexedDB.open('kahwety', 1); r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
const tx = async (m, f) => { const d = await db(); return new Promise((y, n) => { const s = d.transaction('songs', m), r = f(s.objectStore('songs')); s.oncomplete = () => y(r.result); s.onerror = () => n(s.error); }); };
const load = async () => { try { const l = await tx('readonly', s => s.getAll()), mine = x => x.own; own = l.filter(mine); my = l.filter(x => !mine(x)); } catch (e) {} dbOk = true; }; load();
async function add(files) { for (const f of files) { const x = { name: f.name.replace(/\.[^.]+$/, '').slice(0, 60), blob: f }; try { x.id = await tx('readwrite', s => s.add({ name: x.name, blob: f })); } catch (e) { x.id = -Math.random(); } my.push(x); } if (files.length) { cfg.rad.my = true; cfg.rad.on = true; tune(my.length - files.length); } }
/* المحطة اللايف: بتبدأ أول ما تختارها، ولو وقفت بترجع للبث من أوله مش من الكاش */
let lvS = '', lvT = 0;
const lvEnd = () => { if (lv) { lv.onplaying = lv.onwaiting = lv.onerror = null; lv.pause(); lv.removeAttribute('src'); lv.load(); lv = null; } lvS = ''; };
function lvShow(st) { lvS = st; const e = $('rdS'); if (e) { e.textContent = LST[st]; e.className = 'ls ' + st; } if (st === 'on' || st === 'bad') toast(st === 'on' ? live : `${live} مش بترد دلوقتي`, st); }
const LST = { wait: 'بتتوصل..', on: 'لايف دلوقتي', bad: app() ? 'المحطة مش بترد. اتأكد من النت أو جرّب غيرها.' : 'المحطات اللايف بتشتغل في التطبيق على الموبايل.' };
let toT = 0; function toast(t, k) { let e = $('rdT'); if (!e) { e = document.createElement('div'); e.id = 'rdT'; e.innerHTML = '<img src="a/it_radio.png" alt=""><b></b>'; document.body.append(e); } if ($('rdS') && T.shown()) return; e.lastChild.textContent = t; e.classList.add('show'); clearTimeout(toT); toT = setTimeout(() => e.classList.remove('show'), 3200); }
function lvStart() { lvEnd(); const s = LIVE.find(x => x[0] === live); if (!s) { live = ''; return; } const a = lv = new Audio(s[2]); a.volume = 0; lvT = Date.now(); lvS = 'wait'; a.onplaying = () => { if (lvS !== 'on') lvShow('on'); }; a.onwaiting = () => { lvT = Date.now(); if (lvS === 'on') { lvS = 'wait'; const e = $('rdS'); if (e) { e.textContent = LST.wait; e.className = 'ls wait'; } } }; a.onerror = () => lvShow('bad'); a.play().catch(e => { if (lv === a && e.name === 'NotSupportedError') lvShow('bad'); }); }
function liveTick(off, v) { if (!live || !cfg.rad.on || off) { if (lv) lvEnd(); return; } if (!lv) return lvStart(); if (lvS === 'bad') return; if (lvS === 'wait' && Date.now() - lvT > 20000) { lv.pause(); return lvShow('bad'); } fade(lv, v); }
function openLive(i) { thMute = true; if (rad) rad.pause(); live = cfg.rad.live = LIVE[i][0]; cfg.rad.on = true; lvStart(); }
/* شاشة الراديو */
function panel() {
  const l = list(), th = thHome && !thMute && cfg.thm !== false, cur = th ? 'مقدمة اللعبة' : cfg.rad.on ? live || l[cfg.rad.i % l.length][1] : 'مقفول';
  T.modal(`<h2>الراديو</h2><div class="rdo"><img src="a/it_radio.png" alt=""><div><b id="rdN"></b><span ${live && cfg.rad.on && !th ? `id="rdS" class="ls ${lvS || 'wait'}"` : ''}>${th ? 'بتشتغل في القائمة الرئيسية' : live && cfg.rad.on ? LST[lvS || 'wait'] : cfg.rad.my && my.length ? 'أغانيك' : 'إذاعة القهوة'}</span></div></div><div class="rdb"><button data-a="next" aria-label="اللي بعدها">التالي</button><button data-a="on">${cfg.rad.on || th ? 'اقفله' : 'شغّله'}</button></div>
  <h3>محطات لايف</h3><div class="stg">${LIVE.map(([t, ic], i) => `<button data-l="${i}" class="${!th && live === t && cfg.rad.on ? 'on' : ''}"><img src="a/${ic}.png" alt="">${t}</button>`).join('')}</div><p class="nt2">اختار المحطة وهتشتغل على طول. بتسحب من باقة النت.</p>
  <h3>إذاعة القهوة</h3><div class="stl">${TR.map((t, i) => `<button data-t="${i}" class="${!th && !live && cfg.rad.on && !(cfg.rad.my && my.length) && cfg.rad.i === i ? 'on' : ''}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('')}</div>
  <h3>أغانيك</h3>${my.length ? `<div class="stl">${my.map((x, i) => `<div class="sg1"><button data-m="${i}" class="${!th && !live && cfg.rad.on && cfg.rad.my && cfg.rad.i === i ? 'on' : ''}"><b></b></button><button class="rm" data-r="${i}" aria-label="شيل الأغنية">شيل</button></div>`).join('')}</div>` : '<p class="nt2">عندك أغاني على الموبايل؟ ضيفها وهتشتغل في راديو القهوة.</p>'}${app() && !canLive() ? '' : '<label class="btn b" style="display:grid;place-items:center;font-size:21px">ضيف أغاني من جهازك<input type="file" id="rdF" accept="audio/*" multiple hidden></label>'}
  <h3>أصواتي</h3><p class="nt2">حط تسجيلاتك مكان أصوات اللعبة: المقدمة، والزفة، ونداء القهوجي، والبياعين. بتفضل على موبايلك إنت بس.</p><div class="rdb"><button data-h="own">أصواتي${own.length ? ` (${own.length})` : ''}</button><button data-h="sw">${cfg.thm === false ? 'شغّل المقدمة' : 'اقفل المقدمة'}</button></div>
  <h3>مستوى الصوت</h3>${[['rad', 'الراديو'], ['amb', 'دوشة القهوة'], ['fx', 'الكلام والمؤثرات']].map(([k, t]) => `<label class="vl">${t}<input type="range" min="0" max="1" step=".05" data-v="${k}" value="${cfg.vol[k]}"></label>`).join('')}<button class="btn" id="mA">تمام</button>`);
  const b = $('mbox'); $('rdN').textContent = cur; b.querySelectorAll('[data-m] b').forEach((e, i) => { e.textContent = my[i].name; }); $('mA').onclick = () => { b.onclick = b.oninput = null; T.shut(); }; const f = $('rdF'); if (f) f.onchange = async () => { await add([...f.files]); thMute = true; panel(); };
  b.oninput = e => { const k = e.target.dataset.v; if (k) { cfg.vol[k] = +e.target.value; T.save(); } };
  b.onclick = async e => { const x = e.target.closest('button[data-a],button[data-t],button[data-l],button[data-m],button[data-r],button[data-h]'); if (!x) return; const d = x.dataset, y = b.scrollTop, stop = () => { live = cfg.rad.live = ''; lvEnd(); }; wake();
    if (d.h === 'own') return mineP(); if (d.h === 'sw') { cfg.thm = cfg.thm === false; thMute = false; } if (d.t || d.m || d.a) { if (d.a === 'on' && th) cfg.rad.on = true; thMute = true; } if (d.a === 'on') { cfg.rad.on = !cfg.rad.on; if (!cfg.rad.on) lvEnd(); else if (live) lvStart(); else if (!rad) tune(cfg.rad.i); } if (d.a === 'next') { cfg.rad.on = true; if (live) openLive((LIVE.findIndex(x => x[0] === live) + 1) % LIVE.length); else tune(cfg.rad.i + 1); } if (d.t) { stop(); cfg.rad.on = true; cfg.rad.my = false; tune(+d.t); } if (d.m) { stop(); cfg.rad.on = true; cfg.rad.my = true; tune(+d.m); } if (d.r) { const s = my.splice(+d.r, 1)[0]; try { await tx('readwrite', q => q.delete(s.id)); } catch (e) {} if (cfg.rad.my) { if (!my.length) cfg.rad.my = false; tune(0); } } if (d.l) openLive(+d.l); T.save(); if ($('mbox').querySelector('.rdo')) { panel(); $('mbox').scrollTop = y; } };
}
/* شاشة أصواتي: كل ملف بيشتغل فين، وبيبدأ من أنهي ثانية */
let tryA = null; const tryOff = () => { if (tryA) { tryA.onended = null; tryA.pause(); tryA = null; } };
function mineP() {
  tryOff(); T.modal(`<h2>أصواتي</h2><p class="nt2">اختار الملفات كلها مرة واحدة، وهتتوزّع لوحدها من أساميها. لو ملف في مكان غلط غيّره من القايمة.</p><label class="btn" style="display:grid;place-items:center">ضيف ملفات<input type="file" id="owF" accept="audio/*" multiple hidden></label>${own.map((x, i) => `<div class="ow"><b></b><select data-s="${i}" aria-label="الصوت ده بتاع مين">${Object.entries(OWN).map(([k, n]) => `<option value="${k}" ${k === x.k ? 'selected' : ''}>${n}</option>`).join('')}</select><div class="owT"><button data-m="-1" data-i="${i}" aria-label="ارجع ثانية">−</button><span>يبدأ من ${x.at || 0} ث</span><button data-m="1" data-i="${i}" aria-label="قدّم ثانية">+</button><button data-p="${i}">اسمع</button><button data-d="${i}" class="rm">شيل</button></div></div>`).join('') || '<p style="text-align:center">لسه مافيش ملفات.</p>'}<button class="btn b" id="mB">رجوع</button>`);
  const b = $('mbox'); b.querySelectorAll('.ow > b').forEach((e, i) => { e.textContent = own[i].name; }); const again = () => { const y = b.scrollTop; mineP(); b.scrollTop = y; };
  $('owF').onchange = async e => { await ownAdd([...e.target.files]); again(); }; $('mB').onclick = () => { b.onclick = b.onchange = b.oninput = null; tryOff(); panel(); }; b.oninput = null;
  b.onchange = e => { const i = e.target.dataset.s; if (i === undefined) return; own[+i].k = e.target.value; ownSave(own[+i]); reTheme(); };
  b.onclick = async e => { const x = e.target.closest('button[data-m],button[data-p],button[data-d]'); if (!x) return; const d = x.dataset, hear = o => { tryOff(); thMute = true; tryA = ownPlay('', o); tryA.volume = .9; tryA.play().catch(() => {}); };
    if (d.p) { const on = x.textContent === 'وقّف'; tryOff(); b.querySelectorAll('[data-p]').forEach(q => { q.textContent = 'اسمع'; }); if (!on) { hear(own[+d.p]); x.textContent = 'وقّف'; } }
    if (d.m) { const o = own[+d.i]; o.at = Math.max(0, (o.at || 0) + +d.m); ownSave(o); x.parentNode.querySelector('span').textContent = `يبدأ من ${o.at} ث`; hear(o); b.querySelectorAll('[data-p]').forEach(q => { q.textContent = q.dataset.p === d.i ? 'وقّف' : 'اسمع'; }); }
    if (d.d) { const o = own.splice(+d.d, 1)[0]; try { await tx('readwrite', q => q.delete(o.id)); } catch (er) {} reTheme(); again(); } };
}
$('tRad').onclick = panel;
window.__snd = { fx, say, hush, idx, panel, MAP, TR, HAS, get radio() { return rad; }, get theme() { return thm; }, own: k => ownPlay(k), get files() { return own; }, shout, guess, tick, get live() { return [live, lvS, lv]; }, get amb() { return amb && amb[amb.cur]; } };
}
