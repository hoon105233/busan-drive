const T = { u2: Uint16Array, i2: Int16Array, u1: Uint8Array, f4: Float32Array, u4: Uint32Array, i4: Int32Array };
/** gzip 묶음 파일 하나를 읽는다 */
export async function loadData(url, onProgress) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('맵 파일을 받지 못했어요 (' + res.status + ')');
  const total = +res.headers.get('content-length') || 3e6;
  const parts = []; let n = 0;
  const rd = res.body.getReader();
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress?.(Math.min(1, n / total)); }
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

/** 도시 전체 도로망: 이웃한 값의 차이로 적힌 좌표를 되돌린다 */
export function unpackCity(D) {
  const n = D.ex.length, ep = D.ep = new Float32Array(n * 3); let x = 0, z = 0; for (let i = 0; i < n; i++) { x += D.ex[i]; z += D.ez[i]; ep[i * 3] = x / 50; ep[i * 3 + 1] = D.ey[i] / 100; ep[i * 3 + 2] = z / 50; }
  const h = D.eh, m = h.length / 11; for (let k = 0; k < 2; k++) for (let i = 1; i < m; i++) h[k * m + i] += h[k * m + i - 1]; D.ex = D.ez = D.ey = null; return D;
}
/** 전체 지도용 땅 모양 */
export function outline(D, k) { const P = new Path2D(), v = D['m_' + k]; let i = 0; for (const n of D['m_' + k + '_n']) { for (let j = 0; j < n; j++, i += 2) P[j ? 'lineTo' : 'moveTo'](v[i] * 3, v[i + 1] * 3); P.closePath(); } return P; }

