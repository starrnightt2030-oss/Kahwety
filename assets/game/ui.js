{
const { Dom, Taw, Bas, Sha, Pray, komi } = Rules, $ = id => document.getElementById(id);
const TH = [["بترولي", "#0f3637", "#1a5759", "#206366", "#227174", "#349598", "#092829", "#4c9598", "#8a2a3a", "#3a0c16", "#b84a58"], ["نبيتي", "#3a1019", "#5e1b28", "#6b2230", "#7a2432", "#a03743", "#2b0a10", "#a0505a", "#1f7a74", "#0c3837", "#38a39a"], ["كحلي", "#161e37", "#25315a", "#2d3b67", "#314175", "#485b9a", "#0f1529", "#5e6d9e", "#1f7a74", "#0c3837", "#38a39a"], ["بُنّي", "#2c1d15", "#482f23", "#52372a", "#5d3e2e", "#7b5542", "#20140e", "#7f6254", "#1f7a74", "#0c3837", "#38a39a"], ["بنفسجي", "#2d1634", "#492455", "#552c61", "#60306e", "#804691", "#210f26", "#875b95", "#1f7a74", "#0c3837", "#38a39a"]];
/* ---- إعدادات محفوظة ---- */
const cfg = Object.assign({ th: 0, snd: true, pray: true, city: 0, domN: 2 }, (() => { try { return JSON.parse(localStorage.getItem('shella') || '{}'); } catch (e) { return {}; } })());
const save = () => { try { localStorage.setItem('shella', JSON.stringify(cfg)); } catch (e) {} };
function paint() { ['deep', 'mid', 'card', 'card2', 'hi', 'dark', 'line', 's1', 's2', 's3'].forEach((k, i) => document.documentElement.style.setProperty('--' + k, TH[cfg.th][i + 1])); }
/* ---- أصوات قصيرة معمولة بالكود ---- */
let winAt = -9, ac; function snd(k) {
  if (k === 'win') winAt = performance.now();
  if (!cfg.snd || paused) return; if (window.__snd && (window.__play && __play.S || ['win', 'dice'].includes(k))) { const m = __snd.MAP[k]; if (m) return __snd.fx(...m); } try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime;
    const hit = (at, f, d, v) => { const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / c.length, 5); n.buffer = b; const q = ac.createBiquadFilter(); q.type = 'bandpass'; q.frequency.value = f; q.Q.value = 2.5; const g = ac.createGain(); g.gain.value = v; n.connect(q).connect(g).connect(ac.destination); n.start(t + at); };
    const bell = (at, f) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f; g.gain.setValueAtTime(.12, t + at); g.gain.exponentialRampToValueAtTime(.001, t + at + .35); o.connect(g).connect(ac.destination); o.start(t + at); o.stop(t + at + .36); };
    if (k === 'tile') hit(0, 1900, .09, 1.6); if (k === 'chk') hit(0, 900, .1, 1.6); if (k === 'card') hit(0, 3800, .13, .5);
    if (k === 'dice') [0, .07, .13, .22, .34].forEach((a, i) => hit(a, 1500 + i * 200, .06, 1.2)); if (k === 'win') [523, 659, 784].forEach((f, i) => bell(i * .12, f)); if (k === 'bas') [784, 1047].forEach((f, i) => bell(i * .1, f));
  } catch (e) {}
}
/* ---- وقت: كل خطوات الكمبيوتر بتقف مع الصلاة ---- */
let paused = false, token = 0; const wait = (ms, f) => { const k = token; const go = () => { if (k !== token) return; paused ? setTimeout(go, 400) : f(); }; setTimeout(go, ms); };
let G = null;
const PPL = { waiter: 'زيكا', miser: 'عم قرني', coal: 'عم صابر', regular: 'الحاجة زينات', dither: 'حسام' };
const face = k => `a/f_${k}.jpg`, pickOne = a => a[Math.floor(Math.random() * a.length)];
function bubble(t, ms = 1700) { document.querySelectorAll('.bubble').forEach(e => e.remove()); const d = document.createElement('div'); d.className = 'bubble'; d.textContent = t; $('play').append(d); d.style.top = ($('felt').offsetTop + 10) + 'px'; setTimeout(() => d.remove(), ms); }
const stamp = t => { const d = document.createElement('div'); d.className = 'stamp'; d.textContent = t; $('felt').append(d); setTimeout(() => d.remove(), 1250); };
const modal = h => { $('modal').classList.remove('bot'); $('mbox').innerHTML = h; $('modal').classList.add('show'); const b = $('mbox').querySelector('button'); b && b.focus({ preventScroll: true }); }, shut = () => $('modal').classList.remove('show', 'bot');
function seats(list) { $('seats').innerHTML = list.map(p => `<div class="seat ${p.on ? 'on' : ''}"><img src="${face(p.k)}" alt=""><span><b>${p.n}</b><small>${p.sub || ''}</small></span><span class="sc">${p.sc ?? ''}</span></div>`).join(''); }
const act = h => { $('act').innerHTML = h; }, say = t => act(`<p id="say">${t}</p>`);

