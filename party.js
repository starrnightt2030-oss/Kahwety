// ليلة الحفلة: القهوة المحجوزة بتتزوّق، وأصحاب المناسبة بيدخلوا، والفقرات اللي اخترتها بتطلع واحدة ورا التانية، وبعدها التورتة، وبعدها رقص لآخر الليلة
{
const $ = id => document.getElementById(id), T = window.__t, cfg = T.cfg, R = Math.random, F = window.__fate.F;
/* لكل مناسبة: اليافطة، وألوان البلالين والورق، ومين أصحابها. اللي بـ z بيرقص على طول */
const KIND = {
  birth: { t: 'عيد ميلاد سعيد', c: ['#ff5f8a', '#ffd34d', '#3fc7d6', '#8a6aff'], h: [['hurry', -190, -70], ['n6', -105, -115, 'dance']] },
  eng: { t: 'ألف مبروك للعرسان', c: ['#ff9db5', '#fff3da', '#f3bf4a', '#e0506a'], h: [['groom', -190, -70, 'z'], ['bride', -105, -115, 'z']] },
  seb: { t: 'سبوع سعيد', c: ['#8fd3ff', '#ffb3cf', '#fff3da', '#ffd34d'], h: [['n2', -190, -70], ['n4', -105, -115, 'clap']] },
  grad: { t: 'مبروك التخرّج', c: ['#3f7fd9', '#ffd34d', '#fff3da', '#2fae6a'], h: [['n6', -190, -70, 'dance'], ['n5', -105, -115, 'clap']] },
  mom: { t: 'كل سنة وإنتي طيبة يا أمي', c: ['#ff6f91', '#ffc2d4', '#fff3da', '#c04a7a'], h: [['regular', -190, -70], ['n4', -105, -115, 'clap']] }
};
/* لكل فقرة: زرار المشاركة، واللي بيترمي عليها، وإضاءتها. dim = مالهاش مزيكا، فأغنية الحفلة بتوطى تحتها */
const ACT = { gor: ['ارميله موز!', 'moz', 'disco'], shaby: ['نقّط المطرب!', 'coin', 'disco'], nuba: ['سقّف مع الزفة!', 'tabla', 'warm'], ara: ['سقّف للأراجوز!', 'star', 'warm', 1], badria: ['ارمي ورد للست!', 'heart', 'rose'] };
const LEN = 20; let S = null, A = null, P = null, K = null, mus = null, loop = 0, box = null, stage = null, gone = 0, conf = 0;
const on = () => !!(S && P && S.pty), busyNight = i => NIGHTS[i].cfg.goal.k === 'drum', booked = i => !!F.party && !busyNight(i);
/* الوردية بتتفصّل على الحفلة: وقت يكفي كل الفقرات، ومن غير باعة ولا كورة ولا نور بيقطع */
function tune(c) { const n = F.party.it.filter(q => ACT[q]).length; c.party = 1; c.dur = Math.max(c.dur || 80, 42 + n * 28); c.evs = (c.evs || []).filter(e => !['ball', 'cat', 'dark'].includes(e.k)); const h = KIND[F.party.k].h.map(x => x[0]).concat('dj', 'guest'); const l = (c.folk || []).filter(k => c.vip || !h.includes(k)); if (l.length > 1) c.folk = l; }
function begin(s, api, i) {
  end(); if (!booked(i)) return; S = s; A = api; P = F.party; K = KIND[P.k]; gone = conf = 0; stage = null; const q = S.pty = S.pty || { i: 0, w: 5, st: 'open', q: [...P.it.filter(k => ACT[k]), 'cake'] }; if (q.st === 'on') { q.st = 'wait'; q.w = 3; }
  decor(); loop = setInterval(sound, 250);
  setTimeout(() => { if (S !== s) return; A.float(K.t + '!', 0, 350); burst(26); window.__street.hosts(K.h.map(([k, x, y, a]) => [k, x, 1345 + s.dz + y, a])); }, 1500);
}
/* الزينة: يافطة على الباب، وبلالين، وتورتة. والزينة المدفوعة بتملا القهوة */
const bal = (c, w) => `<svg viewBox="0 0 40 74" width="${w}" aria-hidden="true"><path d="M20 47c-3 9 4 14 0 27" fill="none" stroke="#fff3da" stroke-width="1.4"/><ellipse cx="20" cy="22" rx="17" ry="21" fill="${c}"/><path d="M16 47h8l-4-5z" fill="${c}"/><ellipse cx="13" cy="14" rx="4" ry="7" fill="#fff" opacity=".5" transform="rotate(24 13 14)"/></svg>`;
const cake = big => { const c = K.c, t = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${f}"/><path d="M${x} ${y + 5}${Array.from({ length: w / 10 }, () => 'q5 11 10 0').join('')}V${y}H${x}z" fill="#fff"/>`, cd = (x, y) => `<rect x="${x - 2}" y="${y - 13}" width="4" height="13" fill="${c[2]}"/><path class="fl0" d="M${x} ${y - 24}c5 6 4 11 0 11s-5-5 0-11z" fill="#ffb02e"/>`; return `<svg viewBox="0 0 120 130" width="100%" aria-hidden="true"><ellipse cx="60" cy="118" rx="54" ry="9" fill="#2b0a10" opacity=".3"/><path d="M20 104h80l-7 16H27z" fill="#8a4a22"/><ellipse cx="60" cy="104" rx="50" ry="9" fill="#fff3da"/>${big ? t(20, 74, 80, 30, c[0]) + t(30, 48, 60, 27, c[1]) + t(40, 26, 40, 23, c[3]) + cd(50, 27) + cd(60, 26) + cd(70, 27) : t(30, 76, 60, 28, c[0]) + cd(46, 77) + cd(60, 76) + cd(74, 77)}</svg>`; };
function decor() {
  box = document.createElement('div'); box.className = 'ptD'; const full = P.it.includes('deco'), w = $('sg').clientWidth, put = (x, y, h, html, cls) => { const [a, b] = A.at(x, y, h), e = document.createElement('div'); e.className = cls; e.style.cssText = `left:${Math.max(24, Math.min(w - 24, a))}px;top:${b}px`; e.innerHTML = html; box.append(e); return e; };
  box.innerHTML = '<i class="ptL"></i>'; put(0, 330, 1.75, `<b>${K.t}</b>`, 'ptB').style.left = '50%';
  const bunch = (n, k) => Array.from({ length: n }, (_, i) => `<span style="--x:${(i - (n - 1) / 2) * 17}px;--y:${(i % 2) * 17}px;--d:-${((i * 7 + k * 3) % 10) / 4}s">${bal(K.c[(i + k) % 4], 30)}</span>`).join(''); (full ? [[-430, 420, 5], [430, 420, 5], [-440, 760, 4], [440, 760, 4], [-440, 1080, 4], [440, 1080, 4]] : [[-430, 420, 3], [430, 420, 3]]).forEach(([x, y, n], k) => put(x, y, 2.5, bunch(n, k), 'ptN'));
  const u = Math.abs(A.at(260, 1210 + S.dz, 0)[0] - A.at(160, 1210 + S.dz, 0)[0]), e = put(210, 1210 + S.dz, 0, cake(P.it.includes('cake')), 'ptC'); e.style.width = u * (P.it.includes('cake') ? 1.35 : 1.05) + 'px'; $('sg').append(box);
}
const COL = ['#ffd34d', '#ff5f8a', '#3fc7d6', '#fff3da'];
function burst(n) { if (!box) return; const b = box; for (let i = 0; i < (cfg.gfx === 0 ? n / 2 : n); i++) { const e = document.createElement('i'); e.className = 'ptP'; e.style.cssText = `left:${R() * 100}%;background:${(K ? K.c : COL)[i % 4]};--x:${R() * 90 - 45}px;animation-duration:${2.4 + R() * 1.6}s;animation-delay:${R() * .8}s`; b.append(e); setTimeout(() => e.remove(), 5000); } }
const light = k => { if (box) box.firstChild.className = 'ptL ' + (k || ''); };
/* أغنية الحفلة شغالة طول الليلة، وبتسكت لما فقرة ليها أغنيتها تطلع */
function sound() {
  if (!S || window.__play.S !== S || S.over || S.shut) { if (mus) { mus.stop(); mus = null; } if (S && window.__play.S !== S) end(); return; }
  if (!mus && S.pty.st !== 'open') mus = window.__street.voice(window.__fate.PK[P.k].m); if (!mus) return; const own = stage && !ACT[stage][3], m = document.querySelector('#mbox .ptM'); mus.set(m ? .9 : stage ? .25 : .65, T.paused || document.hidden || !cfg.snd || (own && !m) || (T.shown() && !m));
}
const BAN = '<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M9 6c-1 16 8 29 28 30 3 0 4-4 1-5C25 28 17 19 15 6c-1-3-6-3-6 0z" fill="#ffd83a" stroke="#a8701a" stroke-width="2"/><path d="M9 7l1-5h4l1 5z" fill="#7a4a16"/></svg>';
/* رمية اللاعب على الفقرة: كل مشاركة بتزوّد نجاح الحفلة */
function toss(k) { const [x, y] = A.at(40, 1345 + S.dz, 1.6), w = $('sg').clientWidth, e = document.createElement('div'); e.className = 'ptT'; e.innerHTML = k === 'gor' ? BAN : `<img src="a/ic_${ACT[k][1]}.png" alt="">`; const sx = w * (.2 + R() * .6), sy = $('sg').clientHeight - 60; e.style.cssText = `left:${sx}px;top:${sy}px;--x:${x - sx + R() * 50 - 25}px;--y:${y - sy}px`; $('sg').append(e); setTimeout(() => e.remove(), 900); T.snd('chk'); A.clap(1.6); S.pty.h = Math.min(20, (S.pty.h || 0) + 1); if (S.pty.h % 5 === 0) Shift.calm(S, .05); }
function act(k) {
  const s = S, q = S.pty; q.st = 'on'; stage = k; const ok = A.act(k, { len: LEN, btn: ACT[k][0], tap: () => toss(k), start: () => { light(ACT[k][2]); burst(18); (P.seen = P.seen || []).includes(k) || P.seen.push(k); T.save(); } }, () => { if (S !== s) return; stage = null; light(''); q.i++; q.st = 'wait'; q.w = 2.5; }); if (ok === false) { stage = null; q.st = 'wait'; q.w = 1; }
}
function tick(dt) {
  if (!on() || S.shut) return; const q = S.pty; if (q.st !== 'done' && S.t > S.dur - 2) S.dur += dt; /* الليلة ماتقفلش والحفلة لسه شغالة */
  if (q.st === 'open') { if ((q.w -= dt) <= 0) { q.st = 'wait'; q.w = 1; } return; }
  if (q.st === 'wait') { if ((q.w -= dt) > 0) return; const k = q.q[q.i]; if (ACT[k]) { if (!window.__street.zaf) act(k); return; } if ($('cash').classList.contains('show') || document.querySelector('.ask') || S.t < 34) return; const s = S; q.st = 'cake'; window.__fate.moment(() => { if (S !== s) return; q.st = 'end'; q.w = 9; burst(40); light('disco'); }); return; }
  if (q.st === 'cake') { q.st = 'wait'; q.w = 1; return; } /* التورتة اتقفلت قبل ما تخلص: تتعاد */
  if ((conf -= dt) <= 0) { conf = 3.2; burst(12); A.clap(3); } if (q.st === 'end' && (q.w -= dt) <= 0) q.st = 'done';
}
function end() { clearInterval(loop); if (mus) { mus.stop(); mus = null; } if (box) { box.remove(); box = null; } S = P = K = stage = null; }
/* المتبقي في البرنامج، بيبان تحت مكان التلميح */
const hint = () => { if (!on()) return ''; const q = S.pty, l = q.q.slice(q.i).map(k => window.__fate.ACT[k] ? window.__fate.ACT[k][0] : window.__fate.PK[P.k].n === 'عيد ميلاد' ? 'التورتة' : 'لحظة ' + window.__fate.PK[P.k].n); return ['end', 'done'].includes(q.st) ? 'الحفلة ولعت! كمّل خدمة المعازيم' : stage ? 'على المسرح: ' + l[0] : 'برنامج الحفلة: ' + l.join('، وبعدها '); };
addEventListener('resize', () => setTimeout(() => { if (on() && box) { const c = box.firstChild.className; box.remove(); decor(); box.firstChild.className = c; } }, 60));
window.__party = { begin, tick, tune, booked, busyNight, end, hint, get on() { return on(); }, get running() { return on() && S.pty.st !== 'done'; }, get lights() { return on() && (stage ? ACT[stage][2] === 'disco' : ['end', 'done'].includes(S.pty.st)); }, get hype() { return on() ? S.pty.h || 0 : 0; } };
}
