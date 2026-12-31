import './three-setup.js';
import * as THREE from 'three';
import { sigState, walkState } from './data.js';

const C = (h) => new THREE.Color(h);
export const TIMES = {
  day: { top: C('#3f86cf'), hor: C('#c9dfe9'), fog: C('#bcd3df'), sun: C('#fff4dc'), sunD: new THREE.Vector3(.5, .75, .45).normalize(), sh: [.5 / .75, .45 / .75, .34], amb: .62, dif: .5, tint: C('#ffffff'), night: 0, sea: C('#2f6f93') },
  dusk: { top: C('#2b3a78'), hor: C('#f59a62'), fog: C('#b0849a'), sun: C('#ffb27a'), sunD: new THREE.Vector3(-.85, .16, .3).normalize(), sh: [-1.7, .6, .24], amb: .5, dif: .5, tint: C('#e6cfd8'), night: .55, sea: C('#3c4a7a') },
  night: { top: C('#060a1e'), hor: C('#232c5c'), fog: C('#151c40'), sun: C('#8fa4e0'), sunD: new THREE.Vector3(.4, .7, -.5).normalize(), sh: [0, 0, 0], amb: .27, dif: .13, tint: C('#aab6ec'), night: 1, sea: C('#0c1534') },
};
export const U = {
  uTop: { value: C('#000') }, uHor: { value: C('#000') }, uFog: { value: C('#000') }, uSun: { value: C('#fff') }, uSunD: { value: new THREE.Vector3(0, 1, 0) },
  uAmb: { value: 1 }, uDif: { value: 1 }, uTint: { value: C('#fff') }, uNight: { value: 0 }, uSea: { value: C('#000') }, uTime: { value: 0 }, uFogD: { value: 1500 },
  uCar: { value: new THREE.Vector4() }, uCarY: { value: 0 }, uBeam: { value: 0 }, uSh: { value: new THREE.Vector3() },
};
export function setTime(k) { const t = TIMES[k]; U.uTop.value.copy(t.top); U.uHor.value.copy(t.hor); U.uFog.value.copy(t.fog); U.uSun.value.copy(t.sun); U.uSunD.value.copy(t.sunD); U.uAmb.value = t.amb; U.uDif.value = t.dif; U.uTint.value.copy(t.tint); U.uNight.value = t.night; U.uSea.value.copy(t.sea); U.uSh.value.set(...t.sh); }

const COMMON = `
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.,60.,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`;
export const mat = (vs, fs, o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...(o.uniforms || {}) }, vertexShader: COMMON + vs, fragmentShader: COMMON + fs, ...o, ...(o.uniforms ? { uniforms: { ...U, ...o.uniforms } } : {}) });

/* 정점 색 + 인스턴스 색을 쓰는 공용 재질 */
const OBJ_V = `
#ifdef USE_INSTANCING_COLOR
#define HASC
#endif
attribute vec3 color; varying vec3 vC,vN,vW;
void main(){ vC=color; vec4 p=vec4(position,1.); vec3 n=normal;
#ifdef USE_INSTANCING
 p=instanceMatrix*p; n=mat3(instanceMatrix)*n;
#endif
#ifdef USE_INSTANCING_COLOR
 vC*=instanceColor;
#endif
 p=modelMatrix*p; vW=p.xyz; vN=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*p; }`;
export const objMat = (o = {}) => mat(OBJ_V, `varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN); vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; gl_FragColor=vec4(fogit(c,vW),1.); }`, o);
export const glowMat = (o = {}) => mat(OBJ_V, `varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(mix(vC,fogit(vC,vW),.45),1.); }`, o);

/** 상자들을 하나의 지오메트리로 */
export class Boxes {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  add(geo, m, col) {
    const g = geo, k = this.p.length / 3, c = C(col), v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(m);
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(c.r, c.g, c.b); }
    if (g.index) for (const i of g.index.array) this.i.push(k + i); else for (let i = 0; i < P.count; i++) this.i.push(k + i);
    return this;
  }
  box(x, y, z, w, h, d, col, ry = 0, rx = 0, rz = 0) { return this.add(UB, new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(w, h, d)), col); }
  /** 두 점을 잇는 막대 */
  bar(a, b, t, col) { const d = b.clone().sub(a), l = d.length(); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return this.add(UB, new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5), q, new THREE.Vector3(t, l, t)), col); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g; }
}
const UB = new THREE.BoxGeometry(1, 1, 1);

/** 큰 메시를 칸별로 쪼개 화면 밖 부분을 건너뛴다 (정점은 함께 쓴다) */
function addChunks(scene, g, m, size, far, order = 0) {
  const p = g.attributes.position, ix = g.index.array, cells = new Map(), v = new THREE.Vector3();
  for (let i = 0; i < ix.length; i += 3) { const k = Math.floor((p.getX(ix[i]) + p.getX(ix[i + 1]) + p.getX(ix[i + 2])) / 3 / size) * 1000 + Math.floor((p.getZ(ix[i]) + p.getZ(ix[i + 1]) + p.getZ(ix[i + 2])) / 3 / size); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(ix[i], ix[i + 1], ix[i + 2]); }
  const all = new (p.count < 65536 ? Uint16Array : Uint32Array)(ix.length), ib = new THREE.BufferAttribute(all, 1), out = []; let o = 0;
  for (const c of cells.values()) {
    all.set(c, o); const q = new THREE.BufferGeometry(); for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); q.setIndex(ib); q.setDrawRange(o, c.length); o += c.length;
    const b = new THREE.Box3(); for (const i of c) b.expandByPoint(v.set(p.getX(i), p.getY(i), p.getZ(i))); q.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
    const h = new THREE.Mesh(q, m); h.renderOrder = order; h.matrixAutoUpdate = false; h.userData = { c: q.boundingSphere.center, r: q.boundingSphere.radius, far: typeof far === 'function' ? far(b) : far }; scene.add(h); out.push(h);
  }
  return out;
}

