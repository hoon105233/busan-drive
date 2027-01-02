import './three-setup.js';
import * as THREE from 'three';
import { sigState, walkState, loadData } from './data.js';

const C = (h) => new THREE.Color(h);
export const TIMES = {
  day: { top: C('#3f86cf'), hor: C('#c9dfe9'), fog: C('#bcd3df'), sun: C('#fff4dc'), sunD: new THREE.Vector3(.5, .75, .45).normalize(), sh: [.5 / .75, .45 / .75, .34], amb: .62, dif: .5, tint: C('#ffffff'), night: 0, sea: C('#2f6f93') },
  dusk: { top: C('#2b3a78'), hor: C('#f59a62'), fog: C('#b0849a'), sun: C('#ffb27a'), sunD: new THREE.Vector3(-.85, .16, .3).normalize(), sh: [-1.7, .6, .24], amb: .5, dif: .5, tint: C('#e6cfd8'), night: .55, sea: C('#3c4a7a') },
  night: { top: C('#060a1e'), hor: C('#232c5c'), fog: C('#151c40'), sun: C('#8fa4e0'), sunD: new THREE.Vector3(.4, .7, -.5).normalize(), sh: [0, 0, 0], amb: .27, dif: .13, tint: C('#aab6ec'), night: 1, sea: C('#0c1534') },
};
export const U = {
  uTop: { value: C('#000') }, uHor: { value: C('#000') }, uFog: { value: C('#000') }, uSun: { value: C('#fff') }, uSunD: { value: new THREE.Vector3(0, 1, 0) },
  uAmb: { value: 1 }, uDif: { value: 1 }, uTint: { value: C('#fff') }, uNight: { value: 0 }, uSea: { value: C('#000') }, uTime: { value: 0 }, uFogD: { value: 1500 },
  uCar: { value: new THREE.Vector4() }, uCarY: { value: 0 }, uBeam: { value: 0 }, uNz: { value: null }, uSg: { value: null }, uNm: { value: null }, uSh: { value: new THREE.Vector3() },
};
export function setTime(k) { const t = TIMES[k]; U.uTop.value.copy(t.top); U.uHor.value.copy(t.hor); U.uFog.value.copy(t.fog); U.uSun.value.copy(t.sun); U.uSunD.value.copy(t.sunD); U.uAmb.value = t.amb; U.uDif.value = t.dif; U.uTint.value.copy(t.tint); U.uNight.value = t.night; U.uSea.value.copy(t.sea); U.uSh.value.set(...t.sh); }

const COMMON = `
uniform vec3 uTop,uHor,uFog,uSun,uSunD,uTint,uSea,uSh; uniform float uAmb,uDif,uNight,uTime,uFogD,uCarY,uBeam; uniform vec4 uCar;
vec3 fogit(vec3 c,vec3 w){ float d=distance(w,cameraPosition); float f=1.-exp(-d/uFogD*sqrt(d/uFogD)); return mix(c,uFog,min(f,.9)); }
vec3 lit(vec3 c,vec3 n){ return c*(uTint*uAmb*(.8+.2*n.y)+uSun*uDif*max(dot(n,uSunD),0.))*1.25; }
float beam(vec3 w){ if(uBeam<.5) return 0.; vec2 d=w.xz-uCar.xy; float f=dot(d,uCar.zw); float s=abs(d.x*uCar.w-d.y*uCar.z);
  float b=smoothstep(1.5,7.,f)*(1.-smoothstep(22.*uBeam,60.*uBeam,f))*(1.-smoothstep(.35,1.,s/(2.2+f*.33))); return b*(1.-smoothstep(1.5,4.,abs(w.y-uCarY))); }`;
export const mat = (vs, fs, o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, ...(o.uniforms || {}) }, vertexShader: COMMON + vs, fragmentShader: COMMON + fs, ...o, ...(o.uniforms ? { uniforms: { ...U, ...o.uniforms } } : {}) });

