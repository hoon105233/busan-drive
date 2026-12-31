import * as THREE from 'three';
import { Boxes, objMat, glowMat, mat, OBJ_V, U } from './world.js';

import { Car } from './phys.js';
export { Car };
const WR = .32;
export const WHEEL_TURNS = 450; // 핸들 최대 회전각(도)

/** 옆모습 윤곽을 밀어낸 로우폴리 차체 */
export function carBody(paint, wheels = true) {
  const body = new Boxes(), glass = new Boxes();
  const ex = (pts, wf, col, tgt) => { // pts: [z,y] 윤곽, wf(y,z): 반너비
    const n = pts.length, P = []; for (const s of [-1, 1]) for (const [z, y] of pts) P.push(new THREE.Vector3(s * wf(y, z), y, z));
    const g = [], tri = (a, b, c) => g.push(P[a], P[b], P[c]);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; tri(i, j, n + i); tri(j, n + j, n + i); }
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map(([z, y]) => new THREE.Vector2(z, y)), [])) { tri(a, b, c); tri(n + a, n + c, n + b); }
    const geo = new THREE.BufferGeometry().setFromPoints(g); geo.computeVertexNormals();
    const c = new THREE.Vector3(0, .8, 0), N = geo.attributes.normal, Q = geo.attributes.position, m = new THREE.Vector3(), nn = new THREE.Vector3();
    for (let i = 0; i < Q.count; i += 3) { m.fromBufferAttribute(Q, i); nn.fromBufferAttribute(N, i); m.sub(c); if (Math.abs(nn.x) > .6 ? nn.x * m.x < 0 : (Math.abs(nn.y) > .5 ? nn.y * m.y < 0 && m.y > .2 : nn.z * m.z < 0)) for (let k = 0; k < 3; k++) N.setXYZ(i + k, -nn.x, -nn.y, -nn.z); }
    tgt.add(geo, new THREE.Matrix4(), col);
  };
  const round = (w) => (y, z) => w - Math.max(0, Math.abs(z) - 1.75) ** 2 * .42 - Math.max(0, .5 - y) * .16 - Math.max(0, y - .72) * .1, cab = (d = 0) => (y) => .875 - Math.max(0, y - .93) * .46 + d;
  // 아래 차체: 바퀴 자리는 아치로 파낸다
  const arch = (z0) => { const r = []; for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 6; r.push([z0 - Math.cos(a) * .4, .33 + Math.sin(a) * .39]); } return r; };
  ex([[-2.24, .3], ...arch(-1.38), ...arch(1.32), [2.22, .32], [2.3, .5], [2.29, .8], [2.2, .95], [1.6, 1.0], [-.98, .97], [-1.6, .9], [-2.1, .77], [-2.27, .62], [-2.3, .45]], round(.91), paint, body);
  ex([[1.78, .97], [1.2, 1.27], [.8, 1.42], [.2, 1.475], [-.25, 1.45], [-.6, 1.27], [-1.12, .95]], cab(), paint, body);
  const gl = '#18222d', dk = '#15181c', bk = '#24282e';
  ex([[1.3, 1.0], [.98, 1.25], [.72, 1.36], [.36, 1.4], [.34, 1.0]], cab(.012), gl, glass); ex([[.27, 1.0], [.28, 1.405], [-.2, 1.39], [-.52, 1.24], [-.86, 1.0]], cab(.012), gl, glass);
  ex([[1.7, 1.03], [1.2, 1.29], [.86, 1.415], [.84, 1.38], [1.62, 1.0]], (y) => .8 - Math.max(0, y - .93) * .5, gl, glass); ex([[-1.05, 1.005], [-.62, 1.28], [-.32, 1.435], [-.3, 1.39], [-1.0, .98]], (y) => .8 - Math.max(0, y - .93) * .5, gl, glass);
  glass.box(0, .36, 0, 1.5, .2, 4.1, dk).box(0, .4, -2.29, 1.3, .17, .06, dk).box(0, .62, -2.29, .84, .13, .05, bk).box(0, .42, 2.29, 1.3, .16, .06, dk).box(0, .67, 2.31, .52, .12, .02, '#f1f3f2').box(0, .45, -2.325, .5, .11, .02, '#f1f3f2');
  for (const s of [-1, 1]) { glass.box(s * .905, .82, .62, .02, .03, .17, bk).box(s * .905, .82, -.32, .02, .03, .17, bk).box(s * .9, .62, .32, .012, .6, .014, '#50555c').box(s * .9, .36, -.03, .04, .1, 1.95, dk); body.box(s * .99, 1.0, -.8, .2, .14, .13, paint).box(s * .9, .96, -.8, .08, .04, .08, paint); }
  if (wheels) for (const x of [-.79, .79]) for (const z of [-1.38, 1.32]) wheel(glass, x, .32, z);
  return { body: body.geo(), glass: glass.geo() };
}
export function wheel(b, x, y, z, n = 16) {
  const T = (dx = 0) => new THREE.Matrix4().makeTranslation(x + dx, y, z); b.add(new THREE.CylinderGeometry(.32, .32, .21, n).rotateZ(Math.PI / 2), T(), '#17181b'); b.add(new THREE.CylinderGeometry(.21, .21, .216, n).rotateZ(Math.PI / 2), T(), '#7d848b');
  for (let i = 0; i < 5; i++) b.add(new THREE.BoxGeometry(.222, .19, .055), T().multiply(new THREE.Matrix4().makeRotationX(i * Math.PI * .4)).multiply(new THREE.Matrix4().makeTranslation(0, .1, 0)), '#c9ced3'); return b;
}
/** 하늘이 비치는 차체 */
export const carMat = (o = {}) => mat(OBJ_V, `varying vec3 vC,vN,vW; void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n; vec3 c=lit(vC,n)+vC*beam(vW)*uNight*.8; vec3 r=reflect(-v,n); float f=pow(1.-max(dot(n,v),0.),3.); vec3 sk=r.y>0.?mix(uHor,uTop,min(r.y*1.6,1.)):mix(uHor*.5,vec3(.16)*uAmb,min(-r.y*5.,1.)); c=mix(c,sk,.07+.42*f); c+=uSun*uDif*pow(max(dot(r,uSunD),0.),60.)*.8; gl_FragColor=vec4(fogit(c,vW),1.); }`, o);
/** 멀리 있는 차: 창과 바퀴까지 한 덩어리로 그리는 아주 가벼운 모양 */
export function simpleCar() {
  const b = new Boxes(), pr = (pts, w, col) => { const g = [], n = pts.length, P = (s, i) => new THREE.Vector3(s * (typeof w === 'function' ? w(pts[i][1]) : w), pts[i][1], pts[i][0]); for (let i = 0; i < n; i++) { const j = (i + 1) % n; g.push(P(-1, i), P(-1, j), P(1, i), P(-1, j), P(1, j), P(1, i)); } for (let i = 1; i < n - 1; i++) g.push(P(-1, 0), P(-1, i + 1), P(-1, i), P(1, 0), P(1, i), P(1, i + 1)); const q = new THREE.BufferGeometry().setFromPoints(g); q.computeVertexNormals(); b.add(q, new THREE.Matrix4(), col); };
  pr([[-2.26, .3], [2.26, .3], [2.27, .92], [1.6, 1], [-1, .97], [-2.2, .74]], .9, '#ffffff'); pr([[-1.08, .96], [1.72, .98], [1.16, 1.3], [.8, 1.42], [-.3, 1.42], [-.62, 1.26]], (y) => .87 - Math.max(0, y - .93) * .46, '#18222d'); pr([[-.4, 1.4], [.86, 1.4], [.72, 1.475], [-.2, 1.475]], .68, '#ffffff');
  for (const z of [-1.38, 1.32]) b.box(0, .32, z, 1.78, .62, .62, '#17181b'); b.box(0, .82, 2.24, 1.6, .1, .1, '#a01c14').box(0, .68, -2.23, 1.5, .1, .1, '#e9e6d8'); return b.geo();
}
export function carLights() {
  const head = new Boxes(), tail = new Boxes(); for (const s of [-1, 1]) { head.box(s * .62, .69, -2.21, .34, .1, .12, '#fff6dc'); tail.box(s * .6, .82, 2.25, .44, .1, .1, '#ff2a1c'); }
  return { head: head.geo(), tail: tail.geo() };
}

