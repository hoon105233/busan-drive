import * as THREE from 'three';
import { Boxes, objMat, glowMat, mat, shadowMat, U } from './world.js';
import { carBody } from './car.js';

/* 운전면허 기능시험장과 주차장. 치수는 도로교통법 시행규칙 별표 23을 따른다 (m)
   x 동쪽, z 남쪽. 도로 중심선: 세로 x = -75, 0, 75 / 가로 z = -32, 0, 32 */
export const CX = [-75, 0, 75], CZ = [-32, 0, 32], HW = 3.85, LANE = 1.75, FR = 6, EDGE = .35, TR = FR + EDGE + LANE; // 차로 폭 3.5 m (별표 23: 3~3.5 m)
export const START = -58, FINISH = 50, STOP = 12.6, ACC = [-62, -22];
export const BX = -38; // 직각주차 통로 중심
// 법정 크기(통로 3.5 m, 차고 3.0 m)는 화면으로 보기에 좁아서 통로 4.2 m, 차고 3.7 m로 넓혔다
export const BAY = { x0: BX - 2.1, x1: BX + 2.1, gx: BX + 7.1, g0: -12.35, g1: -8.65, top: -17.15, line: BX + 6.1 };
export const LOT = { x0: 104, x1: 166, z0: -14, z1: 23 };
const mix = (a, b, t) => a + (b - a) * t, C = (h) => new THREE.Color(h);

/** 경사로: 높이 1 m, 오르막 11.5%, 꼭대기 4 m, 내리막 8% */
export const HILL = (() => {
  const x0 = -46, seg = [[1.7, 0, .115], [7, .115, .115], [1.7, .115, 0], [4, 0, 0], [1.2, 0, -.08], [11.3, -.08, -.08], [1.2, -.08, 0]], P = [[x0, 0]]; let x = x0, h = 0;
  const mk = []; for (const [l, a, b] of seg) { mk.push(x); for (let i = 1; i <= 8; i++) { const t0 = (i - 1) / 8, t1 = i / 8; h += l / 8 * mix(a, b, (t0 + t1) / 2); P.push([x + l * t1, Math.abs(h) < .004 ? 0 : h]); } x += l; }
  return { x0, x1: x, P, crest: mk[2], top: mk[3], down: mk[4], z0: 32 - HW, z1: 32 + HW };
})();
export function hillH(x) { const P = HILL.P; if (x <= HILL.x0 || x >= HILL.x1) return 0; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (x - a) / (c - a); } return 0; }
const H = (x, z) => z > HILL.z0 - .5 && z < HILL.z1 + .5 ? hillH(x) : 0;

/** 모서리를 둥글린 다각형. V: [x, z, 반지름] */
export function fillet(V) {
  const o = [], n = V.length;
  for (let i = 0; i < n; i++) {
    const [x, z, r] = V[i], [ax, az] = V[(i + n - 1) % n], [bx, bz] = V[(i + 1) % n]; if (!r) { o.push([x, z]); continue; }
    const la = Math.hypot(ax - x, az - z), lb = Math.hypot(bx - x, bz - z), ux = (ax - x) / la, uz = (az - z) / la, wx = (bx - x) / lb, wz = (bz - z) / lb, cx = x + (ux + wx) * r, cz = z + (uz + wz) * r, m = Math.max(4, Math.round(r * 1.6));
    let a0 = Math.atan2(-wz, -wx), a1 = Math.atan2(-uz, -ux), d = Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)); for (let k = 0; k <= m; k++) { const a = a0 + d * k / m; o.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); }
  }
  return o;
}
const rr = (x0, z0, x1, z1, r) => fillet([[x0, z0, r], [x1, z0, r], [x1, z1, r], [x0, z1, r]]);
/** 부호 있는 거리: 안쪽이 음수 */
export function sd(P, x, z) {
  let d = 1e9, s = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [ax, az] = P[i], [bx, bz] = P[j], ex = bx - ax, ez = bz - az, wx = x - ax, wz = z - az, t = Math.max(0, Math.min(1, (wx * ex + wz * ez) / (ex * ex + ez * ez || 1))), qx = wx - ex * t, qz = wz - ez * t; d = Math.min(d, qx * qx + qz * qz); if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) s = !s; }
  return (s ? -1 : 1) * Math.sqrt(d);
}
export const ISL = []; // 섬(도로로 둘러싸인 잔디). full: 주차 코스를 파내기 전 모양
for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
  const x0 = CX[i] + HW, x1 = CX[i + 1] - HW, z0 = CZ[j] + HW, z1 = CZ[j + 1] - HW, full = rr(x0, z0, x1, z1, FR), b = BAY, g = .55;
  const poly = i || j ? full : fillet([[x0, z0, FR], [x1, z0, FR], [x1, z1, FR], [b.x1 + 1.2, z1, .6], [b.x1 + 1.2, b.g1 + g, .3], [b.gx + g, b.g1 + g, .3], [b.gx + g, b.g0 - g, .3], [b.x1 + g, b.g0 - g, .3], [b.x1 + g, b.top - g, .3], [b.x0 - g, b.top - g, .3], [b.x0 - g, z1 - 2, 0], [b.x0 - 1.2, z1, 0], [x0, z1, FR]]);
  ISL.push({ full, poly });
}
export const OUT = rr(CX[0] - HW, CZ[0] - HW, CX[2] + HW, CZ[2] + HW, FR + 2 * HW);
const LOTP = rr(LOT.x0, LOT.z0, LOT.x1, LOT.z1, 1);
/** 직각주차 검지선 안쪽 (입구는 도로 쪽으로 열어 둔다) */
export const BAYP = (() => { const b = BAY, z = -HW + EDGE; return fillet([[b.x0, b.top, 0], [b.x1, b.top, 0], [b.x1, b.g0, 1], [b.gx, b.g0, 0], [b.gx, b.g1, 0], [b.x1, b.g1, 1], [b.x1, z, 0], [b.x1, 0, 0], [b.x0, 0, 0], [b.x0, z, 0]]); })();