/* ================= الدومينو ================= */
const PIP = { 0: [], 1: [[50, 50]], 2: [[26, 26], [74, 74]], 3: [[24, 24], [50, 50], [76, 76]], 4: [[27, 27], [73, 27], [27, 73], [73, 73]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[27, 22], [73, 22], [27, 50], [73, 50], [27, 78], [73, 78]] };
const bone = (a, b) => { const h = (n, y) => PIP[n].map(([px, py]) => `<circle cx="${px}" cy="${py + y}" r="10.500" fill="#2b1016"/><circle cx="${px + 2}" cy="${py + y + 2.500}" r="7" fill="#7a4a44"/>`).join(''); return `<svg viewBox="0 0 100 200" aria-hidden="true"><rect x="2" y="3" width="96" height="196" rx="15" fill="#a87a44"/><rect x="2" y="1" width="96" height="191" rx="15" fill="#fff3d6"/><rect x="7" y="6" width="86" height="181" rx="11" fill="#fffaf0" opacity=".75"/><path d="M12 97h76" stroke="#8a5a3a" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="97" r="6" fill="#e0a13a" stroke="#8a5a1a" stroke-width="1.500"/>${h(a, -1)}${h(b, 94)}</svg>`; };
const boneBack = () => `<svg viewBox="0 0 100 200" aria-hidden="true"><rect x="2" y="2" width="96" height="196" rx="15" fill="#5b1a22"/><rect x="2" y="0" width="96" height="191" rx="15" fill="#8a2a36"/><path d="M50 40l30 56-30 56-30-56z" fill="none" stroke="#f3bf4a" stroke-width="6"/></svg>`;
function layout(s) { // كل فرع بيلف جوه الترابيزة زي الحقيقي
  const out = [], m = s.main, cross = s.mode === 'am' && s.sp >= 0; if (!m.length) return { out, tips: {} };
  const c = cross ? s.sp : s.c ?? 0, dbl = t => t[0] === t[1], ct = m[c]; out.push({ x: 0, y: 0, r: dbl(ct) ? 0 : -90, t: ct, k: 'm' + ct });
  const X = 5.4, arm = (tiles, p, d, turn) => {
    const step = t => { const fwd = d[0] ? d[0] : 0; let len = t && dbl(t) ? 1 : 2, side = false; const lo = cross && turn > 0 && d[0] < 0 && !first ? 1.7 : -X, hi = cross && turn < 0 && d[0] > 0 && !first ? -1.7 : X;
      if (d[0] && (p[0] + fwd * len > hi + .01 || p[0] + fwd * len < lo - .01)) { const t2 = [0, turn]; p = [p[0] + d[0] * .5, p[1] - turn * .5]; back = -d[0]; d = t2; len = 2; side = true; }
      else if (!d[0] && !free) { const nd = [back, 0]; p = [p[0] - back * .5, p[1] + d[1] * .5]; d = nd; first = false; len = 2; side = true; }
      const q = [p[0] + d[0] * len / 2, p[1] + d[1] * len / 2], ang = d[0] > 0 ? -90 : d[0] < 0 ? 90 : d[1] > 0 ? 0 : 180, perp = t && dbl(t) && !side; p = [p[0] + d[0] * len, p[1] + d[1] * len]; return { x: q[0], y: q[1], r: perp ? ang + 90 : ang }; };
    let back = 0, first = true, free = turn === 0; for (const t of tiles) out.push({ ...step(t), t, k: 'm' + [Math.min(...t), Math.max(...t)] }); return step(null);
  };
  const h = dbl(ct) ? .5 : 1, tips = {};
  tips.L = arm(m.slice(0, c).reverse().map(t => [t[1], t[0]]), [-h, 0], [-1, 0], -1); tips.R = arm(m.slice(c + 1), [h, 0], [1, 0], 1);
  if (cross) { tips.U = arm(s.up, [0, -1], [0, -1], 0); tips.D = arm(s.dn, [0, 1], [0, 1], 0); }
  return { out, tips };
}
const domino = {
  title: g => 'دومينو ' + (g.mode === 'am' ? 'أمريكاني' : 'بلدي'),
  names: g => g.n === 4 ? ['waiter0', 'miser', 'waiter', 'coal'] : ['waiter0', 'miser'],
  new(g) { g.s = Dom.start(g.n, g.mode, g.s && g.s.done && g.s.done.match < 0 ? g.s.score : [0, 0], g.s && g.s.done && g.s.done.match < 0 && g.s.done.w >= 0 ? g.s.done.w : -1); g.sel = -1; if (g.s.must) bubble(g.s.turn ? 'اللي معاه أكبر دوبل ينزل بيه' : 'معاك أكبر دوبل، انزل بيه'); },
  nm: (g, p) => g.n === 4 ? ['إنت', 'عم قرني', 'زيكا', 'عم صابر'][p] : ['إنت', 'عم قرني'][p],
  draw(g) {
    const s = g.s, f = $('felt'); const sub = p => s.hands[p].length + ' حتت';
    seats(g.n === 4 ? [{ k: 'waiter', n: 'إنت وزيكا', sub: 'زيكا ' + sub(2), sc: s.score[0], on: s.turn % 2 === 0 }, { k: 'miser', n: 'قرني وصابر', sub: `${s.hands[1].length} و ${s.hands[3].length}`, sc: s.score[1], on: s.turn % 2 === 1 }] : [{ k: 'waiter', n: 'إنت', sub: sub(0), sc: s.score[0], on: s.turn === 0 }, { k: 'miser', n: 'عم قرني', sub: sub(1), sc: s.score[1], on: s.turn === 1 }]);
    const { out, tips } = layout(s), W = f.clientWidth, Hh = f.clientHeight, xs = out.map(o => o.x), ys = out.map(o => o.y), y0 = Math.min(0, ...ys) - 1.6, y1 = Math.max(0, ...ys) + 1.6;
    const four = g.n === 4, pad = 50, side = four ? 34 : 0, u = Math.min((W - 2 * side) / 13.2, (Hh - pad) / (y1 - y0), 34), cx = W / 2, cy = pad + (Hh - pad) / 2 - (y0 + y1) / 2 * u;
    const old = new Map([...f.querySelectorAll('.bone')].map(e => [e.dataset.k, e])); f.querySelectorAll('.ghost,.pile').forEach(e => e.remove());
    for (const o of out) { let e = old.get(o.k); old.delete(o.k); if (!e) { e = document.createElement('div'); e.className = 'bone new'; e.dataset.k = o.k; f.append(e); } if (e.dataset.t !== '' + o.t) { e.innerHTML = bone(...o.t); e.dataset.t = '' + o.t; } const w = u * .96, h = u * 1.96; e.style.cssText = `width:${w}px;height:${h}px;left:${cx + o.x * u - w / 2}px;top:${cy + o.y * u - h / 2}px;transform:rotate(${o.r}deg)`; }
    old.forEach(e => e.remove());
    f.querySelectorAll('.bk,.bkn').forEach(e => e.remove()); const backs = (p, at) => { const n = s.hands[p].length, w = 19, h = 38, st = Math.min(w + 3, (W - 90) / Math.max(1, n)), sv = Math.min(w + 3, (Hh - 150) / Math.max(1, n)); f.insertAdjacentHTML('beforeend', s.hands[p].map((_, i) => at === 't' ? `<div class="bk bkt" style="width:${w}px;height:${h}px;top:7px;left:${W / 2 - w / 2 + (i - (n - 1) / 2) * st}px">${boneBack()}</div>` : `<div class="bk" style="width:${w}px;height:${h}px;transform:rotate(90deg);${at === 'r' ? 'right' : 'left'}:${8 + (h - w) / 2 - 6}px;top:${Hh / 2 - h / 2 + (i - (n - 1) / 2) * sv}px">${boneBack()}</div>`).join('') + `<div class="pile bkn" style="${at === 't' ? `top:9px;right:8px` : `${at === 'r' ? 'right' : 'left'}:4px;top:${Hh / 2 - (n * sv) / 2 - 42}px`};padding:2px 8px">${n}</div>`); }; if (four) { backs(2, 't'); backs(1, 'r'); backs(3, 'l'); } else backs(1, 't');
    if (s.n === 2) f.insertAdjacentHTML('beforeend', `<div class="pile" style="right:8px;bottom:8px">في السوق ${s.stock.length}</div>`);
    if (g.mode === 'am') f.insertAdjacentHTML('beforeend', `<div class="pile" style="left:8px;bottom:8px">الأطراف ${Dom.open(s)}</div>`);
    const mine = s.turn === 0 && !s.done && !g.busy, L = mine ? Dom.legal(s, 0) : [], can = new Set(L.map(m => m.i));
    $('hand').className = ''; $('hand').innerHTML = s.hands[0].map((t, i) => `<button class="bone hb ${mine && !can.has(i) ? 'no' : ''} ${g.sel === i ? 'sel' : ''}" data-i="${i}" aria-label="${t[0]} ${t[1]}" ${s.hands[0].length > 7 ? `style="width:${s.hands[0].length > 14 ? 30 : 37}px;height:${s.hands[0].length > 14 ? 60 : 74}px"` : ''}>${bone(...t)}</button>`).join('');
    $('hand').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || !mine) return; const i = +b.dataset.i, o = L.filter(m => m.i === i), seen = new Set(), en = Dom.ends(s); const uniq = o.filter(m => { const v = en.find(q => q.e === m.e)?.v + (g.mode === 'am' ? m.e : ''); return seen.has(v) ? false : seen.add(v); }); if (!o.length) return bubble('دي مش راكبة على حد', 1000); if (uniq.length === 1 && (g.mode !== 'am' || o.length === 1)) return this.put(g, o[0]); g.sel = g.sel === i ? -1 : i; this.draw(g); };
    if (mine && g.sel >= 0) for (const m of L.filter(m => m.i === g.sel)) { const t = tips[m.e]; if (!t) continue; const w = u * 1.1, h = u * 2.1, b = document.createElement('button'); b.className = 'ghost'; b.setAttribute('aria-label', 'نزّل هنا'); b.style.cssText = `width:${w}px;height:${h}px;left:${cx + t.x * u - w / 2}px;top:${cy + t.y * u - h / 2}px;transform:rotate(${t.r}deg)`; b.onclick = () => this.put(g, m); f.append(b); }
  },
  put(g, m) { const p = g.s.turn, was = g.s.main.length ? g.s.c : 0; const r = Dom.play(g.s, m); g.s.c = m.e === 'L' ? was + 1 : was; g.sel = -1; snd('tile'); vsSay(p ? 'vsHis' : 'vsMine', r.gain ? .9 : .16); if (r.gain) { stamp('+' + r.gain); snd('bas'); } else if (p && g.n !== 2 && Math.random() < .22) bubble(PPL[['', 'miser', 'waiter', 'coal'][p]] + ': ' + pickOne(['خد دي كمان', 'فكّر براحتك', 'إيدي في المية الباردة', 'دي بقى مش هتعرف تركّب عليها']), 1400); this.go(g); },
  go(g) {
    const s = g.s; g.busy = false; this.draw(g); if (s.done) return wait(900, () => this.end(g));
    const L = Dom.legal(s);
    if (s.turn === 0) {
      if (L.length) return say(s.must ? 'انزل بالحتة المنورة' : g.mode === 'am' ? 'خلّي مجموع الأطراف 5 أو 10 أو 15 تكسب' : 'دورك، اختار حتة منورة');
      if (s.stock.length) { act('<button class="btn" id="dr">اسحب من السوق</button>'); $('dr').onclick = () => { Dom.draw(s); snd('tile'); this.go(g); }; return; }
      say('مفيش معاك، الدور عدّى'); return wait(1100, () => { Dom.pass(s); this.go(g); });
    }
    say(this.nm(g, s.turn) + ' بيفكر'); wait(850, () => { if (L.length) return this.put(g, smart() ? Dom.think(s, smart()) : Dom.ai(s)); if (s.stock.length) { Dom.draw(s); snd('tile'); return this.go(g); } bubble(this.nm(g, s.turn) + ': عدّي', 900); Dom.pass(s); this.go(g); });
  },
  end(g) {
    const d = g.s.done, us = d.w >= 0 && d.w % 2 === 0; snd(us ? 'win' : 'chk');
    const t = d.w < 0 ? 'قفلة متعادلة' : d.match >= 0 ? (us ? 'العشرة ليك!' : 'العشرة راحت') : d.blocked ? 'قفلة!' : us ? 'دومينو!' : 'خلّصوا قبلك';
    over(g, t, d.w < 0 ? 'محدش خد نقط' : `${us ? 'ليك' : 'عليك'} ${d.pts} نقطة`, `<table><tr><th>اللي فضل في الإيد</th><th></th></tr>${d.pips.map((p, i) => `<tr><td>${this.nm(g, i)}</td><td>${p}</td></tr>`).join('')}</table><p style="text-align:center">إنت ${g.s.score[0]}، وهمّ ${g.s.score[1]}، والعشرة من 101</p>`, d.match >= 0);
  },
  help: g => g.mode === 'am' ? ['كل واحد 7 حتت، وأول دور ينزل أكبر دوبل.', 'اجمع أطراف اللعب. لو المجموع 5 أو 10 أو 15 أو 20، تاخد النقط دي على طول.', 'أول دوبل بيفتح من الأربع ناحيات، بعد ما يتلعب على يمينه وشماله.', 'اللي يخلّص الأول ياخد اللي في إيد التاني، مقرّب لأقرب خمسة.', 'العشرة من 101.'] : ['كل واحد 7 حتت، وأول دور ينزل أكبر دوبل. بعد كده اللي كسب يبدأ.', 'مفيش معاك؟ اسحب من السوق لحد ما تلاقي. ولو السوق خلص، الدور يعدّي.', 'اللي يخلّص الأول ياخد نقط كل اللي في إيد الخصم.', 'لو اللعب قفل، صاحب أقل نقط هو اللي يكسب.', 'لو أربعة، زيكا شريكك وقاعد قصادك. العشرة من 101.']
};

