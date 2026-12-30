// ملاحة: شبكة مربعات، وأقصر طريق حوالين الحاجات، وبعدين تنعيم الخط. وتفادي بين الناس وهي ماشية
export class Nav {
  constructor(x0, z0, x1, z1, s = .22) { Object.assign(this, { x0, z0, s, w: Math.ceil((x1 - x0) / s), h: Math.ceil((z1 - z0) / s) }); this.g = new Uint8Array(this.w * this.h).fill(0); this.f = new Float32Array(this.w * this.h); this.from = new Int32Array(this.w * this.h); }
  box(x, z, hw, hd, pad = .27) { for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) { const X = this.x0 + (i + .5) * this.s, Z = this.z0 + (j + .5) * this.s; if (Math.abs(X - x) < hw + pad && Math.abs(Z - z) < hd + pad) this.g[j * this.w + i] = 1; } }
  id(x, z) { const i = Math.max(0, Math.min(this.w - 1, Math.floor((x - this.x0) / this.s))), j = Math.max(0, Math.min(this.h - 1, Math.floor((z - this.z0) / this.s))); return j * this.w + i; }
  at(n) { return [this.x0 + (n % this.w + .5) * this.s, this.z0 + (Math.floor(n / this.w) + .5) * this.s]; }
  free(n) { if (!this.g[n]) return n; let b = n, d = 1e9; const x = n % this.w, y = Math.floor(n / this.w); for (let j = Math.max(0, y - 9); j < Math.min(this.h, y + 10); j++) for (let i = Math.max(0, x - 9); i < Math.min(this.w, x + 10); i++) { const q = (i - x) ** 2 + (j - y) ** 2; if (!this.g[j * this.w + i] && q < d) { d = q; b = j * this.w + i; } } return b; }
  see(a, b) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / (this.s * .4)); for (let i = 0; i <= n; i++) if (this.g[this.id(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)]) return false; return true; }
  path(ax, az, bx, bz) {
    const S = this.free(this.id(ax, az)), E = this.free(this.id(bx, bz)), W = this.w, ex = E % W, ey = Math.floor(E / W), f = this.f.fill(1e9), P = this.from.fill(-1), open = [[0, S]]; f[S] = 0; const h = n => { const x = Math.abs(n % W - ex), y = Math.abs(Math.floor(n / W) - ey); return Math.max(x, y) + .414 * Math.min(x, y); };
    while (open.length) { let k = 0; for (let i = 1; i < open.length; i++) if (open[i][0] < open[k][0]) k = i; const [, n] = open[k]; open[k] = open[open.length - 1]; open.pop(); if (n === E) break; const x = n % W, y = Math.floor(n / W); for (let dj = -1; dj < 2; dj++) for (let di = -1; di < 2; di++) { if (!di && !dj) continue; const X = x + di, Y = y + dj; if (X < 0 || Y < 0 || X >= W || Y >= this.h) continue; const m = Y * W + X; if (this.g[m] || di && dj && (this.g[y * W + X] || this.g[Y * W + x])) continue; const c = f[n] + (di && dj ? 1.414 : 1); if (c < f[m]) { f[m] = c; P[m] = n; open.push([c + h(m), m]); } } }
    const r = []; for (let n = E; n >= 0; n = P[n]) r.unshift(this.at(n)); const o = [r[0]]; let i = 0; while (i < r.length - 1) { let j = r.length - 1; while (j > i + 1 && !this.see(r[i], r[j])) j--; o.push(r[j]); i = j; } if (!this.g[this.id(bx, bz)]) o[o.length - 1] = [bx, bz]; else o.push([bx, bz]); return o.slice(1);
  }
}
// ماشي على طريق: سرعة بتزيد وتقل بنعومة، ولفّة ناعمة، وبيوسّع للي قدامه
export function walk(p, dt, all) {
  const P = p.position; if (!p.way || !p.way.length) { p.sp += (0 - p.sp) * Math.min(1, dt * 9); if (p.face != null && p.sp < .3) turn(p, p.face, dt, 7); return true; }
  let [tx, tz] = p.way[0], dx = tx - P.x, dz = tz - P.z, d = Math.hypot(dx, dz), last = p.way.length === 1; if (d < (last ? .05 : .3)) { p.way.shift(); if (p.way.length) return walk(p, dt, all); return false; }
  let vx = dx / d, vz = dz / d, slow = 1; for (const o of all) if (o !== p && o.pose !== 'sit' && o.sp > -1) { const ox = o.position.x - P.x, oz = o.position.z - P.z, q = Math.hypot(ox, oz); if (q < 1 && q > .01) { const ah = (ox * vx + oz * vz) / q; if (ah > .1) { const side = ox * vz - oz * vx > 0 ? -1 : 1, f = (1 - q) * 1.5 * ah * (d > .6 ? 1 : 0); vx += vz * side * f; vz += -dx / d * side * f; if (q < .55) slow = p.rank < o.rank ? 1 : .35; } } }
  const g = Math.hypot(vx, vz), max = (p.v || 1.5) * slow * (last ? Math.min(1, .25 + d * 1.1) : 1); p.sp += (max - p.sp) * Math.min(1, dt * 6); turn(p, Math.atan2(vx, vz), dt, 11); const st = Math.min(d, p.sp * dt); P.x += vx / g * st; P.z += vz / g * st; return false;
}
export function turn(p, a, dt, k) { let d = (a - p.rotation.y) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; p.rotation.y += d * (1 - Math.exp(-dt * k)); }
