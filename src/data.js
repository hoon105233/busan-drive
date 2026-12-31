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
      // 꼭짓점 기울기: 높이를 꺾은선이 아니라 곡선으로 읽어 차가 덜컥거리지 않게 한다
      if (e.hi > 0) { e.sl = new Float32Array(e.n); for (let j = 0; j < e.n; j++) { const a = Math.max(0, j - 1), b = Math.min(e.n - 1, j + 1), g = (i0, i1) => (p[(e.o + i1) * 3 + 1] - p[(e.o + i0) * 3 + 1]) / ((e.cum[i1] - e.cum[i0]) || 1); if (j && j < e.n - 1) { const l0 = e.cum[j] - e.cum[a], l1 = e.cum[b] - e.cum[j]; e.sl[j] = (g(a, j) * l1 + g(j, b) * l0) / (l0 + l1 || 1); } else e.sl[j] = g(a, b); } }
      this.edges.push(e); out[e.a].push([e, 1]); if (!e.dir) out[e.b].push([e, -1]);
    }
    const [mx, mz, ms, mw, mh] = D.meta.mask; Object.assign(this, { mx, mz, ms, mw, mh });
    // 신호등
    this.signals = [];
    for (let i = 0; i < D.sg.length; i += 4) {
      const s = { id: i / 4, x: D.sg[i], z: D.sg[i + 1], ap: [] };
      for (let j = 0; j < D.sg[i + 3]; j++) {
        const q = (D.sg[i + 2] + j) * 4; const e = this.edges[D.sa[q]];
        const a = { e, dir: D.sa[q + 1] ? 1 : -1, ph: D.sa[q + 2], off: D.sa[q + 3], s };
        s.ap.push(a); e.sig.push(a);
      }
      this.signals.push(s);
    }
  }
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
  surface(x, z, y, hx = 0, hz = 0) {
    let best = null, bd = 1e9, near = null, nd = 1e9, wall = false, hs = 0, ws = 0, end = null, pe = null, pl = 0, ps = 0, ph = 0, px = 0, pz = 0, po = 0;
    // 한 도로에서는 가장 가까운 구간 하나만 본다. 옆 구간 끝점의 높이가 섞이면 차가 덜컥거린다
    const flush = () => {
      if (!pe) return; const e = pe, h = ph, over = Math.abs(pl) - (e.w / 2 + (h > .5 ? -.15 : .3)), dh = Math.abs(h - y), rec = { e, h, lat: pl, over, dx: px, dz: pz };
      if (over <= 0) { if (dh < .75) { if (po > .25 || (e.dir && h > .3 && px * hx + pz * hz < -.6)) { if (!end || dh < Math.abs(end.h - y)) end = rec; } else { const w = Math.min(1.5, .02 - over) ** 2; hs += h * w; ws += w; if (dh < bd) { bd = dh; best = rec; } } } else if (h > y && h < y + 2.4) wall = true; }
      if (dh < 1.4 && over < nd) { nd = over; near = rec; }
    };
    this.each(x, z, (e, s, lat, h, dx, dz, ov) => { if (e !== pe) { flush(); pe = null; } if (!pe || Math.abs(lat) < Math.abs(pl)) { pe = e; pl = lat; ph = h; px = dx; pz = dz; po = ov; } });
    flush();
    if (best) return { ok: true, h: hs / ws, road: best };
    if (end) return { ok: true, h: end.h, road: end };
    if (y > .8) return { ok: false, rail: near, h: y };
    if (wall) return { ok: false, rail: null, h: y };
    return this.blocked(x, z) ? { ok: false, rail: null, h: 0 } : { ok: true, h: 0, road: null };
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
    o.dx = (p[q + 3] - p[q]) / l; o.dz = (p[q + 5] - p[q + 2]) / l; return o;
  }
  /** 차로 중심의 옆거리(진행 방향 기준 오른쪽 +) */
  laneOff(e, k) { return e.dir ? -e.w / 2 + .4 + (k + .5) * e.lw : (e.lanes > 1 || e.cls < 3 ? .2 + (k + .5) * e.lw : e.w / 4); }
}

const G = 17, Y = 3, AR = 2, CY = 2 * (G + Y + AR);
/** 신호 상태: 0 빨강, 1 노랑, 2 초록 */
export function sigState(a, t) {
  let u = (t + a.s.id * 7.3 + (a.ph ? CY / 2 : 0)) % CY;
  return u < G ? 2 : u < G + Y ? 1 : 0;
}
