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
window.__fit = { turn, fit, scale, real, get land() { return R.classList.contains('land'); } };
}
