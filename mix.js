// منسّق الأصوات: مصدر واحد بس يغنّي في المرة. on = شغال دلوقتي، وhold = حاجز الليلة ولسه دوره ماجاش
// اللي ليه أولوية أعلى هو اللي يتسمع، والراديو يسكت طول ما فيه حاجة حية، ومفيش فقرة تبدأ غير لما اللي قبلها يخلص
{
const L = [], yes = (s, k) => { try { return !!(s[k] && s[k]()); } catch (e) { return false; } };
const add = (n, p, on, hold) => { const i = L.findIndex(s => s.n === n); if (i >= 0) L.splice(i, 1); L.push({ n, p, on, hold }); L.sort((a, b) => b.p - a.p); };
const lead = () => (L.find(s => yes(s, 'on')) || { n: '' }).n, held = me => L.some(s => s.n !== me && yes(s, 'hold'));
window.__mix = { add, lead, held, mine: n => { const k = lead(); return !k || k === n; }, free: me => !L.some(s => s.n !== me && (yes(s, 'on') || yes(s, 'hold'))), get live() { return !!lead() || L.some(s => s.q !== 0 && yes(s, 'hold')); } };
}
