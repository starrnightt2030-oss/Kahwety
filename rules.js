// قواعد الدومينو والطاولة والكوتشينة ومواقيت الصلاة، من غير أي رسم
(function (root) {
const shuffle = (a, r = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sum = a => a.reduce((x, y) => x + y, 0);
const copy = o => JSON.parse(JSON.stringify(o));

/* ===== الدومينو ===== */
const Dom = {
  target: 101,
  start(n, mode, score = [0, 0], starter = -1) {
    const all = []; for (let a = 0; a < 7; a++) for (let b = a; b < 7; b++) all.push([a, b]);
    shuffle(all);
    const s = { g: 'domino', n, mode, hands: [], stock: [], main: [], sp: -1, up: [], dn: [], turn: 0, passes: 0, must: null, score: score.slice(), lacks: Array.from({ length: n }, () => []), done: null };
    for (let i = 0; i < n; i++) s.hands.push(all.splice(0, 7));
    s.stock = all;
    if (starter < 0) { // أول دور: أكبر دوبل هو اللي ينزل
      for (let d = 6; d >= 0 && starter < 0; d--) for (let i = 0; i < n; i++) if (s.hands[i].some(t => t[0] === d && t[1] === d)) { starter = i; s.must = [d, d]; break; }
      if (starter < 0) { let best = -1; s.hands.forEach((h, i) => h.forEach(t => { const v = t[0] + t[1]; if (v > best) { best = v; starter = i; s.must = t.slice(); } })); }
    }
    s.turn = starter; return s;
  },
  ends(s) {
    if (!s.main.length) return [];
    const L = s.main[0], R = s.main[s.main.length - 1], e = [{ e: 'L', v: L[0] }, { e: 'R', v: R[1] }];
    if (s.mode === 'am' && s.sp > 0 && s.sp < s.main.length - 1) {
      const v = s.main[s.sp][0];
      e.push({ e: 'U', v: s.up.length ? s.up[s.up.length - 1][1] : v }, { e: 'D', v: s.dn.length ? s.dn[s.dn.length - 1][1] : v });
    }
    return e;
  },
  legal(s, p = s.turn) {
    const out = [], h = s.hands[p];
    if (!s.main.length) { h.forEach((t, i) => { if (!s.must || (t[0] === s.must[0] && t[1] === s.must[1])) out.push({ i, e: 'C' }); }); return out; }
    const ends = Dom.ends(s);
    h.forEach((t, i) => ends.forEach(e => { if (t[0] === e.v || t[1] === e.v) out.push({ i, e: e.e }); }));
    return out;
  },
  open(s) { // مجموع الأطراف للأمريكاني
    const m = s.main; if (!m.length) return 0;
    if (m.length === 1) return m[0][0] + m[0][1];
    const v = (t, x) => t[0] === t[1] ? 2 * x : x, l = m[0], r = m[m.length - 1];
    let k = v(l, l[0]) + v(r, r[1]);
    for (const a of [s.up, s.dn]) if (a.length) { const t = a[a.length - 1]; k += v(t, t[1]); }
    return k;
  },
  play(s, mv) {
    const p = s.turn, t = s.hands[p].splice(mv.i, 1)[0].slice(); s.must = null; s.passes = 0;
    const face = (v, inner) => (t[0] === v) === inner ? t : [t[1], t[0]];
    const dbl = t[0] === t[1];
    if (mv.e === 'C') { s.main.push(t); if (dbl) s.sp = 0; }
    else if (mv.e === 'L') { const v = s.main[0][0]; s.main.unshift(t[1] === v ? t : [t[1], t[0]]); if (s.sp >= 0) s.sp++; else if (dbl) s.sp = 0; }
    else if (mv.e === 'R') { const v = s.main[s.main.length - 1][1]; s.main.push(face(v, true)); if (s.sp < 0 && dbl) s.sp = s.main.length - 1; }
    else { const a = mv.e === 'U' ? s.up : s.dn, v = a.length ? a[a.length - 1][1] : s.main[s.sp][0]; a.push(face(v, true)); }
    let gain = 0;
    if (s.mode === 'am') { const k = Dom.open(s); if (k && k % 5 === 0) { gain = k; s.score[p % 2] += k; } }
    if (!s.hands[p].length) Dom.finish(s, p, false); else if (Dom.dead(s)) Dom.close(s); else s.turn = (p + 1) % s.n;
    return { gain, tile: t };
  },
  /* القفلة: الرقم اللي على الأطراف نزل كله، فمفيش حتة برّه تركب، لا في إيد حد ولا في السوق. محدش يسحب، والعدّ على طول */
  dead(s) { if (!s.main.length) return false; const e = Dom.ends(s).map(x => x.v), no = t => !e.includes(t[0]) && !e.includes(t[1]); return s.stock.every(no) && s.hands.every(h => h.every(no)); },
  close(s) { const pips = s.hands.map(h => sum(h.flat())), m = Math.min(...pips), w = pips.indexOf(m); Dom.finish(s, pips.some((x, i) => x === m && i % 2 !== w % 2) ? -1 : w, true); },
  /* اللي بيسحب بان إنه مامعاهوش الأطراف دي */
  draw(s) { const t = s.stock.pop(); s.lacks[s.turn] = Dom.ends(s).map(e => e.v); s.hands[s.turn].push(t); return t; },
  pass(s) {
    s.lacks[s.turn].push(...Dom.ends(s).map(e => e.v)); s.passes++; s.turn = (s.turn + 1) % s.n;
    if (s.passes >= s.n) Dom.close(s);
  },
  finish(s, w, blocked) {
    const pips = s.hands.map(h => sum(h.flat())); let pts = 0;
    if (w >= 0) { pts = sum(pips.filter((_, i) => i % 2 !== w % 2)); if (s.mode === 'am') pts = Math.round(pts / 5) * 5; s.score[w % 2] += pts; }
    s.done = { w, blocked, pts, pips, match: Dom.winner(s) };
  },
  winner(s) { const [a, b] = s.score; return Math.max(a, b) >= Dom.target && a !== b ? (a > b ? 0 : 1) : -1; },
  /* المعلم: بيتخيل ورق الباقيين من غير ما يبص عليه (حسب اللي نزل واللي عدّوا فيه)، ويكمّل الدور عشرات المرات، ويختار اللي بيكسب أكتر */
  think(s, ms = 220, most = 400) {
    const p = s.turn, mv = Dom.legal(s); if (mv.length < 2) return mv[0] || null; if (!s.main.length) return Dom.ai(s);
    const base = { ...s, score: s.score.slice() }, sizes = s.hands.map(h => h.length), sc = mv.map(() => 0), pool = s.hands.flatMap((h, i) => i === p ? [] : h).concat(s.stock), t0 = Date.now(); let k = 0;
    const world = () => { for (let q = 0; q < 12; q++) { const d = shuffle(pool.slice()), hs = s.hands.map((h, i) => i === p ? h.map(t => t.slice()) : []); let ok = true; const order = sizes.map((_, i) => i).filter(i => i !== p).sort((a, b) => s.lacks[b].length - s.lacks[a].length); for (const i of order) { for (let j = d.length - 1; j >= 0 && hs[i].length < sizes[i]; j--) if (q > 9 || !d[j].some(v => s.lacks[i].includes(v))) hs[i].push(d.splice(j, 1)[0].slice()); if (hs[i].length < sizes[i]) ok = false; } if (ok) return { hs, d }; } return null; };
    while (k < most && (k < 12 || Date.now() - t0 < ms)) { const w = world(); if (!w) return Dom.ai(s); k++;
      mv.forEach((m, i) => { const c = { ...base, hands: w.hs.map(h => h.slice()), stock: w.d.slice(), main: s.main.slice(), up: s.up.slice(), dn: s.dn.slice(), score: s.score.slice(), lacks: s.lacks.map(l => l.slice()), must: null, done: null }; Dom.play(c, m); let g = 0;
        while (!c.done && g++ < 120) { const L = Dom.legal(c); if (!L.length) { if (c.stock.length) { Dom.draw(c); continue; } Dom.pass(c); continue; } let b = L[0], bv = -1; for (const x of L) { const t = c.hands[c.turn][x.i], v = t[0] + t[1] + (t[0] === t[1] ? 5 : 0) + Math.random() * 6; if (v > bv) { bv = v; b = x; } } Dom.play(c, b); }
        sc[i] += (c.score[p % 2] - s.score[p % 2]) - (c.score[1 - p % 2] - s.score[1 - p % 2]) + (c.done && c.done.w >= 0 ? (c.done.w % 2 === p % 2 ? 12 : -12) : 0); }); }
    return mv[sc.indexOf(Math.max(...sc))];
  },
  /* السوق خلص واللعب راس لراس: ورق الخصم بقى معروف بالعقل، فبيتحسب الدور لآخره بالظبط */
  solve(s, cap = 60000) {
    if (s.n !== 2 || s.stock.length || s.mode !== 'bal' || !s.main.length) return null; const me = s.turn, H = s.hands, P = H.map(h => h.map(t => t[0] + t[1])), all = P.map(sum), memo = new Map(); let cnt = 0;
    const go = (L, R, a, b, p, was) => { // أحسن فرق نقط لصاحب الدور. a ورق اللي عليه الدور، b ورق التاني
      const k = (((L * 7 + R) * 4 + p * 2 + was) * 16384 + a) * 16384 + b; if (memo.has(k)) return memo.get(k); if (++cnt > cap) return NaN; let best = -1e9; const h = H[p], left = (q, m) => { let t = 0; for (let i = 0; i < H[q].length; i++) if (m >> i & 1) t += P[q][i]; return t; };
      for (let i = 0; i < h.length; i++) { if (!(a >> i & 1)) continue; const [x, y] = h[i], na = a & ~(1 << i), O = []; if (x === L) O.push([y, R]); else if (y === L) O.push([x, R]); if (L !== R) { if (x === R) O.push([L, y]); else if (y === R) O.push([L, x]); } for (const [l, r] of O) { const v = na ? -go(l, r, b, na, 1 - p, 0) : left(1 - p, b); if (v !== v) return NaN; if (v > best) best = v; } }
      if (best === -1e9) { if (was) { const m = left(p, a), o = left(1 - p, b); best = m === o ? 0 : m < o ? o : -m; } else { best = -go(L, R, b, a, 1 - p, 1); if (best !== best) return NaN; } } memo.set(k, best); return best;
    };
    if (H[0].length > 14 || H[1].length > 14) return null; const full = H.map(h => (1 << h.length) - 1), L = s.main[0][0], R = s.main[s.main.length - 1][1]; let pick = null, bv = -1e9;
    for (const m of Dom.legal(s)) { const t = H[me][m.i], na = full[me] & ~(1 << m.i), l = m.e === 'L' ? (t[1] === L ? t[0] : t[1]) : L, r = m.e === 'R' ? (t[0] === R ? t[1] : t[0]) : R, v = na ? -go(l, r, full[1 - me], na, 1 - me, 0) : all[1 - me]; if (v !== v) return null; if (v > bv) { bv = v; pick = m; } } return pick;
  },
  /* 1 مبتدئ، 2 هاوي، 3 شاطر، 4 حريف، 5 أسطورة */
  pick(s, lv = 3) {
    const mv = Dom.legal(s); if (mv.length < 2) return mv[0] || null; /* المبتدئ بيمسك التقيل والدوبلات لحد ما تتحسب عليه */
    if (lv < 3) { let b = null, bv = -1e9; for (const m of mv) { const t = s.hands[s.turn][m.i], w = t[0] + t[1] + (t[0] === t[1] ? 3 : 0), v = (lv < 2 ? -w : w) + Math.random() * (lv < 2 ? 9 : 10); if (v > bv) { bv = v; b = m; } } return b; }
    if (lv < 4) return Dom.ai(s); return (lv > 4 && Dom.solve(s)) || Dom.think(s, lv > 4 ? 420 : 90, lv > 4 ? 500 : 45);
  },
  ai(s) {
    const p = s.turn, mv = Dom.legal(s); if (!mv.length) return null; let best = null, bv = -1e9;
    for (const m of mv) {
      const c = copy(s), r = Dom.play(c, m), t = r.tile, h = c.hands[p]; let v = r.gain * 3 + (t[0] + t[1]) * .7 + (t[0] === t[1] ? 4 : 0);
      if (!h.length) v += 1000;
      else { const e = Dom.ends(c); v += 1.6 * h.filter(q => e.some(x => q.includes(x.v))).length;
        for (const x of e) for (let o = 1; o < s.n; o++) if (s.lacks[(p + o) % s.n].includes(x.v)) v += o % 2 ? 3 : -2; }
      v += Math.random() * .5; if (v > bv) { bv = v; best = m; }
    }
    return best;
  }
};

/* ===== الطاولة ===== w = إنت، من 24 لـ 1. b = الخصم، من 1 لـ 24 */
const rel = (c, i) => c === 'w' ? i : 25 - i, abs = rel, opp = c => c === 'w' ? 'b' : 'w';
const Taw = {
  start(mode, score = [0, 0], turn = 'w') {
    const pts = Array.from({ length: 25 }, () => ({ w: 0, b: 0, pin: '' }));
    const put = (c, r, n) => { pts[abs(c, r)][c] = n; };
    for (const c of ['w', 'b']) if (mode === 'ada') { put(c, 24, 2); put(c, 13, 5); put(c, 8, 3); put(c, 6, 5); } else put(c, 24, 15);
    return { g: 'tawla', mode, pts, bar: { w: 0, b: 0 }, off: { w: 0, b: 0 }, turn, dice: [], rolled: [], score: score.slice(), done: null };
  },
  target: m => m === '31' ? 31 : 3,
  roll(s, a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6)) { s.rolled = [a, b]; s.dice = a === b ? [a, a, a, a] : [Math.max(a, b), Math.min(a, b)]; },
  can(s, c, i) { // ينفع ينزل على الخانة؟
    const q = s.pts[i], o = q[opp(c)];
    if (s.mode === 'ada') return o <= 1;
    if (s.mode === '31') return o === 0;
    return q.pin === c ? false : q.pin === opp(c) || o <= 1;
  },
  home(s, c) { if (s.bar[c]) return false; for (let r = 7; r <= 24; r++) if (s.pts[abs(c, r)][c]) return false; return true; },
  ran(s, c) { if (s.off[c]) return true; for (let r = 1; r <= 12; r++) if (s.pts[abs(c, r)][c]) return true; return false; },
  gen(s, d, c = s.turn) {
    const out = [];
    if (s.bar[c]) { const t = abs(c, 25 - d); if (Taw.can(s, c, t)) out.push({ f: 0, t, d }); return out; }
    const home = Taw.home(s, c), hold = s.mode === '31' && !Taw.ran(s, c), at = s.pts[abs(c, 24)][c]; let high = 0;
    for (let r = 24; r >= 1; r--) {
      const i = abs(c, r), q = s.pts[i]; if (!q[c]) continue; if (!high) high = r;
      if (q.pin === c || (hold && r === 24 && at < 15)) continue;
      const n = r - d;
      if (n >= 1) { const t = abs(c, n); if (Taw.can(s, c, t)) out.push({ f: i, t, d }); }
      else if (home && (n === 0 || r === high)) out.push({ f: i, t: 99, d });
    }
    return out;
  },
  apply(s, m, c = s.turn) {
    const o = opp(c); let hit = false, pin = false;
    if (m.f === 0) s.bar[c]--; else { const q = s.pts[m.f]; q[c]--; if (!q[c] && q.pin === o) q.pin = ''; }
    if (m.t === 99) s.off[c]++;
    else { const q = s.pts[m.t]; if (q[o] === 1 && !q.pin) { if (s.mode === 'ada') { q[o] = 0; s.bar[o]++; hit = true; } else if (s.mode === 'mah') { q.pin = o; pin = true; } } q[c]++; }
    s.dice.splice(s.dice.indexOf(m.d), 1); return { hit, pin };
  },
  key: s => s.pts.map(q => q.w + ',' + q.b + q.pin).join('|') + s.bar.w + ';' + s.bar.b + ';' + s.off.w + ';' + s.off.b + ';' + s.dice,
  clone: s => ({ ...s, pts: s.pts.map(q => ({ ...q })), bar: { ...s.bar }, off: { ...s.off }, dice: s.dice.slice() }),
  depth(s, memo = new Map()) {
    if (!s.dice.length || s.off[s.turn] === 15) return 0; const k = Taw.key(s); if (memo.has(k)) return memo.get(k); let b = 0;
    for (const d of new Set(s.dice)) for (const m of Taw.gen(s, d)) { const n = Taw.clone(s); Taw.apply(n, m); b = Math.max(b, 1 + Taw.depth(n, memo)); if (b === s.dice.length) { memo.set(k, b); return b; } }
    memo.set(k, b); return b;
  },
  legal(s) { // لازم تلعب أكبر عدد ممكن من الزهر، ولو واحد بس يبقى الكبير
    const memo = new Map(), D = Taw.depth(s, memo); if (!D) return []; const win = [];
    let out = []; for (const d of new Set(s.dice)) for (const m of Taw.gen(s, d)) { const n = Taw.clone(s); Taw.apply(n, m); if (n.off[s.turn] === 15) win.push(m); if (1 + Taw.depth(n, memo) >= D) out.push(m); }
    for (const m of win) if (!out.includes(m)) out.push(m);
    if (D === 1 && s.dice.length === 2 && s.dice[0] !== s.dice[1]) { const hi = Math.max(...out.map(m => m.d)); out = out.filter(m => m.d === hi); }
    return out;
  },
  finish(s) {
    if (s.mode === 'mah') { // حبس الأم: آخر قشاطة على خانة البداية
      const p = { w: s.pts[24].pin === 'w', b: s.pts[1].pin === 'b' }; if (p.w && p.b) { s.done = { w: -1, pts: 0, mars: false, mother: true, match: -1 }; return true; }
      for (const l of ['w', 'b']) if (p[l] && !s.pts[abs(opp(l), 24)][opp(l)]) { const k = l === 'w' ? 1 : 0; s.score[k] += 2; s.done = { w: k, pts: 2, mars: true, mother: true, match: s.score[k] >= Taw.target(s.mode) ? k : -1 }; return true; }
    }
    const c = s.turn; if (s.off[c] < 15) return false; const o = opp(c), k = c === 'w' ? 0 : 1, mars = s.mode !== '31' && s.off[o] === 0;
    const pts = s.mode === '31' ? 15 - s.off[o] : mars ? 2 : 1; s.score[k] += pts; s.done = { w: k, pts, mars, match: s.score[k] >= Taw.target(s.mode) ? k : -1 }; return true;
  },
  /* أوزان التقييم: [سباق، خروج، خانة بيتي، خانة وسط، خانة بعيدة، سد، خطر ثابت، خطر بالمسافة، حبس ثابت، حبس بالمسافة، مضروب، تكديس، خانة 4-7]. K1 للعادي، وK2 للحريف متظبطة بآلاف الأدوار */
  K1: { ada: [.4, 5, 2.6, 1.8, .8, .9, 3, .45, 0, 0, 6, 0, 0], mah: [.4, 5, 2.6, 1.8, .8, .9, 6, .45, 7, .5, 6, 0, 0], 31: [.55, 5, 2.6, 1.8, .8, .9, 0, 0, 0, 0, 6, .5, 0] },
  K2: {ada: [2.25, 3.77, 0.31, 0.37, 0.43, 0.19, 0.15, 0.76, 0, 0, 0.4, 0.69, 1.94], mah: [0.75, 7, 0.16, 1.59, 0.33, 0.43, 7.22, 0.87, 5.22, 1.71, 1.35, 0.18, 0], 31: [0.57, 43, 2.15, 7.19, 0.13, 0.38, 0, 0, 0, 0, 21.66, 0.52, 0.04]},
  value(s, c, pro) {
    const o = opp(c), K = (pro && Taw.K2 || Taw.K1)[s.mode], m31 = s.mode === '31', mah = s.mode === 'mah'; let v = 0, pc = 25 * s.bar[c], po = 25 * s.bar[o];
    for (let i = 1; i < 25; i++) { const q = s.pts[i]; pc += q[c] * rel(c, i); po += q[o] * rel(o, i); }
    v += (po - pc) * K[0] + s.off[c] * K[1] - s.off[o] * K[1]; let run = 0;
    for (let i = 1; i < 25; i++) {
      const q = s.pts[i], r = rel(c, i), holds = m31 ? q[c] > 0 : q[c] > 1 || (q[c] && q.pin === o); run = holds ? run + 1 : 0; if (holds) v += (r <= 6 ? K[2] : r <= 12 ? K[3] : K[4]) + (run > 1 ? run * K[5] : 0) + (r > 3 && r < 8 ? K[12] : 0);
      if (mah) { if (q.pin === o) v += K[8] + rel(o, i) * K[9]; if (q.pin === c) v -= K[8] + r * K[9]; }
      if (!m31 && q[c] === 1 && !q.pin) { let shots = 0; for (let j = 1; j < 25; j++) { const g = rel(o, j) - rel(o, i); if (s.pts[j][o] && s.pts[j].pin !== o && g > 0 && g < 12) shots += g < 7 ? 11 + g : 3; } if (s.bar[o]) shots += 6; v -= Math.min(shots, 34) / 36 * (K[6] + (mah ? r : 25 - r) * K[7]); }
      if (q[c] > 4) v -= (q[c] - 4) * K[11];
    }
    return v + s.bar[o] * K[10] - s.bar[c] * K[10];
  },
  /* المعلم: بياخد أحسن 6 نقلات، ويحسب رد الخصم على كل رمية زهر ممكنة قبل ما يقرر */
  think(s, wide = 6) {
    const c = s.turn, o = opp(c), ends = [], seen = new Set(); let cnt = 0;
    (function go(st, path) { const L = st.off[c] === 15 ? [] : Taw.legal(st); if (!L.length) { ends.push({ v: st.off[c] === 15 ? 1e6 : Taw.value(st, c, true), st, path }); return; } for (const m of L) { if (++cnt > 2500) return; const n = Taw.clone(st); Taw.apply(n, m); const k = Taw.key(n); if (seen.has(k)) continue; seen.add(k); go(n, path.concat(m)); } })(Taw.clone(s), []);
    ends.sort((a, b) => b.v - a.v); if (ends.length < 2 || ends[0].v >= 1e6) return ends[0] ? ends[0].path : []; const top = ends.slice(0, wide), bl = new Set(top.map(e => e.path.length)); if (bl.size > 1) return ends[0].path;
    const reply = st => { let tot = 0; for (let a = 1; a < 7; a++) for (let b = a; b < 7; b++) { let n = Taw.clone(st); n.turn = o; Taw.roll(n, a, b); for (const d of n.dice.slice()) { let bn = null, bv = -1e9; for (const m of Taw.gen(n, d, o)) { const q = Taw.clone(n); Taw.apply(q, m, o); const v = Taw.value(q, o, true); if (v > bv) { bv = v; bn = q; } } if (bn) n = bn; } tot += (a === b ? 1 : 2) * (Taw.value(n, c, true) - Taw.value(n, o, true)) / 2; } return tot / 36; };
    let best = top[0], bv = -1e9; for (const e of top) { const v = reply(e.st) + e.v * .35; if (v > bv) { bv = v; best = e; } } return best.path;
  },
  pick(s, lv = 3) { // بيرجّع تسلسل نقلات كامل
    if (lv > 4) return Taw.think(s, 9); if (lv > 3) return Taw.ai(s, .2, true); if (lv > 2) return Taw.ai(s); if (lv > 1) return Taw.ai(s, 14);
    const st = Taw.clone(s), out = []; while (st.dice.length && st.off[st.turn] < 15) { const L = Taw.legal(st); if (!L.length) break; const m = L[Math.floor(Math.random() * L.length)]; Taw.apply(st, m); out.push(m); } return Math.random() < .45 ? Taw.ai(s, 22) : out;
  },
  ai(s, noise = .2, pro) { // أحسن تسلسل نقلات
    const c = s.turn, seen = new Set(); let best = [], bv = -1e9, cnt = 0;
    (function go(st, path) {
      const L = st.off[c] === 15 ? [] : Taw.legal(st);
      if (!L.length) { const v = (st.off[c] === 15 ? 1e6 : Taw.value(st, c, pro)) + Math.random() * noise; if (v > bv) { bv = v; best = path; } return; }
      for (const m of L) { if (++cnt > 2500) return; const n = Taw.clone(st); Taw.apply(n, m); const k = Taw.key(n); if (seen.has(k)) continue; seen.add(k); go(n, path.concat(m)); }
    })(Taw.clone(s), []);
    return best;
  },
  names: { 66: 'دُش', 55: 'دبش', 44: 'دورجي', 33: 'دوسة', 22: 'دوبارة', 11: 'هبّ يك', 65: 'شيش بيش', 64: 'شيش جهار', 63: 'شيش سيه', 62: 'شيش دو', 61: 'شيش يك', 54: 'بنج جهار', 53: 'بنج سيه', 52: 'بنج دو', 51: 'بنج يك', 43: 'جهار سيه', 42: 'جهار دو', 41: 'جهار يك', 32: 'سيه دو', 31: 'سيه يك', 21: 'دو يك' }
};

/* ===== الكوتشينة ===== ورقة = {r:1..13, s:'S','H','D','C'} */
const deck = () => { const d = []; for (const s of 'SHDC') for (let r = 1; r < 14; r++) d.push({ r, s }); return d; };
const komi = c => c.r === 7 && c.s === 'D';
const Bas = {
  target: 101,
  start(score = [0, 0], first = 0, carry = 0) {
    const d = shuffle(deck()), s = { g: 'basra', deck: d, hands: [[], []], floor: [], piles: [[], []], basra: [0, 0], last: -1, turn: first, first, score: score.slice(), carry, done: null };
    Bas.deal(s);
    while (s.floor.length < 4) { const i = d.findIndex(c => c.r !== 11 && !komi(c)); s.floor.push(d.splice(i, 1)[0]); }
    return s;
  },
  deal(s) { for (let k = 0; k < 4; k++) for (const p of [s.first, 1 - s.first]) s.hands[p].push(s.deck.pop()); },
  take(c, floor) { // بيرجع أرقام الورق اللي هيتاكل، ولو بصرة
    const all = floor.map((_, i) => i); if (!floor.length) return { idx: [], basra: false };
    if (c.r === 11) return { idx: all, basra: false };
    if (komi(c)) return { idx: all, basra: floor.every(x => x.r <= 10) && sum(floor.map(x => x.r)) <= 10 };
    const same = all.filter(i => floor[i].r === c.r); if (c.r > 11) return { idx: same, basra: same.length === floor.length };
    const rest = all.filter(i => floor[i].r < c.r); let best = [];
    const sets = []; for (let m = 1; m < 1 << rest.length; m++) { let t = 0; for (let k = 0; k < rest.length; k++) if (m >> k & 1) t += floor[rest[k]].r; if (t === c.r) sets.push(m); }
    const bits = m => { let n = 0; while (m) { n += m & 1; m >>= 1; } return n; };
    (function pick(k, used) { if (bits(used) > best.length) best = rest.filter((_, j) => used >> j & 1); for (let j = k; j < sets.length; j++) if (!(sets[j] & used)) pick(j + 1, used | sets[j]); })(0, 0);
    const idx = same.concat(best); return { idx, basra: idx.length === floor.length };
  },
  play(s, i) {
    const p = s.turn, c = s.hands[p].splice(i, 1)[0], t = Bas.take(c, s.floor);
    if (t.idx.length) { const got = t.idx.map(k => s.floor[k]); s.floor = s.floor.filter((_, k) => !t.idx.includes(k)); s.piles[p].push(c, ...got); s.last = p; if (t.basra) s.basra[p]++; }
    else s.floor.push(c);
    s.turn = 1 - p;
    if (!s.hands[0].length && !s.hands[1].length) { if (s.deck.length) Bas.deal(s); else Bas.finish(s); }
    return { card: c, ...t };
  },
  finish(s) {
    if (s.last >= 0) s.piles[s.last].push(...s.floor); s.floor = [];
    const v = c => c.r === 11 || c.r === 1 ? 1 : c.r === 2 && c.s === 'C' ? 2 : c.r === 10 && c.s === 'D' ? 3 : 0;
    const rows = [0, 1].map(p => ({ cards: s.piles[p].length, most: 0, pts: sum(s.piles[p].map(v)), bas: s.basra[p] * 10 })); let carry = 0;
    if (rows[0].cards === rows[1].cards) carry = s.carry + 30; else rows[rows[0].cards > rows[1].cards ? 0 : 1].most = 30 + s.carry;
    rows.forEach((r, p) => { r.sum = r.most + r.pts + r.bas; s.score[p] += r.sum; });
    const [a, b] = s.score; s.done = { rows, carry, match: Math.max(a, b) >= Bas.target && a !== b ? (a > b ? 0 : 1) : -1 };
  },
  /* المعلم: فاكر الورق اللي نزل كله، وبيجرّب كل ورقة قدام إيدين كتير ممكنة عند الخصم */
  /* آخر توزيعة: ورق الخصم بقى معروف، فبيتحسب لآخر ورقة بالظبط */
  solve(s) {
    const me = s.turn, W = c => 1.15 + (c.r === 11 || c.r === 1 ? 1 : 0) + (c.r === 2 && c.s === 'C' ? 2 : 0) + (c.r === 10 && c.s === 'D' ? 3 : 0);
    const go = (hs, fl, last, q, al, be) => { if (!hs[q].length) return [(last === q ? 1 : -1) * sum(fl.map(W)), 0]; let bi = 0; for (let i = 0; i < hs[q].length; i++) { const c = hs[q][i], t = Bas.take(c, fl), nh = hs.slice(); nh[q] = hs[q].filter((_, j) => j !== i); let v = 0, f = fl, l = last; if (t.idx.length) { v = W(c) + sum(t.idx.map(j => W(fl[j]))) + (t.basra ? 10 : 0); f = fl.filter((_, j) => !t.idx.includes(j)); l = q; } else f = fl.concat(c); v -= go(nh, f, l, 1 - q, v - be, v - al)[0]; if (v > al) { al = v; bi = i; } if (al >= be) break; } return [al, bi]; };
    return go(s.hands.map(h => h.slice()), s.floor.slice(), s.last, me, -1e9, 1e9)[1];
  },
  pick(s, lv = 3) {
    const h = s.hands[s.turn]; if (h.length < 2) return 0; if (lv < 2 && Math.random() < .55) return Math.floor(Math.random() * h.length); if (lv < 3 && Math.random() < .3) return Math.floor(Math.random() * h.length);
    if (lv < 4) return Bas.ai(s); return lv > 4 && !s.deck.length ? Bas.solve(s) : Bas.think(s, lv > 4 ? 380 : 90, lv > 4 ? 500 : 40);
  },
  think(s, ms = 200, most = 300) {
    const p = s.turn, h = s.hands[p]; if (h.length < 2) return 0; const unk = s.hands[1 - p].concat(s.deck), no = s.hands[1 - p].length, sc = h.map(() => 0), t0 = Date.now(), W = c => 1.15 + (c.r === 11 || c.r === 1 ? 1 : 0) + (c.r === 2 && c.s === 'C' ? 2 : 0) + (c.r === 10 && c.s === 'D' ? 3 : 0); let k = 0;
    while (k < most && (k < 10 || Date.now() - t0 < ms)) { k++; const u = shuffle(unk.slice()), hand = u.splice(0, no);
      h.forEach((_, i) => { const st = { hands: p ? [hand.slice(), h.slice()] : [h.slice(), hand.slice()], floor: s.floor.slice(), last: s.last }; let q = p, f = i, v = 0;
        while (true) { const c = st.hands[q].splice(f, 1)[0], t = Bas.take(c, st.floor), g = q === p ? 1 : -1; if (t.idx.length) { v += g * (W(c) + sum(t.idx.map(j => W(st.floor[j]))) + (t.basra ? 10 : 0)); st.floor = st.floor.filter((_, j) => !t.idx.includes(j)); st.last = q; } else st.floor = st.floor.concat(c); q = 1 - q; if (!st.hands[q].length) break; f = Bas.ai({ hands: st.hands, floor: st.floor, turn: q }); }
        if (!u.length) v += (st.last === p ? 1 : -1) * sum(st.floor.map(W)); else { const jack = st.hands.flat().length; v -= jack; } if (h[i].r === 11 || komi(h[i])) v -= 2.5; sc[i] += v; }); }
    return sc.indexOf(Math.max(...sc));
  },
  ai(s) {
    const h = s.hands[s.turn]; let best = 0, bv = -1e9;
    const worth = c => 1 + (c.r === 11 || c.r === 1 ? 1 : 0) + (c.r === 2 && c.s === 'C' ? 2 : 0) + (c.r === 10 && c.s === 'D' ? 3 : 0);
    h.forEach((c, i) => {
      const t = Bas.take(c, s.floor); let v = t.basra ? 14 : 0, rest = s.floor.filter((_, k) => !t.idx.includes(k));
      if (t.idx.length) v += worth(c) + sum(t.idx.map(k => worth(s.floor[k]))); else { rest = rest.concat(c); v -= worth(c); }
      if ((c.r === 11 || komi(c)) && t.idx.length < 3) v -= 7;
      if (rest.length && rest.every(x => x.r <= 10) && sum(rest.map(x => x.r)) <= 10) v -= 3.5; if (rest.length === 1) v -= 1.5;
      v += Math.random() * .4; if (v > bv) { bv = v; best = i; }
    }); return best;
  }
};
const Sha = { // الشايب: بنشيل 3 شيوخ ويفضل واحد
  start(n = 4) {
    const k = shuffle(['S', 'H', 'D', 'C'])[0], d = shuffle(deck().filter(c => c.r !== 13 || c.s === k)), s = { g: 'shayeb', n, hands: Array.from({ length: n }, () => []), turn: 0, out: [], done: null };
    d.forEach((c, i) => s.hands[i % n].push(c)); s.hands = s.hands.map(h => shuffle(Sha.pairs(h).hand)); for (let i = 0; i < n; i++) Sha.check(s, i); if (!s.hands[s.turn].length) Sha.next(s); return s;
  },
  pairs(h) { const by = {}, gone = []; h.forEach(c => (by[c.r] = by[c.r] || []).push(c)); let hand = []; for (const r in by) { const a = by[r]; while (a.length > 1) gone.push(a.pop(), a.pop()); hand = hand.concat(a); } return { hand, gone }; },
  from(s) { let k = s.turn; do k = (k + 1) % s.n; while (!s.hands[k].length); return k; },
  check(s, i) { if (!s.hands[i].length && !s.out.includes(i)) s.out.push(i); },
  next(s) { if (s.hands.filter(h => h.length).length <= 1) { s.done = { loser: s.hands.findIndex(h => h.length) }; return; } do s.turn = (s.turn + 1) % s.n; while (!s.hands[s.turn].length); },
  draw(s, i) { const p = s.turn, f = Sha.from(s), c = s.hands[f].splice(i, 1)[0], k = s.hands[p].findIndex(x => x.r === c.r); let pair = null; if (k >= 0) pair = [c, s.hands[p].splice(k, 1)[0]]; else s.hands[p].splice(Math.floor(Math.random() * (s.hands[p].length + 1)), 0, c); Sha.check(s, f); Sha.check(s, p); Sha.next(s); return { card: c, pair, from: f, to: p }; }
};

/* ===== المواقيت: طريقة الهيئة المصرية العامة للمساحة، فجر 19.5 وعشا 17.5 ===== */
const Pray = {
  names: ['الفجر', 'الضهر', 'العصر', 'المغرب', 'العشا'],
  cities: [['القاهرة', 30.044, 31.236], ['الجيزة', 30.013, 31.209], ['الإسكندرية', 31.2, 29.919], ['طنطا', 30.787, 31], ['المنصورة', 31.04, 31.379], ['الزقازيق', 30.588, 31.502], ['دمنهور', 31.036, 30.469], ['بنها', 30.466, 31.185], ['بورسعيد', 31.265, 32.302], ['الإسماعيلية', 30.604, 32.272], ['السويس', 29.967, 32.55], ['الفيوم', 29.31, 30.842], ['بني سويف', 29.074, 31.098], ['المنيا', 28.109, 30.75], ['أسيوط', 27.18, 31.184], ['سوهاج', 26.557, 31.695], ['قنا', 26.164, 32.727], ['الأقصر', 25.687, 32.64], ['أسوان', 24.089, 32.9], ['الغردقة', 27.257, 33.812], ['شرم الشيخ', 27.915, 34.33], ['مرسى مطروح', 31.354, 27.237]],
  times(date, lat, lng) { // بترجع 5 مواعيد كـ Date
    const R = Math.PI / 180, sin = x => Math.sin(x * R), cos = x => Math.cos(x * R), tan = x => Math.tan(x * R), ac = x => Math.acos(Math.max(-1, Math.min(1, x))) / R;
    const y = date.getFullYear(), m = date.getMonth(), d = date.getDate(), J0 = Date.UTC(y, m, d) / 864e5 + 2440587.5 - lng / 360;
    const sun = J => { const D = J - 2451545, g = 357.529 + .98560028 * D, q = 280.459 + .98564736 * D, L = q + 1.915 * sin(g) + .02 * sin(2 * g), e = 23.439 - .00000036 * D; let ra = Math.atan2(cos(e) * sin(L), cos(L)) / R / 15; let eq = q / 15 - ra; eq = ((eq + 12) % 24 + 24) % 24 - 12; return { dec: Math.asin(sin(e) * sin(L)) / R, eq }; };
    const at = (h0, dir, ang) => { let h = h0; for (let k = 0; k < 3; k++) { const s = sun(J0 + h / 24), noon = 12 - s.eq - lng / 15; if (!dir) { h = noon; continue; } const a = typeof ang === 'function' ? ang(s.dec) : ang; h = noon + dir * ac((sin(a) - sin(lat) * sin(s.dec)) / (cos(lat) * cos(s.dec))) / 15; } return h; };
    const asr = dec => Math.atan(1 / (1 + tan(Math.abs(lat - dec)))) / R;
    return [at(3, -1, -19.5), at(10, 0), at(13, 1, asr), at(16, 1, -.833), at(17, 1, -17.5)].map(h => new Date(Date.UTC(y, m, d) + Math.round(h * 60) * 6e4));
  },
  next(now, lat, lng) { for (let k = 0; k < 2; k++) { const d = new Date(now); d.setDate(d.getDate() + k); const t = Pray.times(d, lat, lng), i = t.findIndex(x => x > now); if (i >= 0) return { i, at: t[i] }; } }
};
const api = { Dom, Taw, Bas, Sha, Pray, sum, copy, shuffle, komi };
if (typeof module !== 'undefined') module.exports = api; else root.Rules = api;
})(this);
