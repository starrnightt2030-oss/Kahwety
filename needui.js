// شاشات العدة المطلوبة: قبل الليلة بتقول عدتك تكفي ولا لأ، ووسط الشغل بتنبّه، وبعدها بتقول خسرت ليه وتطوّر إيه
{
const T = window.__t, cfg = T.cfg, D = window.__need, { INFO } = D, f0 = v => Math.round(v).toLocaleString('en');
const people = n => (n === 1 ? 'زبون واحد' : n === 2 ? 'زبونين' : n < 11 ? n + ' زباين' : n + ' زبون');
const price = k => { const g = Econ.G(k), l = cfg.up[k] || 0; return g[3][l]; }, name = (k, l) => { const nm = Econ.G(k)[4]; return nm[Math.min(l, nm.length) - 1]; };
const pips = (k, lv, have) => `<span class="ndP" role="img" aria-label="معاك ${have}، والمطلوب ${lv}">${Array.from({ length: lv }, (_, i) => `<i class="${i < have ? 'on' : ''}"></i>`).join('')}</span>`;
/* صف فيه الناقص وزرار يطوّره من مكانه */
const row = x => { const p = price(x.k), no = p > cfg.money; return `<div class="ndR"><img src="a/${INFO[x.k][1]}.png" alt=""><p><b>${INFO[x.k][0]}</b>${pips(x.k, x.lv, x.have)}<small>${no ? `ناقصك ${f0(p - cfg.money)} ج` : x.why}</small></p><button class="btn" data-nd="${x.k}" ${no ? 'disabled' : ''} aria-label="طوّر ${INFO[x.k][0]} بـ ${f0(p)} ج">${f0(p)} ج</button></div>`; };
/* ليلة الختام بتقول الحد في هدفها، والحفلة والسهرة حدّهم على قد وقتهم */
const real = (i, c) => { if (!c) return c; const x = { ...c, evs: [] }; if (window.__party && __party.booked(i)) __party.tune(x); else if (window.__ev && __ev.kind(i)) __ev.tune(x, i); return x; };
const capLine = (i, c0, c = real(i, c0)) => (i > 4 && !(window.__fin && __fin.is(i)) && c && c.mad < 99 ? `<div class="nws"><img src="a/ic_heart.png" alt=""><p><b>مسموح ${people(c.mad)} يزعلوا بس</b>لو مشي زعلان أكتر من كده، الليلة ماتتحسبش حتى لو الهدف كمل</p></div>` : '');
function news(i, c) {
  if (i < 5 || T.week) return ''; const { lack, level } = D.check(i), s = D.soon(i, 6).filter(x => !lack.some(y => y.k === x.k)).slice(0, 2), old = cfg.stars[i];
  const broke = lack.length && lack.every(x => price(x.k) > cfg.money);
  return (lack.length ? `<div class="ndB l${level}"><h4>${level > 1 ? 'عدتك صغيرة على الليلة دي' : 'الليلة دي محتاجة عدة أكبر'}</h4>${lack.slice(0, 4).map(row).join('')}${lack.length > 4 ? `<small>و${lack.length - 4 === 1 ? 'حاجة كمان' : lack.length - 4 + ' حاجات كمان'} في الدكان</small>` : ''}${broke ? '<small>العب ليلة قديمة أو احجز حفلة، وارجع بتمنهم</small>' : ''}</div>` : old ? '' : `<div class="nws ok"><img src="a/ic_star.png" alt=""><p><b>عدتك على قد الليلة</b>مستوى العدة مظبوط. الباقي على شطارتك</p></div>`)
    + (s.length ? `<div class="nws tw"><img src="a/${INFO[s[0].k][1]}.png" alt=""><p><b>حوّش للي جاي</b>${s.map(x => `${INFO[x.k][0]}: درجة ${x.lv} من الليلة ${x.at % 12 + 1}${Math.floor(x.at / 12) > Math.floor(i / 12) ? ' في ' + GOVS[Math.floor(x.at / 12)].n : ''} (${f0(price(x.k))} ج)`).join('<br>')}</p></div>` : '') + capLine(i, c);
}
function buy(k) { const p = price(k), at = cfg.level || 0; if (p === undefined || p > cfg.money || at < Econ.late(k, cfg.up[k] || 0)) return false; cfg.m_grow -= p; cfg.up[k] = (cfg.up[k] || 0) + 1; T.save(); T.snd('win'); return true; }
const wire = again => document.querySelectorAll('[data-nd]').forEach(b => { b.onclick = () => { if (buy(b.dataset.nd)) again(); }; });
/* علامة في الدكان على المطلوب لليلة الجاية */
const badge = k => { if (T.week) return ''; const x = D.lack(cfg.level || 0).find(x => x.k === k); return x ? `<em class="ndT">مطلوب درجة ${x.lv}</em>` : ''; };
/* ===== وسط الوردية ===== */
let hT = 0, hN = 0, madW = 0; const SAY = { stove: 'الطلبات واقفة طابور! النار مش مكفّية', tray: 'طلبات جاهزة ومستنية! الصينية صغيرة', slip: 'زيكا مش ملاحق!', table: 'زباين مشيت: مفيش ترابيزة فاضية' };
function start() { hT = 14; hN = 0; madW = 0; full = 0; } let full = 0;
function tick(S, n, dt, float) {
  const mad = S.mad || 0, cap = S.cfg.mad; if (cap < 99 && mad > madW) { madW = mad; if (mad === cap) { float('آخر فرصة! زبون كمان يزعل والليلة تروح', 0, 330); T.snd('dice'); } else if (mad === cap + 1) { float('زعلوا كتير.. الليلة مش هتتحسب', 0, 330); } }
  hT -= dt; if (hT > 0 || hN > 3 || S.over || T.week || n < 5) return; const l = D.lack(n).map(x => x.k), fire = l.some(k => ['stove', 'kan', 'grind', 'shi'].includes(k)); let k = null;
  if (fire && S.q.length >= 2) k = 'stove'; else if (l.includes('tray') && S.bar.length >= 2) k = 'tray'; else if (l.includes('slip') && S.jobs.length + S.tray.length >= 3) k = 'slip'; else if (l.includes('table') && (S.full || 0) > full + 4) k = 'table'; full = Math.max(full, 0); if (!k) return; if (k === 'table') full = S.full; hN++; hT = 17; float(SAY[k], 0, 360);
}
/* ===== آخر الليلة: خسرت ليه ===== */
const PH = { stove: [['stove', 'grind', 'kan'], 'وطلبهم لسه مستني دوره على النار'], prep: [['grind', 'kan', 'stove'], 'وطلبهم لسه بيتجهز على النار'], shi: [['shi', 'grind', 'stove'], 'وهمّ مستنيين الشيشة'], tray: [['tray', 'slip'], 'وطلبهم جاهز ومستني زيكا يشيله'], slip: [['slip', 'tray'], 'وطلبهم لسه في السكة'], legs: [['slip', 'tray'], 'وزيكا لسه ماوصلش ياخد طلبهم'], you: [[], 'ومحدش أخد طلبهم'] };
/* السبب الأكبر، والمعدّة اللي تحلّه لو ناقصة */
function why(S, n) {
  const w = S.why || {}, k = Object.keys(w).sort((a, b) => w[b] - w[a])[0], l = D.lack(n), has = a => a.find(q => l.some(x => x.k === q)), over = Shift.over3(S); let gear = null, t = '';
  if (k && (S.mad || 0) > 1) { gear = has(PH[k][0]) || has(['ceil', 'cush', 'table']) || null; t = `${people(S.mad)} مشيوا زعلانين، أغلبهم ${PH[k][1]}`; if (k === 'you' && !gear) t += '. دوس على الترابيزة أول ما الزبون يقعد'; }
  else if ((S.full || 0) > 5 && has(['table'])) { gear = 'table'; t = 'زباين كتير لقت القهوة مليانة ومشيت'; } else if (l.length) { gear = l[0].k; t = 'الشغل كان أكبر من العدة: ' + l[0].why; }
  else t = over ? 'عدتك كفاية. خد الطلبات أسرع، واستعمل «روّقهم» وقت الزحمة' : 'عدتك كفاية وكنت قريب. ابدأ بالمستعجل، وحاسب اللي خلّص على طول عشان الترابيزة تفضى';
  return { t, gear: gear && l.find(x => x.k === gear) };
}
const report = (S, n) => { if (S.over.ok || n < 5 || T.week) return ''; const r = why(S, n); return `<div class="ndB l2"><h4>إيه اللي حصل؟</h4><p>${r.t}.</p>${r.gear ? row({ ...r.gear, why: r.gear.why }) : ''}</div>`; };
Object.assign(D, { news, wire, buy, badge, tickUI: tick, startUI: start, why, report, people });
}