/* ================= الطاولة ================= */
const BW = 372, BH = 452, CS = 24.5;
const tawla = {
  title: g => 'طاولة ' + ({ ada: 'عادة', mah: 'محبوسة', 31: '31' })[g.mode],
  new(g) { const keep = g.s && g.s.done && g.s.done.match < 0, a = 1 + Math.floor(Math.random() * 6); let b = a; while (b === a) b = 1 + Math.floor(Math.random() * 6); const first = keep ? (g.s.done.w ? 'b' : 'w') : a > b ? 'w' : 'b'; g.s = Taw.start(g.mode, keep ? g.s.score : [0, 0], first); g.ck = []; let id = 0; g.s.pts.forEach((q, i) => ['w', 'b'].forEach(c => { for (let k = 0; k < q[c]; k++) g.ck.push({ id: id++, c, at: i }); })); g.hist = []; g.sel = -1; $('felt').innerHTML = ''; if (!keep) bubble(`زهرك ${a} وزهر عم صابر ${b}، ${a > b ? 'إنت تبدأ' : 'هو يبدأ'}`, 2300); },
  colX: i => { const c = i <= 12 ? 12 - i : i - 13; return 12 + c * 27 + (c > 5 ? 24 : 0) + 13.5; },
  pos(g, o) { // مكان كل قشاطة
    const sm = g.ck.filter(x => x.at === o.at && (o.at >= 1 && o.at <= 24 ? true : x.c === o.c)), n = sm.length; if (o.at >= 1 && o.at <= 24) { const pin = g.s.pts[o.at].pin; sm.sort((a, b) => (b.c === pin) - (a.c === pin)); }
    const k = sm.indexOf(o); if (o.at === 0) return [186, o.c === 'w' ? 226 + 20 + k * 14 : 226 - 20 - k * 14, k];
    if (o.at === 99) return [28 + k * 22, o.c === 'w' ? BH - 9 : 9, k];
    const st = Math.min(23, 162 / Math.max(1, n - 1)); return [this.colX(o.at), o.at <= 12 ? BH - 46 - k * st : 46 + k * st, k];
  },
  board() {
    let s = `<svg viewBox="0 0 ${BW} ${BH}" aria-hidden="true"><defs><linearGradient id="wd" x2="1" y2="1"><stop offset="0" stop-color="#8a4522"/><stop offset="1" stop-color="#4f1f0e"/></linearGradient><linearGradient id="in" y2="1" x2="0"><stop offset="0" stop-color="#d9a066"/><stop offset=".5" stop-color="#e8bd84"/><stop offset="1" stop-color="#d9a066"/></linearGradient></defs><rect x="1" y="20" width="370" height="412" rx="14" fill="url(#wd)" stroke="#2b0f08" stroke-width="2"/><rect x="6" y="25" width="360" height="402" rx="10" fill="none" stroke="#e0a13a" stroke-width="1.500"/>`;
    for (const x of [12, 198]) s += `<rect x="${x}" y="31" width="162" height="390" fill="url(#in)" stroke="#2b0f08" stroke-width="2"/>`;
    for (let i = 1; i < 25; i++) { const x = this.colX(i), up = i > 12, y = up ? 32 : 420, t = up ? 196 : 256, d = i % 2; s += `<path d="M${x - 12.5} ${y}h25L${x} ${t}z" fill="${d ? '#8a2432' : '#fff1d2'}" stroke="#5b2418" stroke-width="1"/><path d="M${x - 5} ${y}h10L${x} ${up ? 130 : 322}z" fill="${d ? '#b8485a' : '#e8c58a'}"/>`; }
    for (const x of [93, 279]) s += `<path d="M${x} 212l22 14-22 14-22-14z" fill="#24807b" stroke="#f3bf4a" stroke-width="2"/><path d="M${x} 219l11 7-11 7-11-7z" fill="#f3bf4a"/>`;
    return s + '<rect x="179" y="160" width="14" height="10" rx="3" fill="#e0a13a"/><rect x="179" y="282" width="14" height="10" rx="3" fill="#e0a13a"/></svg>';
  },
  draw(g) {
    const s = g.s, f = $('felt'); f.className = 'board'; const P = c => { let t = s.bar[c] * 25; s.pts.forEach((q, i) => { t += q[c] * (c === 'w' ? i : 25 - i); }); return t; };
    seats([{ k: 'waiter', n: 'إنت', sub: 'باقي لك ' + P('w'), sc: s.score[0], on: s.turn === 'w' }, { k: 'coal', n: 'عم صابر', sub: 'باقي له ' + P('b'), sc: s.score[1], on: s.turn === 'b' }]);
    const k = Math.min(f.clientWidth / BW, f.clientHeight / BH, 1.35); let tb = $('tb'); if (!tb) { f.innerHTML = `<div id="tb">${this.board()}</div>`; tb = $('tb'); } tb.style.cssText = `width:${BW * k}px;height:${BH * k}px`; tb.querySelectorAll('.pt,.die').forEach(e => e.remove());
    const mine = s.turn === 'w' && !s.done && s.dice.length && !g.busy, L = mine ? Taw.legal(s) : [], from = new Set(L.map(m => m.f)); if (g.sel >= 0 && !from.has(g.sel)) g.sel = -1; if (mine && from.size === 1 && s.bar.w) g.sel = 0;
    for (const o of g.ck) { let e = $('c' + o.id); if (!e) { e = document.createElement('div'); e.id = 'c' + o.id; tb.append(e); } const [x, y, n] = this.pos(g, o), off = o.at === 99, top = !off && g.ck.filter(q => q.at === o.at && q.c === o.c).length; const last = !off && n === (o.at === 0 ? top : g.ck.filter(q => q.at === o.at).length) - 1; e.className = `ck ${o.c} ${off ? 'off' : ''} ${mine && o.c === 'w' && last && from.has(o.at) ? 'can' : ''} ${g.sel === o.at && o.c === 'w' && last ? 'sel' : ''}`; const w = off ? 18 : CS, h = off ? 11 : CS; e.style.cssText = `width:${w * k}px;height:${h * k}px;left:${(x - w / 2) * k}px;top:${(y - h / 2) * k}px;z-index:${n + 2}`; }
    const to = g.sel >= 0 ? L.filter(m => m.f === g.sel) : [];
    const hot = (i, x, y, w, h, lab) => { const t = to.find(m => m.t === i), b = document.createElement('button'); b.className = 'pt' + (t ? ' to' : ''); b.setAttribute('aria-label', lab + (t ? '، ينفع تنزل' : '')); b.style.cssText = `left:${x * k}px;top:${y * k}px;width:${w * k}px;height:${h * k}px;z-index:25`; b.onclick = () => { if (!mine) return; if (t) return this.move(g, t); if (from.has(i)) { const o = L.filter(m => m.f === i); g.sel = g.sel === i ? -1 : i; if (g.sel >= 0 && new Set(o.map(m => m.t)).size === 1 && o.length === 1 && s.dice.length === 1) return this.move(g, o[0]); return this.draw(g); } g.sel = -1; this.draw(g); }; tb.append(b); };
    for (let i = 1; i < 25; i++) hot(i, this.colX(i) - 13.5, i > 12 ? 31 : 228, 27, 193, 'خانة ' + i); if (s.bar.w) hot(0, 174, 226, 24, 150, 'القشاط المضروب'); if (to.some(m => m.t === 99)) hot(99, 10, 430, 352, 22, 'طلّع القشاطة');
    if (s.rolled.length) { const left = s.dice.slice(), dbl = s.rolled[0] === s.rolled[1]; (dbl ? [0, 1, 2, 3].map(() => s.rolled[0]) : s.rolled).forEach((v, i, a) => { const j = left.indexOf(v), used = j < 0; if (!used) left.splice(j, 1); const e = document.createElement('div'); e.className = 'die' + (used ? ' used' : '') + (g.rolling ? ' rolling' : ''); const cx = s.turn === 'w' ? 279 : 93, z = dbl ? 28 : 36; e.style.cssText = `width:${z * k}px;height:${z * k}px;left:${(cx + (i - (a.length - 1) / 2) * (z + 7) - z / 2) * k}px;top:${(226 - z / 2) * k}px;z-index:24`; const on = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] }[v]; e.innerHTML = [...Array(9)].map((_, q) => `<i class="${on.includes(q) ? 'd' : ''}"></i>`).join(''); tb.append(e); }); }
  },
  shift(g, m, c, back) { if (back) return; const o = g.ck.filter(x => x.c === c && x.at === m.f).pop(), h = m.t !== 99 && g.s.mode === 'ada' && g.ck.find(x => x.at === m.t && x.c !== c); const r = Taw.apply(g.s, m); if (r.hit) h.at = 0; o.at = m.t; g.ck.splice(g.ck.indexOf(o), 1); g.ck.push(o); snd('chk'); if (r.hit) stamp('ضربة!'); if (r.pin) stamp('اتحبست!'); return r; },
  move(g, m) { g.hist.push({ s: JSON.stringify(g.s), ck: JSON.stringify(g.ck) }); this.shift(g, m, 'w'); g.sel = -1; this.draw(g); if (g.s.off.w === 15) { g.busy = true; return wait(700, () => { Taw.finish(g.s); this.end(g); }); } this.buttons(g); },
  buttons(g) { const L = Taw.legal(g.s); act(`<button class="btn b" id="un" ${g.hist.length ? '' : 'disabled'}>رجّع النقلة</button><button class="btn" id="ok" ${L.length ? 'disabled' : ''}>خلّصت</button>`); $('un').onclick = () => { const h = g.hist.pop(); g.s = JSON.parse(h.s); g.ck = JSON.parse(h.ck); g.sel = -1; this.draw(g); this.buttons(g); }; $('ok').onclick = () => this.pass(g); },
  pass(g) { if (Taw.finish(g.s)) return this.end(g); g.s.dice = []; g.s.rolled = []; g.hist = []; g.s.turn = g.s.turn === 'w' ? 'b' : 'w'; this.go(g); },
  roll(g) { Taw.roll(g.s); g.rolling = true; snd('dice'); this.draw(g); g.rolling = false; const [a, b] = g.s.rolled; wait(500, () => bubble(Taw.names[Math.max(a, b) * 10 + Math.min(a, b)] + '!', 1000)); },
  go(g) {
    const s = g.s; g.busy = false; this.draw(g); if (s.done) return this.end(g);
    if (s.turn === 'w') {
      if (s.dice.length) { if (Taw.legal(s).length || g.hist.length) return this.buttons(g); say('مالكش لعب بالزهر ده'); return wait(1500, () => this.pass(g)); }
      act('<button class="btn" id="rl">ارمي الزهر</button>'); $('rl').onclick = () => { $('rl').disabled = true; this.roll(g); g.busy = true; this.draw(g); wait(650, () => this.go(g)); }; return;
    }
    say('عم صابر بيرمي'); wait(650, () => { if (!s.dice.length) this.roll(g); wait(950, () => { const mv = smart() ? Taw.think(s) : Taw.ai(s); if (!mv.length) bubble('عم صابر: مفيش لعب', 1000); const next = () => { if (!mv.length) return s.off.b === 15 ? (Taw.finish(s), this.end(g)) : wait(500, () => this.pass(g)); this.shift(g, mv.shift(), 'b'); this.draw(g); wait(520, next); }; next(); }); });
  },
  end(g) { const d = g.s.done, us = d.w === 0; snd(us ? 'win' : 'chk'); over(g, d.w < 0 ? 'الأمّين اتحبسوا!' : d.mother && d.match < 0 ? (us ? 'حبست الأم! مارس' : 'أمك اتحبست') : d.match >= 0 ? (us ? 'العشرة ليك!' : 'العشرة لعم صابر') : d.mars ? (us ? 'مارس!' : 'خدت مارس') : us ? 'كسبت الدور!' : 'الدور لعم صابر', d.w < 0 ? 'الدور يتعاد من غير نقط' : `${us ? 'ليك' : 'عليك'} ${d.pts === 1 ? 'نقطة' : d.pts === 2 ? 'نقطتين' : d.pts + ' نقطة'}`, `<p style="text-align:center">إنت ${g.s.score[0]}، وعم صابر ${g.s.score[1]}، والعشرة من ${Taw.target(g.mode)}</p>`, d.match >= 0); },
  help: g => ({ ada: ['لفّ القشاط بتاعك لحد بيتك، تحت على اليمين، وبعدها طلّعه.', 'قشاطة الخصم لو لوحدها تتضرب، وترجع من الأول.', 'لو على الخانة اتنين أو أكتر من الخصم، ماتنزلش عليها.', 'المضروب لازم يدخل قبل أي نقلة تانية.', 'الدور بنقطة، والمارس بنقطتين، والعشرة من 3.'], mah: ['الـ 15 قشاطة بيبدأوا على خانة واحدة، فوق على اليمين.', 'هنا مفيش ضرب: لو نزلت على قشاطة لوحدها تحبسها تحتك، وماتتحركش غير لما تمشي.', 'لو حبست آخر قشاطة على خانة بدايته، وهي الأم، وانت خرجت من بدايتك، تكسب مارس على طول. لو الاتنين اتحبسوا، الدور يتعاد.', 'الدور بنقطة، والمارس بنقطتين، والعشرة من 3.'], 31: ['الـ 15 قشاطة بيبدأوا على خانة واحدة.', 'لا ضرب ولا حبس: قشاطة واحدة تقفل الخانة على الخصم.', 'لازم أول قشاطة تعدّي لنص الخصم قبل ما تحرّك التانية.', 'اللي يطلّع قشاطه الأول ياخد نقطة على كل قشاطة فاضلة للخصم، والعشرة من 31.'] })[g.mode]
};

