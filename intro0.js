// أول كادر وفيديو المقدمة: بيشتغل قبل باقي ملفات اللعبة، والفيديو بيمشي لوحده واللعبة بتحمّل وراه.
// المشهد متصوّر من front.js بـ tool/engine3d/intro_video.sh، واليافطة بتاعة اللاعب بتتركّب فوقه في مكانها (introtrack.js)
window.__iv = (() => {
  const F = document.getElementById('frt'), O = document.getElementById('inO'), h = new Date().getHours(), n = h < 6 || h > 17, wide = innerWidth > innerHeight, tag = (n ? 'n' : 'd') + (wide ? 'w' : '');
  const ready = () => { try { window.KahwetyReady && KahwetyReady.postMessage('1'); } catch (e) {} };
  if (/noIntro/.test(location.hash) || localStorage.noIntro || self !== top) { ready(); return null; }
  let cfg = {}, sg = null; try { cfg = JSON.parse(localStorage.shella || '{}') || {}; sg = JSON.parse(localStorage.introSign || 'null'); } catch (e) {}
  /* أول مرة: من الحفظ نفسه، واللاعب الجديد يافطته سبورة */
  if (!sg) { const e = cfg.eco || {}, k = e.look && e.look.sign || (e.stage || (!cfg.eco && localStorage.shella) ? '' : 'chalk'); sg = [e.name || 'حكاوي القهاوي', k === 'paint' || k === 'classic' ? '' : k]; }
  const AR = wide ? 1472 / 640 : 800 / 1296, END = 12, door = `a/op_door_${tag}.webp`;
  document.body.classList.add('h3d', 'ini'); document.getElementById('lobby').classList.add('inn'); O.hidden = false; O.innerHTML = '<i class="lb a"></i><i class="lb b"></i><button>تخطّي</button>';
  const w = document.createElement('div'), v = document.createElement('video'); w.className = 'iv'; w.style.backgroundImage = `url(${door})`; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.poster = door; v.disableRemotePlayback = true; v.muted = cfg.snd === false; v.volume = .9; v.src = `a/op_intro_${tag}.mp4`; const ph = document.createElement('div'); ph.className = 'ph'; w.append(v, ph); F.append(w);
  const I = { v, w, n, wide, END, L: 0, T: 0, W: 0, H: 0, dead: false, sg: null };
  /* المقاس: بيغطي الشاشة كلها من النص، زي الصورة بالظبط */
  I.size = () => { const W = F.clientWidth || innerWidth, H = F.clientHeight || innerHeight; I.W = Math.max(W, H * AR); I.H = I.W / AR; I.L = (W - I.W) / 2; I.T = (H - I.H) / 2; w.style.cssText += `;left:${I.L}px;top:${I.T}px;width:${I.W}px;height:${I.H}px`; if (I.track) I.track(); }; I.size(); addEventListener('resize', () => I.dead || I.size());
  /* يافطة باسم قهوة اللاعب ولونها فوق يافطة الفيديو */
  if (sg && (sg[0] !== 'حكاوي القهاوي' || sg[1])) {
    const js = s => new Promise(f => { const e = document.createElement('script'); e.src = s; e.onload = f; e.onerror = f; document.head.append(e); });
    Promise.all([js('signface.js'), js('introtrack.js'), document.fonts.load('40px Rakkas')]).then(() => { const S = window.__sign, K = (window.INTRO_TRACK || {})[wide ? 'w' : 'p'], lit = (window.INTRO_TRACK || {})['l' + tag]; if (!S || !K || I.dead) return; const c = document.createElement('canvas'), cw = 1024, ch = 380; c.width = cw; c.height = ch; c.className = 'sg'; const x = c.getContext('2d'); x.scale(.5, .5); x.save(); x.beginPath(); x.translate(1024, 380); x.scale(2048 / S.W, -2048 / S.W); S.plate(x, S.W - .04, S.H - .04); x.restore(); x.clip(); S.face(x, sg[0], sg[1]); w.append(c); I.sg = c;
      I.track = () => { const t0 = I.jumped ? END * 1000 - 20 : v.currentTime * 1000; I.an && I.an.cancel(); const kf = K.q.map((q, i) => ({ offset: i / (K.q.length - 1), transform: q ? quad(cw, ch, q.map((a, j) => a * (j % 2 ? I.H : I.W))) : 'matrix(0,0,0,0,0,0)', filter: `contrast(.8) brightness(${lit ? lit[Math.min(lit.length - 1, Math.round(i / (K.q.length - 1) * (lit.length - 1)))] : 1})` })); I.an = c.animate(kf, { duration: K.d * 1000, fill: 'both' }); I.an.currentTime = t0; if (v.paused) I.an.pause(); }; I.track(); }).catch(() => {});
  }
  /* أربع نقط لمصفوفة منظور */
  function quad(cw, ch, [x0, y0, x1, y1, x2, y2, x3, y3]) { const a = x1 - x2, b = x3 - x2, c = x0 - x1 + x2 - x3, d = y1 - y2, e = y3 - y2, f = y0 - y1 + y2 - y3, D = a * e - b * d, g = (c * e - b * f) / D, h = (a * f - c * d) / D, r = z => +z.toFixed(7); return `matrix3d(${[(x1 - x0 + g * x1) / cw, (y1 - y0 + g * y1) / cw, 0, g / cw, (x3 - x0 + h * x3) / ch, (y3 - y0 + h * y3) / ch, 0, h / ch, 0, 0, 1, 0, x0, y0, 0, 1].map(r)})`; }
  const sync = () => { const a = I.an; if (!a || I.jumped) return; if (v.paused) { a.pause(); return; } if (a.playState !== 'running') a.play(); if (Math.abs(a.currentTime - v.currentTime * 1000) > 40) a.currentTime = v.currentTime * 1000; }; I.sync = sync; for (const e of ['playing', 'pause', 'seeked', 'timeupdate']) v.addEventListener(e, sync);
  /* بيبدأ أول ما صورة الباب تظهر. لو الموبايل رافض الفيديو، المشهد المجسّم بيكمّل مكانه */
  const im = new Image(); im.src = door; const shown = (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f)))); shown.then(ready).then(() => { ph.style.backgroundImage = `url(a/op_open_${tag}.webp)`; });
  /* التخطّي: صورة آخر كادر بتظهر بنعومة فوق الفيديو على طول، من غير ما نستنى حاجة */
  I.jump = () => { I.jumped = 1; ph.classList.add('on'); v.pause(); if (I.an) { I.an.pause(); I.an.currentTime = END * 1000 - 20; } };
  const play = () => v.play().catch(e => { if (e && e.name === 'NotAllowedError' && !v.muted) { v.muted = true; return v.play(); } throw e; });
  I.ok = new Promise(f => { const no = setTimeout(() => f(false), 6000), yes = () => { clearTimeout(no); O.classList.add('on'); f(true); }; v.addEventListener('timeupdate', () => v.currentTime > .05 && yes()); v.addEventListener('error', () => f(false)); shown.then(play).catch(() => f(false)); });
  document.addEventListener('visibilitychange', () => { if (I.dead) return; document.hidden ? v.pause() : !I.jumped && v.currentTime < END - .1 && v.play().catch(() => {}); });
  I.end = () => { if (I.dead) return; I.dead = true; w.remove(); v.pause(); v.removeAttribute('src'); v.load(); };
  return I;
})();
