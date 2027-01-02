import * as THREE from 'three';
import { sigState } from './data.js';
import { carBody, carLights, wheel, simpleCar, carMat, SHADOW } from './car.js';
import { Boxes, objMat, glowMat } from './world.js';
const COL = ['#eef0f1', '#e9ebec', '#1b1d20', '#7f858b', '#b9bec3', '#2b3c58', '#e4e6e8', '#3a3d42', '#7d2a28', '#53605a'];
const MAX = 90, FULL = 95, // 이 거리(m) 안의 차만 자세히 그린다
  DS = { side: THREE.DoubleSide }, clamp = (x, a, b) => x < a ? a : x > b ? b : x;
// 차종: wb 축거, f 앞바퀴 축에서 앞 범퍼, len 길이, rc 뒷바퀴 축에서 모델 가운데
const KIND = [
  { n: '승용', wb: 2.7, f: .9, len: 4.6, rc: 1.32, sc: [1, 1, 1], ax: [-1.38, 1.32], tw: .79, wr: .32, a: 1.7 },
  { n: 'SUV', wb: 2.75, f: .92, len: 4.7, rc: 1.35, sc: [1.03, 1.17, 1.02], ax: [-1.38, 1.32], tw: .79, wr: .37, a: 1.6 },
  { n: '경차', wb: 2.4, f: .65, len: 3.9, rc: 1.15, sc: [.92, 1.03, .86], ax: [-1.38, 1.32], tw: .79, wr: .29, a: 1.5 },
  { n: '트럭', wb: 2.75, f: .85, len: 5.2, rc: 1.15, sc: [1, 1, 1], ax: [-1.6, 1.15], tw: .74, wr: .33, a: 1.2 },
  { n: '버스', wb: 5.6, f: 2.6, len: 11, rc: 2.6, sc: [1, 1, 1], ax: [-3, 2.6], tw: 1.02, wr: .48, a: .95 },
  { n: '화물', wb: 2.75, f: .85, len: 5.1, rc: 1.15, sc: [1, 1, 1], ax: [-1.6, 1.15], tw: .74, wr: .33, a: 1.25 },
];
function truck() {
  const b = new Boxes(); b.box(0, 1.15, -1.72, 1.66, 1.15, 1.35, '#dfe3e6').box(0, 1.75, -1.55, 1.6, .3, 1.0, '#dfe3e6').box(0, 1.48, -2.36, 1.45, .55, .12, '#17202a').box(0, 1.5, -1.75, 1.7, .45, .75, '#17202a').box(0, .55, -2.38, 1.66, .3, .12, '#4a4f55')
    .box(0, 1.72, .75, 1.74, 1.86, 3.4, '#f1f2f2').box(0, .7, .75, .9, .16, 3.5, '#2b2e32').box(0, .52, 2.42, 1.6, .16, .08, '#3a3e43').box(.0, 1.7, 2.46, .03, 1.75, .02, '#b8bcbf').box(0, .72, 2.46, .5, .12, .02, '#f0e9c0'); return b.geo();
}
/** 파란 1톤 화물차 */
function cargo() {
  const b = new Boxes(), c = '#2f6db5'; b.box(0, .95, -1.72, 1.66, .75, 1.35, c).box(0, 1.6, -1.58, 1.58, .62, 1.08, c).box(0, 1.94, -1.55, 1.5, .1, .95, c).box(0, 1.6, -2.14, 1.42, .5, .06, '#17202a').box(0, 1.6, -1.68, 1.62, .42, .62, '#17202a').box(0, .55, -2.4, 1.66, .28, .12, '#3a3f45').box(0, .95, -2.41, 1.3, .16, .03, '#22262b')
    .box(0, .78, .82, 1.74, .1, 3.3, '#8b8f92').box(0, .62, .8, .9, .16, 3.4, '#2b2e32').box(0, 1.02, 2.46, 1.74, .4, .05, c).box(0, 1.35, -.82, 1.74, 1.1, .06, c).box(0, .52, 2.4, 1.6, .12, .08, '#3a3e43').box(0, .7, 2.49, .5, .12, .02, '#f0e9c0'); for (const s of [-1, 1]) b.box(s * .86, 1.02, .82, .05, .4, 3.3, c); b.box(-.3, 1.15, .3, .9, .6, 1.2, '#b98f5e').box(.35, 1.05, 1.4, .8, .42, .9, '#8f9a78').box(-.45, 1.0, 1.7, .5, .35, .6, '#c9c4b6'); return b.geo();
}
function bus() {
  const b = new Boxes(), bl = '#2c6fb7'; b.box(0, 1.72, 0, 2.46, 2.5, 10.9, bl).box(0, 3.05, .4, 2.2, .3, 8.4, '#e8ebee').box(0, .55, 0, 2.48, .35, 10.92, '#2a2d33').box(0, 1.95, -5.46, 2.2, 1.45, .06, '#141b24').box(0, 2.82, -5.47, 1.7, .22, .05, '#1c1510').box(0, 2.82, -5.5, 1.3, .13, .03, '#ffb24a').box(0, 2.05, 5.46, 1.9, .9, .06, '#141b24').box(0, 1.0, 5.47, .55, .16, .03, '#f2c230');
  for (const s of [-1, 1]) { b.box(s * 1.235, 2.02, .1, .03, .95, 9.9, '#141b24'); b.box(s * 1.24, .95, 0, .03, .14, 10.8, '#e8ebee'); for (let i = 0; i < 6; i++) b.box(s * 1.245, 2.02, -4 + i * 1.7, .03, .95, .09, bl); } for (const z of [-4.35, .4]) b.box(1.25, 1.55, z, .03, 1.95, 1.15, '#1a222c'); return b.geo();
}
/** 다른 차: 차로를 따라 달리며 앞차·신호·굽은 길을 보고 속도를 정한다 */
export class Traffic {
  constructor(roads, scene) {
    this.r = roads; this.near = []; this.nt = 0; this.cars = []; this.n = 0; this.tick = 0; const { body, glass } = carBody('#ffffff', false), L = carLights();
    const mk = (g, m, n = MAX) => { const i = new THREE.InstancedMesh(g, m, n); i.frustumCulled = false; i.count = 0; scene.add(i); return i; };
    const cm = carMat(DS); this.body = mk(body, cm); this.glass = mk(glass, cm); this.low = mk(simpleCar(), carMat()); this.head = mk(L.head, glowMat()); this.tail = mk(L.tail, glowMat()); this.sh = mk(new THREE.PlaneGeometry(2.6, 5.2).rotateX(-Math.PI / 2).translate(0, .04, 0), SHADOW);
    this.wh = mk(wheel(new Boxes(), 0, 0, 0, 10).geo(), objMat(), MAX * 4); this.trk = mk(truck(), carMat(), 14); this.bus = mk(bus(), carMat(), 12); this.crg = mk(cargo(), carMat(), 14); this.cap = mk(new Boxes().box(0, 1.55, .25, .3, .16, .62, '#ffd76a').geo(), glowMat(), 20);
    const bk = new Boxes(); bk.box(0, 0, 0, .2, .15, .12, '#ffa21f'); this.bl = mk(bk.geo(), glowMat(), MAX * 2);
this.o = {}; this.c = new THREE.Color(); this.e = new THREE.Euler(0, 0, 0, 'YXZ'); this.pt = Array.from({ length: 15 }, () => ({})); this.sg = {};
    this.zero = new THREE.Matrix4().makeScale(0, 0, 0); this.m = new THREE.Matrix4(); this.m2 = new THREE.Matrix4(); this.m3 = new THREE.Matrix4(); this.v = new THREE.Vector3();
  }
  setCount(n) {
    this.n = Math.min(n, MAX); while (this.cars.length > this.n) this.cars.pop();
    while (this.cars.length < this.n) { const i = this.cars.length, t = i % 12 === 7 ? 4 : i % 11 === 4 ? 3 : i % 9 === 2 ? 5 : i % 4 === 1 ? 1 : i % 7 === 5 ? 2 : 0; this.cars.push({ dead: true, i, t, K: KIND[t], k: 0, tx: !t && i % 5 === 0, col: new THREE.Color(!t && i % 5 === 0 ? ['#d9dcdf', '#f0871f', '#f3f4f4'][i % 3] : COL[i * 7 % 10]) }); }
    for (const c of this.cars) c.b = false; this.all = null; this.draw(0, 0);
  }
  // ---------- 길: 차로 구간과 교차로 곡선을 번갈아 잇는다
  laneAt(g, s) { const e = g.e; return this.r.laneOff(e, Math.min(g.lane, e.lanes - 1), g.dir > 0 ? s : e.len - s); }
  pose(g, s, lat, o) {
    if (g.cv) { const T = g.cv; let i = 1; while (i < T.length - 1 && T[i][4] < s) i++; const a = T[i - 1], b = T[i], t = clamp((s - a[4]) / (b[4] - a[4] || 1), 0, 1), hx = a[2] + (b[2] - a[2]) * t, hz = a[3] + (b[3] - a[3]) * t, l = Math.hypot(hx, hz) || 1; o.dx = hx / l; o.dz = hz / l; o.x = a[0] + (b[0] - a[0]) * t - o.dz * lat; o.z = a[1] + (b[1] - a[1]) * t + o.dx * lat; const u = s / g.len; o.y = g.y0 + (g.y1 - g.y0) * u * u * (3 - 2 * u); return o; }
    const e = g.e; this.r.at(e, g.dir > 0 ? s : e.len - s, o); o.dx *= g.dir; o.dz *= g.dir; o.x -= o.dz * lat; o.z += o.dx * lat; return o;
  }
  curve(g, h) {
    const a = this.pose(g, g.s1, this.laneAt(g, g.s1), {}), b = this.pose(h, h.s0, this.laneAt(h, h.s0), {}), T = []; let L = 0;
    // 들어가는 직선과 나가는 직선 사이를 원에 가까운 곡선으로 잇는다(바닥 유도선과 같은 식)
    const X = a.dx * b.dz - a.dz * b.dx, px = b.x - a.x, pz = b.z - a.z; let A = (px * b.dz - pz * b.dx) / (X || 1), B = -(px * a.dz - pz * a.dx) / (X || 1); const ok = Math.abs(X) > .3 && A > 1.5 && B > 1.5, th = Math.atan2(Math.abs(X), a.dx * b.dx + a.dz * b.dz), c = ok ? Math.min(A, B, 30 * Math.tan(th / 2)) : 0, wide = ok && g.m === 1 && g.a?.k || 0; // 마주 보는 좌회전과 떨어지는 완만한 곡선
    if (ok && !wide) { if (A - c > .02) { T.push([a.x, a.z, a.dx, a.dz, 0]); L = A - c; a.x += a.dx * L; a.z += a.dz * L; } B -= c; b.x -= b.dx * B; b.z -= b.dz * B; }
    const D = Math.hypot(b.x - a.x, b.z - a.z), k = ok ? c * .57 : D * .39, n0 = T.length, k1 = wide ? A * wide : k, k2 = wide ? B * wide : k; if (wide) B = 0;
    for (let i = 0; i <= 12; i++) { const t = i / 12, q = 1 - t, c0 = q * q * q, c1 = 3 * q * q * t, c2 = 3 * q * t * t, c3 = t * t * t, x = c0 * a.x + c1 * (a.x + a.dx * k1) + c2 * (b.x - b.dx * k2) + c3 * b.x, z = c0 * a.z + c1 * (a.z + a.dz * k1) + c2 * (b.z - b.dz * k2) + c3 * b.z;
      let hx = q * q * a.dx * k1 + 2 * q * t * (b.x - b.dx * k2 - a.x - a.dx * k1) + t * t * b.dx * k2, hz = q * q * a.dz * k1 + 2 * q * t * (b.z - b.dz * k2 - a.z - a.dz * k1) + t * t * b.dz * k2; const l = Math.hypot(hx, hz) || 1; if (i) L += Math.hypot(x - T[i + n0 - 1][0], z - T[i + n0 - 1][1]); T.push([x, z, hx / l, hz / l, L]); }
    if (ok && B > .02) { L += B; T.push([b.x + b.dx * B, b.z + b.dz * B, b.dx, b.dz, L]); }
    return { cv: T, len: L, s0: 0, s1: L, y0: a.y, y1: b.y, v: Math.min(g.e.spd, h.e.spd) / 3.6, m: g.m, join: g.join, fork: g.fork };
  }
  /** 이 길 끝에서 어디로 갈지 정하고, 그 방향 차로를 고른다 */
  choose(g, big, keep) { // keep: 차로를 못 바꿨으니 지금 차로에서 갈 수 있는 곳만
    const e = g.e, a = e.sig.find((q) => q.dir === g.dir && Object.keys(q.rt).length); g.s1 = e.len;
    if (a) {
      const W = { 1: 1, 2: big ? 6 : 3, 4: big ? .4 : 1 }, op = [1, 2, 4].filter((m) => a.rt[m] && (!keep || a.lanes[g.lane + a.bay] & m)); if (!op.length) return false; let t = 0; for (const m of op) t += W[m]; t *= Math.random(); let m = op[0]; for (const q of op) { t -= W[q]; if (t <= 0) { m = q; break; } }
      let best = null; a.lanes.forEach((q, i) => { if (q & m) { const k = i - a.bay, d = Math.abs(k - g.lane); if (!best || d < best[1]) best = [k, d]; } }); g.want = best ? best[0] : g.lane; g.m = m; g.a = a; g.s1 = Math.min(e.len, Math.max(g.s0 + 1, e.len - a.off)); g.nx = a.rt[m]; return true;
    }
    const nd = g.dir > 0 ? e.b : e.a, o = this.o; this.r.at(e, g.dir > 0 ? e.len : 0, o); const dx = o.dx * g.dir, dz = o.dz * g.dir, ex = o.x, ez = o.z; let best = null, bs = -1e9;
    for (const [h, d] of this.r.out[nd]) { if (h === e) continue; this.r.at(h, d > 0 ? 0 : h.len, o); if (Math.hypot(o.x - ex, o.z - ez) > 30) continue; const hx = o.dx * d, hz = o.dz * d, cs = hx * dx + hz * dz; if (cs < -.55 || keep && (cs < .75 || h.link && !e.link)) continue; const lt = (o.z - ez) * dx - (o.x - ex) * dz, sc = cs * 1.4 + (h.cls < 3 ? 2 : h.cls * -.6) + (h.name === e.name ? .7 : 0) + Math.random() * 1.7 - (big && h.cls > 2 ? 6 : 0); if (sc > bs) { bs = sc; best = [h, d, cs, dx * hz - dz * hx, lt]; } }
    if (!best && keep) return false; if (!best) { g.nx = null; g.want = g.lane; return; } const [h, d, cs, sn, lt] = best, m = cs > .75 ? 2 : sn > 0 ? 4 : 1, c1 = Math.min(e.len * .42, m === 2 ? 5 : m === 4 ? h.w / 2 + 3 : h.w / 2 + 1.5), c2 = Math.min(h.len * .42, m === 2 ? 5 : m === 4 ? e.w / 2 + 3 : e.w / 2 + 4);
    g.m = m; g.s1 = Math.min(e.len, Math.max(g.s0 + .5, e.len - c1)); g.nx = { e: h, dir: d, s0: c2 }; g.want = m === 1 ? 0 : m === 4 ? e.lanes - 1 : Math.min(g.lane, e.lanes - 1, e.dir && h.dir ? h.lanes - 1 : 9); // 앞에서 차로가 줄면 미리 옮긴다
    // 우회전 전용 길: 맨 오른쪽 차로에서 빠지고, 나갈 때도 맨 오른쪽 차로로 들어간다
    const rt = m === 2 ? lt > .5 : sn > .05, lf = m === 2 ? lt < -.5 : sn < -.05; if (h.link && !e.link) { if (rt) g.want = e.lanes - 1; else if (lf) g.want = 0; } g.join = !!e.link && !h.link && lf; g.fork = h.link && !e.link && rt; g.jl = m === 2 && !!e.link && !h.link && rt; // 나란히 붙은 연결로는 방향 대신 옆 위치로 안다
    let my = 9, mx = -1; for (const [q] of this.r.out[nd]) { if (q !== e && q !== h) mx = Math.max(mx, 9 - q.cls); my = Math.min(my, q.cls); } g.yield = m !== 2 && h.cls <= e.cls && e.cls > 0 || e.cls > my; if (g.join && !e.sig.length) g.yield = true; if (e.hi > 1) g.yield = false; // 큰길로 들어갈 때는 양보
  }
  extend(c) {
    while (c.q.length < 5) {
      const g = c.q[c.q.length - 1]; if (!g.nx) return; const n = g.nx, k = Math.max(0, g.want), h = { e: n.e, dir: n.dir, s0: n.s0, lane: g.jl ? 0 : g.m === 1 ? Math.min(Math.max(0, g.want + (g.a?.bay || 0)), n.e.lanes - 1) : g.m === 4 || g.join ? n.e.lanes - 1 : Math.min(k, n.e.lanes - 1) }; this.choose(h, c.t === 4);
      const t = { ...g, lane: g.want }; c.q.push(this.curve(t, h), h);
    }
  }
  ahead(c, d, o) { let i = 0, s = c.s + d; const q = c.q; while (i < q.length - 1 && s > q[i].s1) { s -= q[i].s1; i++; s += q[i].s0; } const g = q[i]; return this.pose(g, Math.min(s, g.s1), i ? (g.cv ? 0 : this.laneAt(g, s)) : c.lat, o); }
  /** 플레이어 근처 큰길을 길이에 맞춰 고른다 */
  pick(px, pz) {
    const N = this.near; if (!N.length || Math.hypot(px - this.nx, pz - this.nz) > 60) { N.length = 0; this.nx = px; this.nz = pz; let L = 0; const o = this.o; for (const e of this.r.around(px, pz, 430)) { if (e.cls > 2 || e.link || e.len <= 40) continue; let ok = false; for (const f of [.05, .5, .95]) { this.r.at(e, e.len * f, o); if (Math.hypot(o.x - px, o.z - pz) < 430) ok = true; } if (ok) { L += e.len * (e.lanes + (e.dir ? 0 : e.lanes)) * (e.cls === 2 ? .8 : 1); N.push([e, L]); } } this.nl = L; }
    if (!N.length) return null; const q = Math.random() * this.nl; let a = 0, b = N.length - 1; while (a < b) { const m = a + b >> 1; if (N[m][1] < q) a = m + 1; else b = m; } return N[a][0];
  }
  spawn(c, px, pz, far, hx, hz) {
    const o = this.o; for (let t = 0; t < 12; t++) {
      const e = this.pick(px, pz); if (!e) break; const s = 5 + Math.random() * (e.len - 10), dir = e.dir || (Math.random() < .5 ? 1 : -1); this.r.at(e, s, o); const d = Math.hypot(o.x - px, o.z - pz);
      if (d > 400 || d < (far ? 150 : 26)) continue; if (far && d < 290 && ((o.x - px) * hx + (o.z - pz) * hz) / d > .4) continue; if (c.t === 4 && e.cls > 1) continue;
      const g = { e, dir, s0: 0, lane: c.t === 4 ? e.lanes - 1 : Math.random() * e.lanes | 0 }, ss = dir > 0 ? s : e.len - s; this.choose(g, c.t === 4); if (ss > g.s1 - 8) continue;
      Object.assign(c, { q: [g], s: ss, v: e.spd / 3.6 * .75, a: 0, stuck: 0, go: 0, wait: 0, k: .86 + Math.random() * .2, T: 1.05 + Math.random() * .6, sg: 0, sgT: 0, sw: 2.2 + Math.random() * 1.2, spin: 0, st: 0, p: 0, pp: 0, ro: 0, gp: 0, gap: 99, gv: 0, vc: 99, bk: 0 }); c.lat = this.laneAt(g, ss); this.extend(c);
      this.pose(g, ss, c.lat, o); if (this.cars.some((k) => k !== c && !k.dead && Math.hypot(k.x - o.x, k.z - o.z) < 9 + (k.K.len + c.K.len) / 2)) continue;
      c.dead = false; c.hx = o.dx; c.hz = o.dz; c.fx = o.x; c.fz = o.z; c.y = o.y; this.body3(c); return;
    } c.dead = true;
  }
  body3(c) { const r = c.K.wb - c.K.rc; c.x = c.fx - c.hx * r; c.z = c.fz - c.hz * r; }
  /** 앞을 본다: 내 길 위의 차까지 거리, 앞으로 돌 곳의 알맞은 속도 */
  look(c, all) {
    const N = 14, st = c.v > 11 ? 4 : 3, P = this.pt; for (let i = 0; i < N; i++) this.ahead(c, 1.5 + i * st, P[i]);
    let vc = 99, ph = Math.atan2(c.hx, -c.hz); for (let i = 1; i < N; i++) { let d = Math.atan2(P[i].dx * P[i - 1].dz - P[i].dz * P[i - 1].dx, P[i].dx * P[i - 1].dx + P[i].dz * P[i - 1].dz); const k = Math.abs(d) / Math.hypot(P[i].x - P[i - 1].x, P[i].z - P[i - 1].z); if (k > .004) { const v = Math.sqrt(2.1 / k); vc = Math.min(vc, Math.sqrt(v * v + 2 * 1.4 * Math.max(0, (i - 1) * st))); } } c.vc = Math.max(vc, 2.4);
    c.gap = 99; c.gv = 0; c.by = null; for (const k of all) {
      if (k === c || k.dead) continue; const dx = k.x - c.fx, dz = k.z - c.fz; if (Math.abs(dx) > 64 || Math.abs(dz) > 64 || Math.abs(k.y - c.y) > 2.6) continue; if (dx * c.hx + dz * c.hz < -2 && Math.hypot(dx, dz) > 9) continue; const hl = (k.K ? k.K.len : 4.6) / 2;
      { const rx = k.x - c.x, rz = k.z - c.z, f = rx * c.hx + rz * c.hz, l = Math.abs(-rx * c.hz + rz * c.hx); if (!k.me && l < 1.8 && Math.abs(f) < (hl + c.K.len / 2) * .9 && k.hx * c.hx + k.hz * c.hz > .3 && (f > .8 || Math.abs(f) <= .8 && c.i > k.i)) { c.gap = .3; c.gv = 0; c.by = k; continue; } } // 나란히 합쳐질 때는 뒤쪽 차가 양보
      for (let i = 0; i < N; i++) { const p = P[i], ex = k.x - p.x, ez = k.z - p.z, al = ex * p.dx + ez * p.dz, la = Math.abs(-ex * p.dz + ez * p.dx), cs = k.hx * p.dx + k.hz * p.dz, ac = Math.abs(cs), ext = ac * hl + (1 - ac) * .95, wd = ac * .92 + Math.sqrt(1 - ac * ac) * hl; if (al > ext + st || al < -ext - 1) continue; if (la > wd + .95) continue; if (cs < -.6 && !k.me) continue; const g = 1.5 + i * st + al - ext - c.K.f; if (g > -2 && g < c.gap) { c.gap = Math.max(.1, g); c.gv = Math.max(0, k.v * cs); c.by = k; } break; }
    }
  }
  /** 다가오는 차가 있는가 (양보 판단) */
  coming(c, x, z, all, dist, cross) { for (const k of all) { if (k === c || k.dead || Math.abs(k.y - c.y) > 3 || k.v < 1) continue; const dx = x - k.x, dz = z - k.z, d = Math.hypot(dx, dz); if (d > dist + k.v * 2.2 || d < 3) continue; if ((dx * k.hx + dz * k.hz) / d < .8) continue; const h = k.hx * c.hx + k.hz * c.hz; if (cross ? h > .8 : h > -.6) continue; if (h > .8) continue; return true; } return false; }
  update(dt, t, P) {
    const m = this.m, hx = Math.sin(P.th), hz = -Math.cos(P.th), me = this.me ||= { me: true }; me.x = P.x; me.y = P.y; me.z = P.z; me.hx = hx; me.hz = hz; me.v = P.v; me.K = P.K; const all = this.all ||= []; all.length = 0; all.push(me, ...this.cars); this.tick++; const o = this.o, sg = this.sg;
    for (const c of this.cars) {
      if (c.dead) { if (Math.random() < dt * 3 || t < 1) this.spawn(c, P.x, P.z, t > 1.5, hx, hz); if (c.dead) continue; }
      const D2 = (c.x - P.x) ** 2 + (c.z - P.z) ** 2; if ((this.tick + c.i) % (D2 > 32400 ? 6 : 3) === 0 || c.gap === 99 && c.vc === 99) this.look(c, all);
      let g = c.q[0]; const K = c.K, spd = (g.cv ? Math.min(g.v, g.m === 2 ? 99 : 9) : g.e.spd / 3.6) * c.k; let v0 = Math.min(spd * (c.t > 2 ? .9 : 1), c.vc), gap = c.gap, gv = c.gv; c.gap -= Math.max(0, c.v - c.gv) * dt; let blk = false; if (c.hold > 0) { c.hold -= dt; const d = g.s1 - c.s; v0 = Math.min(v0, d < 9 ? .8 : 2 + d * .12); } // 끼어들 틈을 기다린다
      // 정지선
      if (!g.cv && g.a) { const d = g.s1 - c.s - K.f - .6; if (d > -1.2 && d < 90) { sigState(g.a, t, sg); let ok, amber = false; if (g.m === 1) { ok = sg.l === 2 || g.a.perm && sg.s === 2; amber = sg.l === 1; if (ok && sg.l !== 2 && d < 6) { this.r.at(g.a.e, g.dir > 0 ? g.a.e.len : 0, o); if (this.coming(c, o.x, o.z, all, 26, false)) ok = false; } } else if (g.m === 2) { ok = sg.s === 2; amber = sg.s === 1; } else if (g.a.rs) { ok = sg.r === 2; amber = sg.r === 1; } else { ok = sg.s === 2 || sg.s === 1; if (!ok && c.v < .3 && d < 2.5) c.wait += dt; if (!ok && c.wait > 1.2) { const n = g.nx; this.r.at(n.e, n.dir > 0 ? n.s0 : n.e.len - n.s0, o); ok = !this.coming(c, o.x, o.z, all, 14, true); } }
        if (amber && c.v * c.v / 5.6 > d - .3) ok = true; if (!ok && d > -.8) { if (d < gap) { gap = Math.max(.1, d + 1.7); gv = 0; blk = true; } } } } else if (!g.cv && g.yield) { const d = g.s1 - c.s - K.f; if (d < 24) { v0 = Math.min(v0, 3 + Math.max(0, d) * .32); if (d < 5 && c.wait < 9) { const n = g.dir > 0 ? g.e.len : 0; this.r.at(g.e, n, o); if (this.coming(c, o.x, o.z, all, 12, true)) { c.wait += dt; if (d > -.5 && d < gap) { gap = Math.max(.1, d + 1.7); gv = 0; blk = true; } } } } }
      if (c.stuck > 6 && Math.hypot(c.x - P.x, c.z - P.z) > 70) { c.dead = true; continue; } if (c.stuck > 14 && c.by && !c.by.me && !blk) { gap = 99; if (c.stuck > 16) c.stuck = 0; }
      // 앞차 따라가기 (IDM)
      const b = 2.1, ss = 2 + Math.max(0, c.v * c.T + c.v * (c.v - gv) / (2 * Math.sqrt(K.a * b))); let a = K.a * (1 - Math.pow(c.v / Math.max(v0, .5), c.v > v0 ? 2 : 4) - (gap < 90 ? (ss / Math.max(gap, .3)) ** 2 : 0)); a = clamp(a, gap < 3 ? -8 : -5.5, K.a); c.a += clamp(a - c.a, -14 * dt, 3.2 * dt); if (c.v < .4 && a < 0) c.a = Math.min(c.a, a);
      const v = Math.max(0, c.v + c.a * dt); if (v === 0 && c.a < 0) c.a = 0; const dv = v - c.v; c.v = v; c.ok = blk || !!c.by && gap < 6 && (c.by.me || c.by.ok); if (v < .3 && gap < 6 && !c.ok) c.stuck += dt; else if (v > 2) c.stuck = 0; if (v > 5) c.wait = 0;
      c.s += v * dt; if (!g.cv) { const w = Math.min(g.want ?? g.lane, g.e.lanes - 1); let chg = g.lane !== w && (g.lane > 0 || w >= 0 || this.r.inBay(g.e, g.dir > 0 ? Math.min(g.e.len, c.s + c.v * 3.2 + 5) : Math.max(0, g.e.len - c.s - c.v * 3.2 - 5))) && c.s > g.s0 + 6 && ((g.m === 2 && !g.fork) || g.s1 - c.s < 200); const near = g.s1 - c.s; if (chg) { const d = Math.sign(w - g.lane); if (c.sg !== d) { c.sg = d; c.sgT = 0; } c.sgT += dt; } else if (Math.abs(c.lat - this.laneAt(g, c.s)) < .5) { c.sg = 0; c.sgT = 0; }
        if (chg && g.lane >= 0 && near < 16 && !g.kept) { g.kept = true; if (this.choose(g, c.t === 4, true)) { g.want = g.lane; c.q.length = 1; this.extend(c); c.sg = c.sgT = c.hold = 0; chg = false; } } // 끝까지 못 옮기면 이 차로가 가는 쪽으로 간다
        // 깜빡이를 켜고 몇 초 지난 다음에야 옮긴다
        if (chg && c.sgT > c.sw && (this.tick + c.i) % 9 === 0) { const nl = g.lane + Math.sign(w - g.lane), dl = Math.sign(nl - g.lane) * g.e.lw; let free = true; if (g.lane >= 0 && nl >= 0) for (const k of all) { if (k === c || k.dead) continue; const dx = k.x - c.x, dz = k.z - c.z, f = dx * c.hx + dz * c.hz, l = -dx * c.hz + dz * c.hx; if (Math.abs(l - dl) < 1.7 && f > -9 - k.v * .6 && f < 8) { free = false; break; } } if (nl < 0) free &&= this.r.inBay(g.e, g.dir > 0 ? c.s : g.e.len - c.s); if (free || nl >= 0 && g.s1 - c.s < 9 && (c.hw = (c.hw || 0) + 1) > 24) { g.lane = nl; c.hw = 0; c.hold = 0; c.sgT = c.sw - 1.8; } else if (nl >= 0 && near < 45) c.hold = .7; } else if (chg && w >= 0 && near < 22) c.hold = .3; }
      // 옆으로는 천천히 옮겨 탄다
      const tl = g.cv ? 0 : this.laneAt(g, c.s), el = tl - c.lat, vl = clamp(el * 1.1, -.16 * v, .16 * v) ; c.lv = (c.lv || 0) + (vl - (c.lv || 0)) * Math.min(1, dt * 3); c.lat += c.lv * dt; if (Math.abs(el) < .02 && Math.abs(c.lv) < .05) c.lat = tl;
      while (c.s > g.s1) { if (c.q.length < 2) { c.dead = true; break; } const o1 = c.lat - (g.cv ? 0 : this.laneAt({ ...g, lane: g.want ?? g.lane }, g.s1)); c.s -= g.s1; c.q.shift(); g = c.q[0]; c.s += g.s0; c.lat = o1 + (g.cv ? 0 : this.laneAt(g, c.s)); this.extend(c); } if (c.dead) continue;
      this.pose(g, c.s, c.lat, o); if (g.cv && Math.abs(c.lat) > .4) { const d = Math.hypot(o.x - c.fx, o.z - c.fz), w = v * dt * 1.15; if (d > w && d < 3) { c.s = Math.max(g.s0, c.s - v * dt * (1 - w / d)); this.pose(g, c.s, c.lat, o); } } c.fx = o.x; c.fz = o.z; c.y += (o.y - c.y) * Math.min(1, dt * 12);
      // 앞바퀴가 끄는 대로 뒷바퀴 축이 따라온다
      const rx = c.fx - (c.x + c.hx * (K.wb - K.rc) - c.hx * K.wb), rz = c.fz - (c.z + c.hz * (K.wb - K.rc) - c.hz * K.wb), l = Math.hypot(rx, rz) || 1, nx = rx / l, nz = rz / l, yw = (c.hx * nz - c.hz * nx); c.hx = nx; c.hz = nz; this.body3(c); const sa = Math.atan2(c.hx * o.dz - c.hz * o.dx, c.hx * o.dx + c.hz * o.dz); c.st += (clamp(sa, -.6, .6) - c.st) * Math.min(1, dt * 8);
      if (Math.hypot(c.x - P.x, c.z - P.z) > 460) { c.dead = true; continue; }
      let gp = 0; if (o.y > .05 || Math.abs(c.gp) > .001) { const y0 = o.y; this.pose(g, Math.max(g.s0, c.s - K.wb), c.lat, o); gp = Math.atan2(y0 - o.y, Math.min(K.wb, Math.max(.5, c.s - g.s0))); if (c.s - g.s0 < K.wb) gp = c.gp; } c.gp += (gp - c.gp) * Math.min(1, dt * 6);
      const w = 8.2, tp = clamp(dt > 0 ? dv / dt : 0, -6, 3) * .0062; c.pp += ((tp - c.p) * w * w - 2 * .45 * w * c.pp) * dt; c.p += c.pp * dt; c.ro += (-clamp(dt > 0 ? yw / dt * v : 0, -4, 4) * (c.t === 4 ? .013 : .0085) - c.ro) * Math.min(1, dt * 5); c.spin += v * dt / K.wr;
      m.makeRotationFromEuler(this.e.set(c.gp + c.p, Math.atan2(-c.hx, -c.hz), -c.ro)).setPosition(c.x, c.y, c.z); (c.m ||= new THREE.Matrix4()).copy(m); c.D2 = D2; c.b = c.a < -.5 || v < .15;
    }
    this.draw(P.x, P.z, t);
  }
  /** 가까운 차는 자세히, 먼 차는 간단한 모양으로 앞에서부터 빈틈없이 채워 그린다 */
  draw(px, pz, t) {
    const n = { f: 0, l: 0, s: 0, w: 0, b: 0, t3: 0, t4: 0, t5: 0, c: 0 }, a = this.m2, b = this.m3, v = this.v, col = this.c;
    for (const c of this.cars) {
      if (c.dead || !c.m) continue; const K = c.K, m = c.m, [sx, sy, sz] = K.sc, big = c.t > 2, full = c.D2 < FULL * FULL; a.copy(m).scale(v.set(sx, sy, sz));
      if (big) { const M = c.t === 3 ? this.trk : c.t === 4 ? this.bus : this.crg, k = 't' + c.t; if (n[k] >= (c.t === 4 ? 12 : 14)) continue; M.setMatrixAt(n[k]++, m); }
      else if (full) { this.body.setMatrixAt(n.f, a); this.body.setColorAt(n.f, c.col); this.glass.setMatrixAt(n.f++, a); } else { this.low.setMatrixAt(n.l, a); this.low.setColorAt(n.l++, c.col); }
      if (c.tx && full && n.c < 20) this.cap.setMatrixAt(n.c++, a);
      if (big) a.copy(m).scale(v.set(c.t === 4 ? 1.45 : .98, c.t === 4 ? 1.12 : 1, K.len / 4.55)); this.head.setMatrixAt(n.s, a); this.tail.setMatrixAt(n.s, a); this.tail.setColorAt(n.s, col.set(c.b ? '#ffffff' : '#6a6a6a')); this.sh.setMatrixAt(n.s++, a);
      if (full || big && c.D2 < 26000) { const ws = K.wr / .32; let j = 0; for (const z of K.ax) for (const s of [-1, 1]) { b.makeRotationFromEuler(this.e.set(-c.spin % 6.2832, j++ < 2 ? -c.st : 0, 0)).scale(v.set(1, ws, ws)).setPosition(s * K.tw * sx, K.wr, z * (big ? 1 : sz)); a.multiplyMatrices(m, b); this.wh.setMatrixAt(n.w++, a); } }
      // 방향지시등
      const g = c.q[0], on = g.cv || c.s > g.s1 - Math.max(45, c.v * 4.5), dirn = !on || c.sg && !g.cv ? c.sg : g.m === 1 || g.join ? -1 : g.m === 4 || g.fork ? 1 : 0, bk = (t * 1.45 + c.i * .37) % 1 < .5; if (dirn && bk && c.D2 < 40000) for (const q of [0, 1]) { b.makeTranslation(dirn * (K.len > 9 ? 1.1 : .76) * sx, .78 * sy, (q ? 1 : -1) * (K.len / 2 - .06)); a.multiplyMatrices(m, b); this.bl.setMatrixAt(n.b++, a); }
    }
    for (const [k, i] of [[this.body, n.f], [this.glass, n.f], [this.low, n.l], [this.head, n.s], [this.tail, n.s], [this.sh, n.s], [this.wh, n.w], [this.bl, n.b], [this.trk, n.t3], [this.bus, n.t4], [this.crg, n.t5], [this.cap, n.c]]) { k.count = i; k.visible = i > 0; if (!i) continue; k.instanceMatrix.needsUpdate = true; if (k.instanceColor) k.instanceColor.needsUpdate = true; }
  }
  /** 플레이어와 부딪힘: 길이를 따라 놓은 원끼리 비교 */
  collide(P, solid = []) {
    const hx = Math.sin(P.th), hz = -Math.cos(P.th);
    for (const L of [this.cars, solid]) for (const c of L) { if (c.dead || Math.abs(c.x - P.x) > 10 || Math.abs(c.z - P.z) > 10 || Math.abs(c.y - P.y) > 2) continue; const e = c.K.len / 2 - .95, n = Math.max(1, Math.round(e / 1.2));
      for (const a of P.pts || [-1.35, 0, 1.35]) for (let k = -n; k <= n; k++) { const b = e * k / n, dx = P.x + hx * a - c.x - c.hx * b, dz = P.z + hz * a - c.z - c.hz * b, d = Math.hypot(dx, dz), R = (c.t === 4 ? 2.1 : c.thin ? 1.02 : 1.82) + (P.fat || 0); if (d < R && d > 0) return { nx: dx / d, nz: dz / d, pen: R - d, ov: c.v * (c.hx * dx + c.hz * dz) / d, arm: a, c }; } }
    return null;
  }
}