/* ================= الكوتشينة ================= */
const SU = { S: 'M50 8C62 30 92 44 88 68c-3 17-24 20-33 6 1 12 5 18 12 22H33c7-4 11-10 12-22-9 14-30 11-33-6C8 44 38 30 50 8z', H: 'M50 92C18 66 6 50 10 30 15 8 42 8 50 28 58 8 85 8 90 30c4 20-8 36-40 62z', D: 'M50 6l34 44-34 44-34-44z', C: 'M50 6c18 0 27 18 16 32 18-6 30 8 25 23-5 14-26 16-35 4 0 14 4 24 12 29H32c8-5 12-15 12-29-9 12-30 10-35-4-5-15 7-29 25-23C23 24 32 6 50 6z' };
const LAY = { 2: [[50, 34], [50, 106]], 3: [[50, 30], [50, 70], [50, 110]], 4: [[32, 34], [68, 34], [32, 106], [68, 106]], 5: [[32, 34], [68, 34], [50, 70], [32, 106], [68, 106]], 6: [[32, 32], [68, 32], [32, 70], [68, 70], [32, 108], [68, 108]], 7: [[32, 32], [68, 32], [50, 51], [32, 70], [68, 70], [32, 108], [68, 108]], 8: [[32, 32], [68, 32], [50, 51], [32, 70], [68, 70], [50, 89], [32, 108], [68, 108]], 9: [[32, 29], [68, 29], [32, 56], [68, 56], [50, 70], [32, 84], [68, 84], [32, 111], [68, 111]], 10: [[32, 28], [68, 28], [50, 42], [32, 56], [68, 56], [32, 84], [68, 84], [50, 98], [32, 112], [68, 112]] };
const RN = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }, NM = { 1: 'آس', 11: 'ولد', 12: 'بنت', 13: 'شايب' }, SN = { S: 'بستوني', H: 'قلب', D: 'ديناري', C: 'سباتي' }, cname = c => (NM[c.r] || c.r) + ' ' + SN[c.s];
const suit = (s, x, y, z, f = 0) => `<path d="${SU[s]}" transform="translate(${x} ${y}) ${f ? 'rotate(180)' : ''} scale(${z / 100}) translate(-50 -50)" fill="${'HD'.includes(s) ? '#c9301f' : '#2b1420'}"/>`;
const card = c => { const col = 'HD'.includes(c.s) ? '#c9301f' : '#2b1420', cor = `<text x="11" y="21" font-family="Rakkas,Georgia,serif" font-size="${c.r === 10 ? 17 : 21}" text-anchor="middle" direction="ltr" fill="${col}">${RN[c.r] || c.r}</text>${suit(c.s, 11, 31, 13)}`; let mid;
  if (c.r > 10) mid = `<rect x="22" y="22" width="56" height="96" rx="7" fill="#f3bf4a"/><image href="${face({ 11: 'waiter', 12: 'guest', 13: 'miser' }[c.r])}" x="24" y="24" width="52" height="92" preserveAspectRatio="xMidYMid slice"/>${suit(c.s, 70, 110, 22)}`; else if (c.r === 1) mid = suit(c.s, 50, 70, 54); else mid = LAY[c.r].map(([x, y]) => suit(c.s, x, y, 21, y > 71)).join('');
  return `<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="1" y="1" width="98" height="138" rx="10" fill="#fffaf0" stroke="#8a6a4a" stroke-width="1.500"/>${mid}${cor}<g transform="rotate(180 50 70)">${cor}</g>${komi(c) ? '<rect x="4" y="4" width="92" height="132" rx="8" fill="none" stroke="#e0a13a" stroke-width="3"/>' : ''}</svg>`; };
