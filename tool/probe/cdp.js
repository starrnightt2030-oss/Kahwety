(async () => {
  const l = await (await fetch('http://localhost:9222/json')).json(), pg = l.find(x => /index\.html/.test(x.url)) || l[0]; console.log(pg.url, (await (await fetch('http://localhost:9222/json/version')).json()).Browser);
  const w = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { w.onopen = r; }); let id = 0; const P = {}; w.onmessage = m => { const d = JSON.parse(m.data); if (d.id) P[d.id](d.result); else if (/console|Log|exception/i.test(d.method)) console.log('LOG', JSON.stringify(d.params).slice(0, 400)); };
  const send = (method, params = {}) => new Promise(r => { P[++id] = r; w.send(JSON.stringify({ id, method, params })); }), ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? 'EXC ' + JSON.stringify(r.exceptionDetails).slice(0, 300) : r.result.value; }, W = ms => new Promise(r => setTimeout(r, ms));
  await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable');
  console.log('home', await ev(`JSON.stringify([innerWidth,innerHeight,document.hidden,__t.paused,!!__snd.theme&&[__snd.theme.paused,__snd.theme.currentTime,__snd.theme.volume,__snd.theme.error&&__snd.theme.error.message]])`));
  console.log('build', await ev('BUILD'), 'state', await ev('window.__updS'), 'popup', await ev(`document.querySelector('#mbox h2')?.textContent+' shown='+__t.shown()`));
  await ev(`__t.shut();document.getElementById('tRad').click()`);
  for (const i of [0, 2, 3]) { await ev(`document.querySelector('[data-l="${i}"]').click()`); await W(8000); console.log(i, await ev(`JSON.stringify([__snd.live[0],__snd.live[1],__snd.live[2]&&__snd.live[2].currentTime])`)); }
  await ev(`__t.shut();__t.settings();[...document.querySelectorAll('#mbox button')].find(b=>b.textContent==='دوّر على تحديث').click()`); await W(6000); console.log('manual check', await ev('window.__updS'), await ev(`document.querySelector('#upB p')?.textContent`));
  await ev(`__t.shut();__upd('available',99)`); await W(1200);
  console.log('bar', await ev(`document.querySelector('#upB p')?.textContent+' | '+document.querySelector('#upB .go')?.textContent`));
  process.exit();
})().catch(e => { console.log('FAIL', e); process.exit(1); });
