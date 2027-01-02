/* 거리 풍경: 세워 둔 차, 전봇대와 전깃줄, 버스 정류장, 길 안내 표지, 울타리, 시선 유도봉, 돌출 간판, 걷는 사람.
   모두 가까운 것만 골라 한 번에 그린다 */
import * as THREE from 'three';
import { Boxes, objMat, mat, U } from './world.js';
import { carBody, wheel, simpleCar, carMat, SHADOW } from './car.js';

export const PAINT = ['#eef0f1', '#e9ebec', '#1b1d20', '#7f858b', '#b9bec3', '#2b3c58', '#e4e6e8', '#3a3d42', '#7d2a28', '#53605a'];
const hash = (i) => { const q = Math.sin(i * 127.1 + 3.7) * 43758.5453; return q - Math.floor(q); };

/** 위치 목록을 칸으로 나눠 두고 가까운 것만 꺼낸다 */
class Near {
  constructor(items, s = 80) { this.s = s; this.g = new Map(); this.items = items; items.forEach((q) => { const k = this.k(q.x, q.z); let c = this.g.get(k); if (!c) this.g.set(k, c = []); c.push(q); }); }
  k(x, z) { return Math.floor(x / this.s) * 4096 + Math.floor(z / this.s); }
  each(x, z, R, f) { const n = Math.ceil(R / this.s), i = Math.floor(x / this.s), j = Math.floor(z / this.s); for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) { const c = this.g.get((i + a) * 4096 + j + b); if (c) for (const q of c) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < R * R) f(q, d); } } }
}

