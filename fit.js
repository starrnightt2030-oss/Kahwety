/* مقاس واحد مظبوط لكل الشاشات: الصفحة بتاخد عرض وارتفاع تصميم ثابتين تقريبًا، والشاشة بتكبّرهم أو تصغّرهم.
   موبايل صغير، طويل، مطوي، تابلت، طولي أو عرضي: كله بيشوف نفس التصميم كامل.
   html بياخد land في العرض و port في الطول، وكل تنسيق العرض في fit.css */
{
const V = document.querySelector('meta[name=viewport]'), R = document.documentElement; let last = '';
/* المقاس الحقيقي للشاشة، مهما كان التكبير الحالي */
/* التطبيق القديم مايعرفش مقاس التصميم، فبيفضل على عرض الموبايل زي ما هو */
const can = !window.Kahwety || !!window.KahwetyTurn;
const real = () => { const v = window.visualViewport, s = v ? v.scale : 1; return [Math.round(innerWidth * s), Math.round(innerHeight * s)]; };
/* طولي: أقل مساحة 375×690. عرضي: 760×412. التابلت بيكبر بس مش بنفس النسبة، عشان يبان فيه مساحة أكتر */
const scale = (w, h) => { const s = w > h ? Math.min(w / 760, h / 412) : Math.min(w / 375, h / 690); return s > 1 ? Math.pow(s, .72) : Math.max(.6, s); };
function fit() {
  const [w, h] = real(); if (!w || !h) return; const land = w > h; R.classList.toggle('land', land); R.classList.toggle('port', !land);
  if (!can) return; const s = scale(w, h), k = Math.round(w / s), z = (w / k).toFixed(4), t = Math.abs(s - 1) < .02 ? 'width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no' : `width=${k},initial-scale=${z},minimum-scale=${z},maximum-scale=${z},user-scalable=no`;
  if (t !== last) { last = t; V.content = t; }
}
fit(); addEventListener('resize', fit); /* 0 مع الموبايل، 1 طولي، 2 عرضي */
const turn = v => window.KahwetyTurn && KahwetyTurn.postMessage(['auto', 'port', 'land'][v || 0]);
try { const v = (JSON.parse(localStorage.shella || '{}') || {}).turn; if (v) turn(v); } catch (e) {}
/* ===== القائمة الرئيسية: كل اللي فيها لازم يبان مهما زاد الكلام والكروت =====
   بنقيس آخر شريط تحت، ولو نزل برّه الشاشة بنضغط درجة درجة (ft1..ft3 في fit.css)، وفي الآخر بنصغّر الكل */
const el = i => document.getElementById(i); let on = 0;
const level = n => { for (let i = 1; i < 4; i++) R.classList.toggle('ft' + i, i <= n); };
function lobby() {
  on = 0; const L = el('lobby'), D = el('dockH'), N = el('tN'); if (!L || !D || !L.clientHeight) return;
  const P = el('plank'); P.classList.remove('w2'); R.style.removeProperty('--lz'); let n = 0;
  const two = () => { if (N) P.classList.toggle('w2', N.offsetHeight > parseFloat(getComputedStyle(N).lineHeight) * 1.5); }, over = () => D.offsetTop + D.offsetHeight - L.clientHeight;
  for (; n < 4; n++) { level(n); P.classList.remove('w2'); two(); if (over() <= 1) break; }
  if (n > 3) for (let z = .95; z > .59 && over() > 1; z -= .05) R.style.setProperty('--lz', z.toFixed(2));
  R.classList.toggle('hs', el('hero').offsetHeight < 308);
  for (const i of ['pM', 'pS2']) el(i) && el(i).parentElement.classList.toggle('lg', el(i).textContent.length > 6);
  const a = el('ecoA'), d = el('ecoD'); if (a && d) { const c = a.children.length; d.hidden = a.hidden || c < 3; d.innerHTML = '<i></i>'.repeat(Math.ceil(c / 2)); dots(); }
}
function dots() { const a = el('ecoA'), d = el('ecoD'); if (!d || d.hidden) return; const k = Math.round(Math.abs(a.scrollLeft) / Math.max(1, a.clientWidth)), l = d.children; for (let i = 0; i < l.length; i++) l[i].className = i === Math.min(k, l.length - 1) ? 'on' : ''; }
const soon = () => { if (!on) on = requestAnimationFrame(lobby); };
addEventListener('DOMContentLoaded', () => {
  const L = el('lobby'); if (!L) return; new ResizeObserver(soon).observe(L); const m = new MutationObserver(soon);
  ['ecoS', 'ecoA', 'tOn', 'tiles', 'tN', 'tT', 'pM'].forEach(i => el(i) && m.observe(el(i), { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] }));
  el('ecoA').addEventListener('scroll', dots, { passive: true }); document.fonts && document.fonts.ready.then(soon); soon();
});
window.__fit = { lobby, turn, fit, scale, real, get land() { return R.classList.contains('land'); } };
}
