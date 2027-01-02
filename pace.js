/* إيقاع الفريمات: كل حلقات الرسم في اللعبة بتمشي على إيقاع واحد ثابت مع شاشة الموبايل.
   شاشة 60: كل كادر. 90: كل كادر. 120: كادر وكادر (60 ثابتة من غير سخونة). ولو الموبايل مش ملاحق بننزل درجة ثابتة بدل ما الحركة تتقطّع.
   لازم يتحمّل قبل أي ملف بيستخدم requestAnimationFrame */
{
const nat = window.requestAnimationFrame.bind(window); let Q = new Map(), now = null, id = 0, on = 0, last = 0, run = 0, vt = 0, per = 16.667, slow = 0, gap = 0, D = [], chain = 0;
const base = () => { let n = 1; while (1000 / per / n > 100) n++; return n; }, most = () => Math.max(base(), Math.floor(1000 / per / 29)), div = () => Math.min(most(), base() + slow);
/* سرعة الشاشة: أقصر مسافة متكررة بين نبضتين */
const beat = d => { if (d < 4 || d > 60) return; D.push(d); if (D.length < 40) return; D.sort((a, b) => a - b); const p = D[6]; D = []; per = Math.max(5.5, Math.min(17.2, Math.abs(p - per) < 1 ? per + (p - per) * .3 : p)); };
const arm = () => { if (!on) { on = 1; nat(tick); } };
function tick(t) {
  on = 0; if (chain) beat(t - last); last = t; chain = Q.size > 0; if (!Q.size) return; const d = t - run, n = div();
  if (d > 0 && d < per * (n - .5)) return arm();
  /* الوقت اللي بيوصل للحركة بيمشي بعدد نبضات كامل، فالخطوة متساوية حتى لو النبضة اتأخرت مللي */
  gap = d; run = t; if (d > 200 || Math.abs(t - vt) > per * 2.5) vt = Math.max(vt, t); else { vt += Math.max(1, Math.round(d / per)) * per; vt += (t - vt) * .1; }
  const L = now = Q; Q = new Map(); for (const [i, f] of L) if (L.has(i)) { try { f(vt); } catch (e) { setTimeout(() => { throw e; }); } } now = null; if (Q.size) arm(); else chain = 0;
}
window.requestAnimationFrame = f => { Q.set(++id, f); arm(); return id; };
window.cancelAnimationFrame = i => { Q.delete(i); now && now.delete(i); };
window.__pace = { get gap() { return gap; }, get goal() { return div() * per; }, get hz() { return 1000 / per; }, get fps() { return 1000 / per / div(); }, get slow() { return slow; }, set slow(v) { slow = Math.max(0, Math.min(most() - base(), v | 0)); }, get room() { return base() + slow < most(); } };
}
