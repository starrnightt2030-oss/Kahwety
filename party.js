// ليلة الحفلة: القهوة المحجوزة بتتزوّق، وأصحاب المناسبة بيدخلوا، والفقرات اللي اخترتها بتطلع واحدة ورا التانية، وبعدها التورتة، وبعدها رقص لآخر الليلة
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, F = window.__fate.F;
/* لكل مناسبة: اليافطة، وألوان البلالين والورق، ومين أصحابها. اللي بـ z بيرقص على طول */
/* h: أصحاب المناسبة [مين، يمين/شمال، قدّام/ورا من نص المسرح، بيعمل إيه، خيارات]. الأول هو صاحب الليلة، وكرسيه أو كوشته على المسرح */
const SEAT = { sit: 1 }, KIND = {
  birth: { t: 'عيد ميلاد سعيد', c: ['#ff5f8a', '#ffd34d', '#3fc7d6', '#8a6aff'], h: [['n6', 0, -124, '', SEAT], ['hurry', 105, -78, 'clap']] },
  eng: { t: 'ألف مبروك للعرسان', c: ['#ff9db5', '#fff3da', '#f3bf4a', '#e0506a'], h: [['groom', -36, -120, '', SEAT], ['bride', 36, -120, '', SEAT]] },
  seb: { t: 'سبوع سعيد', c: ['#8fd3ff', '#ffb3cf', '#fff3da', '#ffd34d'], h: [['n2', 0, -124, '', SEAT], ['n4', 105, -78, 'clap']] },
  grad: { t: 'مبروك التخرّج', c: ['#3f7fd9', '#ffd34d', '#fff3da', '#2fae6a'], h: [['n6', 0, -124, '', SEAT], ['n5', 105, -84, 'clap']] },
  mom: { t: 'كل سنة وإنتي طيبة يا أمي', c: ['#ff6f91', '#ffc2d4', '#fff3da', '#c04a7a'], h: [['regular', 0, -124, '', SEAT], ['n4', 105, -84, 'clap']] },
  hen: { t: 'ليلة الحنة', c: ['#c8243f', '#f0c860', '#fff3da', '#ff8fb0'], h: [['oc_hena', 0, -118, '', { gig: 1 }], ['n2', -115, -60, 'clap'], ['n4', 115, -60, 'clap']] },
  san: { t: 'مبروك النجاح يا بطل', c: ['#2fae6a', '#ffd34d', '#fff3da', '#3f7fd9'], h: [['n6', 0, -124, '', SEAT], ['oc_abu', 108, -84, 'clap']] },
  hag: { t: 'حج مبرور وذنب مغفور', c: ['#2f8f5a', '#fff3da', '#e2c46a', '#f8f5ec'], h: [['oc_hagg', 0, -124, '', SEAT], ['n1', -108, -84], ['n3', 108, -84]], calm: 1 }
};
const AC = window.__acts, CAKE = ['birth', 'eng', 'grad', 'mom'];
let S = null, A = null, P = null, K = null, mus = null, loop = 0, box = null, stage = null, gone = 0, conf = 0, host = null;
/* ليلة ختام المحافظة ليها برنامجها، فالحجز بيتأجل ليلة */
const on = () => !!(S && P && S.pty), busyNight = i => NIGHTS[i].cfg.goal.k === 'drum' || i % 12 === 11, booked = i => !!F.party && !busyNight(i), acts = p => p.it.filter(q => AC.DEF[q]).concat(AC.OWN[p.k] || []);
/* الوردية بتتفصّل على الحفلة: وقت يكفي كل الفقرات، ومن غير باعة ولا كورة ولا نور بيقطع */
function tune(c) { const d0 = c.dur || 80; c.party = 1; c.dur = Math.max(d0, Math.round(44 + acts(F.party).reduce((a, q) => a + AC.DEF[q].len + 9, 0))); c.pk = Math.max(.42, Math.min(1, d0 / c.dur * 1.25)); c.use = c.pk; c.gap *= 1.12; if (c.mad < 99) c.mad = Math.ceil(c.mad * c.dur / d0); c.evs = (c.evs || []).filter(e => !['ball', 'cat', 'dark'].includes(e.k)); const h = KIND[F.party.k].h.map(x => x[0]).concat('dj', 'guest'); const l = (c.folk || []).filter(k => c.vip || !h.includes(k)); if (l.length > 1) c.folk = l; }
/* الشخصيات اللي محتاجينها الليلة، تتحمّل قبل ما القهوة تفتح */
const need = i => booked(i) ? [...new Set([...KIND[F.party.k].h.map(x => x[0]), ...acts(F.party).flatMap(q => AC.DEF[q].crew.map(x => x[0]))])].filter(k => /^(oc|sd|ms|dk)_/.test(k)) : [];
function begin(s, api, i) {
  end(); if (!booked(i)) return; S = s; A = api; P = F.party; K = KIND[P.k]; gone = conf = 0; stage = null; const fresh = !S.pty, q = S.pty = S.pty || { i: 0, w: 5, st: 'open', q: [...acts(P), 'cake'], tab: 0 }; S.blk = null; P.sc = P.sc || {}; if (q.st === 'on') { q.st = 'wait'; q.w = 3; }
  decor(); loop = setInterval(sound, 250); const pre = fresh && window.__fx && __fx.prep({ t: 'تجهيز ' + window.__fate.PK[P.k].n });
  setTimeout(() => { if (S !== s) return; A.float(K.t + '!', 0, 350); burst(26); if (q.sk === 0) return; /* الحفلة خلصت قبل ما اللعبة تتقفل */ E3.near(K.h.map(x => x[0])).then(() => { if (S !== s) return; const L = window.__street.hosts(K.h.map(([k, x, y, a, o]) => { const [X, Y, ry] = Shift.rel(s, x, y, -x / 420); return [k, X, Y, a, { ry, ...o }]; })); host = L[0]; }); }, pre ? 5700 : 1500);
  if (q.sk === 0) { E3.cur.build && E3.cur.build(0, .01); S.stg = 0; }
}
/* نور الحفلة والقصاقيص. الزينة والتورتة والبلالين على المسرح نفسه في المحرك */
function decor() { box = document.createElement('div'); box.className = 'ptD'; box.innerHTML = '<i class="ptL"></i>'; $('sg').append(box); }
const COL = ['#ffd34d', '#ff5f8a', '#3fc7d6', '#fff3da'];
function burst(n) { if (!box || K && K.calm) return; const b = box; for (let i = 0; i < (cfg.gfx === 0 ? n / 2 : n); i++) { const e = document.createElement('i'); e.className = 'ptP'; e.style.cssText = `left:${R() * 100}%;background:${(K ? K.c : COL)[i % 4]};--x:${R() * 90 - 45}px;animation-duration:${2.4 + R() * 1.6}s;animation-delay:${R() * .8}s`; b.append(e); setTimeout(() => e.remove(), 5000); } }
const light = k => { if (box) box.firstChild.className = 'ptL ' + (k || ''); };
/* أغنية الحفلة شغالة طول الليلة، وبتسكت لما فقرة ليها أغنيتها تطلع */
function sound() {
  if (!S || window.__play.S !== S || S.over || S.shut) { if (mus) { mus.stop(); mus = null; } if (S && window.__play.S !== S) end(); return; }
  const m0 = window.__fate.PK[P.k].m, nk = { hen: 'henna', san: 'grad', hag: 'hagg' }[P.k] || m0; if (!mus && (m0 || window.NT && NT[nk]) && S.pty.st !== 'open') mus = AC.track(nk) || window.__street.voice(m0); if (!mus) return; const own = AC.music || stage === 'mono' || stage === 'sahr', m = document.querySelector('#mbox .ptM'); mus.set((m ? .9 : stage ? .25 : .65) * (window.__snd && __snd.talking ? .35 : 1), ['zaf', 'hara', 'ev'].includes(__mix.lead()) || T.paused || document.hidden || !cfg.snd || (own && !m) || (T.shown() && !m));
}
/* المعازيم مش بيدفعوا: المشاريب كلها على صاحب الحفلة، وبتتحسب لك في مكسب الليلة */
const pays = () => on() && !S.over, treat = x => { Shift.pay(S, x); window.__play.flush(); };
function act(k) {
  const s = S, q = S.pty; q.st = 'on'; stage = k; const ok = AC.run(k, { S, A, light, calm: !AC.comic(acts(P)), noShot: 0, start: () => { burst(18); (P.seen = P.seen || []).includes(k) || P.seen.push(k); T.save(); } }, sc => { if (S !== s) return; P.sc[k] = Math.max(P.sc[k] || 0, sc); T.save(); stage = null; light(''); q.i++; q.st = 'wait'; q.w = 2.5; }); if (ok === false) { stage = null; q.i++; q.st = 'wait'; q.w = 1; }
}
function tick(dt) {
  if (!on()) return; if (S.shut) { if (AC.on) AC.end(); return; } const q = S.pty; if (host && !q.tn && (host.done || host.y > 330 && Math.abs(host.x) < 130) && window.__fx && !__fx.side) { const h = host; q.tn = __fx.enter(() => [h.x, h.y], { t: K.t, s: 8.5 }) || __fx.side; } AC.tick(dt); S.seats.forEach(x => { const c = x.c; if (!c || c.st !== 'pay') return; if (!c.pt && S.cfg.pk) c.bill = Math.round(c.bill * S.cfg.pk); /* سعر الجملة اللي اتفق عليه صاحب الحفلة */ c.pt = (c.pt || 0) + dt; if (c.pt > .9) treat(x); }); if (q.st !== 'done' && S.t > S.dur - 2) S.dur += dt; /* الليلة ماتقفلش والحفلة لسه شغالة */
  if (q.st === 'open') { if ((q.w -= dt) <= 0 && (!host || host.done || q.w < -14)) { q.st = 'wait'; q.w = 1; } return; }
  if (q.st === 'wait') { if ((q.w -= dt) > 0) return; const k = q.q[q.i]; if (AC.DEF[k]) { if (__mix.free('party')) act(k); return; } if ($('cash').classList.contains('show') || document.querySelector('.ask') || S.t < 34) return; const s = S; q.st = 'cake'; window.__fate.moment(() => { if (S !== s) return; q.st = 'end'; q.w = 9; burst(40); light(K.calm ? 'warm' : 'disco'); }); return; }
  if (q.st === 'cake') { q.st = 'wait'; q.w = 1; return; } /* التورتة اتقفلت قبل ما تخلص: تتعاد */
  if ((q.st !== 'done' || q.sk === -1) && (conf -= dt) <= 0) { conf = 3.2; burst(12); if (!K.calm) A.clap(3); } if (q.st === 'end' && (q.w -= dt) <= 0) { q.st = 'done'; q.sk = S.dur - S.t > 22 ? 7 : -1; if (q.sk > 0) { light(''); window.__street.hostsOut(); A.float('الحفلة خلصت، كمّل خدمة الناس', 0, 330); } }
  else if (q.st === 'done' && q.sk > 0 && (q.sk -= dt) <= 0) { q.sk = 0; window.__fx && __fx.strike(() => A && A.float('القهوة رجعت زي ما كانت', 0, 330)); }
}
function end() { clearInterval(loop); if (S && AC.on) AC.end(); if (mus) { mus.stop(); mus = null; } if (box) { box.remove(); box = null; } S = P = K = stage = host = null; }
/* المتبقي في البرنامج، بيبان تحت مكان التلميح */
const hint = () => { if (!on()) return ''; const q = S.pty, l = q.q.slice(q.i).map(k => AC.DEF[k] ? AC.DEF[k].n : window.__fate.PK[P.k].mo || 'لحظة ' + window.__fate.PK[P.k].n); return ['end', 'done'].includes(q.st) ? 'الحفلة ولعت! كمّل خدمة المعازيم' : stage ? AC.hint : S.t % 14 < 5 ? 'المشاريب على صاحب الحفلة، محدش بيحاسب' : 'البرنامج: ' + l.join('، وبعدها '); };
addEventListener('resize', () => setTimeout(() => { if (on() && box) $('sg').append(box); }, 60));
/* المسرح اللي المحرك هيبنيه، ونوره */
const set = i => booked(i) ? { kind: F.party.k, title: KIND[F.party.k].t } : null, view = () => on() && S.stg && window.__fx && __fx.side ? { bpm: 104, gig: { kind: K.calm || ['eng', 'hen', 'seb', 'mom'].includes(P.k) ? 'old' : 'new', x: Shift.spot(S)[0], y: Shift.spot(S)[1], h: .42, f: 1, w: 5.6, dim: 0, on: AC.on && AC.cur && ['on', 'hi', 'bye'].includes(AC.cur.st) && !AC.cur.D.out && !['eng', 'seb'].includes(P.k) }, face: { x: 0, z: (Shift.spot(S)[1] - 900) / 100 } } : null;
window.__party = { set, view, KIND, acts, need, treat, get pays() { return pays(); }, begin, tick, tune, booked, busyNight, end, hint, get on() { return on(); }, get running() { return on() && S.pty.st !== 'done'; }, get lights() { return on() && (stage ? AC.disco : !K.calm && (S.pty.st === 'end' || S.pty.st === 'done' && S.pty.sk === -1)); }, get hype() { const v = on() ? Object.values(P.sc || {}) : []; return v.length ? v.reduce((a, b) => a + b, 0) / v.length * 20 : 0; } };
}
