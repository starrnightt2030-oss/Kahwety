(async () => {
  const l = await (await fetch('http://localhost:9222/json')).json(), pg = l.find(x => /index\.html/.test(x.url)) || l[0]; console.log(pg.url, (await (await fetch('http://localhost:9222/json/version')).json()).Browser);
  const w = new WebSocket(pg.webSocketDebuggerUrl); await new Promise(r => { w.onopen = r; }); let id = 0; const P = {}; w.onmessage = m => { const d = JSON.parse(m.data); if (d.id) P[d.id](d.result); else if (/console|Log|exception/i.test(d.method)) console.log('LOG', JSON.stringify(d.params).slice(0, 400)); };
  const send = (method, params = {}) => new Promise(r => { P[++id] = r; w.send(JSON.stringify({ id, method, params })); }), ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); return r.exceptionDetails ? 'EXC ' + JSON.stringify(r.exceptionDetails).slice(0, 300) : r.result.value; }, W = ms => new Promise(r => setTimeout(r, ms));
  await send('Runtime.enable'); await send('Log.enable'); await send('Network.enable');
  console.log('home', await ev(`JSON.stringify([innerWidth,innerHeight,document.hidden,__t.paused,!!__snd.theme&&[__snd.theme.paused,__snd.theme.currentTime,__snd.theme.volume,__snd.theme.error&&__snd.theme.error.message]])`));
  await ev(`document.getElementById('tRad').click()`);
  const n = await ev(`document.querySelectorAll('[data-l]').length`);
  for (let i = 0; i < n; i++) { await ev(`document.querySelector('[data-l="${i}"]').click()`); await W(9000); console.log(i, await ev(`(()=>{const[a,b,c]=__snd.live;return JSON.stringify([a,b,c&&{paused:c.paused,t:c.currentTime,v:c.volume,rs:c.readyState,ns:c.networkState,err:c.error&&[c.error.code,c.error.message]}])})()`)); }
  process.exit();
})().catch(e => { console.log('FAIL', e); process.exit(1); });