/* 정점 색 + 인스턴스 색을 쓰는 공용 재질 */
export const OBJ_V = `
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
function addChunks(add, g, m, size, far, order = 0) {
  const p = g.attributes.position, ix = g.index.array, cells = new Map();
  for (let i = 0; i < ix.length; i += 3) { const k = Math.floor((p.getX(ix[i]) + p.getX(ix[i + 1]) + p.getX(ix[i + 2])) / 3 / size) * 1000 + Math.floor((p.getZ(ix[i]) + p.getZ(ix[i + 1]) + p.getZ(ix[i + 2])) / 3 / size); let c = cells.get(k); if (!c) cells.set(k, c = []); c.push(ix[i], ix[i + 1], ix[i + 2]); }
  return addCells(add, g, m, [...cells.values()], far, order);
}
/** lists: 칸마다 삼각형 목록 */
function addCells(add, g, m, lists, far, order = 0) {
  let n = 0; for (const c of lists) n += c.length; const p = g.attributes.position, all = new (p.count < 65536 ? Uint16Array : Uint32Array)(n), ib = new THREE.BufferAttribute(all, 1), out = [], v = new THREE.Vector3(); let o = 0;
  for (const c of lists) {
    all.set(c, o); const q = new THREE.BufferGeometry(); for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); q.setIndex(ib); q.setDrawRange(o, c.length); o += c.length;
    const b = new THREE.Box3(); for (let k = 0; k < c.length; k++) { const i = c[k]; b.expandByPoint(v.set(p.getX(i), p.getY(i), p.getZ(i))); } q.boundingSphere = b.getBoundingSphere(new THREE.Sphere());
    const h = new THREE.Mesh(q, m); h.renderOrder = order; h.matrixAutoUpdate = false; h.userData = { c: q.boundingSphere.center, r: q.boundingSphere.radius, far: typeof far === 'function' ? far(b) : far }; add(h); out.push(h);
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
function addShadow(add, W, m, far) {
  let q = m; if (m.isInstancedMesh) { q = new THREE.InstancedMesh(m.geometry, shadowMat, 1); q.instanceMatrix = m.instanceMatrix; q.frustumCulled = false; q.userData.of = m; }
  else { const g = new THREE.BufferGeometry(); g.setAttribute('position', m.geometry.attributes.position); g.setIndex(m.geometry.index); g.setDrawRange(m.geometry.drawRange.start, m.geometry.drawRange.count); const b = m.geometry.boundingSphere; g.boundingSphere = new THREE.Sphere(b.center, b.radius + 130); q = new THREE.Mesh(g, shadowMat); q.matrixAutoUpdate = false; q.userData = { c: b.center, r: b.radius, far, sh: true }; }
  q.renderOrder = -4; q.layers.set(1); add(q); if (m.isInstancedMesh) W.shadows.push(q); return q;
}

const GROUND_FS = `
uniform vec3 uPal[24]; uniform sampler2D uNz; varying vec2 vU; varying float vK; varying vec3 vW;
void main(){ int k=int(vK+.5); float u=vU.x;
 if(k==8 && mod(u,8.)>3.2) discard;
 if(k==10 && mod(u,1.)>.5) discard;
 if(k>16&&k<19&&!gl_FrontFacing) discard;
 vec3 c=uPal[k]; if(k>19&&k<22&&mod(u,6.)<.9) c=vec3(.92);
 vec3 n=vec3(0.,1.,0.); if(k==13) n=vec3(.3,.3,.3); if(k==14) n=vec3(0.,-1.,0.);
 vec3 n1=texture2D(uNz,vW.xz/5.3).rgb,n2=texture2D(uNz,vW.zx/47.).rgb;
 if(k==5||k==9) c*=.76+.3*n2.r+.2*n1.g; else if(k<4||k==11||k==16) c*=.72+.34*n2.r+.24*n1.g; else if(k>5&&k<11||k==20||k==21) c*=.8+.26*n1.g-.1*step(.62,n1.r); else c*=.86+.16*n2.r+.1*n1.g; if(k==4||k==19){ vec2 b=vW.xz/vec2(.42,.21); b.x+=.5*mod(floor(b.y),2.); vec2 bf=abs(fract(b)-.5); float nb=1.-smoothstep(6.,22.,distance(vW,cameraPosition)); c*=1.-nb*(.14*step(.45,max(bf.x*.98,bf.y))+.1*fract(sin(dot(floor(b),vec2(12.98,78.23)))*43758.5)); vec2 q=abs(fract(vW.xz/1.2)-.5); c*=1.-.13*step(.46,max(q.x,q.y))*(1.-smoothstep(10.,45.,distance(vW,cameraPosition))); }
 vec3 o=lit(c,n);
 o+=c*uNight*vec3(.30,.22,.13)*(k==5||k==4||k>14||k==6||k==7||k==8||k==10?1.:.25);
 if(k==23) o=c*1.1; if(k==22) o*=1.12; o+=c*vec3(1.35,1.25,1.05)*beam(vW)*(.12+uNight*.75)*(k>11&&k<15?.3:1.);
 gl_FragColor=vec4(fogit(o,vW),1.); }`;
const PAL = ['#a9a698', '#7fa468', '#e6d3a0', '#b9b2a6', '#aeaaa1', '#3b3d42', '#eef0ee', '#f2b632', '#eef0ee', '#4a86a8', '#eef0ee', '#5f8a55', '#c7ccd0', '#a4a8ac', '#6d7278', '#d9d6ce', '#6f9a58', '#a9a69d', '#a9a69d', '#bdbab2', '#d9637e', '#1f9a63', '#cfd6d2', '#fff3d2'].map(C);

const FAR = 2500, NEAR = 1150; // 이 거리 안의 칸은 땅·산·고층까지, 이 거리 안은 도로 표시·저층·신호까지 만든다
export function buildWorld(D, roads, scene, base) {
  const W = { shadows: [], near: [], far: [] }, M = D.meta, [OX, OZ, BT] = M.grid;
  // 하늘
  const sky = new THREE.Mesh(new THREE.SphereGeometry(4000, 24, 12), mat(`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=vec4(p.xy,p.w*.99999,p.w); }`,
    `varying vec3 vD; float hh(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1.,0.)),f.x),mix(hh(i+vec2(0.,1.)),hh(i+1.),f.x),f.y); } void main(){ vec3 d=normalize(vD); float h=max(d.y,0.); vec3 c=mix(uHor,uTop,pow(min(h*1.9,1.),.55)); float s=max(dot(d,uSunD),0.); c+=uSun*(pow(s,350.)*.9+pow(s,9.)*.16)*(1.-uNight*.35);
     if(d.y>.03){ vec2 q=d.xz/(d.y+.12)*1.15+uTime*.004; float n=vn(q)*.55+vn(q*2.3+3.)*.28+vn(q*5.1)*.17; float k=smoothstep(.52,.8,n)*smoothstep(.03,.2,d.y); vec3 cc=mix(uFog*1.08,uSun*uTint,.55)*(1.-uNight*.62); c=mix(c,cc,k*(.75-.35*uNight)); }
     c=mix(uFog,c,smoothstep(-.01,.09,d.y)); vec3 q=floor(d*170.); float r=fract(sin(dot(q,vec3(12.98,78.2,37.7)))*43758.5); c+=step(.9975,r)*step(.9,uNight)*smoothstep(.08,.4,d.y)*.7; gl_FragColor=vec4(c,1.); }`, { side: THREE.BackSide, depthWrite: false }));
  sky.frustumCulled = false; sky.renderOrder = 6; scene.add(sky);
  // 바다
  const seaMat = mat(`varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`,
    `varying vec3 vW; void main(){ vec3 v=normalize(cameraPosition-vW); float d=distance(vW,cameraPosition); float a=1.-smoothstep(60.,900.,d); vec2 p=vW.xz;
     vec3 n=normalize(vec3((sin(p.x*.21+uTime*.9)+sin(p.y*.33+p.x*.1+uTime*1.3))*.05*a,1.,(sin(p.y*.27-uTime*1.1)+sin(p.x*.4-p.y*.17+uTime))*.05*a));
     float f=pow(1.-max(dot(n,v),0.),4.); vec3 c=mix(uSea,mix(uHor,uTop,.35),f*.75); float s=max(dot(reflect(-v,n),uSunD),0.); c+=uSun*pow(s,90.)*.5; gl_FragColor=vec4(fogit(c,vW),1.); }`);
  // 물 모양은 칸마다 따로 있다. 칸이 없거나 아직 안 온 자리는 네모난 바다로 채운다
  const sea = new THREE.Mesh(new THREE.BufferGeometry(), seaMat); sea.frustumCulled = false; sea.matrixAutoUpdate = false;
  const fillSea = (ci, cj) => { const p = [], ix = [], R = 5; for (let i = ci - R; i <= ci + R; i++) for (let j = cj - R; j <= cj + R; j++) { if (tiles.get(i * 1000 + j)?.seaOk) continue; const x = OX + i * BT, z = OZ + j * BT, k = p.length / 3; p.push(x, -3, z, x + BT, -3, z, x, -3, z + BT, x + BT, -3, z + BT); ix.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } sea.geometry.dispose(); const g = sea.geometry = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); };
  sea.renderOrder = 5; scene.add(sea);
  const coastMat = mat(`varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `varying vec3 vW; void main(){ gl_FragColor=vec4(fogit(lit(vec3(.52,.52,.5),vec3(0.,.6,.3)),vW),1.); }`, { side: THREE.DoubleSide });
  // 땅·도로·차선: 한 타일 = 그리기 한 번 (순서대로 덧칠)
  const pal = { uPal: { value: PAL } };
  // 땅은 깊이를 남겨 바다·하늘이 가려진 곳을 다시 칠하지 않게 하고, 그 위 도로·차선은 덧칠만 한다
  const GV = `attribute vec4 a; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vec4 p=modelMatrix*vec4(a.x/80.,a.w>14.5&&a.w<19.5&&a.w!=17.?.14:0.,a.y/80.,1.); vW=p.xyz; vU=vec2(a.z/50.,0.); vK=a.w; gl_Position=projectionMatrix*viewMatrix*p; }`;
  const baseM = mat(GV, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 16 }), over = mat(GV, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -16 });
  const em = (extra) => mat(`attribute vec2 b; varying vec2 vU; varying float vK; varying vec3 vW; void main(){ vW=position+vec3(0.,${extra ? '.03' : '0.'},0.); vU=vec2(b.x,0.); vK=b.y; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`, GROUND_FS, { uniforms: pal, side: THREE.DoubleSide, ...(extra ? { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 } : {}) }), deckM = em(0), markM = em(1), boxM = objMat();
  const hillM = mat(`varying vec3 vW,vN; void main(){ vW=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    `varying vec3 vW,vN; void main(){ vec3 n=normalize(vN); vec2 q=floor(vW.xz/9.); float r=fract(sin(dot(q,vec2(12.98,78.23)))*43758.5); vec3 c=mix(vec3(.30,.45,.27),vec3(.40,.53,.31),r*.6+.2*n.y); gl_FragColor=vec4(fogit(lit(c,normalize(n*vec3(2.2,1.,2.2))),vW),1.); }`);
  const tiles = W.tiles = new Map(), bm = buildingMat();
  /** 네모 목록: 좌표는 칸 기준 정수 */
  function quads(t, add, v, kind, u, mt, far, size, order) {
    const n = v.length / 3, p = new Float32Array(n * 3), b = new Float32Array(n * 2), ix = new Uint32Array(n / 4 * 6);
    for (let i = 0; i < n; i++) { p[i * 3] = v[i * 3] / 20 + t.x; p[i * 3 + 1] = v[i * 3 + 1] / 100; p[i * 3 + 2] = v[i * 3 + 2] / 20 + t.z; b[i * 2] = u ? u[i] / 100 : 0; b[i * 2 + 1] = kind[i >> 2]; }
    for (let q = 0, k = 0; q < n; q += 4) { ix[k++] = q; ix[k++] = q + 1; ix[k++] = q + 2; ix[k++] = q + 2; ix[k++] = q + 1; ix[k++] = q + 3; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('b', new THREE.BufferAttribute(b, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1)); return addChunks(add, g, mt, size, far, order);
  }
  /** 먼 칸에도 필요한 것: 땅, 물, 산, 다리, 고층 건물 */
  function* stepFar(t) {
    const d = t.D, add = (m) => { scene.add(m); t.far.push(m); }, X = t.x, Z = t.z;
    if (d.tv) { const a = [], ix = [];
      for (const [x, z, vo, , io, ino] of d.meta.tiles) { const re = new Map(); let n = 0; for (; n < ino; n++) { const q = d.ti[io + n], o = (vo + q) * 4; if (d.tv[o + 3] !== 0) break; let w = re.get(q); if (w === undefined) { re.set(q, w = a.length / 4); a.push(d.tv[o] + x * 80, d.tv[o + 1] + z * 80, d.tv[o + 2], 0); } ix.push(w); } }
      if (ix.length) { const g = new THREE.BufferGeometry(); g.setAttribute('a', new THREE.Float32BufferAttribute(a, 4)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(X + BT / 2, 0, Z + BT / 2), BT * .72); const m = new THREE.Mesh(g, baseM); m.renderOrder = -6; m.matrixAutoUpdate = false; add(m); } }
    if (d.wv) { const p = [], ix = []; for (const [x, z, vo, vn, io, ino] of d.meta.water) { const b = p.length / 3; for (let i = vo; i < vo + vn; i++) p.push(d.wv[i * 2] / 80 + x, -3, d.wv[i * 2 + 1] / 80 + z); for (let i = io; i < io + ino; i++) ix.push(b + d.wi[i]); }
      for (let i = 0; i < ix.length; i += 3) { const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3; if ((p[b] - p[a]) * (p[c + 2] - p[a + 2]) - (p[b + 2] - p[a + 2]) * (p[c] - p[a]) > 0) { const q = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = q; } } // 위에서만 보이게
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(X + BT / 2, -3, Z + BT / 2), BT * .72); const m = new THREE.Mesh(g, seaMat); m.renderOrder = 5; m.matrixAutoUpdate = false; add(m); }
    t.seaOk = true; W.seaAt = null; yield;
    if (d.coast) { const p = [], c = d.coast; for (let i = 0; i < c.length; i += 4) { const a = c[i], b = c[i + 1], x = c[i + 2], z = c[i + 3]; p.push(a, 0, b, a, -3.2, b, x, 0, z, x, 0, z, a, -3.2, b, x, -3.2, z); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeBoundingSphere(); const m = new THREE.Mesh(g, coastMat); m.renderOrder = 4; m.matrixAutoUpdate = false; m.userData = { c: g.boundingSphere.center, r: g.boundingSphere.radius, far: 2000 }; add(m); }
    if (d.hm) { const G = 50, N = 33, h = (i, j) => d.hm[j * N + i] / 10, pos = [], nor = [], idx = [], id = new Int32Array(N * N).fill(-1);
      const V = (i, j) => { const k = j * N + i; if (id[k] < 0) { id[k] = pos.length / 3; const y = h(i, j); pos.push(X + (i - 1) * G, y > 0 ? y : -.6, Z + (j - 1) * G); const a = h(i - 1, j) - h(i + 1, j), b = h(i, j - 1) - h(i, j + 1), l = Math.hypot(a, 2 * G, b); nor.push(a / l, 2 * G / l, b / l); } return id[k]; };
      for (let j = 1; j < N - 2; j++) for (let i = 1; i < N - 2; i++) if (Math.max(h(i, j), h(i + 1, j), h(i, j + 1), h(i + 1, j + 1)) > .4) { const a = V(i, j), b = V(i + 1, j), c = V(i, j + 1), e = V(i + 1, j + 1); idx.push(a, c, b, b, c, e); }
      if (idx.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere(); const m = new THREE.Mesh(g, hillM); m.matrixAutoUpdate = false; add(m); } }
    yield;
    if (d.ev) { const cs = quads(t, add, d.ev, d.ek, null, deckM, (b) => b.max.y > 32 ? 0 : 1800, 500, 0); cs.forEach((c) => c.geometry.boundingSphere.center.y > 1 && addShadow(add, W, c, 420)); yield; }
    yield* buildBuildings(d, t, add, W, bm, false);
  }
  /** 가까운 칸에만 필요한 것 */
  function* stepNear(t) {
    const d = t.D, add = (m) => { scene.add(m); t.near.push(m); }, st = new Boxes();
    if (d.tv) for (const [x, z, vo, vn, io, ino] of d.meta.tiles) {
      const src = d.ti.subarray(io, io + ino); let n = 0; while (n < ino && d.tv[(vo + src[n]) * 4 + 3] === 0) n += 3; if (n >= ino) continue;
      const g = new THREE.BufferGeometry(); g.setAttribute('a', new THREE.BufferAttribute(d.tv.subarray(vo * 4, (vo + vn) * 4), 4)); g.setIndex(new THREE.BufferAttribute(src, 1)); g.setDrawRange(n, ino - n); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(330, 0, 330), 440);
      const m = new THREE.Mesh(g, over); m.position.set(x, 0, z); m.renderOrder = -5; m.matrixAutoUpdate = false; m.updateMatrix(); m.userData = { c: new THREE.Vector3(x + 330, 0, z + 330), r: 440, far: 1300 }; add(m);
    }
    yield; if (d.mv) { quads(t, add, d.mv, d.mk, d.mu, markM, 1100, 500, 1); yield; }
    if (d.pill) for (let i = 0; i < d.pill.length; i += 5) { const [x, y, z, a, w] = d.pill.subarray(i, i + 5); st.box(x, (y - 4) / 2, z, 2, y + 4, 2, '#9a9ea2', -a); st.box(x, y - .5, z, 2, 1.1, w * .9, '#9a9ea2', -a); }
    yield; const R = roads.byTile.get(t.k), o = {};
    // 끊긴 고가 도로는 공사 막음벽으로 막는다
    if (R) for (const e of R.e) if (e.hi > 3 && e.len > 25) for (const [n, s] of [[e.a, 1.5], [e.b, e.len - 1.5]]) if (roads.deg[n] === 1) { roads.at(e, s, o); if (o.y < 3) continue; const ry = Math.atan2(o.dx, o.dz), k = Math.round(e.w / 1.2), rx = Math.cos(ry), rz = -Math.sin(ry); for (let i = 0; i < k; i++) { const t = (i + .5 - k / 2) * e.w / k; st.box(o.x + rx * t, o.y + .55, o.z + rz * t, e.w / k, 1.1, .5, i % 2 ? '#f4f1ea' : '#e2622b', ry); } }
    if (R?.s.length) yield* W.signalTile(t, R.s, st, add);
    if (st.i.length) { const cs = addChunks(add, st.geo(), boxM, 500, 900); cs.forEach((c) => addShadow(add, W, c, 420)); } yield;
    yield* buildBuildings(d, t, add, W, bm, true); yield* W.propTile(t, add); yield* W.streetTile(t, R, add);
  }
  const drop = (t, L) => { for (const m of t[L]) { scene.remove(m); m.geometry.dispose(); m.dispose?.(); } t[L].length = 0; };
  const box = (t, x, z) => Math.hypot(Math.max(t.x - x, 0, x - t.x - BT), Math.max(t.z - z, 0, z - t.z - BT));
  let flying = 0, lx = 1e9, lz = 1e9, want = []; W.err = 0;
  /** 둘레의 칸을 고르고, 멀어진 칸은 버린다 */
  W.stream = (x, z) => {
    W.px = x; W.pz = z; if (Math.hypot(x - lx, z - lz) > 60) {
      lx = x; lz = z; want = []; for (let i = Math.floor((x - FAR - OX) / BT); i <= Math.floor((x + FAR - OX) / BT); i++) for (let j = Math.floor((z - FAR - OZ) / BT); j <= Math.floor((z + FAR - OZ) / BT); j++) { const k = i * 1000 + j, n = i + '_' + j; if (!M.tiles[n]) continue; let t = tiles.get(k); const d = box(t || { x: OX + i * BT, z: OZ + j * BT }, x, z); if (d > FAR) continue; if (!t) tiles.set(k, t = { k, n, x: OX + i * BT, z: OZ + j * BT, st: 0, nst: 0, far: [], near: [], lists: {} }); want.push(t); }
      for (const t of [...tiles.values()]) { const d = box(t, x, z); if (t.nst && d > NEAR + 450) { drop(t, 'near'); t.nst = 0; t.lists = {}; t.ng = null; } if (d > FAR + 700) { drop(t, 'far'); t.dead = true; tiles.delete(t.k); roads.tiles.delete(t.k); roads.lk = null; W.seaAt = null; } }
    }
    const ci = Math.floor((x - OX) / BT), cj = Math.floor((z - OZ) / BT); if (W.seaAt !== ci * 1000 + cj) { W.seaAt = ci * 1000 + cj; fillSea(ci, cj); }
    for (const t of want) t.d = box(t, x, z); want.sort((a, b) => a.d - b.d);
    for (const t of want) { if (flying > 4) break; if (t.st || t.wait > performance.now()) continue; t.st = 1; flying++; loadData(base + 't/' + t.n + '.bin?v=' + M.tiles[t.n]).then((d) => { flying--; W.err = 0; if (t.dead) return; t.D = d; t.st = 2; roads.tiles.set(t.k, d); roads.lk = null; }, () => { flying--; t.st = 0; W.err++; t.wait = performance.now() + 2500; }); }
  };
  /** 정해진 시간(ms)만큼만 칸을 만든다: 가까운 칸부터 */
  W.work = (ms) => {
    const T = performance.now(); do {
      let g = null; for (const t of want) { if (t.dead) continue; if (t.st === 2) { t.fg = stepFar(t); t.st = 3; } if (t.st === 3) { g = [t, 'fg']; break; } if (t.st === 4 && t.d < NEAR) { if (!t.nst) { t.ng = stepNear(t); t.nst = 1; } if (t.nst === 1) { g = [t, 'ng']; break; } } }
      if (!g) return false; const t = g[0]; if (t[g[1]].next().done) { if (g[1] === 'fg') t.st = 4; else { t.nst = 2; W.fresh = true; } t[g[1]] = null; }
    } while (performance.now() - T < ms); return true;
  };
  /** 출발할 곳 둘레 R m가 다 준비됐는가 */
  W.ready = (R) => { let n = 0, k = 0; for (const t of want) if (t.d < R) { n += 2; k += (t.st === 4) + (t.nst === 2); } return n ? k / n : 1; };
  W.hill = (x, z) => { const t = tiles.get(roads.tkey(x, z)), hm = t?.D?.hm; if (!hm) return 0; let u = (x - t.x) / 50 + 1, v = (z - t.z) / 50 + 1; const i = Math.floor(u), j = Math.floor(v), h = (i, j) => hm[j * 33 + i] / 10; u -= i; v -= j; return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
  /** 가까운 칸 목록에서 꺼내기 */
  W.each = (name, x, z, R, f) => { for (const t of tiles.values()) { const L = t.lists[name]; if (L && box(t, x, z) < R + 20) L.each(x, z, R, f); } };
  const st = new Boxes(); buildBridge(roads, scene, st, W); { const a = (m) => { scene.add(m); W.far.push(m); }; for (const c of addChunks(a, st.geo(), boxM, 500, (b) => b.max.y > 32 ? 0 : 900)) addShadow(a, W, c, 420); }
  buildSignals(roads, W); buildProps(scene, W);
  /** 멀리 있는 차선·도로 덧칠은 생략 */
  W.cull = (x, z, k = 1) => {
    const on = U.uSh.value.z > 0 && W.shadowOn !== false, f = (L) => { for (let i = 0; i < L.length; i++) { const m = L[i], u = m.userData; if (u.sh && !on) m.visible = false; else if (u.far) m.visible = Math.hypot(u.c.x - x, u.c.z - z) - u.r < u.far * k; else if (u.sh) m.visible = true; } };
    f(W.far); for (const t of tiles.values()) { f(t.far); f(t.near); }
    for (const q of W.shadows) { q.visible = on; if (on) q.count = q.userData.of.count; }
  };
  return W;
}

function* buildBuildings(D, t, add, W, m, lowOnly) {
  const h = D.bh, bp = D.bp; if (!h) return; const nb = h.length / 4, prot = t.prot = [], want = (k) => (h[k + 2] === 6) === lowOnly; let tot = 0; for (let k = 0; k < h.length; k += 4) if (want(k)) tot += h[k + 3] * (h[k + 2] === 4 ? 6 : 5) + (h[k + 2] === 6 || h[k + 2] === 0 ? 40 : 0); if (!tot) return; const X0 = t.x, Z0 = t.z, ID = t.k * 977 % 60000, SZ = lowOnly ? 375 : 750, cells = new Map();
  const P = new Float32Array(tot * 3), N = new Int8Array(tot * 4), Col = new Uint8Array(tot * 4), A = new Uint16Array(tot * 4); let v = 0, o = 0;
  // 아파트는 밝은 도장 벽, 저층은 벽돌·타일·도장 벽
  const pal = [[.90, .88, .83], [.86, .87, .88], [.93, .91, .86], [.84, .80, .73], [.88, .83, .77], [.80, .82, .84]];
  const low = [[.62, .36, .28], [.68, .45, .35], [.86, .83, .77], [.78, .77, .75], [.92, .90, .86], [.58, .57, .56], [.80, .72, .62], [.52, .34, .29], [.88, .86, .80], [.70, .72, .74]], roofs = [[.30, .52, .38], [.33, .56, .42], [.60, .60, .58], [.52, .52, .51], [.36, .50, .40]];
  let wl = 0; const put = (x, y, z, nx, ny, nz, c, u, w, ty, id) => { const f = Math.min(255, Math.floor(wl)); P[v * 3] = x; P[v * 3 + 1] = y; P[v * 3 + 2] = z; N[v * 4] = nx * 127; N[v * 4 + 1] = ny * 127; N[v * 4 + 2] = nz * 127; N[v * 4 + 3] = Math.min(127, (wl - f) * 127); Col[v * 4] = c[0] * 255; Col[v * 4 + 1] = c[1] * 255; Col[v * 4 + 2] = c[2] * 255; Col[v * 4 + 3] = f; A[v * 4] = Math.min(65535, u * 32); A[v * 4 + 1] = Math.min(65535, w * 32); A[v * 4 + 2] = ty; A[v * 4 + 3] = id; return v++; };
  /** 옥상 위 상자(옥탑, 물탱크) */
  const cap = (J, cx, cz, y, w, d, hh, a, c, id) => { const ca = Math.cos(a), sa = Math.sin(a), R = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [cx + ca * i * w / 2 - sa * j * d / 2, cz + sa * i * w / 2 + ca * j * d / 2]); wl = 0; for (let i = 0; i < 4; i++) { const p = R[i], q = R[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l, k = put(p[0], y, p[1], nx, 0, nz, c, 0, 9, 7, id); put(q[0], y, q[1], nx, 0, nz, c, 0, 9, 7, id); put(p[0], y + hh, p[1], nx, 0, nz, c, 0, 9, 7, id); put(q[0], y + hh, q[1], nx, 0, nz, c, 0, 9, 7, id); J.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } const k = put(R[0][0], y + hh, R[0][1], 0, 1, 0, c, 0, 9, 7, id); for (let i = 1; i < 4; i++) put(R[i][0], y + hh, R[i][1], 0, 1, 0, c, 0, 9, 7, id); J.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  for (let b = 0; b < nb; b++) {
    if (b % 60 === 59) yield; const k = b * 4, id = (ID + b) % 65536; if (!want(k)) { o += h[k + 3] * 2; continue; } const y = h[k], H = h[k + 1], ty = h[k + 2], n = h[k + 3], pts = [], fl = []; for (let i = 0; i < n; i++) { pts.push(new THREE.Vector2(bp[o + i * 2] / 8 + X0, bp[o + i * 2 + 1] / 8 + Z0)); fl.push(D.bf[o / 2 + i]); } o += n * 2;
    const s = Math.abs((Math.sin(id * 127.1) * 43758.5) % 1), s2 = (s * 97) % 1; let col = pal[Math.floor(s * 6)], y0 = y, y1 = y + H, rc = col; const ck = Math.floor((pts[0].x - X0) / SZ) * 100 + Math.floor((pts[0].y - Z0) / SZ); let J = cells.get(ck); if (!J) cells.set(ck, J = []);
    if (ty === 1) col = s < .5 ? [.36, .50, .62] : [.45, .56, .62]; if (ty === 2) col = [.80, .84, .88]; if (ty === 3) col = [.88, .87, .85]; if (ty === 5) col = [.75, .83, .84]; rc = col.map((q) => q * .8);
    if (ty === 4) { y0 = 24; y1 = 30; col = rc = [.92, .93, .95]; } if (ty === 6) { col = low[Math.floor(s * 10)]; rc = roofs[Math.floor(s2 * 5)]; }
    if (THREE.ShapeUtils.area(pts) < 0) { pts.reverse(); fl.reverse(); fl.push(fl.shift()); } const yb = y0 - (y > 0 ? 12 : 0), hc = 32 * Math.floor(Math.min(H, 1000) / 2); let u = 0, best = 0, ba = 0, sx = 0, sz = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], l = a.distanceTo(b) || 1, nx = (b.y - a.y) / l, nz = -(b.x - a.x) / l, T = ty + 16 * fl[i] + hc; wl = l; const q = put(a.x, yb, a.y, nx, 0, nz, col, l, 0, T, id);
      put(b.x, yb, b.y, nx, 0, nz, col, 0, 0, T, id); put(a.x, y1, a.y, nx, 0, nz, col, l, y1 - y0, T, id); put(b.x, y1, b.y, nx, 0, nz, col, 0, y1 - y0, T, id); J.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); u += l; if (l > best) { best = l; ba = Math.atan2(b.y - a.y, b.x - a.x); } sx += a.x / n; sz += a.y / n;
      // 상가 모서리에 층층이 달린 돌출 간판
      if (ty === 6 && fl[i] && l > 5 && s2 < .62 && y < 1) { const c = Math.min(4, Math.floor((H - 3.4) / 1.15)); for (let j = 0; j < c; j++) { const r = Math.abs(Math.sin(id * 3.3 + i * 7.1 + j * 1.7) * 999) % 1; if (r < .2) continue; const e = (id * 5 + i * 3 + j * 11) % 24 + 8, w = .9; prot.push({ x: a.x + (b.x - a.x) * .35 / l + nx * (.12 + w / 2), y: 3.9 + j * 1.12, z: a.y + (b.y - a.y) * .35 / l + nz * (.12 + w / 2), dx: (b.x - a.x) / l, dz: (b.y - a.y) / l, s: w, h: 1.05, i: e }); } }
    }
    wl = 0; const f = n === 4 ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(pts, []); let q = v; for (const p of pts) put(p.x, y1, p.y, 0, 1, 0, rc, 0, 0, ty === 4 ? 14 : 10, id); for (const [a, b, c] of f) J.push(q + a, q + b, q + c);
    if (ty === 4) { q = v; for (const p of pts) put(p.x, y0, p.y, 0, -1, 0, col, p.x + 500, p.y + 2500, 15, id); for (const [a, b, c] of f) J.push(q + a, q + b, q + c); }
    if ((ty === 6 && s2 < .72 || ty === 0) && best > 7) { let inn = false; for (let i = 0, j = n - 1; i < n; j = i++) if (pts[i].y > sz !== pts[j].y > sz && sx < (pts[j].x - pts[i].x) * (sz - pts[i].y) / (pts[j].y - pts[i].y) + pts[i].x) inn = !inn;
      if (inn) { if (ty === 0) cap(J, sx, sz, y1, 7, 5, 4.2, ba, col, id); else { cap(J, sx, sz, y1, 3.4, 2.8, 2.5, ba, col, id); if (s < .7) cap(J, sx + Math.cos(ba) * 2.9, sz + Math.sin(ba) * 2.9, y1, 1.5, 1.5, 1.5, ba, s < .35 ? [.90, .74, .20] : [.25, .47, .70], id); } } }
  }
  const at = { position: new THREE.BufferAttribute(P, 3), normal: new THREE.BufferAttribute(N, 4, true), color: new THREE.BufferAttribute(Col, 4, true), a: new THREE.BufferAttribute(A, 4) };
  { const nw = new Uint8Array(tot); for (let i = 0; i < v; i++) nw[i] = Math.max(0, N[i * 4 + 3]) * 2; at.nw = new THREE.BufferAttribute(nw, 1, true); }
  yield; const g = new THREE.BufferGeometry(); for (const q in at) g.setAttribute(q, at[q]); for (const c of addCells(add, g, m, [...cells.values()], lowOnly ? 750 : 0)) addShadow(add, W, c, lowOnly ? 300 : 450); yield;
}
function buildingMat() {
  return mat(`attribute vec4 a; attribute vec4 color; attribute float nw; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; void main(){ vA=vec4(a.xy/32.,a.zw); vC=color; vN=normal; vC.a=floor(color.a*255.+.5)+nw; vW=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    `uniform sampler2D uNz,uSg,uNm; varying vec4 vA; varying vec4 vC; varying vec3 vN,vW; float h2(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
    float bx(vec2 p,vec2 a,vec2 b){ return step(a.x,p.x)*step(p.x,b.x)*step(a.y,p.y)*step(p.y,b.y); }
    vec4 sg(vec2 g,float r,vec2 dx,vec2 dy){ float i=floor(r*47.99); vec2 o=vec2(mod(i,3.),floor(i/3.)),s=vec2(1./3.,1./16.); return textureGrad(uSg,(o+vec2(g.x,1.-g.y)*.98+.01)*s,dx*s,dy*s); }
    void main(){ vec3 n=normalize(vN); vec3 c=vC.rgb; float z=floor(vA.z+.5),ty=mod(z,16.),fl=mod(floor(z/16.),2.),H=floor(z/32.)*2.,id=floor(vA.w+.5),L=max(vC.a,.5); vec3 e=vec3(0.); float dist=distance(vW,cameraPosition); vec2 q0=vA.xy; vec2 ddx=dFdx(q0),ddy=dFdy(q0); float dirt=texture2D(uNz,vec2(q0.x+id*3.,q0.y)/19.).r; float glos=0.;
     if(ty<7. && ty!=4.){ bool gl=ty>.5&&ty<1.5, lo6=ty>5.5, ap=ty<.5; float r1=h2(vec2(id,1.)),r2=h2(vec2(id,2.)); bool shopB=lo6&&r1<.6;
      vec2 s=ap?vec2(3.9,2.9):gl?vec2(2.4,3.8):lo6?vec2(shopB?2.3:3.1,3.1):vec2(7.,6.); float bays=max(1.,floor(L/s.x+.35)); vec2 q=vec2(q0.x/L*bays,q0.y/s.y),f=fract(q),i=floor(q); vec2 w=fwidth(vec2(q0.x/L*bays,q0.y/s.y)); float aa=clamp(1.3-max(w.x,w.y)*1.6,0.,1.); float r=h2(i+id*3.),top=H-q0.y;
      vec2 lo=ap?vec2(.06,.3):gl?vec2(.06,.14):lo6?(shopB?vec2(.07,.3):vec2(.26,.32)):vec2(.14,.3), hi=ap?vec2(.94,.9):gl?vec2(.94,.95):lo6?(shopB?vec2(.93,.84):vec2(.76,.8)):vec2(.86,.82); float win=bx(f,lo,hi),avg=(hi.x-lo.x)*(hi.y-lo.y); float on=0.; bool blank=false;
      if(ap){ // 한국 아파트: 옆벽은 창 없이 동 번호, 앞은 층마다 이어진 발코니 창
       vec3 ac=r2<.3?vec3(.45,.55,.64):r2<.5?vec3(.62,.52,.42):r2<.65?vec3(.42,.52,.46):r2<.8?vec3(.52,.53,.56):r2<.9?vec3(.66,.44,.36):vec3(.74,.68,.55);
       if(L<15.5&&L>8.&&r1<.9){ blank=true; win=0.; avg=0.; float cx=abs(q0.x-L*.5); c=mix(c,ac,step(cx,L*.16)*.7); c=mix(c,ac*.8,step(top,3.)*.6); float nn=101.+floor(mod(id*7.,19.)); vec2 g=vec2((q0.x-L*.5)/6.6+.5,(q0.y-(H-13.))/2.6); if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){ float k=floor(g.x*4.); float dg=k<.5?floor(nn/100.):k<1.5?mod(floor(nn/10.),10.):mod(nn,10.); float fx=fract(g.x*4.); vec2 uu=k>2.5?vec2((928.+fx*96.)/1024.,1.-g.y):vec2((dg+fx)*93./1024.,1.-g.y); float t=textureLod(uNm,uu,dist>160.?2.:0.).a; c=mix(c,vec3(.13,.16,.2),t*.85); }
        c*=1.-.07*aa*step(.95,f.y); }
       else { float core=step(.5,mod(i.x+floor(r2*5.),5.))<.5?1.:0.; if(core>.5){ win=bx(f,vec2(.36,.4),vec2(.64,.78)); avg=.12; c=mix(c,ac,.55);} c=mix(c,ac*.75+.1,step(q0.y,5.8)*.6); c*=1.-.2*aa*bx(f,vec2(0.,.0),vec2(1.,.07))*(1.-core); }
      }
      float k=mix(avg,win,aa);
      bool shop=lo6&&fl>.5&&q0.y<3.7&&(shopB||h2(vec2(id,7.))<.6);
      if(shop){ float nu=max(1.,floor(L/4.7+.3)),x=q0.x/L*nu,un=floor(x); vec2 g=vec2(fract(x),q0.y); float ru=h2(vec2(un+3.,id)),op=step(.18,h2(vec2(un+9.,id))); float W0=L/nu;
       float pane=bx(g,vec2(.04,.22),vec2(.96,2.5)); float mull=bx(vec2(fract(g.x*4.),g.y),vec2(.03,.22),vec2(.97,2.5)); vec3 inn=mix(vec3(.2,.17,.13),vec3(.42,.38,.32),texture2D(uNz,vec2(vA.x,vA.y*2.)/6.+ru).g)*(.55+.6*h2(floor(vec2(q0.x*1.7,g.y*2.3))+id)); vec3 pv=mix(inn,mix(uHor,uTop,.3),.28); if(op<.5) pv=vec3(.55,.56,.57)*(.86+.14*step(.5,fract(g.y*7.)));
       c=mix(c*.72,pv,pane*mix(1.,mull,aa)); vec2 sx=vec2(1./W0/.98,1./.86); vec2 sp=vec2((g.x-.01)/.98,(g.y-2.68)/.86); if(sp.y>0.&&sp.y<1.&&sp.x>0.&&sp.x<1.){ vec3 t=sg(sp,ru,ddx*sx,ddy*sx).rgb; c=t; e+=t*.75*op*uNight; } e+=vec3(1.,.84,.6)*pane*.8*op*uNight*(.6+.4*inn.r); }
      else { float fr=(bx(f,lo-vec2(.035,.05),hi+vec2(.035,.05))-win)*aa*(blank?0.:1.); c*=1.+fr*.12; c*=1.-.1*aa*step(.95,f.y);
       bool sb=lo6&&fl>.5&&shopB&&i.y>.5&&i.y<4.&&q0.y>3.7; float nu=max(1.,floor(L/5.2+.3)),x=q0.x/L*nu,un=floor(x),rs=h2(vec2(un+id,i.y*3.1)); vec2 sp=vec2(fract(x),(f.y-.02)/.25); if(sb&&rs<.55&&sp.y>0.&&sp.y<1.&&top>1.2){ vec2 sx=vec2(nu/L,1./(.25*3.1)); vec3 t=sg(sp,fract(rs*37.),ddx*sx,ddy*sx).rgb; c=t; e+=t*.6*uNight; k=0.; }
       vec3 v=normalize(vW-cameraPosition),rf=reflect(v,n); float fz=pow(1.-abs(dot(v,n)),3.); vec3 sky=mix(uHor,uTop,clamp(rf.y*1.5+.25,0.,1.)); float bl=ap||lo6?step(.55,h2(i.yx+id)):0.; vec3 gc=mix(vec3(.10,.13,.17)*(.7+.6*uAmb)+sky*(.22+.12*r*aa),vec3(.62,.60,.55)*(.35+uAmb*.6),bl*.32*aa); gc=mix(gc,sky,.12+.5*fz); float mu=ap?step(.46,abs(fract(f.x*2.+.02)-.5)):step(.48,f.x)*step(f.x,.52); gc=mix(gc,vC.rgb*.75,aa*mu*(gl?.4:.8)); if(ap) gc=mix(gc,vC.rgb*.85,aa*bx(f,vec2(0.,.52),vec2(1.,.55))*.8);
       c=mix(c,gc/1.05,k*(gl?.8:.93)); float ln=mix(.35,step(lo6?.68:.55,r),aa); e+=mix(vec3(1.,.72,.38),vec3(.85,.9,1.),step(.86,r))*ln*k*uNight*(lo6?.7:.8)*(.7+.3*h2(i.yx+id)); glos=k; }
      if(lo6&&!shop&&r1>.6&&vC.r>vC.b+.18){ vec2 b=vec2(q0.x*4.2+.5*mod(floor(q0.y*11.),2.),q0.y*11.); c*=1.-.16*(1.-glos)*(1.-smoothstep(10.,38.,dist))*step(.88,max(fract(b.x),fract(b.y))); }
      c*=mix(1.,.80+.3*dirt,1.-glos); if(!shop) c*=mix(.74,1.,smoothstep(0.,lo6?4.:14.,q0.y)); c*=1.-.18*step(top,.35)*step(ty,6.5); }
     else if(ty>9.5&&ty<10.5) c*=.78+.36*texture2D(uNz,vW.xz/13.).r;
     vec3 o=lit(c,n); if(ty>.5&&ty<5.5) e+=vec3(.1,.13,.25)*uNight*.8;
     if(ty>3.5&&ty<4.5) e+=vec3(.3,.5,1.)*uNight;
     if(ty>14.5){ vec2 q=floor(vA.xy/2.); float t=floor(uTime*1.5); vec3 l=.5+.5*cos(6.28*(vec3(0.,.33,.67)+dot(q,vec2(.013,.021))+t*.03+h2(q)*.12)); e+=l*(.12+uNight*.9); }
     o+=c*uNight*vec3(.2,.14,.08)*(1.-smoothstep(0.,9.,vW.y))*step(ty,7.);
     gl_FragColor=vec4(fogit(o*(1.-uNight*.25*step(ty,5.5))+e,vW),1.); }`); // 뒷면은 그리지 않는다(크롬북에서 크게 빨라짐)
}