/** 중앙선 조각들 */
export const MID = (() => {
  const L = [], g = FR + HW + .2;
  for (const z of CZ) for (let i = 0; i < 2; i++) { const cross = z === 0; L.push([CX[i] + (i && cross ? STOP : g), z, CX[i + 1] - (!i && cross ? STOP : g), z]); }
  for (const x of CX) for (let j = 0; j < 2; j++) { const c = x === 0; L.push([x, CZ[j] + (j && c ? STOP : g), x, CZ[j + 1] - (!j && c ? STOP : g)]); }
  const R = FR + HW; for (const [i, j] of [[0, 0], [2, 0], [0, 2], [2, 2]]) { const sx = i ? -1 : 1, sz = j ? -1 : 1, cx = CX[i] + sx * R, cz = CZ[j] + sz * R; let p = null; for (let k = 0; k <= 8; k++) { const a = Math.PI / 2 * k / 8, q = [cx - sx * Math.cos(a) * R, cz - sz * Math.sin(a) * R]; if (p) L.push([...p, ...q]); p = q; } }
  return L;
})();

/** 시험 경로: 꼭짓점을 둥글려 0.5 m 간격으로 */
export const ROUTE = (() => {
  const E = LANE, V = [[-62, 32 + E], [E, 32 + E], [E, -E], [-75 + E, -E], [-75 + E, -32 + E], [-E, -32 + E], [-E, 32 + E], [66, 32 + E]], raw = [[...V[0], 0]], turns = [];
  for (let i = 1; i < V.length - 1; i++) { const [x, z] = V[i], [ax, az] = V[i - 1], [bx, bz] = V[i + 1], la = Math.hypot(ax - x, az - z), lb = Math.hypot(bx - x, bz - z), ux = (ax - x) / la, uz = (az - z) / la, wx = (bx - x) / lb, wz = (bz - z) / lb, cx = x + (ux + wx) * TR, cz = z + (uz + wz) * TR, a0 = Math.atan2(-wz, -wx), d = Math.atan2(Math.sin(Math.atan2(-uz, -ux) - a0), Math.cos(Math.atan2(-uz, -ux) - a0)); for (let k = 0; k <= 26; k++) { const a = a0 + d * k / 26; raw.push([cx + Math.cos(a) * TR, cz + Math.sin(a) * TR, k ? i - .5 : i]); } }
  raw.push([...V.at(-1), V.length - 1]);
  const P = []; let s = 0, nx = 0; for (let i = 1; i < raw.length; i++) { const [a, b] = raw[i - 1], [c, d, k] = raw[i], l = Math.hypot(c - a, d - b); while (nx <= s + l) { const t = (nx - s) / l; P.push([mix(a, c, t), mix(b, d, t), k % 1 ? k : k - 1]); nx += .5; } s += l; }
  // P[i][2]: 정수면 그 번호의 곧은 구간, .5가 붙으면 다음 구간으로 도는 중
  return { P, len: s, leg: (k) => P.findIndex((p) => p[2] === k), turn: (k) => P.findIndex((p) => p[2] === k - .5) };
})();

export const SIG = { cy: 45, on: 12, ye: 3 }; // 남쪽에서 오는 차 → 북쪽에서 오는 차 → 동서 순서
export function sigAt(t, ap) { const u = ((t % SIG.cy) + SIG.cy) % SIG.cy, k = Math.floor(u / 15), e = u % 15; return k !== ap ? 0 : e < SIG.on ? 2 : 1; }

/** 차가 달리는 바닥 (Roads와 같은 이름의 함수) */
export class CourseRoads {
  constructor() { this.obs = []; }
  curb(x, z) { // 연석까지 거리: 음수면 연석을 넘었다
    if (x > LOT.x0 - 12) return -sd(LOTP, x, z);
    let d = -sd(OUT, x, z); for (const q of ISL) d = Math.min(d, sd(q.poly, x, z)); return d;
  }
  surface(x, z) {
    if (x < -110 || x > 200 || z < -75 || z > 75) return { ok: false, rail: null, h: 0 };
    if (x > HILL.x0 && x < HILL.x1 && (Math.abs(z - HILL.z0 + .1) < .22 || Math.abs(z - HILL.z1 - .1) < .22)) return { ok: false, rail: null, h: 0 };
    const c = this.curb(x, z); if (c > .1) return { ok: true, h: H(x, z), road: { e: { hi: 0 } } };
    const k = Math.min(1, (.1 - c) / .1); return { ok: true, h: k * .1, road: null, raised: k < 1, pave: false };
  }
  nearest() { return null; } each() { }
}

