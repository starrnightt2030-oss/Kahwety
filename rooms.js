// قواعد اللعب بالكود، من غير رسم ولا نت: كل موبايل بيعيد نفس السجل بنفس الترتيب فيوصل لنفس الحالة بالظبط
(function (root) {
const Rules = typeof module !== 'undefined' ? require('./rules.js') : root.Rules, { Dom, Taw, Bas, Sha, copy, shuffle } = Rules;
/* عشوائية متفق عليها: القواعد بتستخدم Math.random، فبنبدّلها لحظة التنفيذ بس */
const rng = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const mix = (a, b) => { let h = (a ^ Math.imul(b + 1, 0x9E3779B1)) | 0; h = Math.imul(h ^ h >>> 16, 0x85ebca6b); h = Math.imul(h ^ h >>> 13, 0xc2b2ae35); return h ^ h >>> 16; };
const luck = (seed, f) => { const o = Math.random; Math.random = rng(seed | 0); try { return f(); } finally { Math.random = o; } };

/* ===== كلمات الجاسوس ===== */
const WORDS = [
  ['أماكن', ['قهوة بلدي', 'الأهرامات', 'محطة مصر', 'كورنيش النيل', 'خان الخليلي', 'الملاهي', 'المستشفى', 'المطار', 'السينما', 'المصيف', 'الجامعة', 'الفرن', 'محطة البنزين', 'ستاد القاهرة', 'المترو', 'السوبر ماركت', 'حديقة الحيوان', 'قاعة أفراح', 'المحكمة', 'الميكروباص']],
  ['أكل', ['كشري', 'ملوخية', 'محشي', 'طعمية', 'فتة', 'حواوشي', 'بيتزا', 'سمك مشوي', 'كوارع', 'مكرونة بشاميل', 'شاورما', 'ممبار', 'فسيخ', 'بامية', 'كبدة إسكندراني', 'فراخ بانيه', 'مسقعة', 'فطير مشلتت', 'فول مدمس', 'برجر']],
  ['مشاريب وحلو', ['شاي بالنعناع', 'قهوة مظبوط', 'عصير قصب', 'سحلب', 'كركديه', 'تمر هندي', 'كنافة', 'بسبوسة', 'أم علي', 'آيس كريم', 'رز بلبن', 'قطايف', 'زلابية', 'كحك العيد', 'سوبيا', 'حلاوة المولد', 'جاتوه', 'غزل البنات']],
  ['شغلانات', ['دكتور', 'سواق تاكسي', 'حلاق', 'ظابط', 'مدرس', 'طباخ', 'سباك', 'محامي', 'لاعب كورة', 'مذيع', 'جزار', 'ميكانيكي', 'طيار', 'مأذون', 'نجار', 'بواب', 'ترزي', 'منادي سيارات', 'مطرب أفراح', 'صياد']],
  ['حاجات في البيت', ['الريموت', 'التلاجة', 'المكنسة', 'البوتاجاز', 'المروحة', 'الغسالة', 'المخدة', 'الشبشب', 'النيش', 'المراية', 'الكنبة', 'التكييف', 'الطاسة', 'المنبه', 'السجادة', 'الأنبوبة', 'الشاحن', 'الدولاب']],
  ['حيوانات', ['قطة', 'حمار', 'جمل', 'أسد', 'قرد', 'تمساح', 'فيل', 'ديك', 'أرنب', 'حصان', 'سلحفة', 'خروف العيد', 'دلفين', 'جاموسة', 'ببغان', 'عقرب', 'بطة', 'نمر']],
  ['مناسبات', ['فرح', 'سبوع', 'عيد ميلاد', 'أول يوم رمضان', 'صلاة العيد', 'شم النسيم', 'المولد', 'نتيجة الثانوية', 'ماتش الأهلي والزمالك', 'خطوبة', 'حنة', 'رحلة مدرسة', 'عزومة عيلة', 'مقابلة شغل', 'ليلة الامتحان', 'نقل عفش']],
  ['رياضة ولعب', ['كورة قدم', 'سباحة', 'ملاكمة', 'تنس', 'شطرنج', 'دومينو', 'طاولة', 'بلايستيشن', 'بلياردو', 'السبع طوب', 'استغماية', 'رفع أثقال', 'كاراتيه', 'سباق عربيات', 'بولينج', 'نط الحبل']]
];
const ASK = ['بتشوفه كل يوم؟', 'ينفع يتشال في الشنطة؟', 'الأطفال بيحبوه؟', 'غالي ولا رخيص؟', 'آخر مرة كانت إمتى؟', 'تحب تعيش من غيره؟', 'له صوت؟', 'صيفي ولا شتوي؟', 'بيفكّرك بمين؟', 'تستعمله لوحدك ولا مع ناس؟', 'لونه إيه غالبًا؟', 'ممكن تلاقيه في القهوة؟', 'توصفه بكلمة واحدة؟', 'تهديه لحد بتحبه؟'];
const STEP = { read: 45e3, ask: 75e3, ans: 75e3, vote: 60e3, guess: 45e3 };
/* توزيعة الجاسوس، وبتستخدم كمان للموبايل الواحد اللي بيلف على القاعدين */
function deal(n, used = []) {
  let all = []; WORDS.forEach((c, i) => c[1].forEach((w, j) => { if (!used.includes(i + '.' + j)) all.push([i, j]); })); if (!all.length) WORDS.forEach((c, i) => c[1].forEach((w, j) => all.push([i, j])));
  const [c, w] = all[Math.floor(Math.random() * all.length)], word = WORDS[c][1][w], opts = shuffle(shuffle(WORDS[c][1].filter(x => x !== word)).slice(0, 7).concat(word));
  return { id: c + '.' + w, cat: WORDS[c][0], word, spy: Math.floor(Math.random() * n), first: Math.floor(Math.random() * n), opts };
}
const Spy = {
  start(n, used, t) { const d = deal(n, used); return { g: 'spy', n, ...d, ph: 'read', at: t, ok: Array(n).fill(false), from: d.first, last: -1, to: -1, qs: [], call: [], votes: Array(n).fill(-1), acc: -1, done: null, turn: -1 }; },
  go(s, ph, t) { s.ph = ph; s.at = t; if (ph === 'vote') s.votes = Array(s.n).fill(-1); },
  due: s => STEP[s.ph] ? s.at + STEP[s.ph] : 0,
  turnTo(s, k, t) { s.last = s.from; s.from = k; s.to = -1; if (s.qs.length >= s.n * 2) Spy.go(s, 'vote', t); else Spy.go(s, 'ask', t); },
  tally(s, t) {
    const c = Array(s.n).fill(0); s.votes.forEach(v => { if (v >= 0) c[v]++; }); const m = Math.max(...c), top = c.map((x, i) => x === m ? i : -1).filter(i => i >= 0);
    s.acc = m && top.length === 1 ? top[0] : -1; if (s.acc === s.spy) Spy.go(s, 'guess', t); else Spy.end(s, 'free');
  },
  /* free: الجاسوس فلت. word: عرف الكلمة. caught: اتمسك */
  end(s, how, g = -1) { const p = Array(s.n).fill(0); if (how === 'free') p[s.spy] = 3; else if (how === 'word') p[s.spy] = 2; else p.forEach((_, i) => { if (i !== s.spy) p[i] = 1 + (s.votes[i] === s.spy ? 1 : 0); }); s.ph = 'end'; s.done = { how, pts: p, guess: g, match: -1 }; },
  move(s, p, a, t) {
    const me = p >= 0; if (s.done) return false;
    if (a.k === 'ok' && me && s.ph === 'read' && !s.ok[p]) { s.ok[p] = true; if (s.ok.every(Boolean)) Spy.go(s, 'ask', t); return true; }
    if (a.k === 'q' && s.ph === 'ask' && p === s.from && Number.isInteger(a.to) && a.to !== p && a.to >= 0 && a.to < s.n && (s.n < 4 || a.to !== s.last)) { s.to = a.to; s.qs.push({ f: p, to: a.to, q: txt(a.t, 90), a: null, at: t }); Spy.go(s, 'ans', t); return true; }
    if (a.k === 'an' && s.ph === 'ans' && p === s.to) { s.qs[s.qs.length - 1].a = txt(a.t, 90); Spy.turnTo(s, p, t); return true; }
    if (a.k === 'call' && me && (s.ph === 'ask' || s.ph === 'ans') && s.qs.length >= Math.min(3, s.n) && !s.call.includes(p)) { s.call.push(p); if (s.call.length > s.n / 2) Spy.go(s, 'vote', t); return true; }
    if (a.k === 'v' && me && s.ph === 'vote' && Number.isInteger(a.s) && a.s !== p && a.s >= 0 && a.s < s.n && s.votes[p] < 0) { s.votes[p] = a.s; if (s.votes.every(v => v >= 0)) Spy.tally(s, t); return true; }
    if (a.k === 'g' && p === s.spy && ['ask', 'ans', 'guess'].includes(s.ph) && s.opts.includes(a.w)) { Spy.end(s, a.w === s.word ? 'word' : 'caught', a.w); return true; }
    /* الوقت خلص: أي موبايل يزق الدور، وختم السيرفر هو الحكم */
    if (a.k === 'due' && a.ph === s.ph && Spy.due(s) && t >= Spy.due(s)) {
      if (s.ph === 'read') Spy.go(s, 'ask', t); else if (s.ph === 'ask') Spy.turnTo(s, (s.from + 1) % s.n, t); else if (s.ph === 'ans') { s.qs[s.qs.length - 1].a = ''; Spy.turnTo(s, s.to, t); } else if (s.ph === 'vote') Spy.tally(s, t); else Spy.end(s, 'caught'); return true;
    }
    return false;
  }
};
const name = (t, n = 16) => txt(t, 60).replace(/[<>&"'`]/g, '').slice(0, n), pic = f => /^@?[a-z0-9_]{1,15}$/.test(f) ? f : 'waiter';
const txt = (t, n) => String(t == null ? '' : t).replace(/\s+/g, ' ').trim().slice(0, n);

/* ===== ألعاب الترابيزة ===== */
const same = (a, b) => a && b && Math.min(...a) === Math.min(...b) && Math.max(...a) === Math.max(...b), W = i => i ? 'b' : 'w';
const mir = i => i === 0 || i === 99 ? i : 25 - i, mirM = m => ({ f: mir(m.f), t: mir(m.t), d: m.d });
const GAME = {
  dom: {
    n: [2, 4], modes: ['bal', 'am'],
    start(g, old) { const d = old && old.done && old.done.match < 0 ? old : null, s = Dom.start(g.st.length, g.m, d ? d.score : [0, 0], d && d.done.w >= 0 ? d.done.w : -1); s.c = 0; return s; },
    move(s, p, a) { // بيرجّع وصف الحركة للرسم
      if (p !== s.turn) return null; const L = Dom.legal(s), out = { p };
      if (a.m === 'd') { if (L.length || !s.stock.length) return null; out.m = 'd'; Dom.draw(s); }
      else { const m = L.find(x => same(s.hands[p][x.i], a.t) && x.e === a.e); if (!m) return null; const was = s.main.length ? s.c : 0; out.m = 'p'; out.t = s.hands[p][m.i].slice(); out.e = m.e; out.gain = Dom.play(s, m).gain; s.c = m.e === 'L' ? was + 1 : was; }
      out.pass = []; while (!s.done && !Dom.legal(s).length && !s.stock.length) { out.pass.push(s.turn); Dom.pass(s); } return out;
    },
    ai(s) { const m = Dom.ai(s); return m ? { m: 'p', t: s.hands[s.turn][m.i], e: m.e } : { m: 'd' }; },
    view(s, k) { const v = copy(s), n = s.n, r = a => a.map((_, i) => a[(i + k) % n]), sw = a => k % 2 ? [a[1], a[0]] : a; v.hands = r(v.hands); v.lacks = r(v.lacks); v.turn = (s.turn - k + n) % n; v.score = sw(v.score); if (v.done) { v.done.pips = r(v.done.pips); if (s.done.w >= 0) v.done.w = (s.done.w - k + n) % n; if (s.done.match >= 0) v.done.match = s.done.match ^ (k % 2); } return v; },
    act: (a, k, n) => ({ ...a, p: (a.p - k + n) % n, pass: a.pass.map(x => (x - k + n) % n) })
  },
  taw: {
    n: [2], modes: ['ada', 'mah', '31'],
    start(g, old) { const d = old && old.done && old.done.match < 0 ? old : null; return Taw.start(g.m, d ? d.score : [0, 0], d && d.done.w >= 0 ? W(d.done.w) : W(Math.floor(Math.random() * 2))); },
    who: s => s.turn === 'w' ? 0 : 1,
    flip(s) { s.dice = []; s.rolled = []; s.turn = s.turn === 'w' ? 'b' : 'w'; },
    move(s, p, a) {
      if (p !== GAME.taw.who(s)) return null;
      if (a.m === 'r') { if (s.dice.length || s.rolled.length) return null; Taw.roll(s); const out = { p, m: 'r', d: s.rolled.slice() }; if (!Taw.legal(s).length) { out.none = true; if (!Taw.finish(s)) GAME.taw.flip(s); } return out; }
      if (!s.rolled.length || !Array.isArray(a.l) || a.l.length > 4) return null; const c = Taw.clone(s); c.score = s.score.slice();
      for (const x of a.l) { const m = Taw.legal(c).find(q => q.f === x[0] && q.t === x[1] && q.d === x[2]); if (!m || c.off[c.turn] === 15) return null; Taw.apply(c, m); } if (c.off[c.turn] !== 15 && Taw.legal(c).length) return null;
      Object.assign(s, c); if (!Taw.finish(s)) GAME.taw.flip(s); return { p, m: 'm', l: a.l.map(x => ({ f: x[0], t: x[1], d: x[2] })) };
    },
    ai(s) { return s.rolled.length ? { m: 'm', l: Taw.ai(s).map(m => [m.f, m.t, m.d]) } : { m: 'r' }; },
    view(s, k) { const v = copy(s); if (!k) return v; const o = c => c === 'w' ? 'b' : c === 'b' ? 'w' : '', q = x => ({ w: x.b, b: x.w, pin: o(x.pin) }); v.pts = v.pts.map((_, i) => i ? q(s.pts[25 - i]) : q(s.pts[0])); v.bar = { w: s.bar.b, b: s.bar.w }; v.off = { w: s.off.b, b: s.off.w }; v.turn = o(s.turn); v.score = [s.score[1], s.score[0]]; if (v.done) { if (v.done.w >= 0) v.done.w ^= 1; if (v.done.match >= 0) v.done.match ^= 1; } return v; },
    act: (a, k) => ({ ...a, p: a.p ^ k, l: a.l && k ? a.l.map(mirM) : a.l }),
    /* نقلة اللاعب من على شاشته، لترقيم السجل */
    raw: (a, k) => a.l && k ? { ...a, l: a.l.map(([f, t, d]) => [mir(f), mir(t), d]) } : a
  },
  bas: {
    n: [2], modes: [''],
    start(g, old) { const d = old && old.done && old.done.match < 0 ? old : null; return Bas.start(d ? d.score : [0, 0], d ? 1 - d.first : Math.floor(Math.random() * 2), d ? d.done.carry : 0); },
    move(s, p, a) { if (p !== s.turn || !a.c) return null; const i = s.hands[p].findIndex(c => c.r === a.c.r && c.s === a.c.s); if (i < 0) return null; const r = Bas.play(s, i); return { p, m: 'c', c: r.card, basra: r.basra }; },
    ai: s => ({ c: s.hands[s.turn][Bas.ai(s)] }),
    view(s, k) { const v = copy(s); if (!k) return v; for (const f of ['hands', 'piles', 'basra', 'score']) v[f].reverse(); v.turn = 1 - s.turn; v.first = 1 - s.first; if (s.last >= 0) v.last = 1 - s.last; if (v.done) { v.done.rows.reverse(); if (s.done.match >= 0) v.done.match = 1 - s.done.match; } return v; },
    act: (a, k) => ({ ...a, p: a.p ^ k })
  },
  sha: {
    n: [4], modes: [''],
    start() { const s = Sha.start(4); s.hk = Math.floor(Math.random() * 1e4); return s; },
    move(s, p, a) { if (p !== s.turn || !Number.isInteger(a.i)) return null; const f = Sha.from(s); if (a.i < 0 || a.i >= s.hands[f].length) return null; const r = Sha.draw(s, a.i); return { p, m: 's', i: a.i, from: f, pair: r.pair, card: r.card }; },
    ai: s => ({ i: Math.floor(Math.random() * s.hands[Sha.from(s)].length) }),
    view(s, k) { const v = copy(s), r = i => (i - k + 4) % 4; v.hands = s.hands.map((_, i) => v.hands[(i + k) % 4]); v.turn = r(s.turn); v.out = s.out.map(r); if (v.done) v.done.loser = r(s.done.loser); return v; },
    act: (a, k) => ({ ...a, p: (a.p - k + 4) % 4, from: (a.from - k + 4) % 4 })
  },
  spy: { n: [3, 4, 5, 6, 7, 8, 9, 10], modes: [''] }
};
const turnOf = (g, s) => s.done ? -1 : g === 'taw' ? GAME.taw.who(s) : s.turn;

/* ===== الأوضة ===== */
const make = () => ({ g: null, s: null, r: 0, wins: {}, used: [], chat: [], moved: 0 });
/* e = { i, u, t, a }. بيعدّل R وبيرجّع { k, ... } لو الحدث اتقبل، أو null لو اترفض */
function step(R, e) {
  const a = e.a || {}, G = R.g, g = G && GAME[G.k], seat = G ? G.st.findIndex(x => x.u === e.u) : -1;
  if (a.k === 'say') { const t = txt(a.t, 120); if (!t) return null; const m = { u: e.u, t, at: e.t }; R.chat.push(m); if (R.chat.length > 60) R.chat.shift(); return { k: 'say', ...m }; }
  if (a.k === 'go') {
    if (G && !R.s.done) return null; const d = GAME[a.g], st = Array.isArray(a.st) ? a.st : []; if (!d || !d.n.includes(st.length) || !d.modes.includes(a.m || '')) return null;
    const us = st.filter(x => x && x[0]).map(x => x[0]); if (!us.length || new Set(us).size !== us.length || (a.g === 'spy' && us.length !== st.length)) return null;
    R.g = { k: a.g, m: a.m || '', sd: a.sd | 0, st: st.map(x => ({ u: x[0] || '', n: name(x[1]) || 'زيكا', f: pic(x[2] || ''), bot: !x[0] })) }; R.r = e.i; R.moved = e.t;
    luck(mix(a.sd | 0, e.i), () => { R.s = a.g === 'spy' ? Spy.start(st.length, R.used, e.t) : d.start(R.g, null); }); if (a.g === 'spy') R.used.push(R.s.id); return { k: 'go' };
  }
  if (!G || a.r !== R.r) return null;
  if (a.k === 'end') { if (!R.s.done && seat < 0) return null; R.g = R.s = null; return { k: 'end', u: e.u }; }
  if (a.k === 'next') { if (!R.s.done || seat < 0) return null; R.r = e.i; R.moved = e.t; luck(mix(G.sd, e.i), () => { R.s = G.k === 'spy' ? Spy.start(G.st.length, R.used, e.t) : g.start(G, R.s); }); if (G.k === 'spy') R.used.push(R.s.id); return { k: 'go' }; }
  if (a.k === 'bot') { const x = G.st[a.s]; if (!x || x.bot || G.k === 'spy') return null; x.bot = true; return { k: 'bot', s: a.s }; }
  if (a.k === 'me') { if (seat < 0 || !G.st[seat].bot) return null; G.st[seat].bot = false; return { k: 'me', s: seat }; }
  if (R.s.done) return null; let out = null;
  if (G.k === 'spy') { if (!Spy.move(R.s, seat, a, e.t)) return null; out = { k: 'spy', a: a.k, p: seat }; }
  else { if (a.k !== 'mv') return null; const p = Number.isInteger(a.s) ? a.s : seat, x = G.st[p]; if (!x || (p !== seat && !x.bot)) return null; const m = luck(mix(G.sd, e.i), () => g.move(R.s, p, a)); if (!m) return null; out = { k: 'mv', m }; }
  R.moved = e.t; if (R.s.done) score(R); return out;
}
/* مكاسب القعدة: بالجولة، وبالنقط في الجاسوس */
function score(R) { const { g: G, s } = R, add = (i, v) => { const u = G.st[i] && G.st[i].u; if (u && v) R.wins[u] = (R.wins[u] || 0) + v; }; if (G.k === 'spy') return s.done.pts.forEach((v, i) => add(i, v)); if (G.k === 'sha') return G.st.forEach((_, i) => { if (i !== s.done.loser) add(i, 1); }); const w = G.k === 'bas' ? (s.done.rows[0].sum === s.done.rows[1].sum ? -1 : s.done.rows[0].sum > s.done.rows[1].sum ? 0 : 1) : s.done.w; if (w >= 0) G.st.forEach((_, i) => { if (i % 2 === w % 2) add(i, 1); }); }
const api = { GAME, Spy, WORDS, ASK, STEP, make, step, turnOf, deal, luck, rng, mix, txt, name, pic };
if (typeof module !== 'undefined') module.exports = api; else root.Rooms = api;
})(this);