/* 광안대교 현수교 구간: 실제 주탑 위치(500 m 간격) */
function buildBridge(roads, scene, st, W) {
  const [dx0, dz0] = [-3462.8, -2330], px = (x, z) => [dx0 + x * 1.2195 / .35, dz0 + z * 1.2195 / .35];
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
function buildSignals(roads, W) {
  const o = {}, PO = '#8b9197', BK = '#15181b'; let heads, signs, L, A, walk, st;
  const clear = (x, z) => { let on = false; roads.each(x, z, (g, s, lat, h, dx, dz, ov) => { if (h < 1 && ov < .5 && Math.abs(lat) < g.w / 2 + 1.5 * roads.bayAt(g, s) + .5) on = true; }); return !on; };
  W.clear = clear;
  /** 등 하나: 가운데(x,y,z), 오른쪽(rx,rz), 보는 쪽 */
  const head = (a, x, y, z, dx, dz, vert, rs) => {
    const rx = -dz, rz = dx, ry = Math.atan2(-dx, -dz), four = a.four && !rs, n = four ? 4 : 3, ks = rs ? ['r', 'y', 'R'] : four ? ['r', 'y', 'l', 'g'] : ['r', 'y', 'g'], P = vert ? .36 : .46, R = vert ? .13 : .17, W2 = n * P + .1, ids = {};
    if (vert) st.box(x, y, z, .42, W2, .2, BK, ry); else { st.box(x, y, z, W2, .5, .22, BK, ry); st.box(x + dx * .13, y, z + dz * .13, W2 + .24, .74, .03, '#0c0e10', ry); }
    ks.forEach((k, i) => { const q = (i - (n - 1) / 2) * P, px = x + (vert ? 0 : rx * q) - dx * .125, pz = z + (vert ? 0 : rz * q) - dz * .125, py = y - (vert ? q : 0); st.box(px - dx * .13, py + R + .015, pz - dz * .13, R * 1.9, .02, .26, BK, ry); const T = k === 'l' || k === 'R' ? A : L; ids[k] = T.length; T.push([px, py, pz, ry, R, k === 'R']); }); heads.push({ a, ids, st: '', rs });
  };
  const one = (s) => {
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
    for (const x of s.xw) { if (x.e.link) continue; const e = x.e, q = x.b ? e.len - x.off + 4.2 : x.off - 4.2; if (q < 0 || q > e.len) continue; roads.at(e, q, o); const w = e.w / 2 + 1.5 * roads.bayAt(e, q) + .9, px = -o.dz, pz = o.dx, cx = o.x, cz = o.z;
      for (const sd of [-1, 1]) { const hx = cx + px * w * sd, hz = cz + pz * w * sd; if (!clear(hx, hz)) continue; const dx = px * sd, dz = pz * sd, ry = Math.atan2(-dx, -dz); st.box(hx, 1.5, hz, .1, 3, .1, PO); st.box(hx, 2.75, hz, .34, .7, .18, BK, ry); const ids = [L.length, L.length + 1]; for (const k of [0, 1]) L.push([hx - dx * .1, 2.91 - k * .32, hz - dz * .1, ry, .11]); walk.push({ s, x, ids, st: -1 }); } }
  };
  const col = (g) => { g.setAttribute('color', new THREE.Float32BufferAttribute(new Array(g.attributes.position.count * 3).fill(1), 3)); return g; }, m = new THREE.Matrix4(), c = new THREE.Color(), v = new THREE.Vector3();
  const GM = glowMat(), inst = (g, T) => { const im = new THREE.InstancedMesh(g.clone(), GM, Math.max(1, T.length)); im.count = T.length; T.forEach(([x, y, z, ry, R, flip], i) => { m.makeRotationY(ry); if (flip) m.multiply(new THREE.Matrix4().makeRotationZ(Math.PI)); m.scale(v.set(R, R, R)).setPosition(x, y, z); im.setMatrixAt(i, m); im.setColorAt(i, c.set('#1a1a1a')); }); return im; };
  const disc = col(new THREE.CircleGeometry(1, 8)), arrow = col(new THREE.ShapeGeometry(new THREE.Shape([[-1, 0], [-.15, .8], [-.15, .32], [.95, .32], [.95, -.32], [-.15, -.32], [-.15, -.8]].map(([x, y]) => new THREE.Vector2(x, y))))); let M1, M2;
  { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'); g.fillStyle = '#1c58b8'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#fff'; g.lineWidth = 5; g.strokeRect(6, 6, 116, 116); g.lineWidth = 11; g.beginPath(); g.moveTo(86, 74); g.lineTo(86, 40); g.lineTo(48, 40); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(26, 40); g.lineTo(52, 20); g.lineTo(52, 60); g.fill(); g.font = 'bold 34px PlexKR, sans-serif'; g.textAlign = 'center'; g.fillText('비보호', 64, 110); M1 = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) });
    const c2 = document.createElement('canvas'); c2.width = 256; c2.height = 96; const h = c2.getContext('2d'); h.fillStyle = '#fff'; h.fillRect(0, 0, 256, 96); h.strokeStyle = '#111'; h.lineWidth = 5; h.strokeRect(5, 5, 246, 86); h.fillStyle = '#111'; h.font = 'bold 42px PlexKR, sans-serif'; h.textAlign = 'center'; h.fillText('우회전 신호', 128, 63); M2 = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c2) }); }
  const ON = { r: '#ff3020', y: '#ffb31c', g: '#1fff8a', l: '#1fff8a' }, OFF = { r: '#34100e', y: '#33260d', g: '#0c2a1c', l: '#0c2a1c' }, q = {}; let fr = 0;
  W.updateSignals = (t) => { W.t = t;
    if (fr++ % 5) return; for (const T of W.tiles.values()) if (T.sig && T.near.length) lamps(T.sig, t);
  };
  const lamps = ({ heads, walk, li, ai }, t) => {
    let ch = false;
    for (const h of heads) { sigState(h.a, t, q); if (h.rs) { const k = 'R' + q.r; if (k !== h.st) { h.st = k; ch = true; li.setColorAt(h.ids.r, c.set(q.r ? OFF.r : ON.r)); li.setColorAt(h.ids.y, c.set(q.r === 1 ? ON.y : OFF.y)); ai.setColorAt(h.ids.R, c.set(q.r === 2 ? ON.l : OFF.l)); } continue; } const go = h.a.mv & 2 ? q.s === 2 : q.l === 2, ye = q.s === 1 || q.l === 1 && q.s !== 2, ar = h.a.four && q.l === 2, on = { g: go && !(ar && !(h.a.mv & 2)), l: ar, y: ye, r: !go && !ye || ar && q.s !== 2 && !ye }, k = (on.r ? 'r' : '') + (on.y ? 'y' : '') + (on.l ? 'l' : '') + (on.g ? 'g' : ''); if (k === h.st) continue; h.st = k; ch = true; for (const n in h.ids) (n === 'l' ? ai : li).setColorAt(h.ids[n], c.set(on[n] ? ON[n] : OFF[n])); }
    for (const w of walk) { walkState(w.s, w.x, t, q); const k = q.s === 1 ? (t * 2 % 2 < 1 ? 1 : 3) : q.s; if (k === w.st) continue; w.st = k; ch = true; li.setColorAt(w.ids[0], c.set(k ? '#34100e' : '#ff3020')); li.setColorAt(w.ids[1], c.set(k === 1 || k === 2 ? '#1fff8a' : '#0c2a1c')); }
    if (ch) { li.instanceColor.needsUpdate = true; if (ai.instanceColor) ai.instanceColor.needsUpdate = true; }
  };
  W.signalTile = function* (t, S, box, add) {
    const G = { heads: [], walk: [], li: null, ai: null }, sg = [], l1 = [], a1 = []; let n = 0; for (const s of S) { heads = G.heads; walk = G.walk; signs = sg; L = l1; A = a1; st = box; one(s); if (++n % 3 === 0) yield; }
    const put = (im) => { if (!im.count) return im; im.computeBoundingSphere(); im.matrixAutoUpdate = false; im.userData = { c: im.boundingSphere.center, r: im.boundingSphere.radius, far: 520 }; add(im); return im; };
    G.li = put(inst(disc, l1)); G.ai = put(inst(arrow, a1)); const pl = (k, w, h, mt) => { const Q = sg.filter((q) => q[4] === k), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(w, h), mt, Math.max(1, Q.length)); im.count = Q.length; Q.forEach(([x, y, z, ry], i) => im.setMatrixAt(i, m.makeRotationY(ry).setPosition(x, y, z))); put(im); }; pl(0, .7, .7, M1); pl(1, 1, .37, M2);
    t.sig = G; lamps(G, W.t || 0);
  };
}