/** 바닥에 눌러 그린 그림자. 스텐실로 겹친 곳이 더 어두워지지 않게 한다 */
const SH = { transparent: true, depthWrite: false, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.EqualStencilFunc, stencilZPass: THREE.IncrementStencilOp, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -6 };
export const shadowMat = mat(`varying vec3 vW; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; p.xz-=uSh.xy*max(p.y,0.); p.y=.02; vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`, `varying vec3 vW; void main(){ float f=1.-smoothstep(250.,520.,distance(vW,cameraPosition)); if(f<=0.) discard; gl_FragColor=vec4(.04,.06,.14,uSh.z*f); }`, SH);
function addShadow(scene, W, m, far) {
  let q = m; if (m.isInstancedMesh) { q = new THREE.InstancedMesh(m.geometry, shadowMat, 1); q.instanceMatrix = m.instanceMatrix; q.frustumCulled = false; q.userData.of = m; }
  else { const g = new THREE.BufferGeometry(); g.setAttribute('position', m.geometry.attributes.position); g.setIndex(m.geometry.index); g.setDrawRange(m.geometry.drawRange.start, m.geometry.drawRange.count); const b = m.geometry.boundingSphere; g.boundingSphere = new THREE.Sphere(b.center, b.radius + 130); q = new THREE.Mesh(g, shadowMat); q.matrixAutoUpdate = false; q.userData = { c: b.center, r: b.radius, far }; W.chunks.push(q); }
  q.renderOrder = -4; q.layers.set(1); scene.add(q); W.shadows.push(q); return q;
}

const GROUND_FS = `
uniform vec3 uPal[22]; varying vec2 vU; varying float vK; varying vec3 vW;
void main(){ int k=int(vK+.5); float u=vU.x;
 if(k==8 && mod(u,8.)>3.2) discard;
 if(k==10 && mod(u,1.)>.5) discard;
 if(k>16&&k<19&&!gl_FrontFacing) discard;
 vec3 c=uPal[k]; if(k>19&&mod(u,6.)<.9) c=vec3(.92);
 vec3 n=vec3(0.,1.,0.); if(k==13) n=vec3(.3,.3,.3); if(k==14) n=vec3(0.,-1.,0.);
 float g=fract(sin(dot(floor(vW.xz*1.5),vec2(12.98,78.23)))*43758.5); float near=1.-smoothstep(20.,90.,distance(vW,cameraPosition));
 if(k<4||k==5||k==11||k==16) c*=1.-.07*g*near; if(k==4||k==19){ vec2 q=abs(fract(vW.xz/1.2)-.5); c*=1.-.13*step(.46,max(q.x,q.y))*(1.-smoothstep(10.,45.,distance(vW,cameraPosition))); }
 vec3 o=lit(c,n);
 o+=c*uNight*vec3(.30,.22,.13)*(k==5||k==4||k>14||k==6||k==7||k==8||k==10?1.:.25);
 o+=c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75)*(k>11&&k<15?.3:1.);
 gl_FragColor=vec4(fogit(o,vW),1.); }`;
const PAL = ['#a2a78f', '#7fa468', '#e6d3a0', '#b9b2a6', '#aeaaa1', '#3b3d42', '#eef0ee', '#f2b632', '#eef0ee', '#4a86a8', '#eef0ee', '#5f8a55', '#c7ccd0', '#a4a8ac', '#6d7278', '#d9d6ce', '#6f9a58', '#a9a69d', '#a9a69d', '#bdbab2', '#d9637e', '#1f9a63'].map(C);

