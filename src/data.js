const T = { u2: Uint16Array, i2: Int16Array, u1: Uint8Array, f4: Float32Array, u4: Uint32Array, i4: Int32Array };
export async function loadData(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('맵 파일을 받지 못했어요 (' + res.status + ')');
  const total = +res.headers.get('content-length') || 1.7e6;
  const parts = []; let n = 0;
  const rd = res.body.getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress(Math.min(1, n / total)); }
  let blob = new Blob(parts);
  const head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
  let buf;
  if (head[0] === 0x1f && head[1] === 0x8b) buf = await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  else buf = await blob.arrayBuffer();
  const jl = new DataView(buf).getUint32(0, true);
  const man = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl)));
  let base = 4 + jl; base += (4 - base % 4) % 4;
  const D = { meta: man.meta };
  for (const k in man) if (k !== 'meta') { const [o, c, t] = man[k]; D[k] = new T[t](buf, base + o, c); }
  return D;
}

export const CLS = ['trunk', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service'];

/** 도로 그래프: 위치 → 도로 찾기, 높이, 충돌 */
export class Roads {
  constructor(D) {
    this.D = D; const h = D.eh, p = D.ep; this.p = p; this.edges = [];
    const out = this.out = Array.from({ length: D.meta.nodes }, () => []);
    this.grid = new Map();
    for (let i = 0, k = 0; k < h.length; i++, k += 12) {
      const e = { i, a: h[k], b: h[k + 1], o: h[k + 2], n: h[k + 3], dir: h[k + 4], lanes: h[k + 5], w: h[k + 6] / 100, lw: h[k + 7] / 100, name: D.meta.names[h[k + 8]], spd: h[k + 9], cls: h[k + 10], link: h[k + 11], sig: [], cum: null, len: 0, hi: 0 };
      e.cum = new Float32Array(e.n);
      for (let j = 0; j < e.n; j++) {
        const q = (e.o + j) * 3; e.hi = Math.max(e.hi, p[q + 1]);
        if (j) { e.len += Math.hypot(p[q] - p[q - 3], p[q + 2] - p[q - 1]); e.cum[j] = e.len; this.addCell(e, j - 1); }
      }
      const tg = e.tg = new Float32Array(e.n * 2); for (let j = 0; j < e.n; j++) { let x = 0, z = 0; for (const k of [j - 1, j]) if (k >= 0 && k < e.n - 1) { const q = (e.o + k) * 3, a = p[q + 3] - p[q], b = p[q + 5] - p[q + 2], l = Math.hypot(a, b) || 1; x += a / l; z += b / l; } const l = Math.hypot(x, z) || 1; tg[j * 2] = x / l; tg[j * 2 + 1] = z / l; }
      // 꼭짓점 기울기: 높이를 꺾은선이 아니라 곡선으로 읽어 차가 덜컥거리지 않게 한다
      if (e.hi > 0) { e.sl = new Float32Array(e.n); for (let j = 0; j < e.n; j++) { const a = Math.max(0, j - 1), b = Math.min(e.n - 1, j + 1), g = (i0, i1) => (p[(e.o + i1) * 3 + 1] - p[(e.o + i0) * 3 + 1]) / ((e.cum[i1] - e.cum[i0]) || 1); if (j && j < e.n - 1) { const l0 = e.cum[j] - e.cum[a], l1 = e.cum[b] - e.cum[j]; e.sl[j] = (g(a, j) * l1 + g(j, b) * l0) / (l0 + l1 || 1); } else e.sl[j] = g(a, b); } }
      this.edges.push(e); out[e.a].push([e, 1]); if (!e.dir) out[e.b].push([e, -1]);
    }
    const [mx, mz, ms, mw, mh] = D.meta.mask; Object.assign(this, { mx, mz, ms, mw, mh });
    for (let i = 0; i < D.by.length; i += 5) (this.edges[D.by[i]].bay ||= []).push({ b: D.by[i + 1], off: D.by[i + 2], lb: D.by[i + 3], lt: D.by[i + 4] });
    for (const e of this.edges) if (e.bay?.length > 1) e.wide = e.len - e.bay.reduce((a, b) => a + b.off + b.lb, 0) < 110;
    // 신호 교차로: 접근로마다 갈 수 있는 방향(1 좌, 2 직, 4 우)과 차로 배정을 읽어 현시를 짠다
    this.signals = [];
    for (let i = 0; i < D.sg.length; i += 4) {
      const s = { id: i / 4, x: D.sg[i], z: D.sg[i + 1], ap: [], xw: [] };
      for (let j = 0; j < D.sg[i + 3]; j++) {
        const q = (D.sg[i + 2] + j) * 8, e = this.edges[D.sa[q]], n = e.lanes + D.sa[q + 6], lanes = []; for (let k = 0; k < n; k++) lanes.push(D.sa[q + 5] >> 3 * k & 7);
        const a = { e, dir: D.sa[q + 1] ? 1 : -1, ph: D.sa[q + 2], off: D.sa[q + 3], mv: D.sa[q + 4], lanes, bay: D.sa[q + 6], k: D.sa[q + 7] % 100 / 100, sp: D.sa[q + 7] >= 100, s }; s.ap.push(a); e.sig.push(a);
      }
      this.signals.push(s);
    }
    for (let i = 0; i < D.xw.length; i += 4) this.signals[D.xw[i]].xw.push({ e: this.edges[D.xw[i + 1]], b: D.xw[i + 2], off: D.xw[i + 3] });
    for (const s of this.signals) this.plan(s);
  }
  /** 교차로 쪽 끝에서 바깥을 보는 각도 */
  legAng(e, b) { const o = {}, q = Math.min(25, e.len * .8); this.at(e, b ? e.len : 0, o); const x = o.x, z = o.z; this.at(e, b ? e.len - q : q, o); return Math.atan2(o.z - z, o.x - x); }
  /** 접근로 a에서 바깥 각도가 ang인 길로 나가려면 어느 방향인가 */
  turn(a, ang) { let t = ang - this.legAng(a.e, a.dir > 0) - Math.PI; t = Math.atan2(Math.sin(t), Math.cos(t)); return Math.abs(t) < .7 ? 2 : t >= .7 && t < 2.6 ? 4 : t <= -.7 && t > -2.6 ? 1 : 0; }
  /** 신호 교차로에서 좌·직·우로 나가는 길 */
  routes(a) { const r = {}, sc = {}; for (const x of a.s.xw) { if (x.e === a.e || x.b && x.e.dir) continue; const m = this.turn(a, x.ang); if (!m || !(a.mv & m)) continue; const t = Math.abs(Math.cos(x.ang - this.legAng(a.e, a.dir > 0))), q = (m === 2 ? 1 - t : t) + (x.e.link ? 1 : 0); if (!(q >= sc[m])) { sc[m] = q; r[m] = { e: x.e, dir: x.b ? -1 : 1, s0: Math.min(Math.max(2, x.off - 3), x.e.len * .7) }; } } return r; }
  plan(s) {
    for (const x of s.xw) x.ang = this.legAng(x.e, x.b);
    for (const a of s.ap) a.rt = this.routes(a);
    const P = s.phases = []; const add = (S, L, d) => { if (S.length || L.length) P.push({ S: new Set(S), L: new Set(L), d }); };
    for (const ph of [0, 1]) {
      const G = s.ap.filter((a) => a.ph === ph), stem = G.filter((a) => !(a.mv & 2)), g = G.filter((a) => a.mv & 2), L = g.filter((a) => a.mv & 1), big = g.some((a) => a.e.cls === 1);
      const tS = (big ? 24 : 18) + s.id % 4 * 2, sp = L.some((a) => a.sp); // sp: 마주 보는 좌회전이 부딪히는 좁은 교차로는 한 방향씩
      if (g.length) {
        if (!L.length) add(g, [], tS);
        else if (!sp && L.every((a) => a.lanes[0] === 1)) { // 좌회전 전용 차로: 직진과 좌회전을 나눠 준다
          const only = L.length === 1 && g.length > 1 ? L : [], one = g.length === 1; if (one) add(g, L, tS); else if (s.id % 3) { add(g, [], tS); add(only, L, 11); } else { add(only, L, 11); add(g, [], tS); }
        } else if (!sp && g.every((a) => a.lanes.length === 1) && g.length > 1) { add(g, [], tS); L.forEach((a) => a.perm = true); } // 비보호 좌회전
        else for (const a of g) add([a], a.mv & 1 ? [a] : [], 17); // 직진·좌회전 동시신호
      }
      for (const a of stem) add([], [a], 14); // T자 끝
    }
    if (P.length === 1) P.push({ S: new Set(), L: new Set(), d: 14 });
    for (const p of P) p.R = new Set();
    let t = 0; for (const p of P) { p.t = t; t += p.d + 4; } s.cy = t; s.of = s.id * 17.3 % t;
    // 보행 신호: 그 횡단보도를 지나는 직진·좌회전이 없는 현시에 켠다
    for (const x of s.xw) { x.on = P.map((p) => !s.ap.some((a) => { const S = p.S.has(a), L = p.L.has(a); if (!S && !L) return false; if (Math.cos(this.legAng(a.e, a.dir > 0) - x.ang) > .8) return true; const m = this.turn(a, x.ang); return m === 2 && S || m === 1 && L; })); }
    // 우회전 전용 차로가 있는 곳에만 우회전 신호등: 건너는 사람도, 같은 길로 들어오는 차도 없을 때 초록 화살표
    for (const a of s.ap) {
      a.rs = false; if (a.lanes[a.lanes.length - 1] !== 4 || !(a.mv & 2) || !a.rt[4]) continue; const x = s.xw.find((q) => q.e === a.rt[4].e); if (!x) continue;
      P.forEach((p, i) => { if (!x.on[i] && !s.ap.some((b) => b !== a && (this.turn(b, x.ang) === 2 && p.S.has(b) || this.turn(b, x.ang) === 1 && (p.L.has(b) || b.perm && p.S.has(b))))) p.R.add(a); });
      a.rs = P.some((p) => p.R.has(a));
    }
  }
  inBay(e, s) { return !!e.bay?.some((q) => (q.b ? e.len - s : s) < q.off + q.lb + q.lt * .4); }
  bayAt(e, s) { if (!e.bay) return 0; if (e.wide) return 1; let v = 0; for (const b of e.bay) { const q = b.b ? e.len - s : s, t = (b.off + b.lb + b.lt - q) / b.lt; v = Math.max(v, t < 0 ? 0 : t > 1 ? 1 : t); } return v * v * (3 - 2 * v); }
  hAt(e, j, t, l) { const p = this.p, q = (e.o + j) * 3 + 1, a = p[q], b = p[q + 3]; if (!e.sl) return a + (b - a) * t; const t2 = t * t, t3 = t2 * t; return a * (2 * t3 - 3 * t2 + 1) + b * (3 * t2 - 2 * t3) + l * (e.sl[j] * (t3 - 2 * t2 + t) + e.sl[j + 1] * (t3 - t2)); }
  addCell(e, j) {
    const p = this.p, q = (e.o + j) * 3, m = e.w / 2 + 2;
    const x0 = Math.min(p[q], p[q + 3]) - m, x1 = Math.max(p[q], p[q + 3]) + m, z0 = Math.min(p[q + 2], p[q + 5]) - m, z1 = Math.max(p[q + 2], p[q + 5]) + m;
    for (let x = Math.floor(x0 / 32); x <= Math.floor(x1 / 32); x++) for (let z = Math.floor(z0 / 32); z <= Math.floor(z1 / 32); z++) {
      const k = x * 4096 + z; let c = this.grid.get(k); if (!c) this.grid.set(k, c = []); c.push(e, j);
    }
  }
  /** (x,z) 주변 도로 후보. cb(edge, 진행거리, 옆거리(+오른쪽), 높이) */
  each(x, z, cb) {
    const c = this.grid.get(Math.floor(x / 32) * 4096 + Math.floor(z / 32)); if (!c) return;
    const p = this.p;
    for (let i = 0; i < c.length; i += 2) {
      const e = c[i], j = c[i + 1], q = (e.o + j) * 3, dx = p[q + 3] - p[q], dz = p[q + 5] - p[q + 2], l2 = dx * dx + dz * dz || 1;
      let t = ((x - p[q]) * dx + (z - p[q + 2]) * dz) / l2; const t0 = t; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - p[q] - dx * t, ez = z - p[q + 2] - dz * t, l = Math.sqrt(l2);
      const d = Math.hypot(ex, ez), side = (-dz * ex + dx * ez) >= 0 ? 1 : -1;
      cb(e, e.cum[j] + l * t, d * side, this.hAt(e, j, t, l), dx / l, dz / l, (j === 0 && t0 < 0) || (j === e.n - 2 && t0 > 1) ? Math.abs(t0 - t) * l : 0);
    }
  }
  /** 지금 높이 y에서 가장 가까운 도로 */
  nearest(x, z, y, tol = 1.2, hx = 0, hz = 0) {
    let b = null, bd = 1e9;
    this.each(x, z, (e, s, lat, h, dx, dz) => {
      if (Math.abs(h - y) > tol) return;
      let d = Math.max(0, Math.abs(lat) - e.w / 2) * 3 + Math.abs(lat) * .3 + e.cls * .4;
      if (hx || hz) { const c = dx * hx + dz * hz; d += (1 - (e.dir ? c : Math.abs(c))) * 4; }
      if (d < bd) { bd = d; b = { e, s, lat, h, dx, dz }; }
    });
    return b;
  }
  /** 바닥 판정: {ok, h, lat, e} */
  surface(x, z, y, hx = 0, hz = 0, pf = null) {
    let own = null; // 달리던 도로(pf) 위라면 겹쳐 지나는 옆 도로 높이는 섞지 않는다
    let best = null, bd = 1e9, near = null, nd = 1e9, wall = false, hs = 0, ws = 0, end = null, pe = null, pl = 0, ps = 0, ph = 0, px = 0, pz = 0, po = 0;
    // 한 도로에서는 가장 가까운 구간 하나만 본다. 옆 구간 끝점의 높이가 섞이면 차가 덜컥거린다
    const flush = () => {
      if (!pe) return; const e = pe, h = ph, over = Math.abs(pl) - (e.w / 2 + (e.bay ? 1.5 * this.bayAt(e, ps) : 0) + (h > .5 ? -.15 : .3)), dh = Math.abs(h - y), rec = { e, h, lat: pl, over, dx: px, dz: pz };
      if (e === pf && over <= .5 && po <= .25 && dh < 1) own = rec;
      if (over <= 0) { if (dh < .75) { if (po > .25 || (e.dir && h > .3 && px * hx + pz * hz < -.6)) { if (!end || dh < Math.abs(end.h - y)) end = rec; } else { const w = Math.min(1.5, .02 - over) ** 2; hs += h * w; ws += w; if (dh < bd) { bd = dh; best = rec; } } } else if (h > y && h < y + 2.4) wall = true; }
      if (dh < 1.4 && over < nd) { nd = over; near = rec; }
    };
    this.each(x, z, (e, s, lat, h, dx, dz, ov) => { if (e !== pe) { flush(); pe = null; } if (!pe || Math.abs(lat) < Math.abs(pl)) { pe = e; pl = lat; ps = s; ph = h; px = dx; pz = dz; po = ov; } });
    flush();
    if (own && pf.hi > .06 && (own.over <= 0 || best)) return { ok: true, h: own.h, road: own };
    if (best) { if (best.e.hi > .06 || y > .4) return { ok: true, h: hs / ws, road: best }; const k = best.over < -.3 ? 0 : this.raised(x, z); return { ok: true, h: k * .14, road: best, raised: k > .02 && k < .98 }; }
    if (end) return { ok: true, h: end.h, road: end };
    if (y > .8) return { ok: false, rail: near, h: y };
    if (wall) return { ok: false, rail: null, h: y };
    return this.blocked(x, z) ? { ok: false, rail: null, h: 0 } : this.flat(x, z);
  }
  flat(x, z) { const k = this.raised(x, z); return { ok: true, h: k * .14, road: null, raised: k > .02 && k < .98, pave: k > .5 }; }
  /** 보도·중앙분리대처럼 턱이 있는 곳: 0~1 (1 m 격자를 부드럽게 읽는다) */
  raised(x, z) {
    const [X, Z, w, h] = this.D.meta.rz, r = this.D.rz, W = (w + 7) >> 3, b = (i, j) => i < 0 || j < 0 || i >= w || j >= h ? 0 : r[j * W + (i >> 3)] >> (7 - (i & 7)) & 1; x -= X + .5; z -= Z + .5; const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j;
    const k = ((b(i, j) * (1 - u) + b(i + 1, j) * u) * (1 - v) + (b(i, j + 1) * (1 - u) + b(i + 1, j + 1) * u) * v - .5) / .4; return k <= 0 ? 0 : k >= 1 ? 1 : k;
  }
  blocked(x, z) {
    const i = Math.floor((x - this.mx) / this.ms), j = Math.floor((z - this.mz) / this.ms);
    if (i < 0 || j < 0 || i >= this.mw || j >= this.mh) return true;
    const k = j * this.mw + i; return (this.D.mask[k >> 3] >> (7 - (k & 7)) & 1) === 1;
  }
  at(e, s, o) {
    const p = this.p, c = e.cum; s = s < 0 ? 0 : s > e.len ? e.len : s;
    let lo = 0, hi = e.n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[m] <= s) lo = m; else hi = m; }
    const q = (e.o + lo) * 3, l = c[lo + 1] - c[lo] || 1, t = (s - c[lo]) / l;
    o.x = p[q] + (p[q + 3] - p[q]) * t; o.y = this.hAt(e, lo, t, l); o.z = p[q + 2] + (p[q + 5] - p[q + 2]) * t;
    const T = e.tg, i = lo * 2, a = T[i] + (T[i + 2] - T[i]) * t, b = T[i + 1] + (T[i + 3] - T[i + 1]) * t, m = Math.sqrt(a * a + b * b) || 1; o.dx = a / m; o.dz = b / m; return o; // 꼭짓점에서도 방향이 끊기지 않게 이어 읽는다
  }
  /** 차로 중심의 옆거리(진행 방향 기준 오른쪽 +) */
  laneOff(e, k, s) { const b = e.bay && s !== undefined ? 1.5 * this.bayAt(e, s) : 0; if (k < 0) return this.inBay(e, s) ? .1 : .2 + .5 * e.lw + b; return e.dir ? -e.w / 2 + .4 + (k + .5) * e.lw : (e.lanes > 1 || e.cls < 3 ? .2 + (k + .5) * e.lw + b : e.w / 4); }
}

/** 신호 상태. s 직진·l 좌회전: 0 정지, 1 노랑, 2 진행 / left: 바뀔 때까지 남은 시간 */
const Q = { s: 0, l: 0, left: 0 };
export function sigState(a, t, o = Q) {
  const S = a.s, P = S.phases, u = (t + S.of) % S.cy; let i = P.length - 1; while (i && u < P[i].t) i--; const p = P[i], q = P[(i + 1) % P.length], e = u - p.t - p.d;
  const f = (k) => !p[k].has(a) ? 0 : e < 0 || q[k].has(a) ? 2 : e < 3 ? 1 : 0; o.s = f('S'); o.l = f('L'); o.r = a.rs ? f('R') : 0; o.left = -e; return o;
}
/** 보행 신호: 0 빨강, 1 깜빡임, 2 초록, 남은 초 */
export function walkState(s, x, t, o) { const P = s.phases, u = (t + s.of) % s.cy; let i = P.length - 1; while (i && u < P[i].t) i--; const p = P[i], e = p.d - (u - p.t); o.s = !x.on[i] || e < 1 ? 0 : u - p.t < 1 ? 0 : e > p.d * .55 ? 2 : 1; o.left = Math.ceil(e - 1); return o; }