const cardBack = `<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="1" y="1" width="98" height="138" rx="10" fill="#fff3da" stroke="#5b2418" stroke-width="1.500"/><rect x="7" y="7" width="86" height="126" rx="6" fill="#8a2432"/><path d="M50 18l30 52-30 52-30-52z" fill="none" stroke="#f3bf4a" stroke-width="4"/><path d="M50 40l17 30-17 30-17-30z" fill="#24807b" stroke="#f3bf4a" stroke-width="3"/></svg>`;
const basra = {
  title: () => 'الكومي',
  new(g) { const d = g.s && g.s.done, keep = d && d.match < 0; g.s = Bas.start(keep ? g.s.score : [0, 0], keep ? 1 - g.s.first : 0, keep ? d.carry : 0); g.sel = -1; g.show = null; },
  draw(g) {
    const s = g.s, f = $('felt'), W = f.clientWidth, Hh = f.clientHeight; seats([{ k: 'waiter', n: 'إنت', sub: `ورق ${s.piles[0].length}، بصرة ${s.basra[0]}`, sc: s.score[0], on: s.turn === 0 }, { k: 'regular', n: 'الحاجة زينات', sub: `ورق ${s.piles[1].length}، بصرة ${s.basra[1]}`, sc: s.score[1], on: s.turn === 1 }]);
    const mine = s.turn === 0 && !g.busy && !s.done, fl = g.show ? s.floor.concat(g.show.card) : s.floor, n = fl.length, cols = n > 8 ? 5 : 4, rows = Math.max(1, Math.ceil(n / cols)), cw = Math.min(74, (W - 24) / cols - 8, (Hh - 78) / rows / 1.4 - 8), ch = cw * 1.4;
    const lit = new Set(g.show ? [...g.show.idx, ...(g.show.idx.length ? [n - 1] : [])] : g.sel >= 0 ? Bas.take(s.hands[0][g.sel], s.floor).idx : []);
    let h = s.hands[1].map((_, i, a) => `<div class="cd bkc" style="width:40px;height:56px;left:${W / 2 - 20 + (i - (a.length - 1) / 2) * 30}px;top:6px;rotate:${(i - (a.length - 1) / 2) * 5}deg">${cardBack}</div>`).join('');
    fl.forEach((c, i) => { const r = Math.floor(i / cols), inr = Math.min(cols, n - r * cols), x = W / 2 + ((i % cols) - (inr - 1) / 2) * -(cw + 8) - cw / 2, y = 70 + (Hh - 76 - rows * (ch + 8)) / 2 + r * (ch + 8); h += `<div class="cd ${lit.has(i) ? 'glow' : ''}" style="width:${cw}px;height:${ch}px;left:${x}px;top:${y}px;rotate:${(c.r * 7 + c.s.charCodeAt(0)) % 7 - 3}deg">${card(c)}</div>`; });
    f.innerHTML = h + `<div class="pile" style="right:8px;bottom:8px">الباقي ${s.deck.length}</div>`;
    $('hand').className = ''; $('hand').innerHTML = s.hands[0].map((c, i) => `<button class="cd ${g.sel === i ? 'sel' : ''}" data-i="${i}" aria-label="${cname(c)}">${card(c)}</button>`).join('');
    $('hand').onclick = e => { const b = e.target.closest('[data-i]'); if (!b || !mine) return; const i = +b.dataset.i; if (g.sel === i) return this.put(g, i); g.sel = i; this.draw(g); const t = Bas.take(s.hands[0][i], s.floor); say(t.basra ? 'بصرة! دوس تاني تنزّلها' : t.idx.length ? 'هتاكل المنوّر، دوس تاني تنزّلها' : 'هتنزل على الأرض، دوس تاني'); };
  },
  put(g, i) { const s = g.s, p = s.turn, c = s.hands[p][i], t = Bas.take(c, s.floor); g.busy = true; g.sel = -1; g.show = { card: c, idx: t.idx }; s.hands[p].splice(i, 1); snd('card'); this.draw(g); vsSay(p ? 'vsHis' : 'vsMine', t.basra ? 1 : t.idx.length > 1 ? .35 : .08); if (t.basra) { stamp('بصرة!'); snd('bas'); }  wait(t.basra ? 1250 : t.idx.length ? 900 : 380, () => { s.hands[p].splice(i, 0, c); Bas.play(s, i); g.show = null; this.go(g); }); },
  go(g) { const s = g.s; g.busy = false; if (g.show) { g.show = null; } this.draw(g); if (s.done) return wait(500, () => this.end(g)); if (s.turn === 0) return say('دورك، دوس على ورقة تشوف هتاكل إيه'); say('الحاجة زينات بتلعب'); wait(950, () => this.put(g, smart() ? Bas.think(s, smart()) : Bas.ai(s))); },
  end(g) { const d = g.s.done, [a, b] = d.rows, us = a.sum > b.sum; snd(us ? 'win' : 'chk'); const r = (t, k) => `<tr><td>${t}</td><td>${a[k]}</td><td>${b[k]}</td></tr>`; over(g, d.match >= 0 ? (d.match === 0 ? 'العشرة ليك!' : 'العشرة للحاجة') : us ? 'الدور ليك!' : a.sum === b.sum ? 'خالصين' : 'الدور للحاجة', d.carry ? 'الورق متساوي، والـ 30 اتأجلوا للدور الجاي' : '', `<table><tr><th></th><th>إنت</th><th>زينات</th></tr>${r('عدد الورق', 'cards')}${r('أكتر ورق', 'most')}${r('ولاد وآسات وعشرة ديناري', 'pts')}${r('بصرات', 'bas')}${r('المجموع', 'sum')}<tr><td>العشرة من 101</td><td>${g.s.score[0]}</td><td>${g.s.score[1]}</td></tr></table>`, d.match >= 0); },
  help: () => ['4 ورقات ليك، و4 على الأرض. كل ما تخلصوا، يتوزع 4 غيرهم.', 'الورقة تاكل زيها، أو تاكل ورق مجموعه يساويها. البنت للبنت والشايب للشايب.', 'الولد يقش الأرض كلها، ومايتحسبش بصرة.', '7 ديناري هو الكومي: يقش كله، ويبقى بصرة لو اللي على الأرض أرقام مجموعها 10 أو أقل.', 'البصرة إنك تنضّف الأرض بورقتك، بـ 10 نقط.', 'أكتر ورق 30، الولد 1، الآس 1، 2 سباتي 2، 10 ديناري 3. والعشرة من 101.']
};
const HUKM = ['يقوم يعمل شاي للشلة كلها', 'يقلّد المعلمة نعمة وهي بتنده على زيكا', 'يغني كوبليه بصوت عالي في القهوة', 'يحاسب على المشاريب الليلة', 'يقول نكتة، ولو محدش ضحك يقول تانية'];
const shayeb = {
  title: () => 'الشايب', K: ['waiter', 'miser', 'dither', 'coal'], N: ['إنت', 'عم قرني', 'حسام', 'عم صابر'],
  new(g) { g.s = Sha.start(4); g.hk = pickOne(HUKM); },
  draw(g) {
    const s = g.s, f = $('felt'), W = f.clientWidth, Hh = f.clientHeight, from = s.done ? -1 : Sha.from(s), mine = s.turn === 0 && !g.busy && !s.done;
    seats([{ k: 'waiter', n: 'إنت', sub: s.out.includes(0) ? 'خلّصت ونجيت' : s.hands[0].length + ' ورقات', on: s.turn === 0 }, { k: this.K[s.turn || from] || 'miser', n: s.turn ? 'دور ' + this.N[s.turn] : 'اسحب من ' + this.N[from], sub: s.turn ? 'بيسحب من ' + (from ? this.N[from] : 'عندك') : 'اختار ورقة', on: s.turn !== 0 }]);
    let h = ''; [[1, W - 82, Hh * .1], [2, W / 2 - 40, 6], [3, 6, Hh * .1]].forEach(([p, x, y]) => { h += `<div class="opp ${s.turn === p ? 'on' : ''}" style="left:${x}px;top:${y}px;width:76px"><img src="${face(this.K[p])}" alt="">${this.N[p]}<br>${s.out.includes(p) ? 'نجا' : s.hands[p].length + ' ورق'}</div>`; });
    if (from > 0 && !g.show) { const a = s.hands[from], n = a.length, cw = 62, st = Math.min(cw + 6, (W - 30 - cw) / Math.max(1, n - 1)); a.forEach((_, i) => { h += `<button class="cd" data-d="${i}" aria-label="اسحب ورقة ${i + 1}" style="width:${cw}px;height:${cw * 1.4}px;left:${W / 2 - cw / 2 + (i - (n - 1) / 2) * st}px;top:${Hh * .55}px;rotate:${(i - (n - 1) / 2) * 3}deg">${cardBack}</button>`; }); }
    if (g.show) h += g.show.map((c, i) => `<div class="cd glow" style="width:76px;height:106px;left:${W / 2 - 38 + (i - (g.show.length - 1) / 2) * 84}px;top:${Hh * .5}px">${card(c)}</div>`).join('');
    f.innerHTML = h; f.onclick = e => { const b = e.target.closest('[data-d]'); if (b && s.turn === 0 && !g.busy) this.take(g, +b.dataset.d); };
    $('hand').className = s.hands[0].length > 5 ? 'many' : ''; $('hand').innerHTML = s.hands[0].map(c => `<div class="cd" role="img" aria-label="${cname(c)}">${card(c)}</div>`).join('');
  },
  take(g, i) { const s = g.s, r = Sha.draw(s, i); g.busy = true; snd('card'); g.show = r.pair || (r.to === 0 ? [r.card] : null); this.draw(g); if (r.to === 0) say(r.pair ? 'طلع جوز! نزل على الأرض' : r.card.r === 13 ? 'يا نهار! الشايب معاك' : 'مفيش زيها معاك'); else if (r.from === 0 && r.card.r === 13) { say('الحمد لله، الشايب مشي من عندك'); } wait(r.to === 0 ? 1300 : 950, () => { g.show = null; this.go(g); }); },
  go(g) { const s = g.s; g.busy = false; this.draw(g); if (s.done) return this.end(g); if (s.turn === 0) return say('اسحب ورقة من ' + this.N[Sha.from(s)]); say(`${this.N[s.turn]} بيسحب من ${Sha.from(s) ? this.N[Sha.from(s)] : 'عندك'}`); wait(s.out.includes(0) ? 450 : 1000, () => this.take(g, Math.floor(Math.random() * s.hands[Sha.from(s)].length))); },
  end(g) { const l = g.s.done.loser; snd(l ? 'win' : 'chk'); over(g, l ? `الشايب مع ${this.N[l]}!` : 'الشايب معاك!', 'الحكم على اللي خسر:', `<p class="rk" style="font-size:27px;text-align:center;color:#ffd88a">${g.hk}</p>`, true); },
  help: () => ['شلنا 3 شيوخ، وفضل واحد لوحده.', 'كل جوز زي بعض ينزل من إيدك لوحده.', 'في دورك، اسحب ورقة من اللي عليك الدور تسحب منه. لو عملت جوز، ينزل.', 'اللي ورقه يخلص ينجو.', 'اللي يفضل معاه الشايب في الآخر يخسر، ويتحكم عليه.']
};