export const CLS = ['trunk', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service'];

/** 도로 그래프: 위치 → 도로 찾기, 높이, 충돌 */
export class Roads {
  constructor(D) {
    this.D = D; const h = D.eh, p = D.ep; this.p = p; this.edges = [];
    const N = D.meta.nodes, out = this.out = Array.from({ length: N }, () => []), deg = this.deg = new Uint8Array(N), none = this.none = [], m = h.length / 11, np = p.length / 3;
    const C = this.cum = new Float32Array(np), TG = this.tg = new Float32Array(np * 2), SL = this.sl = new Float32Array(np); this.blk = new Map(); [this.ox, this.oz, this.bt] = D.meta.grid; this.byTile = new Map(); this.tiles = new Map();
    for (let i = 0, o = 0; i < m; i++) {
      const H = (k) => h[k * m + i], n = H(2), e = { i, a: H(0), b: H(1), o, n, dir: H(3), lanes: H(4), w: H(5) / 100, lw: H(6) / 100, name: D.meta.names[H(7)], spd: H(8), cls: H(9), link: H(10), sig: none, len: 0, hi: 0, low: false, sl: false, bay: undefined, wide: false };
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, hi = 0, len = 0, pa = 0, pb = 0; C[o] = 0;
      for (let j = 0; j < n; j++) {
        const q = (o + j) * 3, x = p[q], y = p[q + 1], z = p[q + 2]; if (Math.abs(y) > hi) hi = Math.abs(y); if (y < -.06) e.low = true; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z;
        // 꼭짓점 방향: 앞뒤 구간의 가운데
        let a = 0, b = 0, l = 0; if (j < n - 1) { a = p[q + 3] - x; b = p[q + 5] - z; l = Math.hypot(a, b); C[o + j + 1] = len += l; a /= l || 1; b /= l || 1; } const s = a + pa, t = b + pb, r = Math.hypot(s, t) || 1; TG[(o + j) * 2] = s / r; TG[(o + j) * 2 + 1] = t / r; pa = a; pb = b;
      }
      e.len = len; e.hi = hi;
      // 꼭짓점 기울기: 높이를 꺾은선이 아니라 곡선으로 읽어 차가 덜컥거리지 않게 한다
      if (hi > 0) { e.sl = true; for (let j = 0; j < n; j++) { const a = o + Math.max(0, j - 1), b = o + Math.min(n - 1, j + 1), c = o + j, g = (i0, i1) => (p[i1 * 3 + 1] - p[i0 * 3 + 1]) / ((C[i1] - C[i0]) || 1); if (j && j < n - 1) { const l0 = C[c] - C[a], l1 = C[b] - C[c]; SL[c] = (g(a, c) * l1 + g(c, b) * l0) / (l0 + l1 || 1); } else SL[c] = g(a, b); } }
      this.edges.push(e); out[e.a].push([e, 1]); if (!e.dir) out[e.b].push([e, -1]); deg[e.a]++; deg[e.b]++; const g = e.w / 2 + 2;
      for (let a = Math.floor((x0 - g) / 512); a <= Math.floor((x1 + g) / 512); a++) for (let b = Math.floor((z0 - g) / 512); b <= Math.floor((z1 + g) / 512); b++) { const k = a * 4096 + b; let c = this.blk.get(k); if (!c) this.blk.set(k, c = { a, b, e: [], g: null }); c.e.push(e); }
      const q = (o + (n >> 1)) * 3, k = this.tkey(p[q], p[q + 2]); let c = this.byTile.get(k); if (!c) this.byTile.set(k, c = { e: [], s: [] }); c.e.push(e); o += n;
    }
    for (let i = 0; i < D.by.length; i += 5) (this.edges[D.by[i]].bay ||= []).push({ b: D.by[i + 1], off: D.by[i + 2], lb: D.by[i + 3], lt: D.by[i + 4] });
    for (let i = 0; i < (D.tp?.length || 0); i += 4) (this.edges[D.tp[i]].tp ||= []).push({ b: D.tp[i + 1], w: D.tp[i + 2], l: D.tp[i + 3] });
    for (const e of this.edges) if (e.bay?.length > 1) e.wide = e.len - e.bay.reduce((a, b) => a + b.off + b.lb, 0) < 110;
    // 신호 교차로: 접근로마다 갈 수 있는 방향(1 좌, 2 직, 4 우)과 차로 배정을 읽어 현시를 짠다
    this.signals = [];
    for (let i = 0; i < D.sg.length; i += 4) {
      const s = { id: i / 4, x: D.sg[i], z: D.sg[i + 1], ap: [], xw: [] };
      for (let j = 0; j < D.sg[i + 3]; j++) {
        const q = (D.sg[i + 2] + j) * 8, e = this.edges[D.sa[q]], n = e.lanes + D.sa[q + 6], lanes = []; for (let k = 0; k < n; k++) lanes.push(D.sa[q + 5] >> 3 * k & 7);
        const a = { e, dir: D.sa[q + 1] ? 1 : -1, ph: D.sa[q + 2], off: D.sa[q + 3], mv: D.sa[q + 4], lanes, bay: D.sa[q + 6], k: D.sa[q + 7] % 100 / 100, sp: D.sa[q + 7] >= 100, s }; s.ap.push(a); if (e.sig === none) e.sig = [a]; else e.sig.push(a);
      }
      this.signals.push(s); { const k = this.tkey(s.x, s.z); let c = this.byTile.get(k); if (!c) this.byTile.set(k, c = { e: [], s: [] }); c.s.push(s); }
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
      a.rs = false; // 우회전 전용 차로의 우회전 신호등은 어색하다는 의견으로 두지 않는다
    }
  }
  /** 차로가 줄거나 느는 곳에서 바깥쪽이 좁아진 폭: 일방통행은 오른쪽만, 양방향은 양쪽에 반씩 */
  tapAt(e, s, lat) { if (!e.tp || e.dir && lat < 0) return 0; let v = 0; for (const t of e.tp) v = Math.max(v, t.w * Math.max(0, 1 - (t.b ? e.len - s : s) / t.l)); return e.dir ? v : v / 2; }
  inBay(e, s) { return !!e.bay?.some((q) => (q.b ? e.len - s : s) < q.off + q.lb + q.lt * .4); }
  bayAt(e, s) { if (!e.bay) return 0; if (e.wide) return 1; let v = 0; for (const b of e.bay) { const q = b.b ? e.len - s : s, t = (b.off + b.lb + b.lt - q) / b.lt; v = Math.max(v, t < 0 ? 0 : t > 1 ? 1 : t); } return v * v * (3 - 2 * v); }
  hAt(e, j, t, l) { const p = this.p, q = (e.o + j) * 3 + 1, a = p[q], b = p[q + 3]; if (!e.sl) return a + (b - a) * t; const t2 = t * t, t3 = t2 * t; return a * (2 * t3 - 3 * t2 + 1) + b * (3 * t2 - 2 * t3) + l * (this.sl[e.o + j] * (t3 - 2 * t2 + t) + this.sl[e.o + j + 1] * (t3 - t2)); }
  tkey(x, z) { return Math.floor((x - this.ox) / this.bt) * 1000 + Math.floor((z - this.oz) / this.bt); }
  /** 512 m 묶음 안의 32 m 칸 목록은 처음 쓸 때 만든다 */
  cell(x, z) {
    const i = Math.floor(x / 32), j = Math.floor(z / 32), B = this.blk.get((i >> 4) * 4096 + (j >> 4)); if (!B) return null; if (B.g) return B.g[(i & 15) * 16 + (j & 15)];
    const g = B.g = new Array(256).fill(null), p = this.p, I = B.a * 16, J = B.b * 16;
    for (const e of B.e) for (let k = 0, q = e.o * 3, m = e.w / 2 + 2; k < e.n - 1; k++, q += 3) {
      const x0 = Math.max(0, Math.floor((Math.min(p[q], p[q + 3]) - m) / 32) - I), x1 = Math.min(15, Math.floor((Math.max(p[q], p[q + 3]) + m) / 32) - I), z0 = Math.max(0, Math.floor((Math.min(p[q + 2], p[q + 5]) - m) / 32) - J), z1 = Math.min(15, Math.floor((Math.max(p[q + 2], p[q + 5]) + m) / 32) - J);
      for (let a = x0; a <= x1; a++) for (let b = z0; b <= z1; b++) (g[a * 16 + b] ||= []).push(e, k);
    }
    return g[(i & 15) * 16 + (j & 15)];
  }
  /** 반지름 R 안을 지날 수 있는 도로들 */
  around(x, z, R) { const S = new Set(); for (let a = Math.floor((x - R) / 512); a <= Math.floor((x + R) / 512); a++) for (let b = Math.floor((z - R) / 512); b <= Math.floor((z + R) / 512); b++) { const B = this.blk.get(a * 4096 + b); if (B) for (const e of B.e) S.add(e); } return S; }
  /** (x,z) 주변 도로 후보. cb(edge, 진행거리, 옆거리(+오른쪽), 높이) */
  each(x, z, cb) {
    const c = this.cell(x, z); if (!c) return;
    const p = this.p;
    for (let i = 0; i < c.length; i += 2) {
      const e = c[i], j = c[i + 1], q = (e.o + j) * 3, dx = p[q + 3] - p[q], dz = p[q + 5] - p[q + 2], l2 = dx * dx + dz * dz || 1;
      let t = ((x - p[q]) * dx + (z - p[q + 2]) * dz) / l2; const t0 = t; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - p[q] - dx * t, ez = z - p[q + 2] - dz * t, l = Math.sqrt(l2);
      const d = Math.hypot(ex, ez), side = (-dz * ex + dx * ez) >= 0 ? 1 : -1;
      cb(e, this.cum[e.o + j] + l * t, d * side, this.hAt(e, j, t, l), dx / l, dz / l, (j === 0 && t0 < 0) || (j === e.n - 2 && t0 > 1) ? Math.abs(t0 - t) * l : 0);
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
      if (!pe) return; const e = pe, h = ph, over = Math.abs(pl) - (e.w / 2 + (e.bay ? 1.5 * this.bayAt(e, ps) : 0) - this.tapAt(e, ps, pl) + (Math.abs(h) > .5 ? -.15 : .3)), dh = Math.abs(h - y), rec = { e, h, lat: pl, over, dx: px, dz: pz };
      if (e === pf && over <= .5 && po <= .25 && dh < 1) own = rec;
      if (over <= 0) { if (dh < .75) { if (po > .25 || (e.dir && h > .3 && px * hx + pz * hz < -.6)) { if (!end || dh < Math.abs(end.h - y)) end = rec; } else { const w = Math.min(1.5, .02 - over) ** 2; hs += h * w; ws += w; if (dh < bd) { bd = dh; best = rec; } } } else if (h > y && h < y + 2.4) wall = true; }
      if (dh < 1.4 && over < nd) { nd = over; near = rec; }
    };
    this.each(x, z, (e, s, lat, h, dx, dz, ov) => { if (e !== pe) { flush(); pe = null; } if (!pe || Math.abs(lat) < Math.abs(pl)) { pe = e; pl = lat; ps = s; ph = h; px = dx; pz = dz; po = ov; } });
    flush();
    if (own && pf.hi > .06 && (own.over <= 0 || best)) return { ok: true, h: own.h, road: own };
    if (best) { if (best.e.hi > .06 || y > .4) return { ok: true, h: hs / ws, road: best }; const k = best.over < -.3 ? 0 : this.raised(x, z); return { ok: true, h: k * .14, road: best, raised: k > .02 && k < .98 }; }
    if (end) return { ok: true, h: end.h, road: end };
    if (y > .8 || y < -.7) return { ok: false, rail: near, h: y };
    if (wall) return { ok: false, rail: null, h: y };
    return this.blocked(x, z) ? { ok: false, rail: null, h: 0 } : this.flat(x, z);
  }
  flat(x, z) { const k = this.raised(x, z); return { ok: true, h: k * .14, road: null, raised: k > .02 && k < .98, pave: k > .5 }; }
  /** 보도·중앙분리대처럼 턱이 있는 곳: 0~1 (1 m 격자를 부드럽게 읽는다) */
  raised(x, z) {
    x -= this.ox + .5; z -= this.oz + .5; const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, B = this.bt;
    const b = (i, j) => { const a = Math.floor(i / B), c = Math.floor(j / B), t = this.tile(a * 1000 + c)?.rz; if (!t) return 0; i -= a * B; j -= c * B; return t[j * 188 + (i >> 3)] >> (7 - (i & 7)) & 1; };
    const k = ((b(i, j) * (1 - u) + b(i + 1, j) * u) * (1 - v) + (b(i, j + 1) * (1 - u) + b(i + 1, j + 1) * u) * v - .5) / .4; return k <= 0 ? 0 : k >= 1 ? 1 : k;
  }
  tile(k) { if (k !== this.lk || !this.lt) { this.lk = k; this.lt = this.tiles.get(k); } return this.lt; }
  /** 건물·물·산·시 경계 밖. 아직 안 불러온 칸은 막지 않는다 */
  blocked(x, z) {
    const t = this.tile(this.tkey(x, z)); if (!t) return !(this.D.meta.tiles[Math.floor((x - this.ox) / this.bt) + '_' + Math.floor((z - this.oz) / this.bt)]);
    const i = Math.floor(((x - this.ox) % this.bt) / 4), j = Math.floor(((z - this.oz) % this.bt) / 4), k = j * 375 + i; return (t.mask[k >> 3] >> (7 - (k & 7)) & 1) === 1;
  }
  at(e, s, o) {
    const p = this.p, c = this.cum, O = e.o; s = s < 0 ? 0 : s > e.len ? e.len : s;
    let lo = 0, hi = e.n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (c[O + m] <= s) lo = m; else hi = m; }
    const q = (e.o + lo) * 3, l = c[O + lo + 1] - c[O + lo] || 1, t = (s - c[O + lo]) / l;
    o.x = p[q] + (p[q + 3] - p[q]) * t; o.y = this.hAt(e, lo, t, l); o.z = p[q + 2] + (p[q + 5] - p[q + 2]) * t;
    const T = this.tg, i = (O + lo) * 2, a = T[i] + (T[i + 2] - T[i]) * t, b = T[i + 1] + (T[i + 3] - T[i + 1]) * t, m = Math.sqrt(a * a + b * b) || 1; o.dx = a / m; o.dz = b / m; return o; // 꼭짓점에서도 방향이 끊기지 않게 이어 읽는다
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
