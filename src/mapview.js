/* 전체 지도: 끌어서 옮기고, 휠·두 손가락·버튼으로 키운다. 찍은 곳으로 차를 옮길 수 있다.
   도로는 칸(1.5 km)마다 미리 묶어 두고 보이는 칸만 그린다 */
export const LL0 = [129.1415, 35.1535], KX = 111320 * Math.cos(LL0[1] * Math.PI / 180) * 1.0012, KY = 110950;
export const toXZ = (lon, lat) => [(lon - LL0[0]) * KX, -(lat - LL0[1]) * KY];
/** 지역 이름: [이름, 경도, 위도, 큰 이름인가]. 지금 맵 안에 있는 것만 보인다 */
const PLACES = [['해운대', 129.160, 35.163, 1], ['광안리', 129.118, 35.153, 1], ['센텀시티', 129.131, 35.169, 1], ['마린시티', 129.1435, 35.157], ['수영', 129.1145, 35.1665], ['광안대교', 129.1275, 35.1455], ['서면', 129.0593, 35.1577, 1], ['부산역', 129.0403, 35.115, 1], ['남포동', 129.03, 35.098, 1], ['영도', 129.065, 35.09, 1], ['태종대', 129.0845, 35.053], ['오륙도', 129.124, 35.101], ['연산동', 129.0815, 35.186], ['동래', 129.0785, 35.205, 1], ['부산대', 129.0845, 35.23], ['노포', 129.095, 35.2838, 1], ['덕천', 129.005, 35.2105], ['구포', 128.997, 35.205, 1], ['사상', 128.985, 35.1625, 1], ['김해공항', 128.9485, 35.173, 1], ['하단', 128.9667, 35.1063, 1], ['다대포', 128.966, 35.047, 1], ['명지', 128.925, 35.093, 1], ['송정', 129.2, 35.1785, 1], ['기장', 129.2135, 35.244, 1], ['정관', 129.18, 35.325, 1]];
const CELL = 1500, STY = [['#ffb45c', 5, 15], ['#d5dcfa', 4, 13], ['#a3afe0', 2.6, 8], ['#56639f', 1.2, 6]]; // 색, 최소 굵기 기준, 실제 폭(m)
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;