/** 작은 판 그림 모음: 속도 제한, 정류장, 돌출 간판 */
const PLATES = ['30', '40', '50', '60', '70', '80', 'bus', 'nopark', '약국', '치과', '카페', 'PC방', '노래방', '당구', '헤어', '국밥', '밀면', '호프', '내과', '학원', '횟집', '네일', '분식', '모텔', '안경', '편의점', '부동산', '치킨', '한의원', '태권도', '떡집', '세탁'];
function plateTex() {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; const g = cv.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  const bg = ['#c8202c', '#1a7d45', '#1e55a8', '#f2c516', '#ffffff', '#e8641b', '#2a2d33', '#6b2f86'];
  PLATES.forEach((t, i) => {
    const x = i % 8 * 128, y = (i >> 3) * 128, c = x + 64, d = y + 64; g.save();
    if (i < 6) { g.fillStyle = '#d21f26'; g.beginPath(); g.arc(c, d, 62, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(c, d, 47, 0, 7); g.fill(); g.fillStyle = '#111'; g.font = 'bold 62px PlexKR, sans-serif'; g.fillText(t, c, d + 4); }
    else if (t === 'bus') { g.fillStyle = '#1e5fb4'; g.fillRect(x, y, 128, 128); g.fillStyle = '#fff'; g.font = '44px DoHyeonS, sans-serif'; g.fillText('버스', c, d - 22); g.fillText('정류장', c, d + 26); }
    else if (t === 'nopark') { g.fillStyle = '#d21f26'; g.beginPath(); g.arc(c, d, 62, 0, 7); g.fill(); g.fillStyle = '#1e5fb4'; g.beginPath(); g.arc(c, d, 48, 0, 7); g.fill(); g.strokeStyle = '#d21f26'; g.lineWidth = 13; g.beginPath(); g.moveTo(c - 34, d - 34); g.lineTo(c + 34, d + 34); g.stroke(); }
    else { const b = bg[i * 5 % 8]; g.fillStyle = b; g.fillRect(x, y, 128, 128); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 6; g.strokeRect(x + 3, y + 3, 122, 122); g.fillStyle = b === '#ffffff' ? '#c8202c' : b === '#f2c516' ? '#1b1b1b' : '#fff'; const n = t.length; g.font = (n < 3 ? 58 : 44) + 'px DoHyeonS, sans-serif'; if (n < 3) g.fillText(t, c, d + 3); else { g.fillText(t.slice(0, n - 1 >> 0 > 2 ? 2 : n - 1), c, d - 24); g.fillText(t.slice(n - 1), c, d + 28); } }
    g.restore();
  });
  const x = new THREE.CanvasTexture(cv); x.anisotropy = 4; return x;
}
/** 가게 간판 48칸: 건물 1층과 층 사이 띠에 쓴다. 이름은 모두 지어낸 것 */
const SIGNS = ['해운대 돼지국밥', '광안리 밀면', '바다약국', '파도치과의원', '커피 볶는 집', '우리동네 마트', '동백 부동산', '갈매기 횟집', '수영 안경', '해변 헤어', '남천 분식', '24시 편의점', '민락 회센터', '달맞이 베이커리', '행운 복권', '오륙도 낙지', '센텀 내과', '튼튼 정형외과', '바른 한의원', '영재 수학학원', '푸른 영어학원', '피아노 교습소', '스타 PC방', '금영 노래연습장', '초량 갈비', '구포 국수', '부산 어묵', '동래 파전', '왕 족발 보쌈', '바삭 치킨', '화덕 피자', '골목 포차', '새마을 식당', '행복 세탁소', '열쇠 도장', '꽃집 봄날', '문구 완구', '휴대폰 할인매장', '자전거 수리', '타이어 휠', '스크린 골프', '헬스 PT', '필라테스', '반려동물병원', '스터디카페', '무인 아이스크림', '커튼 침구', '인테리어 공사'];
export function signTex() {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const g = cv.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  const st = [['#c8202c', '#fff'], ['#ffffff', '#c8202c'], ['#1a7d45', '#fff'], ['#1e55a8', '#fff'], ['#f2c516', '#222'], ['#26292e', '#ffd24a'], ['#ffffff', '#1c3f7a'], ['#e8641b', '#fff'], ['#efe7d6', '#5a3a22'], ['#143d2c', '#f3e9c8'], ['#5c2a7a', '#fff']], w = 1024 / 3;
  SIGNS.forEach((t, i) => { const x = i % 3 * w, y = Math.floor(i / 3) * 64, [b, f] = st[i * 7 % 11]; g.fillStyle = b; g.fillRect(x, y, w, 64); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x, y + 60, w, 4); g.fillStyle = f; let s = 46; do g.font = s + 'px DoHyeonS, sans-serif'; while (g.measureText(t).width > w - 26 && (s -= 2)); g.fillText(t, x + w / 2, y + 34); });
  const x = new THREE.CanvasTexture(cv); x.flipY = false; x.anisotropy = 4; return x;
}
/** 아파트 옆벽에 쓰는 동 번호 숫자 */
export function numTex() { const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.font = '118px DoHyeonS, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < 10; i++) g.fillText(i, i * 93 + 46, 70); g.fillText('동', 976, 70); const x = new THREE.CanvasTexture(cv); x.flipY = false; return x; }
/** 되풀이되는 얼룩 무늬: 아스팔트, 땅, 벽의 때 */
export function noiseTex() {
  const N = 256, d = new Uint8Array(N * N * 4), oct = (f, s) => { const v = new Float32Array(f * f); for (let i = 0; i < v.length; i++) v[i] = hash(i * 1.37 + s); return (x, y) => { const a = x / N * f, b = y / N * f, i = Math.floor(a), j = Math.floor(b), u = (a - i) ** 2 * (3 - 2 * (a - i)), w = (b - j) ** 2 * (3 - 2 * (b - j)), q = (m, n) => v[n % f * f + m % f]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - w) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * w; }; };
  const a = oct(4, 1), b = oct(9, 2), c = oct(23, 3), e = oct(64, 4), f = oct(128, 5);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k] = 255 * (a(x, y) * .4 + b(x, y) * .35 + c(x, y) * .25); d[k + 1] = 255 * (e(x, y) * .4 + f(x, y) * .35 + hash(k) * .25); d[k + 2] = 255 * (Math.abs(b(x, y) - .5) < .012 + c(x, y) * .01 ? 0 : 1); d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

function person() {
  const b = new Boxes(), L = [], add = (k, ...a) => { const n = b.p.length; b.box(...a); for (let i = n; i < b.p.length; i += 3) L.push(k); }, W = '#ffffff';
  add(0, 0, 1.17, 0, .4, .56, .22, W); add(0, 0, 1.58, 0, .19, .24, .2, '#d9a987'); add(0, 0, 1.68, .02, .22, .14, .24, '#1d1a19'); add(1, -.1, .46, 0, .15, .9, .17, '#2c3140'); add(2, .1, .46, 0, .15, .9, .17, '#2c3140'); add(3, -.25, 1.14, 0, .1, .56, .13, W); add(4, .25, 1.14, 0, .1, .56, .13, W);
  const g = b.geo(); g.setAttribute('limb', new THREE.Float32BufferAttribute(L, 1)); return g;
}

