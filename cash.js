// شكل الفلوس: ورق من 5 لـ 200 وجنيه معدن (الصور من tool/money/notes.js). عرض كل ورقة بنسبة مقاسها الحقيقي
{
const W = { 5: 145, 10: 132, 20: 137, 50: 160, 100: 165, 200: 165 }, T = { 10: 69, 20: 69, 200: 72 };
const face = (v, cls = '', x = '', b = '') => `<img class="nqd nqd${v} ${cls}" src="a/mn_${v}${b}.webp" alt="" style="--w:${(W[v] || 165) / 165};aspect-ratio:${W[v] || 1}/${W[v] ? T[v] || 70 : 1};${x}">`;
/* أي مبلغ بورق حقيقي، من الكبير للصغير */
const split = v => { const l = []; for (const n of [200, 100, 50, 20, 10, 5, 1]) while (v >= n) { l.push(n); v -= n; } return l; };
/* اللي الزبون دفعه: ورقة بتتقلب من ضهرها لوشها، أو كام ورقة مفرودين وعددهم */
function pay(v) {
  const l = split(v), s = l.slice(0, 4), at = i => `transform-origin:20% 100%;left:${i * 4}px;top:${4 + i * 3}px;rotate:${(i - (s.length - 1) / 2) * 5}deg;z-index:${i}`;
  return `<span class="pd" role="img" aria-label="${v} جنيه">${l.length === 1 ? face(v, 'mnbk', '', 'b') + face(v, 'mnfr') : s.reverse().map((n, i) => face(n, 'mnfan', at(i))).join('') + `<em>×${l.length}</em>`}</span>`;
}
const hand = l => { const e = document.getElementById('caH'); if (!e) return; if (l.length < e.childElementCount || !l.length) e.innerHTML = ''; const k = l.slice(-6); if (l.length > 6 && e.firstChild) e.firstChild.remove(); if (l.length) e.insertAdjacentHTML('beforeend', face(k[k.length - 1])); };
/* الصور تتحمّل قبل أول حساب، عشان الورق مايظهرش فاضي */
setTimeout(() => [1, ...Object.keys(W)].forEach(v => { new Image().src = `a/mn_${v}.webp`; if (v > 1) new Image().src = `a/mn_${v}b.webp`; }), 2500);
Object.assign(window.__cash = window.__cash || {}, { face, split, pay, hand }); /* نفس الاسم فيه حسابات purse.js */
}
