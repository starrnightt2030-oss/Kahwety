// اللعب مع الصحاب: أوضة بكود، والجاسوس، وألعاب القهوة أونلاين، والجاسوس على موبايل واحد. القواعد في rooms.js والنت في net.js
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, Q = window.Rooms, { GAME, Spy } = Q, U = window.Rules;
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), img = f => T.face(Q.pic(f || '')), C = window.HKCFG || {};
const css = document.createElement('style'); css.textContent = `
#tOn{position:relative;z-index:2;padding:10px 10px 0}#tOn button{width:100%;height:52px;display:flex;align-items:center;gap:9px;padding:0 12px;border-radius:15px 12px 16px 11px;border:2px solid #ffd98a;background:linear-gradient(#2f9a8f,#17615c);box-shadow:0 4px 0 #0a3230;font:400 24px/1 Rakkas,serif;color:#fff3da}#tOn img{width:34px}#tOn small{flex:1;text-align:start;font:600 13px/1.3 'Readex Pro',sans-serif;color:#d9fff6}#tOn .av{width:30px;height:30px;margin-inline-start:-16px}#tOn+#tiles{padding-top:11px}@media(max-height:720px){#hero{min-height:268px}#tOn{padding-top:7px}#tOn button{height:40px;font-size:20px}#tOn img{width:27px}}
#onP{z-index:30}#onB{flex:1;overflow-y:auto;padding:4px 12px 16px;display:flex;flex-direction:column;gap:12px}
.av{border-radius:50%;border:2px solid #ffd98a;object-fit:cover;object-position:50% 12%;background:#e9c98f;flex:none}
.onC{display:flex;flex-direction:column;gap:11px;padding:14px;border-radius:18px 15px 19px 14px;background:linear-gradient(var(--card2),var(--card));border:2px solid rgba(243,191,74,.55)}.onC h3{font-size:25px;display:flex;align-items:center;gap:8px}.onC h3 img{width:34px;height:34px;object-fit:contain}.onC p{font-size:15px;line-height:1.55;color:#ffe9c2}
.onM{display:flex;align-items:center;gap:11px}.onM .av{width:54px;height:54px}.onM b{flex:1;font:400 25px/1.2 Rakkas,serif}.onM button{min-height:44px;padding:4px 16px;border-radius:12px;background:var(--dark);border:2px solid var(--line);font-weight:600}
.onI{width:100%;min-height:52px;padding:6px 14px;border-radius:13px;border:2px solid #e0a13a;background:#fff6e2;color:#2b1410;font:600 18px 'Readex Pro',Tahoma,sans-serif}.onI::placeholder{color:#86684f}.onI.cd5{font:700 32px 'Readex Pro',sans-serif;letter-spacing:.3em;text-align:center;direction:ltr}
.onR{display:flex;gap:9px}.onR .btn{flex:1;min-width:0}.onR .btn.s{font-size:20px;min-height:48px;min-width:84px;padding:4px 10px 6px;flex:none}.onR .onI{flex:1}
.onK{text-align:center}.onK b{display:block;font:700 46px/1.2 'Readex Pro',sans-serif;letter-spacing:.18em;direction:ltr;color:#ffe08a;padding-inline-start:.18em}
.onL{display:grid;grid-template-columns:repeat(auto-fill,minmax(78px,1fr));gap:10px 6px}.onL>*{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:14px;font-weight:600;line-height:1.3;text-align:center;overflow-wrap:anywhere;padding:6px 2px;border-radius:14px;border:2px solid transparent}.onL .av{width:54px;height:54px}.onL small{font-size:12px;color:#ffd88a}.onL .off{opacity:.45}.onL [aria-pressed=true]{border-color:#ffd34d;background:rgba(255,211,77,.16)}.onL button:disabled{opacity:.4}
.onG{display:grid;grid-template-columns:1fr 1fr;gap:8px}.onG button{display:flex;align-items:center;gap:8px;min-height:58px;padding:6px 10px;border-radius:14px;background:var(--dark);border:2px solid var(--line);font:400 19px/1.15 Rakkas,serif;text-align:start}.onG img{width:34px;height:34px;object-fit:contain;flex:none}.onG small{display:block;font:600 12px/1.3 'Readex Pro',sans-serif;color:#ffe9c2}.onG [aria-pressed=true]{border-color:#ffd34d;background:#a8321f}
.onN{padding:9px 12px;border-radius:12px;background:rgba(0,0,0,.28);font-size:15px;font-weight:600;text-align:center}
.onW{border-radius:20px;padding:20px 14px;text-align:center;background:#fff3da;color:#2b1410;border:3px solid #e0a13a}.onW small{display:block;font-size:14px;font-weight:600}.onW b{display:block;font:400 42px/1.25 Rakkas,serif;color:#a8321f}.onW.spy{background:#2b0a10;color:#ffe9c2;border-color:#ff6a4a}.onW.spy b{color:#ff8a5a}.onW.hid{background:repeating-linear-gradient(45deg,#7a2432 0 12px,#6b1b28 12px 24px);color:#fff3da}.onW.hid b{color:#ffe08a;font-size:30px}button.onW{width:100%}
.onT{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600}.onT span{flex:1}.onT b{font:700 20px 'Readex Pro',sans-serif;color:#ffe08a;min-width:54px;text-align:end;direction:ltr}.onT b.low{color:#ff8a6a}
.onQ{display:flex;flex-direction:column;gap:8px;min-height:90px}.onQ>div{display:flex;gap:8px;align-items:flex-start}.onQ .av{width:34px;height:34px}.onQ p{padding:7px 12px;border-radius:4px 14px 14px 14px;background:#fff6e2;color:#2b1410;font-size:15px;font-weight:600;overflow-wrap:anywhere}.onQ p small{display:block;font-size:12px;color:#8a3a20}.onQ .an p{background:#d6f0e4}.onQ .ch p{background:rgba(255,255,255,.14);color:#fff3da}.onQ .ch p small{color:#ffd88a}
.onS{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px;flex:none}.onS button{flex:none;padding:7px 13px;min-height:40px;border-radius:20px;background:var(--dark);border:1px solid var(--line);font-size:14px;font-weight:600}
.onF{position:sticky;bottom:-16px;margin:auto -12px -16px;padding:11px 12px 14px;display:flex;flex-direction:column;gap:9px;background:var(--deep);border-top:2px solid rgba(243,191,74,.5)}
.onO{display:grid;grid-template-columns:1fr 1fr;gap:9px}.onO button{min-height:54px;border-radius:13px;background:#fff3da;color:#2b1410;font-weight:700;font-size:16px;border:2px solid #e0a13a}
#onS3{position:relative;flex:none;display:none;height:min(37dvh,330px);overflow:hidden;background:#1c0c12;border-bottom:3px solid #c98a34;box-shadow:0 5px 14px rgba(0,0,0,.4);z-index:1}#onS3.show{display:block}@media(max-height:520px){#onS3.show{display:none}}
.rL{position:absolute;left:0;top:0;max-width:86px;padding:2px 9px 3px;border-radius:12px;background:rgba(30,10,12,.82);border:1.5px solid rgba(255,217,138,.55);color:#fff3da;font-size:13px;font-weight:700;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;will-change:transform}.rL::before{content:'';position:absolute;inset:-12px}.rL.me{border-color:#7fe0cf;background:rgba(14,62,58,.9)}.rL.on{background:#ffd34d;color:#2b1410;border-color:#fff3da}.rL.sus{color:#fff3da;background:#b02a1c;border-color:#ffb08a}.sm .rL{max-width:62px;font-size:12px;padding:1px 6px 2px}
.rB{position:absolute;left:0;top:0;width:max-content;max-width:62%;padding:6px 11px;border-radius:13px;background:#fff6e2;color:#2b1410;border:2px solid #2b1410;font-size:14px;font-weight:700;line-height:1.35;text-align:center;overflow-wrap:anywhere;display:none;pointer-events:none;z-index:3}.rB.show{display:block}.rB i{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-style:normal}
#onS3.show~#onB .onW{padding:9px 12px;border-radius:15px}#onS3.show~#onB .onW b{font-size:28px}#onS3.show~#onB .onW.hid b{font-size:23px}#onS3.show~#onB .onC>.av{display:none}#onS3.show~#onB{gap:9px;padding-top:9px}#onS3.show~#onB .onW.big{padding:16px 12px}#onS3.show~#onB .onW.big b{font-size:38px}
.onA{width:52px;height:52px;flex:none;position:relative}.onA .av{width:52px;height:52px}
#onX{position:absolute;z-index:60;top:0;left:0;right:0;padding:8px 14px;background:#8a2414;font-size:15px;font-weight:600;text-align:center;display:none}#onX.show{display:block}
#onT{position:absolute;z-index:70;bottom:96px;left:50%;transform:translateX(-50%);max-width:88%;padding:9px 18px;border-radius:16px;background:#fff6e2;color:#2b1410;border:2px solid #2b1410;font-size:15px;font-weight:600;text-align:center;display:none}#onT.show{display:block}
#onH{display:none;font-size:15px;font-weight:700;position:relative}#onH img{width:27px}#play.net #onH{display:grid}#onH i{position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:#ff4a35;display:none}#onH.new i{display:block}
#play.net .bubble{max-width:80%}.onV{width:100%;border-collapse:collapse}.onV td{padding:6px 4px;border-bottom:1px solid rgba(255,255,255,.14);font-size:16px}.onV td:last-child{font-weight:700;color:#ffe08a;text-align:end;direction:ltr}.onV .av{width:36px;height:36px;vertical-align:middle;margin-inline-end:8px}.onV .me td{background:rgba(255,211,77,.14)}`; document.head.append(css);
const el = document.createElement('section'); el.className = 'scr'; el.id = 'onP'; el.innerHTML = '<div class="hd"><button class="panel sq" id="onBk" aria-label="رجوع"><img src="a/ic_back.png" alt=""></button><h2 id="onH2"></h2></div><div id="onS3"></div><div id="onB"></div>'; $('app').append(el);
$('app').insertAdjacentHTML('beforeend', '<div id="onX" role="status">النت قاطع، بنرجّعك للقعدة..</div><div id="onT" role="status"></div>');
$('help').insertAdjacentHTML('beforebegin', '<button class="panel sq" id="onH" aria-label="كلم صحابك"><img src="a/ic_mic.png" alt=""><i></i></button>');
const AV = ['waiter', 'coal', 'miser', 'regular', 'dither', 'guest', '@boss', '@hurry', '@seller', '@n3', '@n4', '@n5', '@n6', '@dj', '@groom', '@bride', '@n1', '@n2', '@sultan', '@shaby'];
const LIST = [['spy', '', 'الجاسوس', 'ic_news', '3 لـ 10'], ['dom', 'bal', 'دومينو بلدي', 'ic_domino', '2 أو 4'], ['dom', 'am', 'دومينو أمريكاني', 'ic_domino', '2 أو 4'], ['bas', '', 'الكومي (بصرة)', 'ic_cards', '2'], ['sha', '', 'الشايب', 'ic_cards', '4'], ['taw', 'ada', 'طاولة عادة', 'ic_tawla', '2'], ['taw', 'mah', 'طاولة محبوسة', 'ic_tawla', '2'], ['taw', '31', 'طاولة 31', 'ic_tawla', '2']], KIND = { dom: 'domino', taw: 'tawla', bas: 'basra', sha: 'shayeb' };
const SAY = ['يلا بينا', 'العب يا عم', 'الله عليك!', 'حظك حلو النهارده', 'دي بتاعتي', 'استنى دقيقة', 'هههههه', 'إنت الجاسوس!', 'واحد شاي هنا', 'مبروك', 'كمان دور؟'], BOT = [['زيكا', 'waiter'], ['عم قرني', 'miser'], ['عم صابر', 'coal'], ['الحاجة زينات', 'regular']];
let page = '', net = null, room = null, R = null, pick = { g: 0, n: 2, off: {} }, busy = 0, paint = null;
const me = () => cfg.on || null, show = on => $('onP').classList.toggle('show', on), body = h => { const B = $('onB'), a = document.activeElement, id = a && B.contains(a) && a.id, old = {}, y = B.scrollTop; B.querySelectorAll('input').forEach(i => { if (i.id) old[i.id] = i.value; }); B.innerHTML = h; for (const k in old) if ($(k)) $(k).value = old[k]; if (id && $(id)) $(id).focus({ preventScroll: true }); B.scrollTop = y; };
const title = t => { $('onH2').textContent = t; }; let tt = 0; const toast = (t, ms = 2600) => { $('onT').textContent = t; $('onT').classList.add('show'); clearTimeout(tt); tt = setTimeout(() => $('onT').classList.remove('show'), ms); };
const on = (id, f) => { const e = $(id); if (e) e.onclick = f; }, all = (q, f) => $('onB').querySelectorAll(q).forEach(b => { b.onclick = () => f(b); }), face = (f, c = 'av') => `<img class="${c}" src="${img(f)}" alt="">`;
const ERR = { none: 'مفيش قعدة بالكود ده. اتأكد من الرقم', net: 'النت مش واصل. جرّب تاني' };
/* ===== الرئيسية ===== */
function entry() { $('tOn').innerHTML = '<button id="onGo"><img src="a/ic_cards.png" alt="">العب مع صحابك<small>الجاسوس والدومينو بكود</small></button>'; $('onGo').onclick = () => { T.snd('chk'); room ? back() : hub(); }; }
const wa = t => { const u = 'https://wa.me/?text=' + encodeURIComponent(t); window.KahwetyOpen ? KahwetyOpen.postMessage(u) : window.open(u, '_blank'); };
function hub() {
  page = 'hub'; paint = null; title('العب مع صحابك'); show(true); const m = me(); if (!m) return who(hub); const old = cfg.onr && Date.now() - cfg.onr.at < 4e7 ? cfg.onr.c : '';
  $('onB').scrollTop = 0; body(`<div class="onC"><div class="onM">${face(m.f)}<b>${esc(m.n)}</b><button id="oMe">غيّر</button></div></div>
<div class="onC"><h3><img src="a/ic_table.png" alt="">قعدة بكود</h3><p>الجاسوس، ودومينو، وطاولة، وكوتشينة. كل واحد من موبايله، واللي ناقص زيكا يلعب مكانه.</p>${old ? `<button class="btn b" id="oOld">ارجع لقعدة ${old}</button>` : ''}<button class="btn" id="oNew">اعمل قعدة جديدة</button><div class="onR"><input class="onI cd5" id="oCode" inputmode="numeric" maxlength="5" placeholder="الكود" aria-label="كود القعدة"><button class="btn b s" id="oJoin">ادخل</button></div></div>
<div id="oWeek"></div>
<div class="onC"><h3><img src="a/ic_news.png" alt="">جاسوس على موبايل واحد</h3><p>قاعدين مع بعض؟ الموبايل يلف عليكم وكل واحد يشوف كلمته. من غير نت.</p><button class="btn b" id="oLoc">يلا نلعب</button></div>`);
  on('oMe', () => who(hub)); on('oNew', () => enter()); on('oOld', () => enter(old)); on('oLoc', local); const go = () => { const c = num($('oCode').value); c.length === 5 ? enter(c) : toast('الكود 5 أرقام'); }; on('oJoin', go); $('oCode').oninput = e => { const v = num(e.target.value); if (v !== e.target.value) e.target.value = v; if (v.length === 5) e.target.blur(); }; if (window.__week) __week.card($('oWeek'));
}
const num = v => v.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/\D/g, '').slice(0, 5);
function who(f) {
  page = 'who'; title('اسمك إيه؟'); let k = (me() || {}).f || AV[0]; body(`<div class="onC"><input class="onI" id="oName" maxlength="16" placeholder="اسمك اللي صحابك عارفينك بيه" aria-label="اسمك"><div class="onL" id="oAv">${AV.map(a => `<button data-a="${a}" aria-pressed="${a === k}" aria-label="صورة">${face(a)}</button>`).join('')}</div><button class="btn" id="oOk">تمام</button></div>`);
  $('oName').value = (me() || {}).n || ''; all('[data-a]', b => { k = b.dataset.a; all('[data-a]', () => {}); $('oAv').querySelectorAll('button').forEach(q => { q.setAttribute('aria-pressed', q === b); q.onclick = () => { k = q.dataset.a; $('oAv').querySelectorAll('button').forEach(z => z.setAttribute('aria-pressed', z === q)); }; }); });
  on('oOk', () => { const n = Q.name($('oName').value); if (!n) return toast('اكتب اسمك الأول'); cfg.on = { n, f: k }; T.save(); if (room) room.me(cfg.on).catch(() => {}); f(); });
}
/* ===== الوصلة ===== */
let opening = null;
function link() {
  if (net) return Promise.resolve(net); if (opening) return opening; if (!C.url) return Promise.reject({ k: 'soon' });
  opening = new Promise((ok, no) => { if (window.HKNet) return ok(); const s = document.createElement('script'); s.src = 'net.js'; s.onload = () => ok(); s.onerror = () => no({ k: 'net' }); document.head.append(s); }).then(() => HKNet.open(C)).then(n => net = n).finally(() => { opening = null; }); return opening;
}
async function enter(code) {
  if (busy) return; busy = 1; page = 'load'; title('القعدة'); body(`<div class="onN">${code ? 'بندوّر على القعدة..' : 'بنفرش القعدة..'}</div>`);
  try { const n = await link(), b = code ? await n.join(code, me()) : await n.create(me()); busy = 0; attach(b); } catch (e) { busy = 0; if (e && e.k === 'none' && cfg.onr && cfg.onr.c === code) { cfg.onr = null; T.save(); } hub(); toast(e && e.k === 'soon' ? 'اللعب بالكود لسه بيتجهّز' : ERR[e && e.k] || ERR.net, 3600); }
}
let qf = [], playing = false, cur = null, g = null, tk = 0, seen = 0, offAt = {}, downAt = 0;
function attach(b) {
  room = b; R = Q.make(); qf = []; playing = false; g = null; seen = 0; offAt = {}; cfg.onr = { c: b.code, at: Date.now() }; T.save(); page = 'room'; paint = lobby;
  b.onlog = take; b.onpeople = () => { for (const u in b.p) { if (b.on[u] === true) delete offAt[u]; else offAt[u] = offAt[u] || Date.now(); } if (paint) paint(); }; b.onup = u => { downAt = u ? 0 : Date.now(); if (u) $('onX').classList.remove('show'); };
  b.log.forEach(take); clearInterval(tk); tk = setInterval(tick, 500); show(true); if (paint) paint();
}
async function quit() { const b = room; if (!b) return; b.onlog = b.onpeople = b.onup = null; const k = seat(); if (k >= 0 && R.g.k !== 'spy' && !R.s.done && !R.g.st[k].bot) b.send({ k: 'bot', s: k, r: R.r }).catch(() => {}).finally(() => b.leave()); else b.leave(); clearInterval(tk); room = R = g = null; qf = []; paint = null; cfg.onr = null; T.save(); $('onX').classList.remove('show'); $('play').classList.remove('net'); T.shut(); T.home(); hub(); }
const people = () => Object.entries(room.p).map(([u, p]) => ({ u, n: Q.name(p.n) || 'ضيف', f: p.f, at: p.at, on: room.on[u] === true })).sort((a, b) => a.at - b.at || (a.u < b.u ? -1 : 1)), here = () => people().filter(p => p.on), boss = () => (here()[0] || {}).u === room.uid, rank = () => Math.max(0, here().findIndex(p => p.u === room.uid)), seat = () => R && R.g ? R.g.st.findIndex(x => x.u === room.uid) : -1;
const send = (a, still) => room.send(a, still).catch(() => { toast(ERR.net); return false; });
/* ===== السجل ===== */
function take(e) {
  const r = Q.step(R, e); if (!r) return; if (r.k === 'say') return said(r);
  const k = seat(), tb = R.g && R.g.k !== 'spy'; qf.push({ r, k, v: tb && k >= 0 ? GAME[R.g.k].view(R.s, k) : null, n: R.g ? R.g.st.length : 0 }); if (!playing) setTimeout(pump, 0);
}
function pump() {
  if (playing || !qf.length || !room) return; if (qf.length > 3) { qf = qf.slice(-1); qf[0].jump = true; }
  const f = cur = qf.shift(), { r } = f; if (r.k === 'end' || !R.g) { T.shut(); g = null; $('play').classList.remove('net'); T.home(); paint = lobby; page = 'room'; show(true); lobby(); r.k === 'end' && r.u !== room.uid && toast('رجعنا للأوضة'); return pump(); }
  if (R.g.k === 'spy') { if (r.k === 'go') { T.shut(); peek = false; aim = -1; T.snd('card'); } paint = spyV; page = 'spy'; show(true); spyV(r); return pump(); }
  if (f.k < 0) { page = 'room'; paint = lobby; show(true); lobby(); return pump(); }
  if (r.k === 'go' || f.jump || !g) return open(f);
  if (r.k === 'bot' || r.k === 'me') { const x = R.g.st[r.s]; if (r.s !== f.k) T.bubble(r.k === 'bot' ? `زيكا بيلعب مكان ${x.n}` : `حمد الله على السلامة يا ${x.n}`, 1700); return refresh(f); }
  playing = true; animate(f);
}
/* ===== ترابيزات اللعب ===== */
const D = () => T.GAMES[g.kind];
function open(f) {
  T.shut(); paint = null; show(false); g = { kind: KIND[R.g.k], mode: R.g.m, n: f.n, net: N, sel: -1, show: null, hist: [], ck: [], busy: true, hk: T.HUKM[(f.v.hk || 0) % T.HUKM.length] }; g.s = f.v; T.table(g); $('play').classList.add('net'); playing = true; T.wait(f.jump ? 30 : 250, () => N.go(g));
  if (f.r.k === 'go' && !f.jump) { const t = turn(f.v); T.bubble(t === 0 ? 'إنت اللي تبدأ' : `البداية عند ${N.nm(t)}`, 1800); }
}
const turn = s => g.kind === 'tawla' ? (s.turn === 'w' ? 0 : 1) : s.turn, st = p => R.g.st[(Math.max(0, p) + cur.k) % R.g.st.length];
const N = {
  nm: p => p === 0 ? 'إنت' : (x => x.bot && x.u ? `زيكا (${x.n})` : x.n)(st(p)), face: p => Q.pic(st(p).f),
  seats(l) { const t = turn(g.s), n = R.g.st.length; if (g.kind === 'domino' && n === 4) return l.map((x, i) => ({ ...x, k: N.face(i ? (t % 2 ? t : 1) : t === 2 ? 2 : 0), n: i ? `${N.nm(1)} و${N.nm(3)}` : `إنت و${N.nm(2)}`, sub: i ? x.sub : `معاه ${g.s.hands[2].length} حتت` })); if (g.kind === 'shayeb') return l.map((x, i) => i ? x : { ...x, k: N.face(0) }); return l.map((x, i) => ({ ...x, k: N.face(i), n: N.nm(i) })); },
  send(mv) { if (g.busy) return; const G = g, r = R.r, m = R.moved, k = seat(); if (GAME[R.g.k].raw) mv = GAME[R.g.k].raw(mv, k); g.busy = true; g.sent = true; document.querySelectorAll('#act button').forEach(b => { b.disabled = true; }); send({ k: 'mv', r, ...mv }, () => room && R.r === r && R.moved === m && !R.g.st[k].bot).then(ok => { if (!ok && g === G && G.busy && !playing) { G.sent = false; refresh(cur); } }); },
  /* بعد كل حركة: الحالة الأكيدة من السجل هي اللي بتترسم */
  go() { const f = cur, s = g.s = f.v; g.busy = false; g.sent = false; g.sel = -1; g.show = null; g.hist = []; if (g.kind === 'tawla') pieces(); D().draw(g); (f.pass || []).forEach((p, i) => T.wait(i * 800, () => { T.bubble(p ? `${N.nm(p)}: عدّي` : 'مفيش معاك، دورك عدّى', 1100); })); f.pass = null;
    if (s.done) { T.act(''); T.say(''); T.wait(1000, () => { playing = false; qf.length ? pump() : D().end(g); }); return; } act(); playing = false; if (qf.length) T.wait(120, pump); },
  over(t, sub, b, fin) { const w = Object.entries(R.wins).sort((a, c) => c[1] - a[1]).slice(0, 6); T.modal(`<h2>${t}</h2>${sub ? `<p style="text-align:center;font-size:18px">${sub}</p>` : ''}${g.kind === 'shayeb' && g.s.done.loser ? b.replace('<p', `<p style="text-align:center">${N.nm(g.s.done.loser)}:</p><p`) : b}<table class="onV"><tr><td>مكاسب القعدة</td><td></td></tr>${w.map(([u, v]) => `<tr><td>${esc(nameOf(u))}</td><td>${v}</td></tr>`).join('')}</table><div class="row"><button class="btn" id="mA">${fin ? 'نلعب تاني' : 'الدور اللي بعده'}</button><button class="btn b" id="mB">الأوضة</button></div>`); $('mA').onclick = () => { $('mA').disabled = true; send({ k: 'next', r: R.r }, () => R.s && R.s.done); }; $('mB').onclick = () => { send({ k: 'end', r: R.r }, () => !!R.g); }; },
  back() { leave(); }
};
const nameOf = u => u === room.uid ? 'إنت' : Q.name((room.p[u] || {}).n || 'ضيف');
function refresh(f) { if (!g) return; if (f !== cur || !f.v) f.v = f.v || GAME[R.g.k].view(R.s, f.k); cur = f; playing = true; N.go(g); }
function pieces() { const need = {}, have = {}; const k = (c, a) => c + a; g.s.pts.forEach((q, i) => { if (i) for (const c of 'wb') if (q[c]) need[k(c, i)] = q[c]; }); for (const c of 'wb') { if (g.s.bar[c]) need[k(c, 0)] = g.s.bar[c]; if (g.s.off[c]) need[k(c, 99)] = g.s.off[c]; } g.ck.forEach(o => { have[k(o.c, o.at)] = (have[k(o.c, o.at)] || 0) + 1; }); if (Object.keys({ ...need, ...have }).every(x => need[x] === have[x])) return; g.ck = []; let id = 0; if (!(window.B3 && B3.on())) $('felt').innerHTML = ''; for (const x in need) for (let i = 0; i < need[x]; i++) g.ck.push({ id: id++, c: x[0], at: +x.slice(1) }); }
function act() {
  const s = g.s, t = turn(s), mine = t === 0 && !R.g.st[cur.k].bot; g.sayT = 0; if (!mine) { if (t === 0) g.busy = true; return T.say(t === 0 ? 'زيكا بيلعب مكانك لحد ما ترجع' : `دور ${N.nm(t)}`); } T.snd('chk');
  if (g.kind === 'domino') { if (U.Dom.legal(s).length) return T.say(s.must ? 'انزل بالحتة المنورة' : g.mode === 'am' ? 'خلّي مجموع الأطراف 5 أو 10 أو 15 تكسب' : 'دورك، اختار حتة منورة'); T.act('<button class="btn" id="dr">اسحب من السوق</button>'); $('dr').onclick = () => N.send({ m: 'd' }); return; }
  if (g.kind === 'tawla') { if (s.rolled.length) return D().buttons(g); T.act('<button class="btn" id="rl">ارمي الزهر</button>'); $('rl').onclick = () => N.send({ m: 'r' }); return; }
  T.say(g.kind === 'basra' ? 'دورك، دوس على ورقة تشوف هتاكل إيه' : 'اسحب ورقة من ' + N.nm(U.Sha.from(s)));
}
function animate(f) {
  const a = GAME[R.g.k].act(f.r.m, f.k, f.n), s = g.s, d = D(); f.pass = a.pass; g.busy = false; const same = (x, y) => Math.min(...x) === Math.min(...y) && Math.max(...x) === Math.max(...y);
  if (g.hist.length && !(a.p === 0 && g.sent)) { const h = g.hist[0]; g.s = JSON.parse(h.s); g.ck = JSON.parse(h.ck); g.hist = []; }
  if (g.kind === 'domino') { if (a.m === 'd') { T.snd('tile'); if (a.p) T.bubble(`سحبة من السوق عند ${N.nm(a.p)}`, 800); return T.wait(a.p ? 350 : 60, () => N.go(g)); } const i = s.hands[a.p].findIndex(t => same(t, a.t)); if (i < 0) return N.go(g); return d.put(g, { i, e: a.e }, true); }
  if (g.kind === 'tawla') {
    if (a.m === 'r') { g.s.rolled = a.d.slice(); g.s.dice = a.d[0] === a.d[1] ? [a.d[0], a.d[0], a.d[0], a.d[0]] : [Math.max(...a.d), Math.min(...a.d)]; g.busy = true; g.rolling = true; T.snd('dice'); d.draw(g); g.rolling = false; T.say(a.p ? `زهر ${N.nm(1)}` : ''); T.wait(500, () => T.bubble(U.Taw.names[Math.max(...a.d) * 10 + Math.min(...a.d)] + '!', 1000)); return T.wait(a.none ? 1500 : 750, () => { if (!a.none) return N.go(g); T.bubble(a.p ? `${N.nm(1)}: مفيش لعب` : 'مالكش لعب بالزهر ده', 1300); T.wait(1300, () => N.go(g)); }); }
    if (a.p === 0 && g.sent) return N.go(g); const l = a.l.slice(), c = a.p ? 'b' : 'w'; g.busy = true; const nx = () => { const m = l.shift(); if (!m) return N.go(g); d.shift(g, m, c); d.draw(g); T.wait(430, nx); }; return nx();
  }
  if (g.kind === 'basra') { const i = s.hands[a.p].findIndex(c => c.r === a.c.r && c.s === a.c.s); return i < 0 ? N.go(g) : d.put(g, i, true); }
  d.take(g, a.i, true);
}
/* نبضة كل نص ثانية: اللاعب الآلي، واللي خرج، ووقت الجاسوس. أول واحد موجود هو اللي بيحرّك، واللي بعده احتياطي */
let lastTry = 0;
function tick() {
  if (!room) return; const now = net.now(); if (downAt && Date.now() - downAt > 2500) $('onX').classList.add('show'); if (!R.g || document.hidden) return; clock(); if (R.s.done || !room.up || Date.now() - lastTry < 900) return;
  const r = R.r, m = R.moved, still = () => room && R.r === r && R.moved === m, late = rank() * 2500, go = (a, f = still) => { lastTry = Date.now(); send({ r, ...a }, f); };
  if (R.g.k === 'spy') { const d = Spy.due(R.s), ph = R.s.ph, at = R.s.at; if (d && now > d + 400 + late) go({ k: 'due', ph }, () => room && R.s && R.r === r && R.s.ph === ph && R.s.at === at); return; }
  const k = seat(), t = Q.turnOf(R.g.k, R.s), x = R.g.st[t]; if (k >= 0 && R.g.st[k].bot) return go({ k: 'me' }, () => room && R.r === r && R.g.st[k].bot);
  if (x.bot) { if (now > m + 1500 + late && !playing && !T.paused) go({ k: 'mv', s: t, ...Q.luck(Math.random() * 1e9, () => GAME[R.g.k].ai(JSON.parse(JSON.stringify(R.s)))) }); return; }
  if (x.u !== room.uid && offAt[x.u] && Date.now() - offAt[x.u] > 2e4 + late) return go({ k: 'bot', s: t });
  if (g && x.u !== room.uid && k >= 0 && now > m + 6e4 && !g.sayT && !playing) { g.sayT = 1; T.act(`<button class="btn b" id="oBot">زيكا يلعب مكان ${x.n}؟</button>`); $('oBot').onclick = () => go({ k: 'bot', s: t }); }
}
/* ===== الكلام ===== */
function said(r) { const live = net.now() - r.at < 9000; if (!live || !room) return; if (g) { if (r.u !== room.uid) T.snd('card'); pop(`${nameOf(r.u)}: ${r.t}`); } else if (paint) paint(); else toast(`${nameOf(r.u)}: ${r.t}`); }
const pop = t => toast(t, 3200);
function chat() { T.modal(`<h2>قول لصحابك</h2><div class="onQ" style="max-height:30vh;overflow:auto">${lines(R.chat.slice(-12).map(c => ({ u: c.u, t: c.t, c: 'ch' })))}</div><div class="onO">${SAY.map(s => `<button data-s="${s}">${s}</button>`).join('')}</div><div class="onR"><input class="onI" id="oSay" maxlength="120" placeholder="اكتب" aria-label="رسالة"><button class="btn s" id="oSnd">ابعت</button></div><button class="btn b" id="mB">رجوع</button>`); const go = t => { t = Q.txt(t, 120); T.shut(); if (t) send({ k: 'say', t }); }; $('mbox').querySelectorAll('[data-s]').forEach(b => { b.onclick = () => go(b.dataset.s); }); $('oSnd').onclick = () => go($('oSay').value); $('mB').onclick = T.shut; }
$('onH').onclick = () => { if (room) chat(); };
const pf = u => (room.p[u] || {}).f || 'waiter', lines = l => l.map(x => `<div class="${x.c || ''}">${face(pf(x.u))}<p><small>${x.to ? `سؤال من ${esc(nameOf(x.u) === 'إنت' ? 'عندك' : nameOf(x.u))} ${x.to === room.uid ? 'ليك' : 'لـ' + esc(nameOf(x.to))}` : esc(nameOf(x.u))}</small>${esc(x.t)}</p></div>`).join('') || '<div class="onN" style="width:100%">لسه محدش قال حاجة</div>';
function leave() { T.modal(`<h2>تسيب القعدة؟</h2><p style="text-align:center">${R.g && R.g.k !== 'spy' && seat() >= 0 && !R.s.done ? 'زيكا هيكمّل مكانك. وتقدر ترجع بنفس الكود.' : 'تقدر ترجع بنفس الكود.'}</p><button class="btn" id="mA">كمّل القعدة</button>${R.g && seat() >= 0 ? '<button class="btn b" id="mE">نوقف اللعبة ونرجع الأوضة</button>' : ''}<button class="btn b" id="mB">أيوه، هخرج</button>`); $('mA').onclick = T.shut; if ($('mE')) $('mE').onclick = () => { T.shut(); send({ k: 'end', r: R.r }, () => !!R.g); }; $('mB').onclick = () => { T.shut(); quit(); }; }
const back = () => { if (!room) return hub(); if (R.g && R.g.k !== 'spy' && g) return; show(true); if (paint) paint(); };
/* ===== الأوضة ===== */
function lobby() {
  if (!room || page !== 'room') return; title('القعدة'); const l = people(), live = l.filter(p => p.on), G = LIST[pick.g], on1 = live.filter(p => !pick.off[p.u]), max = G[0] === 'spy' ? 10 : G[0] === 'dom' ? 4 : Math.max(...GAME[G[0]].n), sel = on1.slice(0, max), b = boss();
  const run = R.g && !R.s.done, need = G[0] === 'spy' ? Math.max(0, 3 - sel.length) : 0, n = G[0] === 'spy' ? sel.length : G[0] === 'dom' ? (sel.length > 2 || pick.n === 4 ? 4 : 2) : max, bots = n - sel.length;
  body(`<div class="onC onK"><p>ابعت الكود ده لصحابك</p><b>${room.code}</b><div class="onR"><button class="btn" id="oWa">ابعته واتساب</button><button class="btn b s" id="oCp">انسخ</button></div></div>
<div class="onC"><h3>القاعدين (${live.length})</h3><div class="onL">${l.map(p => `<${b && !run ? 'button' : 'div'} data-u="${p.u}" class="${p.on ? '' : 'off'}" ${b && !run ? `aria-pressed="${sel.includes(p)}"` : ''}>${face(p.f)}<span>${esc(p.u === room.uid ? p.n + ' (إنت)' : p.n)}</span>${R.wins[p.u] ? `<small>${R.wins[p.u]} نقطة</small>` : p.on ? '' : '<small>مش هنا</small>'}</${b && !run ? 'button' : 'div'}>`).join('')}</div>${b && !run && live.length > 1 ? '<p>المنوّر هو اللي هيلعب. دوس على حد تشيله أو ترجّعه.</p>' : ''}</div>
${run ? `<div class="onC"><h3>فيه دور شغال</h3><p>${R.g.st.map(x => esc(x.n)).join('، ')}. الدور الجاي إنت معاهم.</p></div>` : b ? `<div class="onC"><h3>نلعب إيه؟</h3><div class="onG">${LIST.map((x, i) => `<button data-g="${i}" aria-pressed="${i === pick.g}"><img src="a/${x[3]}.png" alt=""><span>${x[2]}<small>${x[4]}</small></span></button>`).join('')}</div>${G[0] === 'dom' && sel.length < 3 ? `<div class="seg"><button data-n="2" aria-pressed="${pick.n !== 4}">واحد لواحد</button><button data-n="4" aria-pressed="${pick.n === 4}">أربعة، كل اتنين سوا</button></div>` : ''}${need ? `<div class="onN">الجاسوس محتاج 3 على الأقل. ناقص ${need}</div>` : bots ? `<div class="onN">${bots === 1 ? 'زيكا هيكمّل العدد' : 'أهل القهوة هيكمّلوا العدد'}</div>` : ''}<button class="btn" id="oSt" ${need || !sel.length ? 'disabled' : ''}>ابدأ</button></div>` : `<div class="onN">اختيار اللعبة مع ${esc((live[0] || { n: 'صاحب القعدة' }).n)}</div>`}
<div class="onC"><div class="onQ">${lines(R.chat.slice(-6).map(c => ({ u: c.u, t: c.t, c: 'ch' })))}</div><div class="onR"><input class="onI" id="oMsg" maxlength="120" placeholder="اكتب لصحابك" aria-label="رسالة"><button class="btn b s" id="oSnd">ابعت</button></div></div>`);
  const inv = `تعالى العب معايا حكاوي القهاوي. افتح اللعبة، دوس «العب مع صحابك»، واكتب الكود: ${room.code}`; on('oWa', () => wa(inv)); on('oCp', () => { const ok = () => toast('الكود اتنسخ'); try { navigator.clipboard.writeText(room.code).then(ok, () => toast('الكود: ' + room.code)); } catch (e) { toast('الكود: ' + room.code); } });
  all('[data-g]', x => { pick.g = +x.dataset.g; T.snd('chk'); lobby(); }); all('[data-n]', x => { pick.n = +x.dataset.n; lobby(); }); all('button[data-u]', x => { const u = x.dataset.u; if (sel.length <= 1 && sel.some(p => p.u === u)) return; pick.off[u] = !pick.off[u]; lobby(); });
  on('oSnd', () => talk('oMsg')); on('oSt', () => { $('oSt').disabled = true; const s = sel.map(p => [p.u, p.n, p.f]), free = BOT.filter(x => !s.some(y => y[1] === x[0])); for (let i = 0; i < bots; i++) s.push([null, ...free[i]]); if (G[0] === 'dom' && n === 4 && sel.length === 2) s.splice(1, 2, s[2], s[1]); send({ k: 'go', g: G[0], m: G[1], st: s, sd: crypto.getRandomValues(new Int32Array(1))[0] }, () => !R.g || R.s.done).then(ok => { if (!ok) lobby(); }); });
}
const talk = id => { const t = Q.txt($(id).value, 120); if (!t) return; $(id).value = ''; send({ k: 'say', t }); };
/* ===== الترابيزة المدورة: مشهد حي فوق الكلام، في الأونلاين وعلى موبايل واحد ===== */
let live = null, raf = 0, lt = 0, want = null, rdy = 0;
const PG = ['spy', 'pass', 'ask', 'caught', 'fin'], char = f => String(f || 'waiter').replace('@', '');
/* id: قعدة جديدة ولا نفسها، f: الشخصيات، nm: الأسامي، st: الحالة للمحرك، x: {me, bad, ok, txt} */
function table(w) { want = w; if (!window.E3 || !E3.ok) return; if (!w) return shut(); $('onS3').classList.add('show'); if (rdy) up(); else E3.ready.then(() => { rdy = 1; up(); }); }
function up() {
  const w = want, B = $('onS3'); if (!w || !PG.includes(page) || !$('onP').classList.contains('show')) return shut();
  if (!live || E3.cur !== live || live.id !== w.id) {
    B.innerHTML = w.f.map((_, i) => `<button class="rL" data-p="${i}"></button>`).join('') + '<div class="rB"><i></i></div>'; B.classList.toggle('sm', w.f.length > 7);
    live = E3.round(B, { q: cfg.gfx, f: w.f.map(char) }); live.id = w.id; live.L = [...B.querySelectorAll('.rL')]; live.b = B.querySelector('.rB'); lt = performance.now();
    live.L.forEach((e, i) => { e.onclick = () => { const r = (i + want.k) % want.f.length, t = $('onB').querySelector(`[data-v="${r}"]:not([disabled]),[data-t="${r}"]:not([disabled])`); if (t) t.click(); }; });
  }
  live.set(w.st); const x = w.x || {}; live.L.forEach((e, i) => { e.textContent = (x.ok && x.ok[i] ? '✓ ' : '') + w.nm[i]; e.className = `rL${i === x.me ? ' me' : ''}${i === w.st.on ? ' on' : ''}${i === x.bad ? ' sus' : ''}`; }); live.b.classList.toggle('show', !!x.txt); live.b.firstChild.textContent = x.txt || ''; if (!raf) raf = requestAnimationFrame(run); }