export class CarModel {
  constructor(scene, color) {
    const g = this.group = new THREE.Group(), { body, glass } = carBody('#ffffff', false), L = carLights();
    this.paint = carMat({ side: THREE.DoubleSide }); this.body = new THREE.InstancedMesh(body, this.paint, 1); this.body.setMatrixAt(0, new THREE.Matrix4()); this.setColor(color);
    this.head = new THREE.Mesh(L.head, glowMat()); this.tail = new THREE.InstancedMesh(L.tail, glowMat(), 1); this.tail.setMatrixAt(0, new THREE.Matrix4()); this.tail.setColorAt(0, new THREE.Color('#555'));
    const bl = (s) => { const b = new Boxes(); b.box(s * .86, .7, -2.14, .12, .13, .16, '#ffa21f').box(s * .88, .8, 2.2, .08, .13, .1, '#ffa21f').box(s * 1.05, 1.0, -.82, .06, .05, .06, '#ffa21f'); const m = new THREE.Mesh(b.geo(), glowMat()); m.visible = false; return m; };
    this.bl = [bl(-1), bl(1)]; const wm = objMat(); this.wheels = [[-.79, -1.38], [.79, -1.38], [-.79, 1.32], [.79, 1.32]].map(([x, z]) => { const h = new THREE.Group(), w = new THREE.Mesh(wheel(new Boxes(), 0, 0, 0).geo(), wm); h.position.set(x, .32, z); h.add(w); g.add(h); return [h, w]; });
    g.add(this.body, new THREE.Mesh(glass, carMat({ side: THREE.DoubleSide })), this.head, this.tail, ...this.bl); g.traverse((o) => { o.frustumCulled = false; });
    const sh = this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5.2).rotateX(-Math.PI / 2).translate(0, .04, 0), SHADOW); g.add(sh); g.rotation.order = 'YXZ'; scene.add(g);
  }
  setColor(c) { this.body.setColorAt(0, new THREE.Color(c)); this.body.instanceColor.needsUpdate = true; }
  update(car, st) {
    const g = this.group; g.position.set(car.x, car.y, car.z); g.rotation.set(car.pitch, -car.th, -car.roll); this.wheels.forEach(([h, w], i) => { if (i < 2) h.rotation.y = -(car.wa || 0); h.position.y = .32 + Math.max(-.08, Math.min(.08, car.wy[i])); w.rotation.x = -(car.spin || 0) % (Math.PI * 2); }); this.head.visible = st.lights; this.bl[0].visible = st.blinkL; this.bl[1].visible = st.blinkR;
    this.tail.setColorAt(0, TC.set(car.brk > .05 ? '#ffffff' : st.lights ? '#b0b0b0' : '#5a5a5a')); this.tail.instanceColor.needsUpdate = true;
  }
}
const TC = new THREE.Color();
export const SHADOW = new THREE.ShaderMaterial({ vertexShader: `varying vec2 v; void main(){ v=uv*2.-1.; vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
gl_Position=projectionMatrix*modelViewMatrix*p; }`, fragmentShader: `varying vec2 v; void main(){ float d=max(abs(v.x),abs(v.y)); gl_FragColor=vec4(0.,0.,0.,.5*(1.-smoothstep(.62,1.,d))); }`, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -10 });