export function buildWorld(D, roads, scene) {
  const W = { tiles: [], chunks: [], shadows: [] }, M = D.meta;
  // 하늘
  const sky = new THREE.Mesh(new THREE.SphereGeometry(4000, 24, 12), mat(`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }`,
    `varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`, { side: THREE.BackSide, depthWrite: false }));
  sky.frustumCulled = false; sky.renderOrder = 6; scene.add(sky);
  // 바다
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(16000, 16000).rotateX(-Math.PI / 2), mat(`varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    `varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`));
  sea.position.y = -3; sea.renderOrder = 5; scene.add(sea); W.sea = sea;
  // 해안 벽
  { const p = [], c = D.coast; for (let i = 0; i < c.length; i += 4) { const a = c[i], b = c[i + 1], x = c[i + 2], z = c[i + 3]; p.push(a, 0, b, a, -3.2, b, x, 0, z, x, 0, z, a, -3.2, b, x, -3.2, z); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    const m = new THREE.Mesh(g, mat(`varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }`, { side: THREE.DoubleSide })); m.renderOrder = 4; scene.add(m); }
  // 땅·도로·차선: 한 타일 = 그리기 한 번 (순서대로 덧칠)
  const pal = { uPal: { value: PAL } };
  // 땅은 깊이를 남겨 바다·하늘이 가려진 곳을 다시 칠하지 않게 하고, 그 위 도로·차선은 덧칠만 한다
  const GV = `attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }`;
  const base = mat(GV, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 16 }), over = mat(GV, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, depthWrite: false });
  const big = new Map(); // 땅 면은 가벼우니 2.5km 묶음으로 합쳐 그리기 횟수를 줄인다
  for (const [x, z, vo, vn, io, ino] of M.tiles) {
    const at = new THREE.BufferAttribute(D.tv.subarray(vo * 4, (vo + vn) * 4), 4), src = D.ti.subarray(io, io + ino), ix = new THREE.BufferAttribute(vn < 65536 ? new Uint16Array(src) : src, 1);
    let n = 0; while (n < ino && D.tv[(vo + src[n]) * 4 + 3] === 0) n += 3;
    if (n) { const k = Math.floor(x / 2500) * 100 + Math.floor(z / 2500); let b = big.get(k); if (!b) big.set(k, b = { a: [], i: [], x0: x, x1: x, z0: z, z1: z }); b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.z0 = Math.min(b.z0, z); b.z1 = Math.max(b.z1, z);
      const re = new Map(); for (let j = 0; j < n; j++) { const q = src[j]; let w = re.get(q); if (w === undefined) { re.set(q, w = b.a.length / 4); const o = (vo + q) * 4; b.a.push(D.tv[o] + x * 80, D.tv[o + 1] + z * 80, D.tv[o + 2], D.tv[o + 3]); } b.i.push(w); } }
    for (const [mt, s0, c, ro] of [[over, n, ino - n, -5]]) { if (!c) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute('a', at); g.setIndex(ix); g.setDrawRange(s0, c); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(330, 0, 330), 440);
      const m = new THREE.Mesh(g, mt); m.position.set(x, 0, z); m.renderOrder = ro; m.matrixAutoUpdate = false; m.updateMatrix(); m.userData = { c: new THREE.Vector3(x + 330, 0, z + 330), r: 440, far: 1300 }; scene.add(m); W.chunks.push(m); }
  }
  for (const b of big.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('a', new THREE.Float32BufferAttribute(b.a, 4)); g.setIndex(b.i); const w = b.x1 - b.x0 + 660, d = b.z1 - b.z0 + 660; g.boundingSphere = new THREE.Sphere(new THREE.Vector3(b.x0 + w / 2, 0, b.z0 + d / 2), Math.hypot(w, d) / 2); const m = new THREE.Mesh(g, base); m.renderOrder = -6; m.matrixAutoUpdate = false; scene.add(m); }
  // 고가·광안대교
  const em = (extra) => mat(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${extra ? '.03' : '0.'},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, ...(extra ? { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 } : {}) });
  for (const [v, i, x] of [[D.ev, D.ei, 0], [D.mv, D.mi, 1]]) {
    const ib = new THREE.InterleavedBuffer(v, 5), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0)); g.setAttribute('b', new THREE.InterleavedBufferAttribute(ib, 2, 3)); g.setIndex(new THREE.BufferAttribute(i, 1));
    const cs = addChunks(scene, g, em(x), 600, x ? 1100 : (b) => b.max.y > 32 ? 0 : 1800, x); W.chunks.push(...cs); if (!x) cs.forEach((c) => addShadow(scene, W, c, 420));
  }
  const st = new Boxes();
  for (let i = 0; i < D.pill.length; i += 5) { const [x, y, z, a, w] = D.pill.subarray(i, i + 5); st.box(x, (y - 4) / 2, z, 2, y + 4, 2, '#9a9ea2', -a); st.box(x, y - .5, z, 2, 1.1, w * .9, '#9a9ea2', -a); }
  // 산
  { const [x0, z0, G, nx, nz] = M.hm, pos = [], idx = [], nor = [], id = new Int32Array(nx * nz).fill(-1); const h = (i, j) => D.hm[j * nx + i] / 10;
    W.hill = (x, z) => { let u = (x - x0) / G, v = (z - z0) / G; const i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= nx - 1 || j >= nz - 1) return 0; u -= i; v -= j; return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
    const V = (i, j) => { const k = j * nx + i; if (id[k] < 0) { id[k] = pos.length / 3; const y = h(i, j); pos.push(x0 + i * G, y > 0 ? y : -.6, z0 + j * G); const a = h(Math.max(i - 1, 0), j) - h(Math.min(i + 1, nx - 1), j), b = h(i, Math.max(j - 1, 0)) - h(i, Math.min(j + 1, nz - 1)), l = Math.hypot(a, 2 * G, b); nor.push(a / l, 2 * G / l, b / l); } return id[k]; };
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) if (Math.max(h(i, j), h(i + 1, j), h(i, j + 1), h(i + 1, j + 1)) > .4) { const a = V(i, j), b = V(i + 1, j), c = V(i, j + 1), d = V(i + 1, j + 1); idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
    addChunks(scene, g, mat(`varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      `varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }`), 1500, 0); }
  buildBuildings(D, scene, W);
  buildBridge(D, roads, scene, st, W);
  buildSignals(roads, scene, st, W);
  // 지도 끝에서 끊긴 고가 도로는 공사 막음벽으로 막는다
  { const deg = new Map(), o = {}; for (const e of roads.edges) for (const n of [e.a, e.b]) deg.set(n, (deg.get(n) || 0) + 1);
    for (const e of roads.edges) if (e.hi > 3 && e.len > 25) for (const [n, s] of [[e.a, 1.5], [e.b, e.len - 1.5]]) if (deg.get(n) === 1) { roads.at(e, s, o); if (o.y < 3) continue; const ry = Math.atan2(o.dx, o.dz), k = Math.round(e.w / 1.2), rx = Math.cos(ry), rz = -Math.sin(ry); for (let i = 0; i < k; i++) { const t = (i + .5 - k / 2) * e.w / k; st.box(o.x + rx * t, o.y + .55, o.z + rz * t, e.w / k, 1.1, .5, i % 2 ? '#f4f1ea' : '#e2622b', ry); } } }
  { const cs = addChunks(scene, st.geo(), objMat(), 500, (b) => b.max.y > 32 ? 0 : 900); W.chunks.push(...cs); cs.forEach((c) => addShadow(scene, W, c, 420)); }
  buildProps(D, scene, W);
  /** 멀리 있는 차선·도로 덧칠은 생략 */
  W.cull = (x, z, k = 1) => { for (const m of W.chunks) { const u = m.userData; if (u.far) m.visible = Math.hypot(u.c.x - x, u.c.z - z) - u.r < u.far * k; } const on = U.uSh.value.z > 0 && W.shadowOn !== false; for (const q of W.shadows) { if (!on) q.visible = false; else if (q.userData.of) { q.visible = true; q.count = q.userData.of.count; } } };
  return W;
}