function run(t) {
  raf = 0; if (!live || E3.cur !== live) { live = null; return; } if (!PG.includes(page) || !$('onP').classList.contains('show')) return shut(); raf = requestAnimationFrame(run); if (document.hidden || t - lt < 29 || !$('onS3').clientHeight) return;
  const dt = Math.min(.06, (t - lt) / 1000); lt = t; E3.frame(dt); const W = $('onS3').clientWidth, at = (e, x, y) => { e.style.transform = `translate(${Math.max(3, Math.min(W - e.offsetWidth - 3, x - e.offsetWidth / 2)).toFixed(1)}px,${Math.max(3, y).toFixed(1)}px)`; };
  live.L.forEach((e, i) => { const fr = Math.cos(live.a[i]) > .35, [x, y] = live.pr(i, fr ? .62 : 1.72); at(e, x, fr ? y : y - e.offsetHeight); }); const s = live.st.say; if (s >= 0 && live.b.classList.contains('show')) { const [x, y] = live.pr(s, 1.72), h = live.b.offsetHeight; at(live.b, x, y - h - 2 > 3 ? y - h - 2 : 3); }
}
function shut() { if (live && E3.cur === live) E3.stop(); live = null; cancelAnimationFrame(raf); raf = 0; $('onS3').classList.remove('show'); $('onS3').innerHTML = ''; }
const rot = (l, k) => l.map((_, i) => l[(i + k) % l.length]);
/* حالة الدور الأونلاين زي ما تبان على الترابيزة، واللاعب نفسه أول كرسي */
function seatV(s, k, S) {
  const n = s.n, z = i => i < 0 ? -1 : (i - k + n) % n, q = s.qs[s.qs.length - 1], an = q && q.a !== null, d = s.done, st = { up: [], on: -1, say: -1, spy: -1 }, x = { me: 0, bad: -1 };
  if (s.ph === 'read') { st.up = rot(s.ok.map(v => !v), k); x.ok = rot(s.ok, k); }
  else if (s.ph === 'ask' || s.ph === 'ans') { st.on = z(s.ph === 'ask' ? s.from : s.to); if (q) { x.txt = an ? q.a : q.q; const w = an ? q.to : q.f; if (x.txt && w !== k) x.txt = S[w].n + ': ' + x.txt; st.say = z(an ? q.to : q.f); st.to = z(an ? q.f : q.to); st.sid = s.qs.length * 2 + !!an; st.sec = 1.6 + (x.txt || '').length * .07; } }
  else if (s.ph === 'vote') x.ok = rot(s.votes.map(v => v >= 0), k);
  else if (s.ph === 'guess') { st.on = x.bad = z(s.spy); }
  else if (d) { st.spy = x.bad = z(s.spy); st.show = rot(S.map((_, i) => i === s.spy ? 'الجاسوس' : s.word), k); st.mood = st.show.map((_, i) => (i === st.spy) === (d.how !== 'caught') ? 'clap' : i === st.spy ? 'wait' : 'hear'); }
  return { id: 'r' + room.code + R.r, k, f: rot(S.map(p => p.f), k), nm: rot(S.map((p, i) => i === k ? 'إنت' : p.n), k), st, x };
}
/* ===== الجاسوس أونلاين ===== */
let peek = false, aim = -1, vAt = 0;
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`; };
function clock() { const b = $('oClk'); if (!b || !R.s || R.g.k !== 'spy') return; const d = Spy.due(R.s) - net.now(); b.textContent = mmss(d); b.classList.toggle('low', d < 1e4); }
const wordC = (s, k, open) => !open ? `<button class="onW hid" id="oPk"><small>اتأكد إن محدش شايف</small><b>دوس تشوف كلمتك</b></button>` : k === s.spy ? `<button class="onW spy" id="oPk"><small>${s.cat}</small><b>إنت الجاسوس!</b><small>اعرف الكلمة من كلامهم ومن غير ما يشكّوا فيك</small></button>` : `<button class="onW" id="oPk"><small>${s.cat}</small><b>${s.word}</b><small>في واحد فيكم مايعرفهاش. اكشفوه</small></button>`;
function spyV(r) {
  if (!room || !R.g || R.g.k !== 'spy') return; const s = R.s, k = seat(), S = R.g.st, n = x => x === k ? 'إنت' : esc(S[x].n), av = (x, c) => face(S[x].f, c); title('الجاسوس'); let h = '', f = '';
  const bar = t => `<div class="onT"><span>${t}</span><b id="oClk"></b></div>`;
  if (k < 0) table(null); if (k < 0 && !s.done) { body(`<div class="onC"><h3>فيه دور شغال</h3><p>${S.map(x => esc(x.n)).join('، ')}. استنى يخلص وهتدخل معاهم.</p></div>`); return; }
  if (s.ph === 'read') { h = bar(`شافوا الكلمة: ${s.ok.filter(Boolean).length} من ${s.n}`) + wordC(s, k, peek); f = s.ok[k] ? '<div class="onN">مستنيين الباقي يشوفوا كلمتهم..</div>' : `<button class="btn" id="oOk" ${peek ? '' : 'disabled'}>حفظتها، يلا</button>`; }
  else if (s.ph === 'end') {
    const d = s.done; if (r && r.k === 'spy') T.snd(d.pts[k] ? 'win' : 'chk');
    h = `<div class="onC" style="align-items:center;text-align:center">${av(s.spy, 'av" style="width:96px;height:96px')}<h3 style="font-size:31px">${s.spy === k ? 'إنت كنت الجاسوس' : `الجاسوس كان ${n(s.spy)}`}</h3><p style="font-size:17px">${d.how === 'free' ? (s.acc >= 0 ? `ظلمتوا ${n(s.acc)}، والجاسوس فلت!` : 'الأصوات اتقسمت، والجاسوس فلت!') : d.how === 'word' ? 'وعرف الكلمة!' : d.guess !== -1 ? `اتمسك، وقال «${esc(d.guess)}» وطلعت غلط` : 'اتمسك!'}</p></div><div class="onW"><small>الكلمة</small><b>${s.word}</b></div><div class="onC"><table class="onV">${S.map((x, i) => [i, R.wins[x.u] || 0]).sort((a, b) => b[1] - a[1]).map(([i, v]) => `<tr class="${i === k ? 'me' : ''}"><td>${av(i)}${n(i)}</td><td>${d.pts[i] ? '+' + d.pts[i] : ''}</td><td>${v}</td></tr>`).join('')}</table></div>`;
    f = k < 0 ? '' : '<div class="onR"><button class="btn" id="oNx">دور كمان</button><button class="btn b" id="oEn">الأوضة</button></div>';
  } else {
    const log = s.qs.flatMap(q => [{ u: S[q.f].u, to: S[q.to].u, t: q.q || '(من غير كلام)', at: q.at }, ...(q.a === null ? [] : [{ u: S[q.to].u, t: q.a || '(الوقت خلص من غير رد)', at: q.at + 1, c: 'an' }])]).concat(R.chat.filter(c => c.at >= spyAt()).map(c => ({ ...c, c: 'ch' }))).sort((a, b) => a.at - b.at);
    const head = s.ph === 'vote' ? 'مين الجاسوس؟' : s.ph === 'guess' ? 'آخر فرصة للجاسوس' : `سؤال ${Math.min(s.n * 2, s.qs.length + (s.ph === 'ask' ? 1 : 0))} من ${s.n * 2}`; h = bar(head) + wordC(s, k, peek);
    if (s.ph === 'vote') { const done = s.votes[k] >= 0; h += `<div class="onC"><p>${done ? `صوّتت على ${n(s.votes[k])}. مستنيين الباقي (${s.votes.filter(v => v >= 0).length} من ${s.n})` : 'دوس على اللي شاكك فيه. مفيش رجوع في الصوت.'}</p><div class="onL">${S.map((_, i) => `<button data-v="${i}" ${i === k || done ? 'disabled' : ''} aria-pressed="${s.votes[k] === i}">${av(i)}<span>${n(i)}</span></button>`).join('')}</div></div><div class="onQ">${lines(log)}</div>`; }
    else if (s.ph === 'guess') h += k === s.spy ? `<div class="onC"><p>اتكشفت! لسه قدامك فرصة: الكلمة إيه؟</p>${opts(s)}</div>` : `<div class="onN">الجاسوس هو ${n(s.spy)}! لو الكلمة اتعرفت يبقى فلت..</div>`;
    else {
      h += `<div class="onQ" id="oLog">${log.length ? lines(log) : '<div class="onN" style="width:100%">اسألوا بعض أسئلة تبيّن مين مش عارف الكلمة، من غير ما تقولوها</div>'}</div>`;
      if (s.ph === 'ask' && s.from === k) { if (aim >= 0 && (aim === k || (s.n > 3 && aim === s.last))) aim = -1; f = `<div class="onT"><span>دورك تسأل. هتسأل مين؟</span></div><div class="onS" style="gap:4px">${S.map((_, i) => i === k ? '' : `<button data-t="${i}" ${s.n > 3 && i === s.last ? 'disabled style="opacity:.4"' : aim === i ? 'style="background:#a8321f;border-color:#ffd34d"' : ''}>${n(i)}</button>`).join('')}</div>${aim >= 0 ? `<div class="onS">${ideas(s).map(q => `<button data-q="${q}">${q}</button>`).join('')}</div><div class="onR"><input class="onI" id="oQ" maxlength="90" placeholder="اكتب سؤالك" aria-label="سؤالك"><button class="btn s" id="oAsk">اسأل</button></div>` : ''}`; }
      else if (s.ph === 'ans' && s.to === k) f = `<div class="onT"><span>سؤال من ${n(s.from)}: ${esc(s.qs[s.qs.length - 1].q || 'رد عليه')}</span></div><div class="onR"><input class="onI" id="oA" maxlength="90" placeholder="ردّك" aria-label="ردّك"><button class="btn s" id="oAns">رد</button></div>`;
      else f = `<div class="onN">${s.ph === 'ask' ? `السؤال الجاي من ${n(s.from)}` : `مستنيين رد ${n(s.to)}`}</div><div class="onR"><input class="onI" id="oMsg" maxlength="120" placeholder="علّق" aria-label="تعليق"><button class="btn b s" id="oSnd">ابعت</button></div>`;
      const can = s.qs.length >= Math.min(3, s.n); f += `<div class="onR"><button class="btn b s" style="flex:1" id="oCall" ${can && !s.call.includes(k) ? '' : 'disabled'}>${can ? `نصوّت (${s.call.length} من ${(s.n / 2 | 0) + 1})` : 'التصويت بعد 3 أسئلة'}</button>${k === s.spy && peek ? '<button class="btn s" style="flex:1" id="oGs">عرفت الكلمة</button>' : ''}</div>`;
    }
  }
  if (k >= 0) table(seatV(s, k, S)); const B = $('onB'), low = B.scrollHeight - B.scrollTop - B.clientHeight < 120; body(h + (f ? `<div class="onF">${f}</div>` : '')); if (low && ['ask', 'ans'].includes(s.ph)) B.scrollTop = B.scrollHeight; if (r && s.at !== vAt && ['vote', 'guess', 'end'].includes(s.ph)) B.scrollTop = 0; vAt = s.at; clock();
  const go = (a, x) => { const ph = s.ph, at = s.at, rr = R.r; return send({ r: rr, ...a }, () => room && R.s && R.r === rr && !R.s.done && (x || (R.s.ph === ph && R.s.at === at))); };
  on('oPk', () => { peek = !peek; spyV(); }); on('oOk', () => { $('oOk').disabled = true; peek = false; go({ k: 'ok' }, 1); }); on('oNx', () => { $('oNx').disabled = true; send({ k: 'next', r: R.r }, () => R.s && R.s.done); }); on('oEn', () => send({ k: 'end', r: R.r }, () => !!R.g));
  all('[data-t]', b => { aim = +b.dataset.t; spyV(); }); all('[data-q]', b => { $('oQ').value = b.dataset.q; }); on('oAsk', () => { const t = Q.txt($('oQ').value, 90); if (!t) return toast('اكتب السؤال، أو اختار واحد جاهز'); $('oAsk').disabled = true; $('oQ').value = ''; const to = aim; aim = -1; go({ k: 'q', to, t }); });
  on('oAns', () => { const t = Q.txt($('oA').value, 90); if (!t) return toast('اكتب ردّك'); $('oAns').disabled = true; $('oA').value = ''; go({ k: 'an', t }); }); on('oSnd', () => talk('oMsg')); on('oCall', () => { $('oCall').disabled = true; go({ k: 'call' }, 1); });
  all('[data-v]', b => { $('onB').querySelectorAll('[data-v]').forEach(q => { q.disabled = true; }); go({ k: 'v', s: +b.dataset.v }, 1); }); all('[data-w]', b => { go({ k: 'g', w: b.dataset.w }); });
  on('oGs', () => { T.modal(`<h2>الكلمة إيه؟</h2><p style="text-align:center">لو غلط، الدور عليك.</p>${opts(s)}<button class="btn b" id="mB">لسه مش متأكد</button>`); $('mB').onclick = T.shut; $('mbox').querySelectorAll('[data-w]').forEach(b => { b.onclick = () => { T.shut(); go({ k: 'g', w: b.dataset.w }, 1); }; }); });
}
const spyAt = () => { const e = room.log[R.r]; return e ? e.t : 0; }, opts = s => `<div class="onO">${s.opts.map(w => `<button data-w="${w}">${w}</button>`).join('')}</div>`, ideas = s => Q.luck(s.at | 0, () => U.shuffle(Q.ASK.slice())).slice(0, 5);
/* ===== الجاسوس على موبايل واحد ===== */
let L = null;
function local() {
  page = 'local'; title('جاسوس على موبايل واحد'); const nm = cfg.onp || (me() ? [me().n, '', ''] : ['', '', '']); while (nm.length < 3) nm.push(''); const fc = cfg.onf = cfg.onf || []; nm.forEach((_, i) => { if (!fc[i]) fc[i] = i ? AV.find(a => !fc.includes(a)) || AV[i] : (me() || {}).f || AV[0]; }); const row = (v, i) => `<div class="onR"><button class="onA" data-f="${i}" aria-label="غيّر شخصية لاعب ${i + 1}">${face(fc[i])}</button><input class="onI" data-i="${i}" id="oL${i}" maxlength="16" placeholder="لاعب ${i + 1}" aria-label="اسم لاعب ${i + 1}">${nm.length > 3 ? `<button class="btn b s" data-x="${i}" aria-label="شيل">×</button>` : ''}</div>`;
  $('onB').innerHTML = `<div class="onC"><p>اكتبوا أساميكم، ودوسوا على الصورة تغيّروا الشخصية. كل واحد يشوف كلمته لوحده، وواحد فيكم هيطلع الجاسوس.</p>${nm.map(row).join('')}${nm.length < 12 ? '<button class="btn b" id="oAdd">زوّد لاعب</button>' : ''}<button class="btn" id="oGo">ابدأ</button></div>`; nm.forEach((v, i) => { $('oL' + i).value = v; });
  const read = () => { const l = [...$('onB').querySelectorAll('[data-i]')].map(i => Q.name(i.value)); cfg.onp = l; T.save(); return l; }; on('oAdd', () => { read(); cfg.onp.push(''); local(); }); all('[data-x]', b => { read(); cfg.onp.splice(+b.dataset.x, 1); fc.splice(+b.dataset.x, 1); local(); });
  all('[data-f]', b => { read(); T.modal(`<h2>اختار الشخصية</h2><div class="onL" style="max-height:56dvh;overflow-y:auto">${AV.map(a => `<button data-a="${a}" aria-pressed="${a === fc[+b.dataset.f]}" aria-label="شخصية">${face(a)}</button>`).join('')}</div>`); $('mbox').querySelectorAll('[data-a]').forEach(e => { e.onclick = () => { fc[+b.dataset.f] = e.dataset.a; T.save(); T.shut(); local(); }; }); });
  on('oGo', () => { const l = read().map((x, i) => x || 'لاعب ' + (i + 1)); L = { n: l, f: fc.slice(0, l.length), pts: l.map(() => 0), used: L ? L.used : [] }; round(); });
}
const tableL = (st, x) => table({ id: 'l' + L.used.length + L.n.length, k: 0, f: L.f, nm: L.n, st: { up: [], on: -1, say: -1, spy: -1, ...st }, x });
function round() { L.d = Q.deal(L.n.length, L.used); L.used.push(L.d.id); L.i = 0; L.open = false; pass(); }
function pass() {
  page = 'pass'; const d = L.d, i = L.i; $('onB').scrollTop = 0; $('onB').innerHTML = `<div class="onC" style="text-align:center"><p>اللاعب ${i + 1} من ${L.n.length}</p><h3 style="justify-content:center;font-size:34px">${L.open ? L.n[i] : `ادّي الموبايل لـ${L.n[i]}`}</h3></div>${wordC({ ...d, spy: d.spy }, i, L.open).replace('class="onW', 'class="big onW')}<button class="btn" id="oN" ${L.open ? '' : 'disabled'}>${i + 1 < L.n.length ? 'خبّيها واللي بعده' : 'خبّيها ونبدأ'}</button>`;
  tableL({ on: i, up: L.n.map((_, j) => j === i && L.open) }, { ok: L.n.map((_, j) => j < i) });
  on('oPk', () => { if (!L.open) { L.open = true; T.snd('card'); pass(); } }); on('oN', () => { L.open = false; if (++L.i < L.n.length) return pass(); L.end = Date.now() + Math.min(10, 3 + L.n.length) * 6e4; ask(); });
}
function ask() {
  page = 'ask'; const d = L.d; $('onB').innerHTML = `<div class="onC" style="text-align:center"><p>${d.cat}</p><h3 style="justify-content:center;font-size:30px">أول سؤال: ${L.n[d.first]}</h3><b id="oLc" style="font:700 58px/1.2 'Readex Pro',sans-serif;color:#ffe08a;direction:ltr"></b><p>كل واحد يسأل اللي يختاره، واللي يرد يسأل اللي بعده. اسأل سؤال يبيّن إنك عارف، من غير ما تفضح الكلمة.</p></div><div class="onC"><h3>شاكّين في مين؟</h3><p>صوّتوا بالإيد، ودوس على اللي خد أكتر أصوات.</p><div class="onO">${L.n.map((n, i) => `<button data-v="${i}">${n}</button>`).join('')}<button data-v="-1">متعادلين</button></div></div>`;
  tableL({ free: 1 }); let beep = false; const t = () => { if (page !== 'ask' || !$('oLc')) return clearInterval(iv); const q = L.end - Date.now(); $('oLc').textContent = mmss(q); if (q <= 0 && !beep) { beep = true; T.snd('bas'); } }, iv = setInterval(t, 500); t(); all('[data-v]', b => { const v = +b.dataset.v; v === d.spy ? caught() : fin('free', v); });
}
function caught() { page = 'caught'; const d = L.d; $('onB').innerHTML = `<div class="onC" style="text-align:center"><h3 style="justify-content:center;font-size:32px">مسكتوه! ${L.n[d.spy]} هو الجاسوس</h3><p>لسه قدامه فرصة. يقول الكلمة إيه؟</p>${opts(d)}</div>`; tableL({ on: d.spy, mood: L.n.map((_, i) => i === d.spy ? 'wait' : 'clap') }, { bad: d.spy }); T.snd('win'); all('[data-w]', b => fin(b.dataset.w === d.word ? 'word' : 'caught')); }
function fin(how, v) {
  page = 'fin'; const d = L.d; L.pts = L.pts.map((p, i) => p + (how === 'caught' ? (i === d.spy ? 0 : 1) : i === d.spy ? (how === 'free' ? 3 : 2) : 0)); if (how !== 'free') T.snd(how === 'word' ? 'chk' : 'win');
  tableL({ spy: d.spy, show: L.n.map((_, i) => i === d.spy ? 'الجاسوس' : d.word), mood: L.n.map((_, i) => (i === d.spy) === (how !== 'caught') ? 'clap' : i === d.spy ? 'wait' : 'hear') }, { bad: d.spy });
  $('onB').innerHTML = `<div class="onC" style="text-align:center"><h3 style="justify-content:center;font-size:31px">الجاسوس كان ${L.n[d.spy]}</h3><p style="font-size:17px">${how === 'free' ? (v >= 0 ? `ظلمتوا ${L.n[v]}، والجاسوس فلت!` : 'الأصوات اتقسمت، والجاسوس فلت!') : how === 'word' ? 'وعرف الكلمة!' : 'واتمسك!'}</p></div><div class="onW"><small>الكلمة</small><b>${d.word}</b></div><div class="onC"><table class="onV">${L.n.map((n, i) => [n, L.pts[i]]).sort((a, b) => b[1] - a[1]).map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}</table></div><div class="onR"><button class="btn" id="oAg">دور كمان</button><button class="btn b" id="oEd">الأسامي</button></div>`; on('oAg', round); on('oEd', local);
}
/* ===== الرجوع ===== */
const mine = () => { if (!$('onP').classList.contains('show') || T.shown()) return false; if (page === 'hub') { show(false); page = ''; T.home(); } else if (page === 'load') return true; else if (room) { if (page === 'who') { page = 'room'; lobby(); } else leave(); } else if (['pass', 'ask', 'caught'].includes(page)) { T.modal('<h2>تسيبوا الدور؟</h2><button class="btn" id="mA">كمّل</button><button class="btn b" id="mB">أيوه</button>'); $('mA').onclick = T.shut; $('mB').onclick = () => { T.shut(); hub(); }; } else if (page === 'who' && !me()) { show(false); page = ''; } else hub(); return true; };
$('onBk').onclick = mine; const old = window.__back; window.__back = () => { if ($('onP').classList.contains('show') && T.shown()) { if (R && R.s && R.s.done) return true; T.shut(); return true; } if (!T.shown() && mine()) return true; if (g && T.shown() && R && R.s && R.s.done) return true; return old ? old() : false; };
document.addEventListener('visibilitychange', () => { if (!document.hidden && room) { if (paint) paint(); } });
entry(); window.__on = { hub, link, get net() { return net; }, get room() { return room; }, get R() { return R; }, get g() { return g; }, toast, face, show, title, body, on, esc, get page() { return page; }, set page(v) { page = v; } };
}
