// صوت اللعبة: جو القهوة، والمؤثرات، والراديو، وكلام الشخصيات
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg; cfg.vol = Object.assign({ amb: .7, rad: .45, fx: .85 }, cfg.vol); cfg.rad = Object.assign({ on: true, i: 0, my: false }, cfg.rad);
const TR = [['r_2', 'قعدة طرب', 'كمنجات وقانون وناي، مقام راست'], ['r_1', 'تقسيم عود', 'عود لوحده، مقام بياتي'], ['r_4', 'ليلة على البحر', 'سمسمية وناي'], ['r_3', 'بلدي يا واد', 'أكورديون وطبلة']];
/* كل محطة بتتفتح من صفحتها الرسمية. [الاسم، الأيقونة، الصفحة] */
const MAS = 'https://www.maspero.eg/stream/', LIVE = [['القرآن الكريم', 'ic_quran', MAS + 7], ['إذاعة الأغاني', 'ic_kawkab', MAS + 13], ['راديو 9090', 'ic_mic', 'https://www.9090.fm/webradioplayer/playerpu.htm'], ['شعبي إف إم', 'ic_tabla', 'https://95-fm.com/ar'], ['راديو هيتس', 'ic_note', 'https://radiohits882.com/ar'], ['نايل إف إم', 'ic_head', 'https://www.nilefm.com/listen-live'], ['أون سبورت', 'ic_ball', 'https://www.youtube.com/channel/UC3YeF_zhPp8fW03PkyY9vHQ/live'], ['الشباب والرياضة', 'it_radio', MAS + 11], ['الشرق الأوسط', 'ic_street', MAS + 16]];
const app = () => !!window.Kahwety, canLive = () => !!window.KahwetyRadio2;
let ready = false, amb = null, rad = null, live = '', my = [], url = null, voice = null, vEnd = 0; const mk = (f, loop) => { const a = new Audio(f); a.loop = !!loop; a.preload = 'auto'; a.volume = 0; return a; };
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
function tick() {
  if (!ready) return; const S = window.__play && __play.S, story = $('story').classList.contains('show'), off = !cfg.snd || T.paused || document.hidden, talk = (voice && !voice.paused) || story, d = talk ? .4 : 1;
  ambience(S && S.cfg.room[0] === 'a' ? 1 : 0, off ? 0 : cfg.vol.amb * d * (S ? .8 : .35)); if (cfg.rad.on && !live && !rad) tune(cfg.rad.i); if (rad) fade(rad, off || !cfg.rad.on || live ? 0 : cfg.vol.rad * d * (story ? .4 : 1));
}
setInterval(tick, 90); const wake = () => { ready = true; tick(); }; if (app()) wake(); else addEventListener('pointerdown', wake, { once: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) { [amb && amb.a, amb && amb.b, rad, voice].forEach(a => a && a.pause()); } });
/* أغانيك من الموبايل: بتتحفظ على جهازك إنت بس */
const db = () => new Promise((y, n) => { const r = indexedDB.open('kahwety', 1); r.onupgradeneeded = () => r.result.createObjectStore('songs', { keyPath: 'id', autoIncrement: true }); r.onsuccess = () => y(r.result); r.onerror = () => n(r.error); });
const tx = async (m, f) => { const d = await db(); return new Promise((y, n) => { const s = d.transaction('songs', m), r = f(s.objectStore('songs')); s.oncomplete = () => y(r.result); s.onerror = () => n(s.error); }); };
const load = async () => { try { my = await tx('readonly', s => s.getAll()); } catch (e) {} }; load();
async function add(files) { for (const f of files) { const x = { name: f.name.replace(/\.[^.]+$/, '').slice(0, 60), blob: f }; try { x.id = await tx('readwrite', s => s.add({ name: x.name, blob: f })); } catch (e) { x.id = -Math.random(); } my.push(x); } if (files.length) { cfg.rad.my = true; cfg.rad.on = true; tune(my.length - files.length); } }
function openLive(i) { const [name, , url] = LIVE[i]; if (rad) rad.pause(); live = name; window.KahwetyRadio2.postMessage(JSON.stringify({ url, name })); }
window.__live = on => { live = on ? live || 'لايف' : ''; };
/* شاشة الراديو */
function panel() {
  const l = list(), cur = cfg.rad.on ? live || l[cfg.rad.i % l.length][1] : 'مقفول';
  T.modal(`<h2>الراديو</h2><div class="rdo"><img src="a/it_radio.png" alt=""><div><b id="rdN"></b><span>${live ? 'لايف' : cfg.rad.my && my.length ? 'أغانيك' : 'إذاعة القهوة'}</span></div></div><div class="rdb"><button data-a="next" aria-label="اللي بعدها">التالي</button><button data-a="on">${cfg.rad.on ? 'اقفله' : 'شغّله'}</button></div>
  <h3>محطات لايف</h3>${app() && !canLive() ? '<p class="nt2">محتاجة آخر نسخة من التطبيق. نزّل الـ APK الجديد وهتشتغل.</p>' : `<div class="stg">${LIVE.map(([t, ic, u], i) => canLive() ? `<button data-l="${i}" class="${live === t ? 'on' : ''}"><img src="a/${ic}.png" alt="">${t}</button>` : `<a href="${u}" target="_blank" rel="noopener"><img src="a/${ic}.png" alt="">${t}</a>`).join('')}</div><p class="nt2">بتفتح من صفحة المحطة نفسها، وبتسحب من باقة النت.</p>`}
  <h3>إذاعة القهوة</h3><div class="stl">${TR.map((t, i) => `<button data-t="${i}" class="${!live && cfg.rad.on && !(cfg.rad.my && my.length) && cfg.rad.i === i ? 'on' : ''}"><b>${t[1]}</b><span>${t[2]}</span></button>`).join('')}</div>
  <h3>أغانيك</h3>${my.length ? `<div class="stl">${my.map((x, i) => `<div class="sg1"><button data-m="${i}" class="${!live && cfg.rad.on && cfg.rad.my && cfg.rad.i === i ? 'on' : ''}"><b></b></button><button class="rm" data-r="${i}" aria-label="شيل الأغنية">شيل</button></div>`).join('')}</div>` : '<p class="nt2">عندك أغاني على الموبايل؟ ضيفها وهتشتغل في راديو القهوة.</p>'}${app() && !canLive() ? '' : '<label class="btn b" style="display:grid;place-items:center;font-size:21px">ضيف أغاني من جهازك<input type="file" id="rdF" accept="audio/*" multiple hidden></label>'}
  <h3>مستوى الصوت</h3>${[['rad', 'الراديو'], ['amb', 'دوشة القهوة'], ['fx', 'الكلام والمؤثرات']].map(([k, t]) => `<label class="vl">${t}<input type="range" min="0" max="1" step=".05" data-v="${k}" value="${cfg.vol[k]}"></label>`).join('')}<button class="btn" id="mA">تمام</button>`);
  const b = $('mbox'); $('rdN').textContent = cur; b.querySelectorAll('[data-m] b').forEach((e, i) => { e.textContent = my[i].name; }); $('mA').onclick = () => { b.onclick = b.oninput = null; T.shut(); }; const f = $('rdF'); if (f) f.onchange = async () => { await add([...f.files]); panel(); };
  b.oninput = e => { const k = e.target.dataset.v; if (k) { cfg.vol[k] = +e.target.value; T.save(); } };
  b.onclick = async e => { const x = e.target.closest('button[data-a],button[data-t],button[data-l],button[data-m],button[data-r]'); if (!x) return; const d = x.dataset, y = b.scrollTop, stop = () => { if (live && canLive()) KahwetyRadio2.postMessage('stop'); live = ''; }; wake();
    if (d.a === 'on') { stop(); cfg.rad.on = !cfg.rad.on; if (cfg.rad.on && !rad) tune(cfg.rad.i); } if (d.a === 'next') { stop(); cfg.rad.on = true; tune(cfg.rad.i + 1); } if (d.t) { stop(); cfg.rad.on = true; cfg.rad.my = false; tune(+d.t); } if (d.m) { stop(); cfg.rad.on = true; cfg.rad.my = true; tune(+d.m); } if (d.r) { const s = my.splice(+d.r, 1)[0]; try { await tx('readwrite', q => q.delete(s.id)); } catch (e) {} if (cfg.rad.my) { if (!my.length) cfg.rad.my = false; tune(0); } } if (d.l) { cfg.rad.on = true; openLive(+d.l); } T.save(); if ($('mbox').querySelector('.rdo')) { panel(); $('mbox').scrollTop = y; } };
}
$('tRad').onclick = panel;
window.__snd = { fx, say, hush, idx, panel, MAP, TR, HAS, get radio() { return rad; }, get amb() { return amb && amb[amb.cur]; } };
}