function buildBuildings(D, scene, W) {
  const h = D.bh, bp = D.bp, nb = h.length / 4; let tot = 0; for (let k = 0; k < h.length; k += 4) tot += h[k + 3] * (h[k + 2] === 4 ? 6 : 5);
  const P = new Float32Array(tot * 3), N = new Int8Array(tot * 4), Col = new Uint8Array(tot * 4), A = new Uint16Array(tot * 4), I = [[], []]; let v = 0, o = 0;
  const pal = [[.86, .83, .77], [.78, .80, .82], [.90, .88, .84], [.72, .70, .68], [.83, .77, .71]];
  const low = [[.66, .42, .34], [.72, .50, .40], [.84, .80, .73], [.76, .75, .73], [.89, .87, .82], [.62, .60, .58], [.80, .70, .58], [.58, .38, .33]], roofs = [[.36, .56, .42], [.40, .60, .47], [.62, .62, .60], [.55, .54, .53], [.48, .40, .37]];
  const put = (x, y, z, nx, ny, nz, c, u, w, ty, id) => { P[v * 3] = x; P[v * 3 + 1] = y; P[v * 3 + 2] = z; N[v * 4] = nx * 127; N[v * 4 + 1] = ny * 127; N[v * 4 + 2] = nz * 127; Col[v * 4] = c[0] * 255; Col[v * 4 + 1] = c[1] * 255; Col[v * 4 + 2] = c[2] * 255; A[v * 4] = Math.min(65535, u * 32); A[v * 4 + 1] = Math.min(65535, w * 32); A[v * 4 + 2] = ty; A[v * 4 + 3] = id; return v++; };
  for (let id = 0; id < nb; id++) {
    const k = id * 4, y = h[k], H = h[k + 1], ty = h[k + 2], n = h[k + 3], pts = []; for (let i = 0; i < n; i++) pts.push(new THREE.Vector2(bp[o + i * 2] / 8, bp[o + i * 2 + 1] / 8)); o += n * 2;
    const s = Math.abs((Math.sin(id * 127.1) * 43758.5) % 1), s2 = (s * 97) % 1; let col = pal[Math.floor(s * 5)], y0 = y, y1 = y + H, rc = col; const J = I[ty === 6 ? 1 : 0];
    if (ty === 1) col = s < .5 ? [.36, .50, .62] : [.45, .56, .62]; if (ty === 2) col = [.80, .84, .88]; if (ty === 3) col = [.88, .87, .85]; if (ty === 5) col = [.75, .83, .84]; rc = col.map((q) => q * .82);
    if (ty === 4) { y0 = 24; y1 = 30; col = rc = [.92, .93, .95]; } if (ty === 6) { col = low[Math.floor(s * 8)]; rc = roofs[Math.floor(s2 * 5)]; }
    if (THREE.ShapeUtils.area(pts) < 0) pts.reverse(); const yb = y0 - (y > 0 ? 12 : 0); let u = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], l = a.distanceTo(b) || 1, nx = (b.y - a.y) / l, nz = -(b.x - a.x) / l, q = put(a.x, yb, a.y, nx, 0, nz, col, u, 0, ty, id);
      put(b.x, yb, b.y, nx, 0, nz, col, u + l, 0, ty, id); put(a.x, y1, a.y, nx, 0, nz, col, u, y1 - y0, ty, id); put(b.x, y1, b.y, nx, 0, nz, col, u + l, y1 - y0, ty, id); J.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); u += l;
    }
    const f = n === 4 ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(pts, []); let q = v; for (const p of pts) put(p.x, y1, p.y, 0, 1, 0, rc, 0, 0, ty === 4 ? 14 : 10, id); for (const [a, b, c] of f) J.push(q + a, q + b, q + c);
    if (ty === 4) { q = v; for (const p of pts) put(p.x, y0, p.y, 0, -1, 0, col, p.x + 500, p.y + 2500, 15, id); for (const [a, b, c] of f) J.push(q + a, q + b, q + c); }
  }
  const at = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 4, true), color: new THREE.BufferAttribute(Col, 4, true), a: new THREE.BufferAttribute(A, 4) };
  const m = mat(`attribute vec4 a; attribute vec3 color; varying vec4 vA; varying vec3 vC,vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    `varying vec4 vA; varying vec3 vC,vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
    void main(){ vec3 n=normalize(vN); vec3 c=vC; float ty=vA.z, id=floor(vA.w+.5); vec3 e=vec3(0.); float dist=distance(vW,cameraPosition);
     if(ty<7. && ty!=4.){ bool gl=ty>.5&&ty<1.5, lo6=ty>5.5; vec2 s=gl?vec2(1./2.4,1./3.8):lo6?vec2(1./2.9,1./3.1):vec2(1./3.4,1./3.); if(ty>1.5&&ty<5.5) s=vec2(1./7.,1./6.); vec2 q=vA.xy*s, f=fract(q), i=floor(q);
      vec2 lo=gl?vec2(.06,.14):lo6?vec2(.24,.32):vec2(.14,.3), hi=gl?vec2(.94,.95):lo6?vec2(.78,.8):vec2(.86,.82); vec2 w=fwidth(q); float aa=clamp(1.3-max(w.x,w.y)*1.6,0.,1.);
      bool shop=lo6&&vA.y<3.3&&h2(vec2(id,7.))<.62; float win,avg; float r=h2(i+id*3.);
      if(shop){ vec2 g=vec2(fract(vA.x/5.2),vA.y); float un=floor(vA.x/5.2); vec3 sg=.5+.42*cos(6.28*(h2(vec2(un,id))+vec3(0.,.33,.67))); sg=mix(sg,vec3(.93),step(.7,h2(vec2(id,un+3.))));
       float pane=step(.05,g.x)*step(g.x,.95)*step(.25,g.y)*step(g.y,2.35); float sign_=step(.03,g.x)*step(g.x,.97)*step(2.5,g.y)*step(g.y,3.2); float op=step(.3,h2(vec2(un+9.,id)));
       c=mix(c*.8,vec3(.16,.2,.24)+uHor*.12,pane); c=mix(c,sg,sign_); e+=(sg*sign_*.85+vec3(1.,.82,.55)*pane*.75)*op*uNight; }
      else { win=step(lo.x,f.x)*step(f.x,hi.x)*step(lo.y,f.y)*step(f.y,hi.y); avg=(hi.x-lo.x)*(hi.y-lo.y); float k=mix(avg,win,aa);
       float fr=(step(lo.x-.04,f.x)*step(f.x,hi.x+.04)*step(lo.y-.05,f.y)*step(f.y,hi.y+.05)-win)*aa; c*=1.+fr*.13; c*=1.-.1*aa*step(.94,f.y); if(!gl) c*=1.-.08*aa*step(hi.x,f.x)*step(.5,fract(q.x*.25));
       vec3 gc=mix(uTop,uHor,.35+.35*r*aa)*.55+vec3(.05,.07,.1); gc*=1.-.25*aa*step(.48,f.x)*step(f.x,.52); c=mix(c,gc,k*(gl?.66:.8)); float on=mix(.35,step(lo6?.7:.62,r),aa); e=mix(vec3(1.,.72,.38),vec3(.85,.9,1.),step(.88,r))*on*k*uNight*(lo6?.7:.85)*(.75+.25*h2(i.yx+id)); }
      c*=mix(.72,1.,smoothstep(0.,lo6?5.:16.,vA.y)); }
     else if(ty>9.5&&ty<10.5) c*=.93+.07*h2(floor(vW.xz*.7));
     vec3 o=lit(c,n); if(ty>.5&&ty<5.5) e+=vec3(.1,.13,.25)*uNight*.8;
     if(ty>3.5&&ty<4.5) e+=vec3(.3,.5,1.)*uNight;
     if(ty>14.5){ vec2 q=floor(vA.xy/2.); float t=floor(uTime*1.5); vec3 l=.5+.5*cos(6.28*(vec3(0.,.33,.67)+dot(q,vec2(.013,.021))+t*.03+h2(q)*.12)); e+=l*(.12+uNight*.9); }
     o+=c*uNight*vec3(.2,.14,.08)*(1.-smoothstep(0.,9.,vW.y))*step(ty,7.);
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`, { side: THREE.DoubleSide });
  I.forEach((ix, k) => { const g = new THREE.BufferGeometry(); for (const q in at) g.setAttribute(q, at[q]); g.setIndex(new THREE.BufferAttribute(new Uint32Array(ix), 1)); const cs = addChunks(scene, g, m, k ? 350 : 700, k ? 750 : 0); W.chunks.push(...cs); cs.forEach((c) => addShadow(scene, W, c, k ? 300 : 450)); });
}

/* 광안대교 현수교 구간: 실제 주탑 위치(500 m 간격) */
function buildBridge(D, roads, scene, st, W) {
  const [dx0, dz0] = D.meta.dom, px = (x, z) => [dx0 + x * 1.2195 / .35, dz0 + z * 1.2195 / .35];
  const spots = [[731, 814], [695, 861], [605, 973], [569, 1020]].map((a) => px(...a)); const o = {};
  const deck = spots.map(([x, z]) => { const r = []; for (const e of roads.edges) if (e.name === '광안대로' && e.hi > 15) { let bd = 1e9, bs = 0; for (let s = 0; s < e.len; s += 6) { roads.at(e, s, o); const d = Math.hypot(o.x - x, o.z - z); if (d < bd) { bd = d; bs = s; } } if (bd < 60) { roads.at(e, bs, o); r.push({ ...o, w: e.w }); } } r.sort((a, b) => a.y - b.y); return r; });
  if (deck.some((d) => d.length < 2)) { console.warn('bridge decks missing', deck.map((d) => d.length)); return; }
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z), ctr = deck.map((d) => v3((d[0].x + d[d.length - 1].x) / 2, 0, (d[0].z + d[d.length - 1].z) / 2));
  const ax = ctr[3].clone().sub(ctr[0]).normalize(), rt = v3(-ax.z, 0, ax.x), ry = -Math.atan2(ax.z, ax.x);
  const sep = Math.abs((deck[1][0].x - deck[1].at(-1).x) * rt.x + (deck[1][0].z - deck[1].at(-1).z) * rt.z), hw = (sep + 11) / 2 + 1.6;
  const white = '#dfe5ea', top = 112, lights = [];
  for (const k of [1, 2]) { const c = ctr[k]; for (const s of [-1, 1]) { const q = c.clone().addScaledVector(rt, s * hw); st.box(q.x, top / 2 - 2, q.z, 5, top + 4, 3.6, white, ry); for (let y = 8; y < top; y += 9) lights.push(q.x, y, q.z, 0); }
    for (const y of [33, 62, 88, 108]) st.box(c.x, y, c.z, 3.6, 4.5, hw * 2, white, ry); st.box(c.x, 1, c.z, 26, 6, hw * 2 + 18, '#a8adb0', ry); }
  for (const k of [0, 3]) st.box(ctr[k].x, 7, ctr[k].z, 34, 17, hw * 2 + 4, '#b5b9bc', ry);
  const span = (a, b, ya, yb, sag, n) => { for (const s of [-1, 1]) { let p = null; for (let i = 0; i <= n; i++) { const t = i / n, q = a.clone().lerp(b, t).addScaledVector(rt, s * hw); q.y = ya + (yb - ya) * t - sag * 4 * t * (1 - t); if (p) st.bar(p, q, .9, white); if (i && i < n) st.bar(q, v3(q.x, 25, q.z), .22, white); lights.push(q.x, q.y + .8, q.z, 1); p = q; } } };
  const L = (i, j) => ctr[i].distanceTo(ctr[j]);
  span(ctr[1], ctr[2], top, top, top - 32, Math.round(L(1, 2) / 14)); span(ctr[0], ctr[1], 27, top, 14, Math.round(L(0, 1) / 14)); span(ctr[2], ctr[3], top, 27, 14, Math.round(L(2, 3) / 14));
  // 복층 사이 트러스
  const len = L(0, 3), n = Math.round(len / 13); for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const a = ctr[0].clone().addScaledVector(ax, i * len / n).addScaledVector(rt, s * (hw - .8)), b = a.clone().addScaledVector(ax, len / n); const up = i % 2; st.bar(v3(a.x, up ? 24 : 17, a.z), v3(b.x, up ? 17 : 24, b.z), .5, white); if (i % 2) lights.push(a.x, 26, a.z, 2); }
  for (const s of [-1, 1]) for (const y of [16.8, 24]) { const a = ctr[0].clone().addScaledVector(rt, s * (hw - .8)), b = ctr[3].clone().addScaledVector(rt, s * (hw - .8)); st.bar(v3(a.x, y, a.z), v3(b.x, y, b.z), .8, white); }
  const g = new THREE.BufferGeometry(); g.setAttribute('a', new THREE.Float32BufferAttribute(lights, 4)); g.setAttribute('position', new THREE.Float32BufferAttribute(lights.filter((_, i) => i % 4 < 3), 3));
  const m = new THREE.Points(g, mat(`attribute vec4 a; varying vec3 vL; void main(){ vec4 p=viewMatrix*vec4(a.xyz,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(900./-p.z,2.2,9.)*step(.3,uNight);
    float t=fract(uTime*.05+a.x*.0012+a.y*.002); vec3 r=.55+.45*cos(6.28*(t+vec3(0.,.33,.62))); vL=a.w<.5?mix(vec3(1.,.8,.5),r,.4):a.w<1.5?r:vec3(1.,.72,.35); }`,
    `varying vec3 vL; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vL*(1.2-d)*uNight,1.); }`, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); m.frustumCulled = false; scene.add(m);
  W.bridge = { c: ctr[1].clone().lerp(ctr[2], .5), ax, rt };
}

/* 한국식 신호등: 교차로 건너편 가로형(적·황·←·녹)과 정지선 옆 세로형 보조등, 보행 신호등 */
function buildSignals(roads, scene, st, W) {
  const o = {}, heads = [], PO = '#8b9197', BK = '#15181b', signs = [], L = [], A = [], walk = [];
  const clear = (x, z) => { let on = false; roads.each(x, z, (g, s, lat, h, dx, dz, ov) => { if (h < 1 && ov < .5 && Math.abs(lat) < g.w / 2 + 1.5 * roads.bayAt(g, s) + .5) on = true; }); return !on; };
  /** 등 하나: 가운데(x,y,z), 오른쪽(rx,rz), 보는 쪽 */
  const head = (a, x, y, z, dx, dz, vert, rs) => {
    const rx = -dz, rz = dx, ry = Math.atan2(-dx, -dz), four = a.four && !rs, n = four ? 4 : 3, ks = rs ? ['r', 'y', 'R'] : four ? ['r', 'y', 'l', 'g'] : ['r', 'y', 'g'], P = vert ? .36 : .46, R = vert ? .13 : .17, W2 = n * P + .1, ids = {};
    if (vert) st.box(x, y, z, .42, W2, .2, BK, ry); else { st.box(x, y, z, W2, .5, .22, BK, ry); st.box(x + dx * .13, y, z + dz * .13, W2 + .24, .74, .03, '#0c0e10', ry); }
    ks.forEach((k, i) => { const q = (i - (n - 1) / 2) * P, px = x + (vert ? 0 : rx * q) - dx * .125, pz = z + (vert ? 0 : rz * q) - dz * .125, py = y - (vert ? q : 0); st.box(px - dx * .13, py + R + .015, pz - dz * .13, R * 1.9, .02, .26, BK, ry); const T = k === 'l' || k === 'R' ? A : L; ids[k] = T.length; T.push([px, py, pz, ry, R, k === 'R']); }); heads.push({ a, ids, st: '', rs });
  };
  for (const s of roads.signals) {
    for (const a of s.ap) {
      const e = a.e, sEnd = a.dir > 0 ? e.len - a.off : a.off; roads.at(e, sEnd, o); const dx = o.dx * a.dir, dz = o.dz * a.dir, cx = o.x, cz = o.z, bay = a.bay ? 1.5 : 0; a.four = !!(a.mv & 1) && !a.perm;
      const n = a.lanes.length, lo = roads.laneOff(e, a.bay ? -1 : 0, sEnd), hi = roads.laneOff(e, e.lanes - 1, sEnd); let r = e.w / 2 + bay + 1.1, f, x, z; const far = a.rt[2];
      if (far) { roads.at(far.e, far.dir > 0 ? far.s0 : far.e.len - far.s0, o); f = (o.x - cx) * dx + (o.z - cz) * dz + 1.5; const q = -(o.x - cx) * dz + (o.z - cz) * dx; r = Math.max(hi + 2, q + far.e.w / 2 + 1.5 * roads.bayAt(far.e, far.dir > 0 ? far.s0 : far.e.len - far.s0) + 1.1); } else f = a.off * 2 + 3;
      for (let k = 0; k < 14; k++) { x = cx + dx * f - dz * r; z = cz + dz * f + dx * r; if (clear(x, z)) break; if (k % 3 === 2) f += 2.5; else r += 1.2; }
      const ry = Math.atan2(-dx, -dz), H = 5.7, tip = Math.min(r - 1.2, n > 2 ? lo + 1 : lo - .2), arm = r - tip; st.box(x, 3.3, z, .24, 6.6, .24, PO); st.box(x + dz * arm / 2, H + .42, z - dx * arm / 2, arm, .13, .13, PO, ry); st.box(x + dz * 1.2, H + .75, z - dx * 1.2, 2.5, .06, .06, PO, ry, 0, -.28);
      const at = (l) => [x + dz * (r - l), H, z - dx * (r - l)], hs = n > 2 && hi - lo > 5 ? [lo + 1.1, hi - .3] : [(lo + hi) / 2]; for (const l of hs) { const [hx, hy, hz] = at(Math.min(l, r - 1.4)); head(a, hx, hy, hz, dx, dz, false); }
      if (a.perm) { const [hx, hy, hz] = at(Math.min(hs[0] + 1.35, r - .8)); signs.push([hx - dx * .1, hy, hz - dz * .1, ry, 0]); st.box(hx, hy, hz, .74, .74, .05, '#dfe3e6', ry); }
      // 우회전 전용 차로가 있는 곳만: 정지선 옆 우회전 신호등
      if (!a.rs) continue; let rr = e.w / 2 + bay + .8, qx, qz; for (let k = 0; k < 8; k++) { qx = cx - dx * .4 - dz * rr; qz = cz - dz * .4 + dx * rr; if (clear(qx, qz)) break; rr += .9; } st.box(qx, 1.9, qz, .13, 3.8, .13, PO); head(a, qx - dx * .18, 3.1, qz - dz * .18, dx, dz, true, true); signs.push([qx - dx * .24, 3.95, qz - dz * .24, ry, 1]); st.box(qx - dx * .1, 3.95, qz - dz * .1, 1.04, .4, .05, '#dfe3e6', ry);
    }
    // 보행 신호: 횡단보도 양쪽 끝에서 건너편을 본다
    for (const x of s.xw) { const e = x.e, q = x.b ? e.len - x.off + 4.2 : x.off - 4.2; if (q < 0 || q > e.len) continue; roads.at(e, q, o); const w = e.w / 2 + 1.5 * roads.bayAt(e, q) + .9, px = -o.dz, pz = o.dx, cx = o.x, cz = o.z;
      for (const sd of [-1, 1]) { const hx = cx + px * w * sd, hz = cz + pz * w * sd; if (!clear(hx, hz)) continue; const dx = px * sd, dz = pz * sd, ry = Math.atan2(-dx, -dz); st.box(hx, 1.5, hz, .1, 3, .1, PO); st.box(hx, 2.75, hz, .34, .7, .18, BK, ry); const ids = [L.length, L.length + 1]; for (const k of [0, 1]) L.push([hx - dx * .1, 2.91 - k * .32, hz - dz * .1, ry, .11]); walk.push({ s, x, ids, st: -1 }); } }
  }
  const col = (g) => { g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count * 3).fill(1), 3)); return g; }, m = new THREE.Matrix4(), c = new THREE.Color(), v = new THREE.Vector3();
  const inst = (g, T) => { const im = new THREE.InstancedMesh(col(g), glowMat(), Math.max(1, T.length)); im.frustumCulled = false; T.forEach(([x, y, z, ry, R, flip], i) => { m.makeRotationY(ry); if (flip) m.multiply(new THREE.Matrix4().makeRotationZ(Math.PI)); m.scale(v.set(R, R, R)).setPosition(x, y, z); im.setMatrixAt(i, m); im.setColorAt(i, c.set('#1a1a1a')); }); scene.add(im); return im; };
  const arrow = new THREE.ShapeGeometry(new THREE.Shape([[-1, 0], [-.15, .8], [-.15, .32], [.95, .32], [.95, -.32], [-.15, -.32], [-.15, -.8]].map(([x, y]) => new THREE.Vector2(x, y)))), li = inst(new THREE.CircleGeometry(1, 12), L), ai = inst(arrow, A);
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#1c58b8'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(6, 6, 116, 116); g.lineWidth = 11; g.beginPath(); g.moveTo(86, 74); g.lineTo(86, 40); g.lineTo(48, 40); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(26, 40); g.lineTo(52, 20); g.lineTo(52, 60); g.fill(); g.font = 'bold 34px PlexKR, sans-serif'; g.textAlign = 'center'; g.fillText('비보호', 64, 110); const tx = new THREE.CanvasTexture(cv), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(.7, .7), new THREE.MeshBasicMaterial({ map: tx }), Math.max(1, signs.length)); const SG = signs.filter((q) => !q[4]); im.count = SG.length; SG.forEach(([x, y, z, ry], i) => im.setMatrixAt(i, m.makeRotationY(ry).setPosition(x, y, z))); im.frustumCulled = false; scene.add(im);
    const RS = signs.filter((q) => q[4]), c2 = document.createElement('canvas'); c2.width = 256; c2.height = 96; const h = c2.getContext('2d'); h.fillStyle = '#fff'; h.fillRect(0, 0, 256, 96); h.strokeStyle = '#111'; h.lineWidth = 5; h.strokeRect(5, 5, 246, 86); h.fillStyle = '#111'; h.font = 'bold 42px PlexKR, sans-serif'; h.textAlign = 'center'; h.fillText('우회전 신호', 128, 63); const i2 = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, .37), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c2) }), Math.max(1, RS.length)); i2.count = RS.length; RS.forEach(([x, y, z, ry], i) => i2.setMatrixAt(i, m.makeRotationY(ry).setPosition(x, y, z))); i2.frustumCulled = false; scene.add(i2); }
  const ON = { r: '#ff3020', y: '#ffb31c', g: '#1fff8a', l: '#1fff8a' }, OFF = { r: '#34100e', y: '#33260d', g: '#0c2a1c', l: '#0c2a1c' }, q = {}; let fr = 0; W.heads = heads;
  W.updateSignals = (t) => {
    if (fr++ % 5) return; let ch = false;
    for (const h of heads) { sigState(h.a, t, q); if (h.rs) { const k = 'R' + q.r; if (k !== h.st) { h.st = k; ch = true; li.setColorAt(h.ids.r, c.set(q.r ? OFF.r : ON.r)); li.setColorAt(h.ids.y, c.set(q.r === 1 ? ON.y : OFF.y)); ai.setColorAt(h.ids.R, c.set(q.r === 2 ? ON.l : OFF.l)); } continue; } const go = h.a.mv & 2 ? q.s === 2 : q.l === 2, ye = q.s === 1 || q.l === 1 && q.s !== 2, ar = h.a.four && q.l === 2, on = { g: go && !(ar && !(h.a.mv & 2)), l: ar, y: ye, r: !go && !ye || ar && q.s !== 2 && !ye }, k = (on.r ? 'r' : '') + (on.y ? 'y' : '') + (on.l ? 'l' : '') + (on.g ? 'g' : ''); if (k === h.st) continue; h.st = k; ch = true; for (const n in h.ids) (n === 'l' ? ai : li).setColorAt(h.ids[n], c.set(on[n] ? ON[n] : OFF[n])); }
    for (const w of walk) { walkState(w.s, w.x, t, q); const k = q.s === 1 ? (t * 2 % 2 < 1 ? 1 : 3) : q.s; if (k === w.st) continue; w.st = k; ch = true; li.setColorAt(w.ids[0], c.set(k ? '#34100e' : '#ff3020')); li.setColorAt(w.ids[1], c.set(k === 1 || k === 2 ? '#1fff8a' : '#0c2a1c')); }
    if (ch) { li.instanceColor.needsUpdate = true; if (ai.instanceColor) ai.instanceColor.needsUpdate = true; }
  };
  W.updateSignals(0);
}

/* 가로수·가로등: 카메라 근처만 인스턴스로 */
function buildProps(D, scene, W) {
  const cyl = (r0, r1, h, n) => new THREE.CylinderGeometry(r0, r1, h, n), M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const t0 = new Boxes().add(cyl(.12, .17, 2.6, 5), M4(0, 1.3, 0), '#6b543f').add(new THREE.IcosahedronGeometry(1.75, 0), M4(0, 3.9, 0), '#5f8f4c').add(new THREE.IcosahedronGeometry(1.1, 0), M4(.5, 5, .3), '#6d9d55').geo();
  const palm = new Boxes().add(cyl(.13, .2, 6.4, 5), M4(0, 3.2, 0), '#8a7356'); for (let i = 0; i < 7; i++) palm.add(new THREE.ConeGeometry(.42, 2.6, 3), new THREE.Matrix4().makeRotationY(i * .9).multiply(new THREE.Matrix4().makeTranslation(1.15, 6.15, 0)).multiply(new THREE.Matrix4().makeRotationZ(-1.95)), '#4f8a45');
  const pine = new Boxes().add(cyl(.15, .2, 2, 5), M4(0, 1, 0), '#5d4736').add(new THREE.ConeGeometry(2.1, 4.4, 6), M4(0, 4, 0), '#3f6d3f').add(new THREE.ConeGeometry(1.5, 3, 6), M4(0, 6.2, 0), '#4a7a45');
  const lamp = new Boxes().box(0, 3.7, 0, .14, 7.4, .14, '#7f868d').box(0, 7.4, -1, .1, .1, 2.1, '#7f868d').geo(), head = new Boxes().box(0, 7.32, -1.8, .3, .1, .75, '#ffffff').geo();
  const mk = (g, m, n) => { const i = new THREE.InstancedMesh(g, m, n); i.count = 0; i.frustumCulled = false; scene.add(i); return i; };
  const om = objMat(), N = 420, T = [mk(t0, om, N), mk(palm.geo(), om, N), mk(pine.geo(), om, N)], LP = mk(lamp, om, 260), LH = mk(head, mat(OBJ_V, `varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }`), 260);
  const pool = mk(new THREE.PlaneGeometry(19, 19).rotateX(-Math.PI / 2).translate(0, .06, -2.6), mat(`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`, `varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }`, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -12 }), 260);
  W.pool = pool; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const t of [...T, LP]) addShadow(scene, W, t);
  let lx = 1e9, lz = 1e9;
  W.updateProps = (x, z, R) => {
    if (Math.hypot(x - lx, z - lz) < 25) return; lx = x; lz = z; const c = [0, 0, 0], a = D.trees;
    for (let i = 0; i < a.length; i += 3) { const dx = a[i] - x, dz = a[i + 1] - z; if (dx * dx + dz * dz > R * R) continue; const k = a[i + 2]; if (c[k] >= N) continue; const r = Math.abs(Math.sin(i * 7.7)), sc = .8 + r * .5; m.compose(p.set(a[i], W.hill(a[i], a[i + 1]), a[i + 1]), q.setFromAxisAngle(up, r * 40), s.set(sc, sc, sc)); T[k].setMatrixAt(c[k]++, m); }
    T.forEach((t, k) => { t.count = c[k]; t.instanceMatrix.needsUpdate = true; }); let n = 0; const b = D.lamps;
    for (let i = 0; i < b.length && n < 260; i += 4) { const dx = b[i] - x, dz = b[i + 2] - z; if (dx * dx + dz * dz > R * R) continue; m.makeRotationY(Math.atan2(-Math.cos(b[i + 3]), -Math.sin(b[i + 3]))).setPosition(b[i], b[i + 1], b[i + 2]); LP.setMatrixAt(n, m); LH.setMatrixAt(n, m); pool.setMatrixAt(n, m); n++; }
    for (const t of [LP, LH, pool]) { t.count = n; t.instanceMatrix.needsUpdate = true; }
  };
}