/* 가로수·가로등: 카메라 근처만 인스턴스로 */
function buildProps(scene, W) {
  const cyl = (r0, r1, h, n) => new THREE.CylinderGeometry(r0, r1, h, n), M4 = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const leaf = (r, d) => { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .16 * Math.sin(x * 4.1 + y * 2.3) * Math.cos(z * 3.7 - y * 3.1); p.setXYZ(i, x * k, y * k * .9, z * k); } g.computeVertexNormals(); return g; };
  const t0 = new Boxes().add(cyl(.12, .17, 2.6, 5), M4(0, 1.3, 0), '#6b543f').add(leaf(1.75, 1), M4(0, 3.9, 0), '#527f40').add(leaf(1.15, 1), M4(.55, 5, .3), '#648f4b').add(leaf(1, 0), M4(-.8, 4.7, -.5), '#5a8845').geo();
  const palm = new Boxes().add(cyl(.13, .2, 6.4, 5), M4(0, 3.2, 0), '#8a7356'); for (let i = 0; i < 7; i++) palm.add(new THREE.ConeGeometry(.42, 2.6, 3), new THREE.Matrix4().makeRotationY(i * .9).multiply(new THREE.Matrix4().makeTranslation(1.15, 6.15, 0)).multiply(new THREE.Matrix4().makeRotationZ(-1.95)), '#4f8a45');
  const pine = new Boxes().add(cyl(.15, .2, 2, 5), M4(0, 1, 0), '#5d4736').add(new THREE.ConeGeometry(2.1, 4.4, 6), M4(0, 4, 0), '#3f6d3f').add(new THREE.ConeGeometry(1.5, 3, 6), M4(0, 6.2, 0), '#4a7a45');
  const lamp = new Boxes().box(0, 3.7, 0, .14, 7.4, .14, '#7f868d').box(0, 7.4, -1, .1, .1, 2.1, '#7f868d').geo(), head = new Boxes().box(0, 7.32, -1.8, .3, .1, .75, '#ffffff').geo();
  const mk = (g, m, n) => { const i = new THREE.InstancedMesh(g, m, n); i.count = 0; i.frustumCulled = false; scene.add(i); return i; };
  const om = objMat(), N = 560, T = [mk(t0, om, N), mk(palm.geo(), om, N), mk(pine.geo(), om, N)], LP = mk(lamp, om, 260), LH = mk(head, mat(OBJ_V, `varying vec3 vC,vN,vW; void main(){ gl_FragColor=vec4(fogit(mix(lit(vec3(.8),vec3(0.,1.,0.)),vec3(1.,.86,.6),uNight),vW),1.); }`), 260);
  const pool = mk(new THREE.PlaneGeometry(19, 19).rotateX(-Math.PI / 2).translate(0, .06, -2.6), mat(`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec4 p=instanceMatrix*vec4(position,1.); vW=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`, `varying vec2 vU; varying vec3 vW; void main(){ float d=length(vU-.5)*2.; float a=max(1.-d,0.); a*=a; float f=1.-smoothstep(120.,260.,distance(vW,cameraPosition)); gl_FragColor=vec4(vec3(1.,.72,.38)*a*.42*uNight*f,1.); }`, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -12 }), 260);
  W.pool = pool; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const t of [...T, LP]) addShadow((q) => scene.add(q), W, t);
  let lx = 1e9, lz = 1e9;
  W.propTile = function* (t) {
    const a = t.D.trees, b = t.D.lamps, N = (W.Near); if (a) { const L = []; for (let i = 0; i < a.length; i += 3) { const x = a[i] / 16 + t.x, z = a[i + 1] / 16 + t.z; L.push({ x, z, y: a[i + 2] === 2 ? W.hill(x, z) : 0, k: a[i + 2], r: Math.abs(Math.sin(i * 7.7)) }); } t.lists.tree = new N(L); yield; }
    if (b) { const L = []; for (let i = 0; i < b.length; i += 4) L.push({ x: b[i], y: b[i + 1], z: b[i + 2], a: Math.atan2(-Math.cos(b[i + 3]), -Math.sin(b[i + 3])) }); t.lists.lamp = new N(L); yield; }
  };
  W.updateProps = (x, z, R) => {
    if (Math.hypot(x - lx, z - lz) < 25 && !W.fresh) return; lx = x; lz = z; const c = [0, 0, 0];
    W.each('tree', x, z, R, (t) => { const k = t.k; if (c[k] >= N) return; const sc = .8 + t.r * .5; m.compose(p.set(t.x, t.y, t.z), q.setFromAxisAngle(up, t.r * 40), s.set(sc, sc, sc)); T[k].setMatrixAt(c[k]++, m); });
    T.forEach((t, k) => { t.count = c[k]; t.instanceMatrix.needsUpdate = true; }); let n = 0;
    W.each('lamp', x, z, R, (l) => { if (n >= 260) return; m.makeRotationY(l.a).setPosition(l.x, l.y, l.z); LP.setMatrixAt(n, m); LH.setMatrixAt(n, m); pool.setMatrixAt(n, m); n++; });
    for (const t of [LP, LH, pool]) { t.count = n; t.instanceMatrix.needsUpdate = true; }
  };
}