export function buildStreet(roads, scene, W, clear) {
  W.Near = Near; const near1 = (n, s) => ({ each: (x, z, R, f) => W.each(n, x, z, R, f) }); // 불러온 칸들의 목록을 한꺼번에 훑는다
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color(), o = {}, DS = { side: THREE.DoubleSide };
  const mk = (g, mt, n, layer = 1) => { const i = new THREE.InstancedMesh(g, mt, n); i.frustumCulled = false; i.count = 0; i.layers.set(layer); scene.add(i); return i; };
  const at = (x, y, z, ry) => m.compose(p.set(x, y, z), q.setFromAxisAngle(up, ry), s), done = (...a) => { for (const i of a) { i.instanceMatrix.needsUpdate = true; if (i.instanceColor) i.instanceColor.needsUpdate = true; } }, om = objMat();
  // ---- 세워 둔 차
  const PK = near1('park'), full = carBody('#ffffff', false), wh = new Boxes(); for (const x of [-.79, .79]) for (const z of [-1.38, 1.32]) wheel(wh, x, .32, z, 10);
  const cm = carMat(DS), PB = mk(full.body, cm, 26, 0), PG = mk(full.glass, cm, 26, 0), PW = mk(wh.geo(), om, 26, 0), PF = mk(simpleCar(), carMat(), 420, 0), PS = mk(new THREE.PlaneGeometry(2.6, 5.2).rotateX(-Math.PI / 2).translate(0, .04, 0), SHADOW, 160), KS = [[1, 1, 1], [1.03, 1.17, 1.02], [.92, 1.03, .86], [1, 1.02, 1]];
  // ---- 전봇대와 전깃줄
  const lm = mat(`varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(vec3(.09,.1,.12)+uHor*.12,vW),1.-smoothstep(70.,170.,distance(vW,cameraPosition))); }`, { transparent: true, depthWrite: false });
  const PO = near1('po'), pg = (t) => { const b = new Boxes().add(new THREE.CylinderGeometry(.13, .2, 9.4, 7), new THREE.Matrix4().makeTranslation(0, 4.7, 0), '#a7a59f').box(0, 8.5, 0, .1, .1, 1.7, '#6d7276').box(0, 7, 0, .1, .1, .5, '#6d7276').box(0, 1.1, 0, .43, 1.4, .43, '#8f8d86'); if (t) b.add(new THREE.CylinderGeometry(.3, .3, .85, 8), new THREE.Matrix4().makeTranslation(.5, 7.3, .35), '#8b9298').add(new THREE.CylinderGeometry(.3, .3, .85, 8), new THREE.Matrix4().makeTranslation(.5, 7.3, -.35), '#8b9298'); return b.geo(); }, P0 = mk(pg(0), om, 150), P1 = mk(pg(1), om, 80);
  // ---- 버스 정류장
  const BS = near1('bs'), sh = new Boxes(), GR = '#5d666f'; for (const z of [-1.9, 1.9]) sh.box(.62, 1.25, z, .09, 2.5, .09, GR).box(-.35, 1.25, z, .09, 2.5, .09, GR); sh.box(.1, 2.55, 0, 1.75, .12, 4.5, '#dfe5ea').box(.1, 2.68, 0, 1.5, .12, 4.2, '#4a86b8').box(.64, 1.3, 0, .03, 1.7, 3.7, '#9fc0cf').box(.4, .48, 0, .4, .08, 2.8, '#a9744a').box(.4, .24, -1, .3, .44, .08, GR).box(.4, .24, 1, .3, .44, .08, GR).box(.3, 1.35, 2, 1, 1.9, .1, '#2c3a55').box(.3, 1.4, 2.06, .84, 1.6, .02, '#f2b25a').box(-.5, 1.5, -2.7, .07, 3, .07, GR); const BM = mk(sh.geo(), om, 24);
  // ---- 신호 교차로 앞 시선 유도봉과 가운데 울타리, 속도 표지, 안내 표지
  const FE = near1('fence'), PT = near1('posts'), PL = near1('plates'), PX = near1('pole'), GN = near1('gantry');
  /** 칸 하나의 거리 풍경 목록 만들기 */
  W.streetTile = function* (t, RT, add) {
    const D = t.D, park = [], po = [], bs = [], posts = [], fence = [], plates = [], gantry = [], pole = [], walk = [], sgn = RT?.s || [], es = RT?.e || [], seed = t.k % 997;
    if (D.park) for (let i = 0; i < D.park.length; i += 3) { const a = D.park[i + 2], h = hash(i + seed); park.push({ x: D.park[i], z: D.park[i + 1], y: W.hill(D.park[i], D.park[i + 1]), hx: Math.cos(a), hz: Math.sin(a), c: PAINT[Math.floor(h * 10)], k: h * 77 % 1, v: 0, a: 0, t: 0, K: { len: 4.5 } }); }
    if (D.poles) { const P = D.poles, wire = []; for (let i = 0; i < P.length; i += 6) { const x = P[i], z = P[i + 1], y = Math.max(0, W.hill(x, z)), B = { x, z, y, a: P[i + 2], t: hash(i + seed) < .3 }; po.push(B); if (P[i + 5] < 8) { const A = { x: P[i + 3], z: P[i + 4], y: Math.max(0, W.hill(P[i + 3], P[i + 4])), a: P[i + 5] }; for (const [h, w] of [[8.6, -.7], [8.6, .7], [7.1, 0]]) { const e = (Q, u) => [Q.x - Math.sin(Q.a) * w, Q.y + h, Q.z + Math.cos(Q.a) * w][u]; let l = null; for (let k = 0; k <= 4; k++) { const t = k / 4, c = [0, 1, 2].map((u) => e(A, u) * (1 - t) + e(B, u) * t); c[1] -= 4 * t * (1 - t) * (h > 8 ? .55 : .8); if (l) wire.push(...l, ...c); l = c; } } } }
      const cells = new Map(); for (let i = 0; i < wire.length; i += 6) { const k = Math.floor(wire[i] / 300) + '_' + Math.floor(wire[i + 2] / 300); let c = cells.get(k); if (!c) cells.set(k, c = []); for (let j = 0; j < 6; j++) c.push(wire[i + j]); }
      for (const c of cells.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); g.computeBoundingSphere(); const l = new THREE.LineSegments(g, lm); l.matrixAutoUpdate = false; l.layers.set(1); l.renderOrder = 7; l.userData = { c: g.boundingSphere.center, r: g.boundingSphere.radius, far: 175 }; add(l); } }
    if (D.stops) for (let i = 0; i < D.stops.length; i += 3) bs.push({ x: D.stops[i], z: D.stops[i + 1], a: D.stops[i + 2] }); // a: 차가 가는 쪽
    yield;
    for (const g of sgn) for (const a of g.ap) {
      const e = a.e; if (e.hi > .06) continue; const S = (d) => a.dir > 0 ? e.len - d : d;
      if (!e.dir && !a.bay && hash(g.id * 7 + a.ph) < .6) for (let d = a.off + 2; d < Math.min(a.off + 24, e.len - 12); d += 2) { if (roads.bayAt(e, S(d)) > .01) continue; roads.at(e, S(d), o); posts.push({ x: o.x, z: o.z }); }
      // 갈림길 안내 표지: 실제 길 이름
      const nm = (k) => a.rt[k]?.e.name || '', L = nm(1), M = nm(2), R = nm(4) || g.xw.find((x) => x.e !== a.e && !(x.b && x.e.dir) && !x.e.link && roads.turn(a, x.ang) === 4)?.e.name || '', d = Math.min(a.off + 75, e.len - 14); if (e.cls > 2 || d < a.off + 38 || !(L || R)) continue;
      roads.at(e, S(d), o); const dx = o.dx * a.dir, dz = o.dz * a.dir, w = e.w / 2 + 1.5 * roads.bayAt(e, S(d)) + .9; let x = o.x - dz * w, z = o.z + dx * w; if (!clear(x, z)) continue; gantry.push({ x, z, dx, dz, L, M: M || '', R, w, in: Math.min(w - .6, w - roads.laneOff(e, 0, S(d))) });
    }
    for (const e of es) {
      if (e.link || e.hi > .06 || e.len < 40) continue;
      if (!e.dir && e.lanes > 1 && e.cls === 1 && e.len > 80 && hash(e.name.length * 3 + e.name.charCodeAt(0)) < .6) for (let d = 26; d < e.len - 28; d += 2) { if (roads.bayAt(e, d) > .01) continue; roads.at(e, d, o); fence.push({ x: o.x, z: o.z, y: 0, hx: o.dx, hz: o.dz, K: { len: 2.2 }, thin: true, v: 0, a: 0, ya: Math.atan2(-o.dx, -o.dz) }); }
      if (e.cls < 5 && e.len > 110) for (const dir of e.dir ? [1] : [1, -1]) { const d = 30; roads.at(e, dir > 0 ? d : e.len - d, o); const dx = o.dx * dir, dz = o.dz * dir, w = e.w / 2 + 1.5 * roads.bayAt(e, dir > 0 ? d : e.len - d) + .7, x = o.x - dz * w, z = o.z + dx * w; if (!clear(x, z)) continue; const i = PLATES.indexOf(String(e.spd)); if (i < 0) continue; pole.push({ x, z }); plates.push({ x: x - dx * .06, y: 2.6, z: z - dz * .06, dx, dz, s: .72, i, one: 1 }); if (hash(e.i) < .4) plates.push({ x: x - dx * .06, y: 1.85, z: z - dz * .06, dx, dz, s: .62, i: 7, one: 1 }); }
    }
    // 도시고속도로 이정표: 출구 예고와 갈림길 문형 표지
    for (const [x, y, z, a, off, w, n, kd, T, ref, u, tref, rt, hi] of D.meta.gs || []) {
      const dx = Math.cos(a), dz = Math.sin(a), lw = (w - .8) / n, ex = rt ? off - w / 2 + .4 + lw / 2 : off + w / 2 - .4 - lw / 2, b = { x, y, z, dx, dz, hi, T, ref, rt };
      if (kd === 'exit') gantry.push({ ...b, hw: 1, km: u, f: Math.max(2.7, ex), L: Math.max(2.7, ex) + 2.6 }); else { const f = rt ? Math.max(2.7, ex) : Math.max(8, ex), g = u ? rt ? f + 6.3 : f - 6.3 : f; gantry.push({ ...b, hw: 2, f, L: Math.max(f, g) + 2.6 }); if (u) gantry.push({ ...b, hw: 3, T: [u], ref: tref, f: g, np: 1 }); }
    }
    for (const b of bs) plates.push({ x: b.x + .4 * Math.sin(b.a) - 2.7 * Math.cos(b.a), y: 2.6, z: b.z - .4 * Math.cos(b.a) - 2.7 * Math.sin(b.a), dx: Math.cos(b.a), dz: Math.sin(b.a), s: .7, i: 6 });
    for (const b of t.prot || []) plates.push(b);
    yield; for (const e of es) if ((e.cls === 1 || e.cls === 2) && !e.link && e.hi < .06 && e.len > 30) { roads.at(e, e.len / 2, o); walk.push({ x: o.x, z: o.z, e }); }
    const put = (n, L, s) => { if (L.length) t.lists[n] = new Near(L, s); }; put('park', park); put('po', po); put('bs', bs); put('posts', posts); put('fence', fence); put('plates', plates); put('pole', pole); put('gantry', gantry, 200); put('walk', walk, 150);
  };
  const F = mk(new Boxes().box(0, .5, .95, .07, 1, .07, '#e9ecec').box(0, .92, 0, .05, .06, 2, '#e9ecec').box(0, .55, 0, .05, .05, 2, '#e9ecec').box(0, .2, 0, .05, .05, 2, '#e9ecec').box(0, .56, 0, .03, .7, .05, '#d5dada').box(0, .56, .5, .03, .7, .05, '#d5dada').box(0, .56, -.5, .03, .7, .05, '#d5dada').geo(), om, 200), DP = mk(new Boxes().box(0, .4, 0, .09, .8, .09, '#f0591c').box(0, .56, 0, .1, .1, .1, '#f4f1ea').box(0, .72, 0, .1, .08, .1, '#f4f1ea').box(0, .03, 0, .26, .06, .26, '#2b2d30').geo(), om, 160), SP = mk(new Boxes().box(0, 1.5, 0, .07, 3, .07, '#8b9197').geo(), om, 60);
  const pm = mat(`attribute vec3 ic; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; vU=(vec2(ic.x,3.-ic.y)+uv)/vec2(8.,4.); vR=ic.z; gl_Position=projectionMatrix*viewMatrix*p; }`,
    `uniform sampler2D uPl; varying vec2 vU; varying float vR; varying vec3 vW,vN; void main(){ if(vR>.5&&!gl_FrontFacing) discard; vec2 u=vU; vec4 c=texture2D(uPl,u); if(c.a<.5) discard; vec3 n=normalize(vN); vec3 o=lit(c.rgb,gl_FrontFacing?n:-n); o+=c.rgb*(beam(vW)*uNight+(vR<.5?.62*uNight:0.)); gl_FragColor=vec4(fogit(o,vW),1.); }`, { uniforms: { uPl: { value: plateTex() } }, side: THREE.DoubleSide });
  const pq = new THREE.PlaneGeometry(1, 1), ic = new THREE.InstancedBufferAttribute(new Float32Array(260 * 3), 3); pq.setAttribute('ic', ic); const PQ = mk(pq, pm, 260);
  // 안내 표지: 가까운 6개만 그림을 그려 쓴다
  const GP = new Boxes(); GP.box(0, 3.6, 0, .26, 7.2, .26, '#8b9197'); const GI = mk(GP.geo(), om, 8), GA = mk(new Boxes().box(-.5, 0, 0, 1, .14, .14, '#8b9197').geo(), om, 8), slots = [];
  for (let i = 0; i < 8; i++) { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 288; const tx = new THREE.CanvasTexture(cv); tx.anisotropy = 4; const me = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.6, .08), [0, 1, 2, 3, 4, 5].map((k) => k === 4 ? mat(`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`, `uniform sampler2D uT; varying vec2 vU; varying vec3 vW; void main(){ vec3 c=texture2D(uT,vU).rgb; gl_FragColor=vec4(fogit(c*(uTint*(.55+.5*uAmb)+uSun*uDif*.35)+c*uNight*(.3+beam(vW)),vW),1.); }`, { uniforms: { uT: { value: tx } } }) : om)); me.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Array(72).fill(.6), 3)); me.visible = false; me.layers.set(1); scene.add(me); slots.push({ me, cv, tx, g: null }); }
  const drawGuide = (sl, g) => {
    sl.g = g; const c = sl.cv.getContext('2d'), fit = (t, x, y, w, al, z = 46) => { c.textAlign = al; do c.font = z + 'px DoHyeonS, sans-serif'; while (c.measureText(t).width > w && (z -= 2) > 18); c.fillText(t, x, y); }, head = (x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, -30); c.lineTo(24, 6); c.lineTo(-24, 6); c.fill(); c.restore(); };
    if (g.hw) { // 고속도로는 초록, 시내는 파랑
      c.fillStyle = g.hi ? '#0d6b41' : '#1b4f9c'; c.fillRect(0, 0, 512, 288); c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 5; c.strokeRect(9, 9, 494, 270); c.textBaseline = 'middle'; const two = g.T.length > 1, sh = !!g.ref, arr = (x, y, a, k = 1) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k); c.beginPath(); c.moveTo(0, -48); c.lineTo(36, -4); c.lineTo(12, -4); c.lineTo(12, 46); c.lineTo(-12, 46); c.lineTo(-12, -4); c.lineTo(-36, -4); c.fill(); c.restore(); };
      if (sh) { c.save(); c.fillStyle = '#1d4fa8'; c.beginPath(); c.ellipse(76, 66, 50, 34, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fff'; fit(g.ref, 76, 69, 74, 'center', 46); c.restore(); }
      const X = sh ? 138 : 30, w = 482 - X; fit(g.T[0], X, two ? 62 : 82, w, 'left', two ? 66 : 84); if (two) fit(g.T[1], X, 130, w, 'left', 56);
      if (g.hw === 1) { fit('출구', 30, 222, 120, 'left', 58); fit(g.km >= 1000 ? '1km' : g.km + 'm', 160, 222, 210, 'left', 70); arr(440, 216, g.rt ? .75 : -.75, 1); } else if (g.hw === 2) arr(g.rt ? 420 : 92, 212, g.rt ? .75 : -.75, 1.15); else arr(256, 212, 0, 1.15);
      sl.tx.needsUpdate = true; sl.me.scale.setScalar(1.3); const ry = Math.atan2(-g.dx, -g.dz); sl.me.position.set(g.x + g.dz * g.f - g.dx * .2, g.y + 6.9, g.z - g.dx * g.f - g.dz * .2); sl.me.rotation.y = ry; return;
    }
    c.fillStyle = '#1b4f9c'; c.fillRect(0, 0, 512, 288); c.strokeStyle = c.fillStyle = '#fff'; c.lineWidth = 5; c.strokeRect(9, 9, 494, 270); c.lineWidth = 20; c.textBaseline = 'middle'; const X = 256, Y = 190; c.beginPath(); c.moveTo(X, 272); c.lineTo(X, g.M ? 112 : Y); if (g.L) { c.moveTo(X, Y); c.lineTo(X - 48, Y); } if (g.R) { c.moveTo(X, Y); c.lineTo(X + 48, Y); } c.stroke(); if (g.M) { head(X, 108, 0); fit(g.M, X, 46, 440, 'center', 52); } if (g.L) { head(X - 46, Y, -Math.PI / 2); fit(g.L, 24, Y - 46, 200, 'left'); } if (g.R) { head(X + 46, Y, Math.PI / 2); fit(g.R, 488, Y - 46, 200, 'right'); } sl.tx.needsUpdate = true; sl.me.scale.setScalar(1);
    const ry = Math.atan2(-g.dx, -g.dz), f = Math.min(g.in, g.w * .62); sl.me.position.set(g.x + g.dz * f - g.dx * .12, 6.4, g.z - g.dx * f - g.dz * .12); sl.me.rotation.y = ry;
  };
  // ---- 걷는 사람
  const NP = 46, WK = near1('walk'), ppl = Array.from({ length: NP }, (_, i) => ({ i, on: false })), TOP = ['#e9e6df', '#23262d', '#3f5f8f', '#a33b3b', '#6f7f5f', '#d8b56a', '#8892a6', '#f3f3f3', '#4a3f5e', '#c97b9b'];
  const pgE = person(), ph = new THREE.InstancedBufferAttribute(new Float32Array(NP * 2), 2); pgE.setAttribute('ph', ph);
  const PP = mk(pgE, mat(`attribute vec3 color; attribute float limb; attribute vec2 ph; varying vec3 vC,vN,vW; void main(){ vC=color; if(color.r>.98) vC*=instanceColor; vec3 q=position; float a=0.; float s=sin(ph.x)*ph.y; if(limb>.5&&limb<1.5) a=s; if(limb>1.5&&limb<2.5) a=-s; if(limb>2.5&&limb<3.5) a=-s*.8; if(limb>3.5) a=s*.8; float h=limb>2.5?1.4:.92; if(limb>.5){ float y=q.y-h,z=q.z; q.y=h+y*cos(a)-z*sin(a); q.z=y*sin(a)+z*cos(a); } q.y+=abs(cos(ph.x))*.03*ph.y;
    vec4 p=instanceMatrix*vec4(q,1.); vW=p.xyz; vN=mat3(instanceMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*p; }`, `varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(lit(vC,normalize(vN))+vC*beam(vW)*uNight,vW),1.); }`), NP);
  for (let i = 0; i < NP; i++) PP.setColorAt(i, col.set(TOP[i * 7 % 10])); PP.count = NP;
  const step = (P, dt, x, z) => { const e = P.e; P.s += P.v * P.d * dt; if (P.s < 6 || P.s > e.len - 6) { P.d *= -1; P.s = Math.max(6, Math.min(e.len - 6, P.s)); } roads.at(e, P.s, o); const w = P.sd * (e.w / 2 + 1.5 * roads.bayAt(e, P.s) + P.w); P.x = o.x - o.dz * w; P.z = o.z + o.dx * w; P.th = Math.atan2(-o.dx * P.d, -o.dz * P.d); };
  W.updatePeople = (dt, cx, cz) => {
    const cand = W._wk ||= []; if (!(W._wt > 0)) { W._wt = 1.2; cand.length = 0; WK.each(cx, cz, 230, (g) => cand.push(g.e)); } W._wt -= dt;
    for (const P of ppl) {
      if (P.on && (Math.abs(P.x - cx) > 170 || Math.abs(P.z - cz) > 170)) P.on = false;
      if (!P.on && cand.length) { const e = cand[Math.random() * cand.length | 0]; Object.assign(P, { e, s: 6 + Math.random() * (e.len - 12), d: Math.random() < .5 ? 1 : -1, sd: Math.random() < .5 ? 1 : -1, w: 1.35 + Math.random() * 1.1, v: 1 + Math.random() * .5, on: true, f: Math.random() * 6, sc: .92 + Math.random() * .14 }); step(P, 0); const d = Math.hypot(P.x - cx, P.z - cz); if (d > 165 || d < 25 && W._pi || !clear(P.x, P.z)) P.on = false; }
      if (!P.on) { m.makeScale(0, 0, 0); PP.setMatrixAt(P.i, m); continue; }
      const d = Math.hypot(P.x - cx, P.z - cz), stop = d < 3.2; if (!stop) { step(P, dt); P.f += dt * P.v * 4.6; if ((P.ck = (P.ck || 0) + dt) > .5) { P.ck = 0; if (!clear(P.x, P.z)) { P.s -= P.v * P.d * .7; P.d *= -1; if ((P.tn = (P.tn || 0) + 1) > 3) { P.on = d < 60; P.tn = 0; } } } } // 차가 바로 옆에 오면 멈춰 선다
      ph.setXY(P.i, P.f, stop ? 0 : .55); m.compose(p.set(P.x, .14, P.z), q.setFromAxisAngle(up, P.th), s.set(P.sc, P.sc, P.sc)); PP.setMatrixAt(P.i, m);
    }
    s.set(1, 1, 1); W._pi = true; PP.instanceMatrix.needsUpdate = true; ph.needsUpdate = true;
  };
  // ---- 가까운 것만 다시 고르기
  let lx = 1e9, lz = 1e9; const near = [], cap = (N, x, z, R, n, f) => { let k = 0; N.each(x, z, R, (g, d) => { if (k < n) f(g, k++, d); }); return k; };
  W.updateStreet = (x, z) => {
    if (Math.hypot(x - lx, z - lz) < 9 && !W.fresh) return; W.fresh = false; lx = x; lz = z; near.length = 0; PK.each(x, z, 260, (c, d) => { c.d = d; near.push(c); }); near.sort((a, b) => a.d - b.d); let f = 0, n = 0;
    for (const c of near) { const k = c.k < .55 ? 0 : c.k < .8 ? 1 : c.k < .95 ? 2 : 3, t = KS[k]; m.compose(p.set(c.x, c.y, c.z), q.setFromAxisAngle(up, Math.atan2(-c.hx, -c.hz)), s.set(...t)); if (n + f < 160) PS.setMatrixAt(n + f, m); if (f < 26 && c.d < 2500) { PB.setMatrixAt(f, m); PB.setColorAt(f, col.set(c.c)); PG.setMatrixAt(f, m); PW.setMatrixAt(f++, m); } else if (n < 420) { PF.setMatrixAt(n, m); PF.setColorAt(n++, col.set(c.c)); } } s.set(1, 1, 1);
    PB.count = PG.count = PW.count = f; PF.count = n; PS.count = Math.min(160, n + f); done(PB, PG, PW, PF, PS);
    let a = 0, b = 0; PO.each(x, z, 190, (g) => { if (g.t ? b < 80 : a < 150) (g.t ? P1 : P0).setMatrixAt(g.t ? b++ : a++, at(g.x, g.y, g.z, -g.a)); }); P0.count = a; P1.count = b; done(P0, P1);
    let bm = 0; BS.each(x, z, 260, (g) => { if (bm < 24 && !W.noStop?.(g)) BM.setMatrixAt(bm++, at(g.x, .12, g.z, Math.atan2(-Math.cos(g.a), -Math.sin(g.a)))); }); BM.count = bm; F.count = cap(FE, x, z, 170, 200, (g, i) => F.setMatrixAt(i, at(g.x, 0, g.z, g.ya))); DP.count = cap(PT, x, z, 150, 160, (g, i) => DP.setMatrixAt(i, at(g.x, 0, g.z, 0))); SP.count = cap(PX, x, z, 170, 60, (g, i) => SP.setMatrixAt(i, at(g.x, 0, g.z, 0)));
    PQ.count = cap(PL, x, z, 150, 260, (g, i) => { m.compose(p.set(g.x, g.y, g.z), q.setFromAxisAngle(up, Math.atan2(-g.dx, -g.dz)), s.set(g.s, g.h || g.s, 1)); PQ.setMatrixAt(i, m); ic.setXYZ(i, g.i % 8, g.i >> 3, g.one ? 1 : 0); }); s.set(1, 1, 1); ic.needsUpdate = true; done(BM, F, DP, SP, PQ);
    const G = []; GN.each(x, z, 260, (g, d) => { g.d = d; G.push(g); }); G.sort((u, v) => u.d - v.d); G.length = Math.min(8, G.length); for (const t of slots) if (!G.includes(t.g)) { t.g = null; t.me.visible = false; } for (const g of G) if (!slots.some((t) => t.g === g)) { const t = slots.find((u) => !u.g); drawGuide(t, g); t.me.visible = true; }
    let gn = 0; G.forEach((g) => { if (g.np) return; const i = gn++, y = g.y || 0, ry = Math.atan2(-g.dx, -g.dz); GI.setMatrixAt(i, at(g.x, y, g.z, ry)); m.compose(p.set(g.x, y + 6.9, g.z), q.setFromAxisAngle(up, ry), s.set(g.L || Math.min(g.in, g.w * .62) + 1.6, 1, 1)); s.set(1, 1, 1); GA.setMatrixAt(i, m); }); GI.count = GA.count = gn; done(GI, GA);
  };
  /** 부딪힐 수 있는 것들 */
  const hits = []; W.solid = (x, z) => { hits.length = 0; PK.each(x, z, 8, (c) => hits.push(c)); FE.each(x, z, 5, (c) => hits.push(c)); return hits; };
  // 글꼴이 늦게 오면 간판을 다시 그린다
  W.refont = () => { const r = (u, f) => { const old = u.value; u.value = f(); old?.dispose(); }; r(U.uSg, signTex); r(U.uNm, numTex); r(pm.uniforms.uPl, plateTex); for (const t of slots) if (t.g) drawGuide(t, t.g); };
}
export const GLYPHS = SIGNS.join('') + PLATES.join('') + '버스정류장동0123456789';