/* ================= المشترك ================= */
const GAMES = { domino, tawla, basra, shayeb };
function over(g, t, sub, body, fin) { g.busy = true; { const w = performance.now() - winAt < 60; vsT = 0; vsSay(w ? 'vsLose' : 'vsWin'); } if (g.bet) { const win = performance.now() - winAt < 60; modal(`<h2>${t}</h2>${sub ? `<p style="text-align:center;font-size:18px">${sub}</p>` : ''}${body}<button class="btn" id="mA">ارجع للقهوة</button>`); $('mA').onclick = () => { shut(); betEnd(win); }; return; } if (performance.now() - winAt < 60) { window.__x && __x.hit('table'); const c = cfg.chal; if (c && c.k === g.kind && c.d !== new Date().toDateString()) { c.d = new Date().toDateString(); cfg.money += 100; save(); body += '<p class="nt2">كسبت تحدي الخريطة: 100 ج</p>'; } } modal(`<h2>${t}</h2>${sub ? `<p style="text-align:center;font-size:18px">${sub}</p>` : ''}${body}<div class="row"><button class="btn" id="mA">${fin ? 'نلعب تاني' : 'الدور اللي بعده'}</button><button class="btn b" id="mB">القعدة</button></div>`); $('mA').onclick = () => { shut(); begin(g); }; $('mB').onclick = () => { shut(); home(); }; }
/* قاعد قصادك: الخصم بيبان قدامك وورقه ضهره ليك، وبيهزّر وبيستفزّك وإنت بتلعب */
let vsT = 0; const VSW = { domino: 'miser', basra: 'regular' }, vsOn = () => G && VSW[G.kind] && (G.kind !== 'domino' || G.n === 2);
function vsFace(m) { const e = document.querySelector('#opp img'); if (e) { const f = `a/op_${VSW[G.kind]}_${m}.webp`; if (e._f !== f) { e._f = f; e.src = f; } } }
function vsSay(g, p = 1) { if (!vsOn() || Math.random() > p || performance.now() - vsT < 4200) return; const k = VSW[G.kind], l = VO.CUST[k][g]; if (!l) return; vsT = performance.now(); const t = pickOne(l), b = document.querySelector('#opp b'); if (!b) return; b.textContent = t; b.classList.add('show'); vsFace(g === 'vsMine' || g === 'vsLose' ? 'm' : 'h'); window.__snd && __snd.say(k, t, 1); clearTimeout(vsSay.t); vsSay.t = setTimeout(() => { b.classList.remove('show'); G && vsOn() && vsFace('a'); }, Math.max(2600, t.length * 75)); }
setInterval(() => { if (vsOn() && G.s && !G.s.done && !paused && !shown() && G.s.turn === 0 && performance.now() - vsT > 11000) vsSay('vsIdle'); }, 1500);
function vsSet() { let o = $('opp'); const on = vsOn(); $('play').classList.toggle('vs', !!on); if (!on) { o && o.remove(); return; } if (!o) { o = document.createElement('div'); o.id = 'opp'; o.innerHTML = '<img alt=""><b></b>'; $('play').insertBefore(o, $('felt')); } vsFace('a'); if (!G.s || !G.s.done) { vsT = 0; setTimeout(() => vsSay('vsStart'), 700); } }
function begin(g) { token++; G = g; vsSet(); $('lobby').style.display = 'none'; $('play').style.display = 'flex'; $('felt').className = ''; $('felt').innerHTML = ''; $('felt').onclick = null; $('hand').innerHTML = ''; $('hand').onclick = null; $('hand').style.display = g.kind === 'tawla' ? 'none' : ''; $('ttl').textContent = GAMES[g.kind].title(g); GAMES[g.kind].new(g); GAMES[g.kind].go(g); }
/* دور رهان من جوه الوردية: بيرجع للقهوة بالنتيجة */
function bet(g, f) { g.bet = f; begin(g); }
function betEnd(win) { const f = G && G.bet; token++; G = null; $('play').style.display = 'none'; $('lobby').style.display = ''; f && f(win); }
function home() { token++; G = null; $('play').style.display = 'none'; $('lobby').style.display = ''; tick(); window.__play && __play.lobby(); }
$('back').onclick = () => { if (G && G.bet) { modal('<h2>تسيب الرهان؟</h2><p style="text-align:center">لو سبت الدور يتحسب عليك خسارة.</p><div class="row"><button class="btn" id="mA">كمّل اللعب</button><button class="btn b" id="mB">أيوه، هخرج</button></div>'); $('mA').onclick = shut; $('mB').onclick = () => { shut(); betEnd(false); }; return; } if (!G || G.s.done) return home(); modal('<h2>تسيب الدور؟</h2><p style="text-align:center">الدور ده مش هيتحسب.</p><div class="row"><button class="btn" id="mA">كمّل اللعب</button><button class="btn b" id="mB">أيوه، هخرج</button></div>'); $('mA').onclick = shut; $('mB').onclick = () => { shut(); home(); }; };
$('help').onclick = () => { modal(`<h2>${GAMES[G.kind].title(G)}</h2><ul>${GAMES[G.kind].help(G).map(x => `<li>${x}</li>`).join('')}</ul><button class="btn" id="mA">فهمت</button>`); $('mA').onclick = shut; };
const TILE = '<svg viewBox="0 0 110 118" preserveAspectRatio="none" aria-hidden="true"><path d="M20 12L88 6l20 34-4 52-32 24H34L4 92 2 42z" fill="@d"/><path d="M20 7L88 1l20 34-4 51-32 24H34L4 86 2 37z" fill="@c"/><path d="M20 7L88 1l20 34-22-14-60 5L2 37z" fill="@l"/><path d="M34 110L4 86l20 8 50 1 30-9-32 24z" fill="@s"/></svg>';
const tile = (o, c) => TILE.replace('@d', c[0]).replace('@c', c[1]).replace('@l', c[2]).replace('@s', c[3]);
$('tiles').innerHTML = [['domino', 'domino', 'دومينو', ['#a8602f', '#fbdca4', '#fff3d2', '#eab673']], ['tawla', 'tawla', 'طاولة', ['#9a3f10', '#ff9a2e', '#ffc35a', '#e0701a']], ['cards', 'cards', 'كوتشينة', ['#a8602f', '#fbdca4', '#fff3d2', '#eab673']]].map(([k, i, t, c]) => `<button class="tile" data-tile="${k}">${tile(k, c)}<img src="a/ic_${i}.png" alt=""><span>${t}</span></button>`).join('');
const PICK = { domino: ['دومينو', 'عم قرني مستنيك، ومابيحبش يخسر', [['domino:bal', 'بلدي'], ['domino:am', 'أمريكاني']]], tawla: ['طاولة', 'عم صابر جهّز الزهر والقشاط', [['tawla:ada', 'عادة'], ['tawla:mah', 'محبوسة'], ['tawla:31', '31']]], cards: ['كوتشينة', 'الحاجة زينات بتفنّط الورق', [['basra:', 'الكومي (بصرة)'], ['shayeb:', 'الشايب']]] };
document.querySelectorAll('[data-tile]').forEach(b => { b.onclick = () => { const [t, d, o] = PICK[b.dataset.tile]; modal(`<h2>${t}</h2><p style="text-align:center">${d}</p>${b.dataset.tile === 'domino' ? '<div class="seg" id="domN" role="group" aria-label="عدد اللاعبين"><button data-n="2">إنت وهو</button><button data-n="4">أربعة، كل اتنين سوا</button></div>' : ''}<div class="pick2">${o.map(([g, n], i) => `<button class="btn ${i ? 'b' : ''}" data-go="${g}">${n}</button>`).join('')}</div><button class="btn b" id="mB">رجوع</button>`); segN(); $('mB').onclick = shut; $('mbox').querySelectorAll('[data-go]').forEach(q => { q.onclick = () => { shut(); const [kind, mode] = q.dataset.go.split(':'); begin({ kind, mode, n: cfg.domN }); }; }); }; });
const segN = () => document.querySelectorAll('#domN button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.n === cfg.domN); b.onclick = () => { cfg.domN = +b.dataset.n; save(); segN(); }; });
/* عقل الخصوم: بيكبر مع المراحل، أو ثابت من الإعدادات. الرقم = وقت التفكير */
const smart = () => cfg.brain === 1 ? 0 : cfg.brain === 2 ? 450 : (cfg.level || 0) < 3 ? 0 : Math.min(450, 60 + (cfg.level || 0) * 18);
function settings() {
  modal(`<h2>الإعدادات</h2><h3 style="font-size:25px">لون القهوة</h3><div class="cols">${TH.map((t, i) => `<button data-c="${i}" aria-pressed="${i === cfg.th}"><i style="background:${t[5]}"></i>${t[0]}</button>`).join('')}</div><label class="f">زيكا يجهّز ويوصّل لوحده بعد أول دوسة<input type="checkbox" id="sA" ${cfg.carry !== false ? 'checked' : ''}></label><label class="f">الأصوات<input type="checkbox" id="sS" ${cfg.snd ? 'checked' : ''}></label><h3 style="font-size:25px">مواقيت الصلاة</h3><label class="f">فكّرني بالصلاة<input type="checkbox" id="sP" ${cfg.pray ? 'checked' : ''}></label><label class="f">المحافظة<select id="sC">${Pray.cities.map((c, i) => `<option value="${i}" ${i === cfg.city ? 'selected' : ''}>${c[0]}</option>`).join('')}</select></label><table id="sT"></table><p style="font-size:14px">محسوبة بطريقة الهيئة المصرية العامة للمساحة، وممكن تفرق دقيقة عن مسجدك.</p><p style="text-align:center;font-size:14px" id="sVer"></p><div class="row"><button class="btn b" id="sTry">جرّب التذكير</button><button class="btn" id="sX">تمام</button></div>`);
  const tab = () => { const t = Pray.times(new Date(), ...Pray.cities[cfg.city].slice(1)); $('sT').innerHTML = t.map((x, i) => `<tr><td>${pname(i, x)}</td><td>${clock(x)}</td></tr>`).join(''); }; tab();
  $('mbox').querySelectorAll('[data-c]').forEach(b => { b.onclick = () => { cfg.th = +b.dataset.c; save(); paint(); $('mbox').querySelectorAll('[data-c]').forEach(q => q.setAttribute('aria-pressed', q === b)); }; });
  $('sA').onchange = e => { cfg.carry = e.target.checked; save(); }; $('sS').onchange = e => { cfg.snd = e.target.checked; save(); }; $('sP').onchange = e => { cfg.pray = e.target.checked; save(); tick(); native(); }; $('sC').onchange = e => { cfg.city = +e.target.value; save(); tab(); arm(); tick(); native(); };
  window.__show && __show.settings(); $('sVer').textContent = window.BUILD ? `النسخة ${window.BUILD}` : 'نسخة المتصفح'; window.__updBtn && __updBtn($('sVer')); $('sTry').onclick = () => { shut(); const n = Pray.next(new Date(), ...Pray.cities[cfg.city].slice(1)); call(n.i, n.at); }; $('sX').onclick = shut;
}
$('gear').onclick = $('next').onclick = settings; const shown = () => $('modal').classList.contains('show');

/* ================= تذكير الصلاة ================= */
const clock = d => { const h = d.getHours(), m = d.getMinutes(); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`; };
const pname = (i, d) => i === 1 && d.getDay() === 5 ? 'الجمعة' : Pray.names[i];
let nx = null, warned = 0, again = null; function native() { // جوه تطبيق الأندرويد بس
  if (!window.Kahwety) return; const L = [], c = Pray.cities[cfg.city], now = new Date(); if (cfg.pray) for (let k = 0; k < 10; k++) { const d = new Date(now); d.setDate(d.getDate() + k); Pray.times(d, c[1], c[2]).forEach((x, i) => { if (x > now) L.push({ t: +x, n: pname(i, x), c: clock(x), g: c[0] }); }); }
  Kahwety.postMessage(JSON.stringify({ pray: L }));
}
const arm = () => { nx = Pray.next(new Date(), ...Pray.cities[cfg.city].slice(1)); };
function note(t) { $('noteT').textContent = t; $('note').classList.add('show'); setTimeout(() => $('note').classList.remove('show'), 9000); }
function call(i, at) { paused = true; window.__story && __story.hush && __story.hush(); if (ac) ac.suspend(); $('note').classList.remove('show'); const p = pname(i, at); $('pT').textContent = i === 1 && p === 'الجمعة' ? 'حان وقت صلاة الجمعة' : 'حان وقت صلاة ' + p; $('pS').textContent = `${clock(at)} بتوقيت ${Pray.cities[cfg.city][0]}. ${G || (window.__play && __play.S) ? 'اللعب وقف ومكانك محفوظ.' : 'القهوة مستنياك.'}`; $('pGo').textContent = 'قايم أصلي'; $('pGo').onclick = () => { $('pT').textContent = 'تقبّل الله'; $('pS').textContent = G || (window.__play && __play.S) ? 'كل حاجة زي ما سيبتها.' : 'القهوة مستنياك.'; $('pGo').textContent = 'رجعت'; $('pGo').onclick = resume; }; $('pLater').onclick = () => { again = { t: Date.now() + 6e5, i, at }; resume(); }; $('pNo').onclick = resume; $('pray').classList.add('show'); $('pGo').focus({ preventScroll: true }); }
function resume() { paused = false; $('pray').classList.remove('show'); if (ac) ac.resume(); tick(); }
function tick() {
  const now = new Date(); if (!nx) arm();
  if (nx.at <= now) { const p = nx; arm(); if (cfg.pray && now - p.at < 15 * 6e4) call(p.i, p.at); }
  if (again && Date.now() >= again.t) { const a = again; again = null; if (cfg.pray) call(a.i, a.at); }
  const left = Math.max(1, Math.round((nx.at - now) / 6e4)); if (cfg.pray && left <= 10 && warned !== +nx.at && !paused) { warned = +nx.at; note(`فاضل ${left} دقايق على ${pname(nx.i, nx.at)}. الحق خلّص الدور واتوضى.`); }
  const h = Math.floor(left / 60), m = left % 60; $('nx1').innerHTML = `${pname(nx.i, nx.at)}<br>${clock(nx.at)}`; $('nx2').textContent = `${Pray.cities[cfg.city][0]}، فاضل ${h ? (h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h + ' ساعات') : ''}${h && m ? ' و' : ''}${m ? m + ' دقيقة' : ''}${cfg.pray ? '' : '، والتذكير مقفول'}`;
}
$('noteX').onclick = () => $('note').classList.remove('show');
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (G) GAMES[G.kind].draw(G); }, 120); });

/* ================= البداية ================= */
paint(); window.__card = card;
arm(); tick(); setInterval(tick, 5000);
const start = d => { if (d && d.g && d.g.s && !d.g.s.done) { G = d.g; G.busy = false; G.show = null; token++; $('lobby').style.display = 'none'; $('play').style.display = 'flex'; $('hand').style.display = G.kind === 'tawla' ? 'none' : ''; $('ttl').textContent = GAMES[G.kind].title(G); G.hist = []; GAMES[G.kind].go(G); } };
const hot = window.claude && window.claude.hot; if (hot) { hot.snapshot && hot.snapshot(() => ({ g: G })); hot.ready ? hot.ready(start) : start(hot.data || {}); }
window.__native = native; native();
window.__bg = b => { b && window.__snd && __snd.hush(); b && window.__street && __street.mute(true); if (!ac) return; b ? ac.suspend() : paused || ac.resume(); };
window.__t = { shown, home, bet, tick, get G() { return G; }, begin, call, settings, GAMES, cfg, save, snd, modal, shut, get paused() { return paused; }, audio: () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} return ac; } };
}