export class MapView {
  /** src: { dom:[x0,z0,x1,z1], roads, land(g) 땅 칠하기 } / on: { go(x,z), close() } */
  constructor(src, on) {
    this.src = src; this.on = on; this.open = false; this.car = null; this.pin = null; this.pt = new Map();
    const el = this.el = document.createElement('div'); el.id = 'atlas'; el.hidden = true; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '전체 지도');
    el.innerHTML = '<canvas tabindex="0" aria-label="부산 지도"></canvas><div class="at"><button data-m="close">닫기</button></div><div class="az"><button data-m="in" aria-label="크게">+</button><button data-m="out" aria-label="작게">−</button><button data-m="all">전체</button><button data-m="me">내 차</button></div><div class="ag" hidden><span></span><button data-m="go">여기서 달리기</button></div>';
    document.body.append(el); this.c = el.querySelector('canvas'); this.box = el.querySelector('.ag');
    for (const b of el.querySelectorAll('button')) b.onclick = () => this.act(b.dataset.m);
    const c = this.c; c.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * .0015), e.offsetX, e.offsetY); }, { passive: false });
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); this.pt.set(e.pointerId, [e.offsetX, e.offsetY]); if (this.pt.size === 1) this.tap = [e.offsetX, e.offsetY]; else this.tap = null; });
    c.addEventListener('pointermove', (e) => {
      const p = this.pt.get(e.pointerId); if (!p) return; const x = e.offsetX, y = e.offsetY;
      if (this.pt.size === 2) { const o = [...this.pt].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1, d1 = Math.hypot(x - o[0], y - o[1]) || 1; this.zoom(d1 / d0, (x + o[0]) / 2, (y + o[1]) / 2); this.x -= (x - p[0]) / 2 / this.k; this.z -= (y - p[1]) / 2 / this.k; }
      else { if (this.tap && Math.hypot(x - this.tap[0], y - this.tap[1]) > 7) this.tap = null; if (!this.tap) { this.x -= (x - p[0]) / this.k; this.z -= (y - p[1]) / this.k; } }
      p[0] = x; p[1] = y; this.ask();
    });
    const up = (e) => { if (this.pt.delete(e.pointerId) && e.type === 'pointerup' && this.tap && !this.pt.size) this.pick(e.offsetX, e.offsetY); }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    addEventListener('resize', () => this.open && this.size());
  }
  build() {
    const { roads } = this.src, p = roads.p; this.cells = new Map(); const at = (x, z) => { const k = Math.floor(x / CELL) + '_' + Math.floor(z / CELL); let c = this.cells.get(k); if (!c) this.cells.set(k, c = { i: Math.floor(x / CELL), j: Math.floor(z / CELL), p: [null, null, null, null], n: [] }); return c; };
    for (const e of roads.edges) {
      const t = Math.min(3, e.cls), m = (e.o + (e.n >> 1)) * 3, c = at(p[m], p[m + 2]), P = c.p[t] ||= new Path2D(); for (let j = 0; j < e.n; j++) { const q = (e.o + j) * 3; P[j ? 'lineTo' : 'moveTo'](p[q], p[q + 2]); }
      if (e.name && !e.link && e.len > 60) c.n.push(e);
    }
    for (const c of this.cells.values()) c.n.sort((a, b) => a.cls - b.cls || b.len - a.len);
    // 땅은 한 번만 그려 둔다
    const [x0, z0, x1, z1] = this.src.dom, k = this.lk = Math.min(.25, 2200 / Math.max(x1 - x0, z1 - z0)), l = this.land = document.createElement('canvas'); l.width = (x1 - x0) * k; l.height = (z1 - z0) * k; const g = l.getContext('2d'); g.setTransform(k, 0, 0, k, -x0 * k, -z0 * k); this.src.land(g);
  }
  show(car) { if (!this.cells) this.build(); this.car = car; this.open = true; this.el.querySelector('[data-m=me]').hidden = !car; this.el.hidden = false; this.setPin(null); this.size(); if (this.k === undefined || !car) this.fit(); if (car) { this.x = car.x; this.z = car.z; this.k = Math.max(this.k, this.k0 * 2); } this.keep(); this.ask(); this.c.focus(); }
  hide() { this.open = false; this.el.hidden = true; this.pt.clear(); }
  size() { const r = Math.min(devicePixelRatio || 1, 2); this.w = innerWidth; this.h = innerHeight; this.r = r; this.c.width = this.w * r; this.c.height = this.h * r; const [a, b, c, d] = this.src.dom; this.k0 = Math.min(this.w / (c - a), this.h / (d - b)) * .94; this.ask(); }
  fit() { const [a, b, c, d] = this.src.dom; this.x = (a + c) / 2; this.z = (b + d) / 2; this.k = this.k0; }
  keep() { const [a, b, c, d] = this.src.dom; this.k = clamp(this.k, this.k0 * .8, 2.5); this.x = clamp(this.x, a, c); this.z = clamp(this.z, b, d); }
  zoom(f, sx, sy) { const x = this.x + (sx - this.w / 2) / this.k, z = this.z + (sy - this.h / 2) / this.k; this.k *= f; this.keep(); this.x = x - (sx - this.w / 2) / this.k; this.z = z - (sy - this.h / 2) / this.k; this.ask(); }
  act(m) {
    if (m === 'close') return this.on.close(); if (m === 'go') return this.pin && this.on.go(this.pin);
    if (m === 'in' || m === 'out') this.zoom(m === 'in' ? 1.6 : 1 / 1.6, this.w / 2, this.h / 2); else if (m === 'all') this.fit(); else if (this.car) { this.x = this.car.x; this.z = this.car.z; this.k = Math.max(this.k, .22); } this.ask();
  }
  key(e) { const s = 90 / this.k, d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.code]; if (d) { this.x += d[0]; this.z += d[1]; this.keep(); this.ask(); } else if (e.key === '+' || e.key === '=') this.act('in'); else if (e.key === '-') this.act('out'); else if (e.code === 'Enter' && this.pin && e.target.tagName !== 'BUTTON') this.act('go'); else return false; e.preventDefault(); return true; }
  /** 찍은 곳에서 가장 가까운 도로 */
  pick(sx, sy) {
    const x = this.x + (sx - this.w / 2) / this.k, z = this.z + (sy - this.h / 2) / this.k, { roads } = this.src, p = roads.p; let b = null, bd = Math.max(60, 26 / this.k);
    const i0 = Math.floor(x / CELL), j0 = Math.floor(z / CELL); for (const e of roads.edges) { const t = Math.min(3, e.cls), m = (e.o + (e.n >> 1)) * 3; if (Math.abs(Math.floor(p[m] / CELL) - i0) > 1 || Math.abs(Math.floor(p[m + 2] / CELL) - j0) > 1 || e.link || e.len < 25 || !this.seen(t)) continue;
      for (let j = 1; j < e.n; j++) { const q = (e.o + j) * 3, ax = p[q - 3], az = p[q - 1], dx = p[q] - ax, dz = p[q + 2] - az, u = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(x - ax - dx * u, z - az - dz * u); if (d < bd) { bd = d; b = { x: ax + dx * u, z: az + dz * u, e, s: e.cum[j - 1] + Math.hypot(dx, dz) * u }; } } }
    this.setPin(b);
  }
  setPin(b) { this.pin = b; this.box.hidden = !b; if (b) this.box.firstChild.textContent = b.e.name || '이름 없는 길'; this.ask(); }
  seen(t) { return t < 2 || t === 2 && this.k > .035 || this.k > .11; }
  ask() { if (!this.rq && this.open) this.rq = requestAnimationFrame(() => { this.rq = 0; if (this.open) this.draw(); }); }
  draw() {
    const g = this.c.getContext('2d'), { w, h, k, r } = this, X = (x) => (x - this.x) * k + w / 2, Y = (z) => (z - this.z) * k + h / 2, [x0, z0, x1, z1] = this.src.dom;
    g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#0a1233'; g.fillRect(0, 0, w, h); g.drawImage(this.land, X(x0), Y(z0), (x1 - x0) * k, (z1 - z0) * k);
    const a = Math.floor((this.x - w / 2 / k) / CELL) - 1, b = Math.floor((this.x + w / 2 / k) / CELL) + 1, c = Math.floor((this.z - h / 2 / k) / CELL) - 1, d = Math.floor((this.z + h / 2 / k) / CELL) + 1, V = [...this.cells.values()].filter((q) => q.i >= a && q.i <= b && q.j >= c && q.j <= d);
    g.setTransform(r * k, 0, 0, r * k, r * (w / 2 - this.x * k), r * (h / 2 - this.z * k)); g.lineCap = g.lineJoin = 'round';
    for (let t = 3; t >= 0; t--) { if (!this.seen(t)) continue; const [s, mw, rw] = STY[t], lw = Math.max(rw * .8, mw * clamp(k / .25, .3, 1) / k); for (const pass of k > .12 && t < 3 ? [0, 1] : [1]) { g.strokeStyle = pass ? s : '#101842'; g.lineWidth = pass ? lw : lw + 2.4 / k; for (const q of V) if (q.p[t]) g.stroke(q.p[t]); } }
    g.setTransform(r, 0, 0, r, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const used = [];
    const text = (t, x, y, f, z, col) => { g.font = f; const W = g.measureText(t).width / 2 + 5, H = z / 2 + 4; if (x + W < 0 || x - W > w || y < -H || y > h + H || used.some((u) => Math.abs(u[0] - x) < u[2] + W && Math.abs(u[1] - y) < u[3] + H)) return false; used.push([x, y, W, H]); g.lineWidth = 4; g.strokeStyle = 'rgba(10,15,42,.88)'; g.strokeText(t, x, y); g.fillStyle = col; g.fillText(t, x, y); return true; };
    if (this.car) used.push([X(this.car.x), Y(this.car.z), 14, 14]);
    for (const [n, lon, lat, big] of [...PLACES].sort((p, q) => (q[3] || 0) - (p[3] || 0))) { const [x, z] = toXZ(lon, lat); if (x < x0 || x > x1 || z < z0 || z > z1 || !big && k < .06) continue; const s = big ? 21 : 16; text(n, X(x), Y(z), `400 ${s}px DoHyeonS,sans-serif`, s, '#eaeeff'); }
    if (k > .1) { const o = {}, last = new Map(); for (let t = 0; t <= (k > .5 ? 3 : k > .22 ? 2 : 1); t++) for (const q of V) for (const e of q.n) { if (Math.min(3, e.cls) !== t || e.len * k < (t ? 34 : 50)) continue; this.src.roads.at(e, e.len / 2, o); const x = X(o.x), y = Y(o.z), L = last.get(e.name) || []; if (L.some((u) => Math.hypot(u[0] - x, u[1] - y) < 260)) continue; if (text(e.name, x, y, '500 13px PlexKR,sans-serif', 13, '#ffd9a0')) { L.push([x, y]); last.set(e.name, L); } } }
    if (this.pin) { const x = X(this.pin.x), y = Y(this.pin.z); g.fillStyle = '#fff'; g.strokeStyle = '#ff7a1a'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.stroke(); }
    if (this.car) { g.save(); g.translate(X(this.car.x), Y(this.car.z)); g.rotate(this.car.th); g.fillStyle = '#ff7a1a'; g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, -14); g.lineTo(10, 11); g.lineTo(0, 5); g.lineTo(-10, 11); g.closePath(); g.stroke(); g.fill(); g.restore(); }
    // 축척
    const m = [50, 100, 200, 500, 1000, 2000, 5000, 10000].find((q) => q * k > 60) || 10000, W = m * k; g.fillStyle = '#eaeeff'; g.fillRect(18, h - 24, W, 3); g.textAlign = 'left'; g.font = '500 13px PlexKR,sans-serif'; g.fillText(m < 1000 ? m + ' m' : m / 1000 + ' km', 18, h - 36);
  }
}
/** 지금 맵 파일의 땅 타일로 땅·녹지·모래를 칠한다 */
export function paintLand(D) {
  const COL = { 0: '#1d2856', 1: '#20434a', 11: '#1c3d42', 2: '#6d6650', 3: '#263266' };
  return (g) => { for (const kind of [0, 1, 11, 2, 3]) { g.fillStyle = g.strokeStyle = COL[kind]; g.lineWidth = 4; for (const [x, z, vo, , io, ino] of D.meta.tiles) { g.beginPath(); for (let i = io; i < io + ino; i += 3) { const a = (vo + D.ti[i]) * 4; if (D.tv[a + 3] !== kind) continue; for (let j = 0; j < 3; j++) { const q = (vo + D.ti[i + j]) * 4; g[j ? 'lineTo' : 'moveTo'](x + D.tv[q] / 80, z + D.tv[q + 1] / 80); } g.closePath(); } g.fill(); g.stroke(); } } };
}