const MAPC = ['#0a0f2a', '#46528f', '#17204d'];
/** 코스 지도: MiniMap과 같은 draw */
export class CourseMap {
  constructor(c) {
    this.c = c; const m = this.m = document.createElement('canvas'), k = this.k = 4; this.o = [-100, -50]; m.width = 275 * k; m.height = 100 * k; const g = m.getContext('2d'); g.fillStyle = MAPC[0]; g.fillRect(0, 0, m.width, m.height);
    const path = (P) => { g.beginPath(); P.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo']((x + 100) * k, (z + 50) * k)); g.closePath(); }; g.fillStyle = MAPC[1]; path(OUT); g.fill(); path(LOTP); g.fill(); g.fillStyle = MAPC[2]; for (const i of ISL) { path(i.poly); g.fill(); }
    g.strokeStyle = '#ffb45c'; g.lineWidth = 5; g.lineJoin = 'round'; g.setLineDash([9, 7]); g.beginPath(); ROUTE.P.forEach(([x, z], i) => g[i ? 'lineTo' : 'moveTo']((x + 100) * k, (z + 50) * k)); g.stroke();
  }
  draw(x, z, th) { const g = this.c.getContext('2d'), S = 340; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = MAPC[0]; g.fillRect(0, 0, S, S); g.translate(S / 2, S * .62); g.rotate(-th); g.scale(1.35, 1.35); g.drawImage(this.m, -(x - this.o[0]) * this.k, -(z - this.o[1]) * this.k); g.setTransform(1, 0, 0, 1, S / 2, S * .62); g.fillStyle = '#ff7a1a'; g.strokeStyle = '#0a0f2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -17); g.lineTo(12, 13); g.lineTo(0, 6); g.lineTo(-12, 13); g.closePath(); g.stroke(); g.fill(); }
}

/* ---------- 그림 ---------- */
const GV = `attribute vec3 color; varying vec3 vC,vW; void main(){ vC=color; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;
const GF = `varying vec3 vC,vW; void main(){ float d=distance(vW,cameraPosition), g=fract(sin(dot(floor(vW.xz*3.),vec2(12.98,78.23)))*43758.5), g2=fract(sin(dot(floor(vW.xz*.6),vec2(12.98,78.23)))*43758.5);
 vec3 c=vC*(1.-.08*g*(1.-smoothstep(12.,50.,d))-.05*g2*(1.-smoothstep(60.,160.,d))); vec3 o=lit(c,vec3(0.,1.,0.))+c*uNight*vec3(.42,.36,.26)+c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75); gl_FragColor=vec4(fogit(o,vW),1.); }`;
const YEL = '#f2b632', WHT = '#eef0ee', ASP = '#4a4c50';

class Paint {
  constructor() { this.p = []; this.c = []; }
  tri(a, b, c, col) { for (const [x, z] of [a, b, c]) { this.p.push(x, H(x, z), z); this.c.push(col.r, col.g, col.b); } }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  rect(x0, z0, x1, z1, col) { col = C(col); const hill = x1 > HILL.x0 && x0 < HILL.x1 && z1 > HILL.z0 && z0 < HILL.z1, n = hill ? Math.max(1, Math.ceil((x1 - x0) / .4)) : 1; for (let i = 0; i < n; i++) { const a = mix(x0, x1, i / n), b = mix(x0, x1, (i + 1) / n); this.quad([a, z0], [b, z0], [b, z1], [a, z1], col); } return this; }
  /** 꺾은선을 따라 off0~off1 사이를 칠한다 */
  line(P, off0, off1, col, closed = false) {
    col = C(col); const n = P.length, nor = P.map((p, i) => { const a = P[closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = P[closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; let x = b[0] - a[0], z = b[1] - a[1]; const l = Math.hypot(x, z) || 1; return [-z / l, x / l]; });
    for (let i = 0; i < (closed ? n : n - 1); i++) { const j = (i + 1) % n, A = P[i], B = P[j], L = Math.hypot(B[0] - A[0], B[1] - A[1]), m = Math.max(1, A[1] > HILL.z0 && A[1] < HILL.z1 + 1 ? Math.ceil(L / .4) : 1); for (let k = 0; k < m; k++) { const f = (t, o) => [mix(A[0] + nor[i][0] * o, B[0] + nor[j][0] * o, t), mix(A[1] + nor[i][1] * o, B[1] + nor[j][1] * o, t)]; this.quad(f(k / m, off0), f((k + 1) / m, off0), f((k + 1) / m, off1), f(k / m, off1), col); } }
    return this;
  }
  mesh(m, ro) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); const q = new THREE.Mesh(g, m); q.renderOrder = ro; q.frustumCulled = false; return q; }
}
/** 글자와 표지판을 한 장의 그림에 모은다 */
class Atlas {
  constructor() { this.c = document.createElement('canvas'); this.c.width = this.c.height = 1024; this.g = this.c.getContext('2d'); this.x = this.y = this.h = 0; this.p = { g: [], v: [] }; }
  cell(w, h, f) { if (this.x + w > 1024) { this.x = 0; this.y += this.h + 2; this.h = 0; } const g = this.g; g.save(); g.translate(this.x, this.y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.textAlign = 'center'; g.textBaseline = 'middle'; f(g, w, h); g.restore(); const r = [this.x / 1024, 1 - (this.y + h) / 1024, (this.x + w) / 1024, 1 - this.y / 1024]; this.x += w + 2; this.h = Math.max(this.h, h); return r; }
  /** m: 가운데 원점, 위가 +y인 1x1 판을 놓을 행렬 */
  put(k, r, m) { const v = new THREE.Vector3(); for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { v.set(x - .5, y - .5, 0).applyMatrix4(m); this.p[k].push(v.x, v.y, v.z, mix(r[0], r[2], x), mix(r[1], r[3], y)); } }
  /** 바닥 글자: 차가 보는 방향 th 기준으로 바로 읽힌다 */
  floor(r, x, z, w, l, th) { this.put('g', r, new THREE.Matrix4().makeTranslation(x, H(x, z) + .012, z).multiply(new THREE.Matrix4().makeRotationY(-th)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)).scale(new THREE.Vector3(w, l, 1))); }
  /** 세운 판: th 방향으로 달리는 차에서 보인다 */
  sign(r, x, y, z, w, h, th) { this.put('v', r, new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(-th)).scale(new THREE.Vector3(w, h, 1))); }
  build(scene) {
    const tx = new THREE.CanvasTexture(this.c); tx.anisotropy = 4; for (const k of ['g', 'v']) {
      const b = new THREE.InterleavedBuffer(new Float32Array(this.p[k]), 5), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('uv', new THREE.InterleavedBufferAttribute(b, 2, 3));
      const m = new THREE.Mesh(g, mat(`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec4 t=texture2D(uT,vU); if(t.a<.02||!gl_FrontFacing) discard; vec3 c=t.rgb/max(t.a,.001); vec3 o=lit(c,vec3(0.,1.,0.))*${k === 'v' ? '.95' : '1.'}+c*uNight*.35+c*beam(vW)*uNight*.6; gl_FragColor=vec4(fogit(o,vW),t.a); }`, { uniforms: { uT: { value: tx } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, ...(k === 'g' ? { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 } : {}) }));
      m.frustumCulled = false; m.renderOrder = k === 'g' ? -6 : 3; scene.add(m);
    }
  }
}
const slab = (shape, h, m) => { const g = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: 1 }); g.rotateX(Math.PI / 2); g.translate(0, h, 0); return g; };
const shp = (P) => new THREE.Shape(P.map(([x, z]) => new THREE.Vector2(x, z)));

export class Course {
  constructor(world) {
    const S = this.scene = new THREE.Scene(); S.matrixWorldAutoUpdate = true; this.roads = new CourseRoads(); let seed = 7; const rnd = this.rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    world.traverse((o) => { if (!this.sky && o.isMesh && o.renderOrder === 6 && o.geometry.type === 'SphereGeometry') { this.sky = new THREE.Mesh(o.geometry, o.material); this.sky.renderOrder = 6; this.sky.frustumCulled = false; S.add(this.sky); } });
    // 바닥: 아스팔트 판 + 잔디 섬(연석 높이 10 cm)
    const gm = mat(GV, GF, { side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 16 }), pm = mat(GV, GF, { side: THREE.DoubleSide, depthWrite: false }), base = new Paint();
    base.rect(-100, -60, HILL.x0, 60, ASP).rect(HILL.x0, -60, HILL.x1, HILL.z0, ASP).rect(HILL.x0, HILL.z0, HILL.x1, HILL.z1, ASP).rect(HILL.x0, HILL.z1, HILL.x1, 60, ASP).rect(HILL.x1, -60, 180, 60, ASP); S.add(base.mesh(gm, -8));
    const grass = new Boxes(), I = new THREE.Matrix4(), out = shp([[-900, -900], [900, -900], [900, 900], [-900, 900]]); out.holes.push(new THREE.Path(OUT.map(([x, z]) => new THREE.Vector2(x, z))), new THREE.Path(LOTP.map(([x, z]) => new THREE.Vector2(x, z))));
    grass.add(slab(out, .1), I, '#7f9f63'); for (const i of ISL) grass.add(slab(shp(i.poly), .1), I, '#7ba561'); const gg = new THREE.Mesh(grass.geo(), mat(GV, GF, { side: THREE.DoubleSide })); gg.frustumCulled = false; gg.renderOrder = -7; S.add(gg);
    // 연석
    const cb = new Boxes(), curb = (P, s) => { for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length], l = Math.hypot(c - a, d - b); if (l < .01) continue; const nx = -(d - b) / l * s, nz = (c - a) / l * s; cb.box((a + c) / 2 + nx * .075, .06, (b + d) / 2 + nz * .075, l + .04, .13, .15, '#c9c7c0', -Math.atan2(d - b, c - a)); } };
    const inw = (P) => { let a = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; a += x * v - u * z; }); return a > 0 ? 1 : -1; }; for (const i of ISL) curb(i.poly, inw(i.poly)); curb(OUT, -inw(OUT)); curb(LOTP, -inw(LOTP));
    this.lines(S, pm); this.props(S, cb, rnd); this.signals(S);
    this.lotG = new THREE.Group(); S.add(this.lotG); this.pm = pm; this.carG = carBody('#ffffff');
    this.cars = []; this.tcar = { x: 20, z: -32 + LANE, th: Math.PI / 2, s: 0, v: 0 }; this.tpath = this.loop();
    S.updateMatrixWorld(true);
  }
  lines(S, pm) {
    const p = new Paint(), e0 = EDGE - .06, e1 = EDGE + .06, b = BAY;
    const off = (P, d) => { const s = (() => { let a = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; a += x * v - u * z; }); return a > 0 ? -1 : 1; })(); return [s * d - .06, s * d + .06]; };
    ISL.forEach((i, k) => { const [a, c] = off(i.full, EDGE); if (k) p.line(i.full, a, c, WHT, true); else { // 주차 코스 입구만 비운다
      const F = i.full, q = F.findIndex(([x, z], n) => z > -5 && F[(n + 1) % F.length][1] > -5 && Math.abs(x - F[(n + 1) % F.length][0]) > 20), A = F[q], B = F[(q + 1) % F.length], r = [...F.slice(q + 1), ...F.slice(0, q + 1)], d = Math.sign(B[0] - A[0]); p.line([[BX + d * 2.75, A[1]], ...r, [BX - d * 2.75, A[1]]], a, c, WHT); } });
    { const [a, c] = off(OUT, -EDGE); p.line(OUT, a, c, WHT, true); }
    for (const [a, z, c, d] of MID) p.line([[a, z], [c, d]], -.065, .065, YEL);
    // 직각주차: 황색 실선과 확인선
    const O = BAYP.slice(0, -4), n = O.length; let i0 = 0; p.line([[b.x0, -HW + EDGE], ...O.slice(i0), [b.x1, -HW + EDGE]], -.07, .07, YEL); p.rect(b.line - .075, b.g0 + .15, b.line + .075, b.g1 - .15, WHT);
    // 출발선, 종료선, 경사 구획선, 가속 구간
    const R0 = 32 + .07, R1 = 32 + HW - EDGE - .06; p.rect(START - .25, R0, START + .25, R1, WHT).rect(FINISH - .25, R0, FINISH + .25, R1, WHT).rect(HILL.x0 + .85, R0, HILL.x0 + 1.15, R1, WHT).rect(HILL.crest - 1.15, R0, HILL.crest - .85, R1, WHT);
    for (const x of ACC) p.rect(x - .15, -32 + .07, x + .15, -32 + HW - EDGE - .06, YEL);
    // 십자 교차로: 정지선과 횡단보도
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a)), q = (u0, v0, u1, v1) => { const f = (u, v) => [u * c - v * s, u * s + v * c], A = f(u0, v0), B = f(u1, v1); p.rect(Math.min(A[0], B[0]), Math.min(A[1], B[1]), Math.max(A[0], B[0]), Math.max(A[1], B[1]), WHT); }; q(STOP, -HW + EDGE + .06, STOP + .3, -.07); for (let v = -3.4; v < 3.2; v += .95) q(8.6, v + .1, 10.6, v + .55); }
    // 마트 진입 안내선
    p.rect(LOT.x0 + 4, -.05, LOT.x1 - 4, .05, '#8a8d92'); S.add(p.mesh(pm, -5));
  }
  props(S, cb, rnd) {
    const A = this.at = new Atlas(), gl = new Boxes(), o = cb, F = 'DoHyeonS, sans-serif', E = Math.PI / 2, N = 0, Wt = -E, So = Math.PI;
    const txt = (t, w = 256, h = 128, col = '#fff', bg = null, px = 100) => A.cell(w, h, (g) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.fillStyle = col; g.font = `400 ${px}px ${F}`; g.fillText(t, w / 2, h / 2 + px * .05); });
    const disc = (f) => A.cell(124, 124, (g) => { g.translate(62, 62); f(g); }), circ = (g, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); }, num = (g, t, c, px = 62) => { g.fillStyle = c; g.font = `700 ${px}px PlexKR, sans-serif`; g.fillText(t, 0, 4); };
    const T = { start: txt('출발'), end: txt('종료'), stop: txt('정지'), accT: txt('가속'),
      s20: disc((g) => { circ(g, 60, '#d92b20'); circ(g, 47, '#fff'); num(g, '20', '#15181c'); }), m20: disc((g) => { circ(g, 60, '#fff'); circ(g, 57, '#1c57b5'); num(g, '20', '#fff', 58); g.fillRect(-32, 32, 64, 6); }),
      slow: disc((g) => { g.fillStyle = '#d92b20'; g.beginPath(); g.moveTo(-60, -50); g.lineTo(60, -50); g.lineTo(0, 56); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-42, -40); g.lineTo(42, -40); g.lineTo(0, 34); g.fill(); g.fillStyle = '#15181c'; g.font = '700 25px PlexKR, sans-serif'; g.fillText('천천히', 0, -22); }),
      up: disc((g) => { g.fillStyle = '#d92b20'; g.beginPath(); g.moveTo(-60, 52); g.lineTo(60, 52); g.lineTo(0, -56); g.fill(); g.fillStyle = '#f7d038'; g.beginPath(); g.moveTo(-43, 42); g.lineTo(43, 42); g.lineTo(0, -34); g.fill(); g.fillStyle = '#15181c'; g.beginPath(); g.moveTo(-28, 36); g.lineTo(28, 36); g.lineTo(28, 12); g.fill(); }),
      park: disc((g) => { g.fillStyle = '#1c57b5'; g.fillRect(-58, -58, 116, 116); num(g, 'P', '#fff', 92); }), arr: ['l', 'r', 's'].reduce((q, k) => (q[k] = A.cell(100, 200, (g) => { g.translate(50, 100); if (k === 'r') g.scale(-1, 1); g.fillStyle = g.strokeStyle = '#fff'; g.lineWidth = 15; g.beginPath(); if (k === 's') { g.moveTo(0, 95); g.lineTo(0, -40); g.stroke(); g.beginPath(); g.moveTo(-27, -30); g.lineTo(27, -30); g.lineTo(0, -96); g.fill(); } else { g.moveTo(14, 95); g.lineTo(14, -25); g.lineTo(-14, -25); g.stroke(); g.beginPath(); g.moveTo(-10, -62); g.lineTo(-10, 12); g.lineTo(-48, -25); g.fill(); } }), q), {}) };
    A.floor(T.start, START + 2.2, 32 + LANE, 2.2, 1.9, E); A.floor(T.end, FINISH - 2.6, 32 + LANE, 2.2, 1.9, E); A.floor(T.stop, HILL.x0 + 3.6, 32 + LANE, 2, 1.8, E); A.floor(T.accT, ACC[0] + 5, -32 + LANE, 2.2, 2.2, E); A.floor(T.s20, FINISH - 24, 32 + LANE, 1.5, 2.6, E);
    A.floor(T.arr.l, LANE, 16.8, 1.1, 3.4, N); A.floor(T.arr.s, -LANE, -16.8, 1.1, 3.4, So); A.floor(T.arr.s, 17, LANE * -1, 1.1, 3.4, Wt); A.floor(T.arr.r, 22, LANE * -1, 1.1, 3.4, Wt); A.floor(T.arr.s, -17, LANE, 1.1, 3.4, E); A.floor(T.arr.r, BX + 7, -LANE, 1.1, 3.4, Wt);
    const pole = (x, z, h) => o.box(x, h / 2 + .05, z, .07, h, .07, '#8d9297'), sg = (r, x, z, th, h = 2.1, s = .62) => { pole(x, z, h + .25); A.sign(r, x - Math.sin(th) * .06, h, z + Math.cos(th) * .06, s, s, th); };
    const rs = HW + .7; sg(T.s20, START - 5, 32 + rs, E); sg(T.up, HILL.x0 - 3, 32 + rs, E); sg(T.park, BX + 4.4, -rs, Wt); sg(T.m20, ACC[0] - 1.5, -32 + rs, E); sg(T.s20, ACC[1] - 8, -32 + rs, E); sg(T.slow, FINISH - 7, 32 + rs, E);
    // 과제 이름판: 도로 위를 가로지르는 노란 틀
    const gate = (t, x, z, th) => { const r = txt(t, 360, 74, '#15181c', '#f7c62f', 52), c = Math.round(Math.abs(Math.cos(th))), s = Math.round(Math.abs(Math.sin(th))), w = HW + .5; for (const k of [-1, 1]) o.box(x + c * k * w, 2.25, z + s * k * w, .14, 4.5, .14, '#8d9297'); o.box(x, 4.42, z, c ? 2 * w : .12, .12, s ? 2 * w : .12, '#8d9297'); const u = 1.7, px = x + Math.cos(th) * u, pz = z + Math.sin(th) * u; o.box(px, 3.98, pz, c ? 3.4 : .07, .7, s ? 3.4 : .07, '#5c6167'); A.sign(r, px - Math.sin(th) * .06, 3.98, pz + Math.cos(th) * .06, 3.4, .7, th); };
    gate('출발 코스', START + .2, 32, E); gate('경사로 코스', HILL.x0 - 4.4, 32, E); gate('신호교차로', 0, 19.6, N); gate('직각주차 코스', BX + 9, 0, Wt); gate('가속 코스', ACC[0] - .6, -32, E); gate('신호교차로', 0, -19.6, So); gate('종료 코스', FINISH, 32, E);
    // 경사로 옆 방호벽
    { const pr = [[HILL.x0, 0], ...HILL.P.map(([x, h]) => [x, h + .5]), [HILL.x1, 0]], g = () => new THREE.ExtrudeGeometry(new THREE.Shape(pr.map(([x, y]) => new THREE.Vector2(x, y))), { depth: .2, bevelEnabled: false }); for (const z of [HILL.z0 - .2, HILL.z1]) { o.add(g(), new THREE.Matrix4().makeTranslation(0, 0, z), '#c5c2ba'); for (let i = 0; i < HILL.P.length - 1; i += 2) { const [a, b] = HILL.P[i], [c, d] = HILL.P[Math.min(i + 2, HILL.P.length - 1)]; if (c - a > .01) o.bar(new THREE.Vector3(a, b + .53, z + .1), new THREE.Vector3(c, d + .53, z + .1), .1, i % 4 ? '#24282e' : '#f2b632'); } } }
    // 신호등 기둥 (교차로 건너편 오른쪽)
    this.heads = []; [[0, -1, N], [0, 1, So], [-1, 0, Wt], [1, 0, E]].forEach(([dx, dz, th], k) => { const rx = Math.round(Math.cos(th)), rz = Math.round(Math.sin(th)), d = 11.4, lx = dx * d + rx * 4.3, lz = dz * d + rz * 4.3; o.box(lx, 2.1, lz, .16, 4.2, .16, '#6f757b'); o.box(lx - rx * 1.4, 3.95, lz - rz * 1.4, Math.abs(rx) * 2.8 + .1, .1, Math.abs(rz) * 2.8 + .1, '#6f757b'); const hx = lx - rx * 2.1, hz = lz - rz * 2.1; o.box(hx, 3.62, hz, Math.abs(rx) * 1.62 + .16, .46, Math.abs(rz) * 1.62 + .16, '#22262b'); this.heads.push({ x: hx - dx * .13, z: hz - dz * .13, rx, rz, th, ap: k < 2 ? k : 2 }); });
    // 본관, 관제탑, 대기 차고
    const wall = '#d9d8d2', win = '#4d6474'; o.box(-42, 5.4, 54, 46, 10.8, 12, wall).box(-42, 11, 54, 47, .5, 13, '#8c9197').box(-42, .9, 47.7, 46.2, 1.8, .4, '#8b7a6a'); for (let f = 0; f < 3; f++) for (let i = 0; i < 14; i++) if (f || Math.abs(i - 6.5) > 1.5) { o.box(-62.8 + i * 3.2, 2.9 + f * 3.2, 47.96, 2.2, 1.5, .1, win); if (rnd() < .55) gl.box(-62.8 + i * 3.2, 2.9 + f * 3.2, 47.9, 2.1, 1.4, .02, '#ffdf9a'); }
    o.box(-42, 3.2, 46.6, 9, .3, 3, '#7b8086').box(-45.8, 1.6, 45.4, .25, 3.2, .25, '#8c9197').box(-38.2, 1.6, 45.4, .25, 3.2, .25, '#8c9197').box(-42, 1.4, 47.8, 6, 2.7, .1, '#2d3a46'); A.sign(txt('광안 운전면허시험장', 620, 90, '#13204d', '#eef0ee', 66), -42, 11.9, 47.6, 13, 1.9, So);
    o.box(12, 3.2, 44, 3.4, 6.4, 3.4, wall).box(12, 7.4, 44, 5.6, 2.2, 5.6, '#3f5361').box(12, 8.7, 44, 6.2, .35, 6.2, '#8c9197').box(12, 6.25, 44, 6, .25, 6, '#8c9197'); gl.box(12, 7.3, 41.16, 5, 1.3, .02, '#ffdf9a');
    o.box(44, 3, 47, 34, .25, 6, '#5d7f9c'); for (let i = 0; i < 6; i++) o.box(28 + i * 6.4, 1.5, 49.6, .16, 3, .16, '#8c9197').box(28 + i * 6.4, 1.5, 44.4, .16, 3, .16, '#8c9197');
    // 마트 (주차 연습장)
    o.box(135, 4.2, -26, 58, 8.4, 18, '#e4e1da').box(135, 7.4, -16.9, 58.2, 1.6, .3, '#2a6d4b').box(135, 1.7, -16.9, 26, 3.2, .1, '#3a4d5a'); gl.box(135, 1.9, -16.82, 25.6, 2.6, .02, '#ffe7b0'); A.sign(txt('광안마트', 300, 90, '#fff', '#2a6d4b', 74), 135, 7.45, -16.68, 5.2, 1.5, N);
    for (const x of [108, 135, 162]) o.box(x, 3, 13, .14, 6, .14, '#6f757b').box(x, 6, 13, 1.6, .1, .3, '#8d9297'), gl.box(x, 5.93, 13, 1.4, .04, .24, '#fff1c8');
    // 가로등
    for (const [x, z] of [[-60, -38.5], [-30, -38.5], [20, -38.5], [55, -38.5], [-81.5, -12], [-81.5, 16], [81.5, -12], [81.5, 16], [-6, 6 + 8], [6, -14], [30, 5], [-55, 5]]) { o.box(x, 3.6, z, .13, 7.2, .13, '#6f757b').box(x, 7.2, z, 1.4, .1, .24, '#8d9297'); gl.box(x, 7.13, z, 1.2, .04, .2, '#fff1c8'); }
    // 나무: 잔디 섬과 둘레
    const tree = (x, z, s) => { o.box(x, s * .7, z, .22 * s, 1.5 * s, .22 * s, '#6b5642'); const g = new THREE.IcosahedronGeometry(1.15 * s, 0), c = ['#4f8447', '#5c9150', '#46793f', '#6a9a52'][rnd() * 4 | 0]; o.add(g, new THREE.Matrix4().makeRotationY(rnd() * 6).setPosition(x, 2.3 * s, z), c); o.add(g, new THREE.Matrix4().makeRotationY(rnd() * 6).scale(new THREE.Vector3(.7, .7, .7)).setPosition(x + .4 * s, 3.2 * s, z), c); };
    for (let i = 0; i < 46; i++) { const x = -110 + i * 6.8 + rnd() * 3; tree(x, -42 - rnd() * 6, .9 + rnd() * .5); if (x < -70 || x > 66 && x < 98) tree(x, 44 + rnd() * 8, .9 + rnd() * .5); } for (let i = 0; i < 16; i++) { tree(-84 - rnd() * 7, -38 + i * 5, .9 + rnd() * .5); tree(87 + rnd() * 9, -38 + i * 5, .9 + rnd() * .5); }
    for (const [x, z] of [[-60, -22], [-52, -14], [-22, -22], [-16, -12], [-50, 14], [-28, 12], [-14, 20], [18, -20], [38, -14], [58, -22], [22, 12], [44, 18], [60, 12]]) tree(x, z, .6 + rnd() * .25);
    for (let i = 0; i < 70; i++) { const a = i / 70 * Math.PI * 2; o.box(40 + Math.cos(a) * 178, 1, Math.sin(a) * 76, .1, 2, .1, '#aab0b5'); }
    // 먼 아파트와 산
    for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2 + rnd() * .08, d = 230 + rnd() * 330, h = 36 + rnd() * 62, x = 20 + Math.cos(a) * d, z = Math.sin(a) * d, w = 24 + rnd() * 22, y = -a + E + (rnd() - .5) * .5; o.box(x, h / 2, z, w, h, 12, ['#d8d6cf', '#cfd3d6', '#e0dbd0', '#c9ccd2'][i % 4], y); for (let f = 4; f < h - 3; f += 3.2) { o.box(x, f, z, w * .92, 1.3, 12.2, '#74889a', y); if (rnd() < .8) for (let k = 0; k < 3; k++) { const u = (rnd() - .5) * w * .8; gl.box(x + Math.cos(y) * u, f, z - Math.sin(y) * u, 2, 1.1, 12.5, '#ffd98c', y); } } o.box(x, h + 1.4, z, w * .3, 2.8, 6, '#aeb1b4', y); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + rnd() * .2, d = 900 + rnd() * 500, r = 260 + rnd() * 240; o.add(new THREE.ConeGeometry(r, 110 + rnd() * 150, 9, 1), new THREE.Matrix4().makeRotationY(rnd() * 3).setPosition(Math.cos(a) * d, 50, Math.sin(a) * d), ['#55784f', '#4d7049', '#5d8056'][i % 3]); }
    const om = new THREE.Mesh(o.geo(), objMat({ side: THREE.DoubleSide })); om.frustumCulled = false; S.add(om); this.shm = new THREE.ShaderMaterial({ uniforms: shadowMat.uniforms, vertexShader: shadowMat.vertexShader.replace('p.y=.02', 'p.y=.115'), fragmentShader: shadowMat.fragmentShader, transparent: true, depthWrite: false, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.EqualStencilFunc, stencilZPass: THREE.IncrementStencilOp, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -6 });
    const sh = this.sh = new THREE.Mesh(om.geometry, this.shm); sh.frustumCulled = false; sh.renderOrder = -4; sh.layers.set(1); S.add(sh); this.glow = new THREE.Mesh(gl.geo(), glowMat()); this.glow.frustumCulled = false; S.add(this.glow); A.build(S);
  }
  signals(S) {
    const disc = new THREE.CircleGeometry(.155, 14), a = new Float32Array([-.13, 0, 0, 0, -.12, 0, 0, .12, 0, 0, -.045, 0, .13, -.045, 0, .13, .045, 0, 0, -.045, 0, .13, .045, 0, 0, .045, 0]), ar = new THREE.BufferGeometry(); ar.setAttribute('position', new THREE.BufferAttribute(a, 3)); ar.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(27), 3));
    for (const g of [disc, ar]) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
    this.lamp = new THREE.InstancedMesh(disc, glowMat({ side: THREE.DoubleSide }), 12); this.arrow = new THREE.InstancedMesh(ar, glowMat({ side: THREE.DoubleSide }), 4); const m = new THREE.Matrix4();
    this.heads.forEach((h, i) => { const at = (k) => m.makeRotationY(-h.th).setPosition(h.x + h.rx * (k - 1.5) * .4, 3.62, h.z + h.rz * (k - 1.5) * .4); this.lamp.setMatrixAt(i * 3, at(0)); this.lamp.setMatrixAt(i * 3 + 1, at(1)); this.arrow.setMatrixAt(i, at(2)); this.lamp.setMatrixAt(i * 3 + 2, at(3)); }); this.sk = ''; for (const q of [this.lamp, this.arrow]) { q.frustumCulled = false; S.add(q); } this.setSignals(0);
  }
  setSignals(t) {
    const k = [0, 1, 2].map((a) => sigAt(t, a)), s = k.join(); if (s === this.sk) return; this.sk = s; const c = new THREE.Color();
    this.heads.forEach((h, i) => { const q = k[h.ap]; this.lamp.setColorAt(i * 3, c.set(q ? '#3a1512' : '#ff3524')); this.lamp.setColorAt(i * 3 + 1, c.set(q === 1 ? '#ffc21f' : '#3a2f10')); this.arrow.setColorAt(i, c.set(q === 2 ? '#35ff9a' : '#0f2a1e')); this.lamp.setColorAt(i * 3 + 2, c.set(q === 2 ? '#35ff9a' : '#0f2a1e')); }); this.lamp.instanceColor.needsUpdate = this.arrow.instanceColor.needsUpdate = true;
  }
  /** 동쪽 블록을 도는 다른 시험차의 길 (수험자 경로와 겹치지 않는다) */
  loop() { const P = fillet([[LANE, -32 + LANE, TR], [75 - LANE, -32 + LANE, TR], [75 - LANE, -LANE, TR], [LANE, -LANE, TR]]).reverse(); let s = 0; const cum = P.map((p, i) => { const q = P[(i + 1) % P.length], r = s; s += Math.hypot(q[0] - p[0], q[1] - p[1]); return r; }); return { P, cum, len: s }; }
  /** 주차 연습장을 채운다. cars: [{x,z,th,c}], lines: [[x0,z0,x1,z1,색]] */
  setLot(cars, lines, goal) {
    for (const o of [...this.lotG.children]) { this.lotG.remove(o); if (!o.userData.keep) o.geometry.dispose(); }
    const p = new Paint(); for (const l of lines) p.rect(...l); if (goal) { const [a, b, c, d] = goal; p.line([[a, b], [c, b], [c, d], [a, d]], .1, .18, '#ff7a1a', true); } if (p.p.length) this.lotG.add(p.mesh(this.pm, -5));
    const wait = [[33, 47], [39, 47], [52, 47], [58, 47]].map(([x, z]) => ({ x, z, th: 0, c: '#f4c430' })); cars = [...cars, ...wait]; this.roads.obs = cars.map((c) => ({ x: c.x, z: c.z, th: c.th, hl: 2.3, hw: .91 }));
    this.mb ||= [objMat({ side: THREE.DoubleSide }), objMat({ side: THREE.DoubleSide })]; const n = cars.length + 1, B = new THREE.InstancedMesh(this.carG.body, this.mb[0], n), G = new THREE.InstancedMesh(this.carG.glass, this.mb[1], n), Q = new THREE.InstancedMesh(this.carG.body, this.shm, n), m = new THREE.Matrix4(), c = new THREE.Color();
    cars.forEach((k, i) => { m.makeRotationY(-k.th).setPosition(k.x, 0, k.z); for (const q of [B, G, Q]) q.setMatrixAt(i, m); B.setColorAt(i, c.set(k.c)); }); B.setColorAt(n - 1, c.set('#f4c430')); this.inst = [B, G, Q]; this.ti = n - 1;
    for (const q of this.inst) { q.frustumCulled = false; q.userData.keep = true; this.lotG.add(q); } Q.layers.set(1); Q.renderOrder = -4; this.moveCar(0, null); this.lotG.updateMatrixWorld(true);
  }
  moveCar(dt, me) {
    const t = this.tcar, { P, cum, len } = this.tpath, at = (s) => { s = ((s % len) + len) % len; let i = cum.length - 1; while (i && cum[i] > s) i--; const a = P[i], b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [mix(a[0], b[0], (s - cum[i]) / l), mix(a[1], b[1], (s - cum[i]) / l)]; };
    let v = 4.6; const red = !sigAt(this.time || 0, 2); if (t.x > 14 && t.x < 24 && Math.abs(t.z + LANE) < 1 && red) v = Math.min(v, Math.max(0, (t.x - STOP - 3) * .6)); if (me) { const dx = me.x - t.x, dz = me.z - t.z, f = dx * Math.sin(t.th) - dz * Math.cos(t.th), l = Math.abs(dx * Math.cos(t.th) + dz * Math.sin(t.th)); if (f > 0 && f < 14 && l < 2.4) v = Math.min(v, Math.max(0, (f - 6.5) * .6)); }
    t.v += Math.max(-4 * dt, Math.min(1.2 * dt, v - t.v)); t.s += t.v * dt; const a = at(t.s - 1.3), b = at(t.s + 1.3); t.x = (a[0] + b[0]) / 2; t.z = (a[1] + b[1]) / 2; t.th = Math.atan2(b[0] - a[0], -(b[1] - a[1]));
    const m = new THREE.Matrix4().makeRotationY(-t.th).setPosition(t.x, 0, t.z); for (const q of this.inst) { q.setMatrixAt(this.ti, m); q.instanceMatrix.needsUpdate = true; }
  }
  update(dt, time, car) { this.time = time; this.setSignals(time); this.moveCar(dt, car); this.glow.visible = U.uNight.value > .2; this.sh.visible = this.inst[2].visible = U.uSh.value.z > 0; }
  /** 세워 둔 차·다른 시험차와의 충돌: 밀어낼 방향과 깊이 */
  collide(car) {
    const t = this.tcar, box = (o) => { const s = Math.sin(o.th), c = Math.cos(o.th); return { x: o.x, z: o.z, f: [s, -c], r: [c, s], hl: 2.3, hw: .91 }; }, A = box(car); let best = null;
    for (const o of [...this.roads.obs, t]) {
      if (Math.hypot(o.x - car.x, o.z - car.z) > 5.2) continue; const B = box(o), dx = car.x - o.x, dz = car.z - o.z; let pen = 1e9, nx = 0, nz = 0;
      for (const [ax, az] of [A.f, A.r, B.f, B.r]) { const ex = (q) => q.hl * Math.abs(q.f[0] * ax + q.f[1] * az) + q.hw * Math.abs(q.r[0] * ax + q.r[1] * az), d = dx * ax + dz * az, p = ex(A) + ex(B) - Math.abs(d); if (p < pen) { pen = p; const s = Math.sign(d) || 1; nx = ax * s; nz = az * s; } }
      if (pen > 0 && (!best || pen > best.pen)) { const af = -(nx * A.f[0] + nz * A.f[1]); best = { nx, nz, pen, arm: Math.abs(af) > .7 ? Math.sign(af) * 2.2 : Math.max(-2, Math.min(2, (o.x - car.x) * A.f[0] + (o.z - car.z) * A.f[1])), ov: 0 }; }
    }
    return best;
  }
}