/** 운전석: 차 기준 좌표의 별도 장면. 거울은 렌더 타깃을 비춘다 */
export class Cockpit {
  constructor(gaugeCanvas, mapCanvas) {
    this.scene = new THREE.Scene(); const g = this.g = new THREE.Group(); this.scene.add(g); this.cam = new THREE.PerspectiveCamera(62, 1, .05, 12);
    const M = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.75+.25*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.25,.16,.1)*max(-n.z*-1.,0.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }`, side: THREE.DoubleSide });
    const b = new Boxes(), dk = '#3b4154', dk2 = '#2a2e3d', tr = '#4a5063'; this.paintB = null;
    b.box(0, .68, -.98, 1.7, .46, .5, dk).box(0, .9, -1.03, 1.72, .05, .58, dk2, 0, .05).box(.36, .845, -.725, .92, .014, .012, '#ff7a1a').box(-.74, .845, -.725, .18, .014, .012, '#ff7a1a');
    b.box(-.37, 1.022, -.7, .54, .018, .16, dk2, 0, -.05).box(-.63, .925, -.69, .018, .2, .14, dk2).box(-.11, .925, -.69, .018, .2, .14, dk2); // 계기판 덮개
    b.box(.12, .9, -.725, .33, .19, .03, '#0a0d18').box(.12, .755, -.728, .3, .05, .02, '#15181f').box(.04, .755, -.715, .02, .025, .02, '#ff7a1a').box(.12, .755, -.715, .06, .02, .02, '#7d8598').box(.2, .755, -.715, .02, .025, .02, '#7d8598').box(.55, .875, -.728, .26, .045, .02, '#15181f').box(.55, .865, -.72, .25, .006, .02, '#59617a').box(.55, .88, -.72, .25, .006, .02, '#59617a').box(-.75, .875, -.728, .12, .045, .02, '#15181f').box(.55, .7, -.728, .5, .16, .012, '#343a4c').box(.55, .765, -.72, .09, .015, .015, '#7d8598').box(.06, .56, -.5, .24, .3, .7, tr).box(.06, .74, -.42, .03, .1, .03, dk2).box(.06, .8, -.42, .05, .05, .06, '#8a909c');
    for (const s of [-1, 1]) { b.bar(new THREE.Vector3(s * .82, .92, -1.2), new THREE.Vector3(s * .64, 1.47, -.38), .055, dk2); b.box(s * .87, .74, -.1, .08, .42, 1.6, dk).box(s * .85, .96, -.05, .1, .035, 1.6, tr); b.box(s * .68, 1.45, .3, .06, .06, 1.4, dk2); b.box(s * .9, .955, -.86, .16, .04, .08, dk2); }
    b.box(0, 1.49, -.3, 1.36, .04, .2, dk2).box(0, 1.52, .4, 1.4, .03, 1.4, '#4a4e59');
    g.add(new THREE.Mesh(b.geo(), M));
    const hood = new Boxes(); hood.box(0, .86, -1.75, 1.66, .06, 1.05, '#ffffff', 0, -.075); this.hoodCol = new THREE.Color(); this.hood = new THREE.Mesh(hood.geo(), M); g.add(this.hood);
    // 핸들
    const w = new Boxes(), ring = new THREE.TorusGeometry(.185, .017, 7, 28); w.add(ring, new THREE.Matrix4(), '#15171d').box(0, 0, .0, .13, .09, .035, dk2).box(.105, 0, 0, .12, .03, .02, '#5a606c').box(-.105, 0, 0, .12, .03, .02, '#5a606c').box(0, -.1, 0, .03, .13, .02, '#5a606c').box(0, .185, 0, .016, .036, .036, '#ff7a1a');
    this.wheel = new THREE.Group(); const wt = new THREE.Group(); wt.position.set(-.37, .738, -.46); wt.rotation.x = -.38; wt.add(this.wheel); w.box(0, .01, .022, .075, .05, .02, '#3a4050').box(.075, .012, .014, .035, .03, .02, '#8a92a5').box(-.075, .012, .014, .035, .03, .02, '#8a92a5'); this.wheel.add(new THREE.Mesh(w.geo(), M)); g.add(wt);
    // 계기판
    this.gt = new THREE.CanvasTexture(gaugeCanvas); this.gt.minFilter = THREE.LinearFilter; this.gt.generateMipmaps = false;
    const gm = new THREE.Mesh(new THREE.PlaneGeometry(.49, .18375), new THREE.MeshBasicMaterial({ map: this.gt })); gm.position.set(-.37, .925, -.655); gm.rotation.x = -.25; g.add(gm);
    if (mapCanvas) { this.mt = new THREE.CanvasTexture(mapCanvas); this.mt.minFilter = THREE.LinearFilter; this.mt.generateMipmaps = false; this.mt.repeat.set(1, .56); this.mt.offset.set(0, .16); const q = new THREE.Mesh(new THREE.PlaneGeometry(.305, .168), new THREE.MeshBasicMaterial({ map: this.mt })); q.position.set(.12, .9, -.708); g.add(q); }
    // 거울 3개
    this.mirrors = [
      { n: '왼쪽', p: [-.98, 1.0, -.86], s: [.25, .165], ry: .42, yaw: -.2, pitch: -.05, cp: [-1.0, 1.02, -.8], fov: 26, a: 1.5 },
      { n: '오른쪽', p: [.83, 1.01, -1.42], s: [.31, .19], ry: -.58, yaw: .2, pitch: -.05, cp: [1.0, 1.02, -.8], fov: 27, a: 1.5 },
      { n: '룸', p: [.0, 1.38, -.6], s: [.3, .085], ry: -.42, yaw: 0, pitch: -.03, cp: [0, 1.3, .9], fov: 15, a: 3.4 }];
    const def = new THREE.PerspectiveCamera(); for (const m of this.mirrors) {
      m.cam = new THREE.PerspectiveCamera(m.fov, m.a, .4, 450); m.cam.rotation.order = 'YXZ'; m.dy = 0; m.dp = 0; m.rt = null;
      m.mesh = new THREE.Mesh(new THREE.PlaneGeometry(...m.s), new THREE.MeshBasicMaterial({ color: 0xffffff })); m.mesh.position.set(...m.p); m.mesh.rotation.order = 'YXZ'; m.mesh.rotation.y = m.ry; const uv = m.mesh.geometry.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, 1 - uv.getX(i)); g.add(m.mesh);
      const h = new Boxes().box(0, 0, -.035, m.s[0] + .028, m.s[1] + .026, .05, dk2).geo(), hm = new THREE.Mesh(h, M); hm.position.copy(m.mesh.position); hm.rotation.copy(m.mesh.rotation); g.add(hm);
      m.frame = new THREE.Mesh(new THREE.PlaneGeometry(m.s[0] + .03, m.s[1] + .03), new THREE.MeshBasicMaterial({ color: '#ff7a1a' })); m.frame.position.z = -.003; m.frame.visible = false; m.mesh.add(m.frame);
    }
    this.setRes(256); this.turn = 0;
  }
  setRes(w) { for (const m of this.mirrors) { m.rt?.dispose(); m.rt = w ? new THREE.WebGLRenderTarget(m.a > 2 ? w * 1.25 | 0 : w, m.a > 2 ? w * 1.25 / m.a | 0 : w / m.a | 0, { depthBuffer: true }) : null; m.mesh.material.map = m.rt?.texture || null; m.mesh.material.color.set(w ? '#ffffff' : '#30384a'); m.mesh.material.needsUpdate = true; } }
  setColor(c) { const a = this.hood.geometry.attributes.color, k = new THREE.Color(c); for (let i = 0; i < a.count; i++) a.setXYZ(i, k.r, k.g, k.b); a.needsUpdate = true; }
  renderMirrors(r, scene, car, count, model, sky) {
    const c = Math.cos(car.th), s = Math.sin(car.th);
    for (let k = 0; k < count; k++) {
      const m = this.mirrors[this.turn = (this.turn + 1) % 3]; if (!m.rt) return; const [x, y, z] = m.cp;
      m.cam.position.set(car.x + c * x - s * z, car.y + y - car.pitch * z, car.z + s * x + c * z);
      m.cam.rotation.set(m.pitch + m.dp - car.pitch, -car.th + Math.PI + (m.yaw > 0 ? -1 : m.yaw < 0 ? 1 : 0) * -.1 + m.dy, 0); m.cam.updateMatrixWorld();
      model.group.visible = m !== this.mirrors[2]; r.setRenderTarget(m.rt); r.clear(); r.render(scene, m.cam);
    }
    r.setRenderTarget(null);
  }
}
