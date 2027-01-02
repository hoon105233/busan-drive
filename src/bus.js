/* 11 m 저상 전기버스: 주행, 바깥 모양, 운전석. 회사 이름과 모양은 모두 가상이다 */
import * as THREE from 'three';
import { Boxes, objMat, glowMat, U } from './world.js';
import { Car, Cockpit, carMat, SHADOW } from './car.js';

const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const FZ = -3.0, RZ = 2.6, WB = RZ - FZ; // 앞·뒤 바퀴축 위치(모델 좌표, 앞이 −z)
const STEER = .74;

export class Bus extends Car {
  constructor(roads) {
    super(roads); this.ev = true; this.K = { len: 11 }; this.fat = .18; this.nose = 5.4; this.pts = [-4.5, -3.0, -1.5, 0, 1.5, 3.0, 4.5];
    this.eye = [-.72, 2.38, -4.3]; this.hoodEye = [0, 1.9, -5.6]; this.chase = [15, 4.8];
    this.doorLock = false;
  }
  pick() { return 0; }
  reset(x, y, z, th) { super.reset(x, y, z, th); this.gh = [y, y, y, y, y, y]; }
  start() { this.engine = !this.engine; return this.engine ? '' : '시동을 껐어요'; }
  /** 마주치면 무거운 쪽은 덜 밀린다 */
  knock(nx, nz, ov) { const s = Math.sin(this.th), c = Math.cos(this.th), nf = nx * s - nz * c, vn = this.u * nf - ov; if (vn >= 0) return 0; this.u -= vn * nf * .45; return -vn; }
  step(dt, inp) {
    const R = this.roads, on = this.engine, u0 = this.u; this.thr = on ? inp.thr : 0; this.brk = inp.brk; this.hit = 0; this.steer = inp.steer;
    const N = Math.max(1, Math.ceil(dt / .006)), h = dt / N;
    this.wa = inp.steer * STEER;
    for (let n = 0; n < N; n++) {
      let u = this.u; this.te += (this.thr - this.te) * Math.min(1, h / .22); this.pb += (inp.brk - this.pb) * Math.min(1, h / .16);
      const locked = this.doorLock || this.gear === 'P' || inp.hand; let a = 0;
      // 전기 모터: 낮은 속도에서는 일정한 힘, 빠르면 일정한 출력
      if (on && !locked && this.gear === 'D') a = this.te * Math.min(1.35, 11 / Math.max(1, u)) * (1 - clamp((u - 20) / 2.5, 0, 1));
      if (on && !locked && this.gear === 'R') a = -this.te * .8 * (u > -3 ? 1 : 0);
      u += a * h;
      // 브레이크, 발을 떼면 회생 제동, 구름·공기 저항
      let d = Math.pow(this.pb, 1.35) * 5.6 + .09 + .0011 * u * u;
      if (on && this.te < .03 && this.gear === 'D' && u > 1.5) d += .42;
      if (locked) d += this.gear === 'P' ? 6 : 3.4;
      const q = d * h; u = Math.abs(u) <= q ? 0 : u - Math.sign(u) * q;
      // 핸들: 뒷바퀴 축이 따라 돈다. 빠르면 옆 가속도만큼만 돈다(언더스티어)
      let r = u * Math.tan(this.wa) / WB; const lim = 3.2 / Math.max(1, Math.abs(u)); r = clamp(r, -lim, lim);
      this.r += (r - this.r) * Math.min(1, h / .09); if (!u) this.r = 0; this.u = u; this.w = this.r * RZ; this.th += this.r * h;
      const s = Math.sin(this.th), c = Math.cos(this.th); this.x += (s * u + c * this.w) * h; this.z += (-c * u + s * this.w) * h; this.spin += u * h / .48;
    }
    this.odo += Math.abs(this.u) * dt; this.ax += ((this.u - u0) / (dt || 1) - this.ax) * Math.min(1, dt * 7); this.lat += (this.r * this.u - this.lat) * Math.min(1, dt * 7);
    this.rpm = on ? Math.abs(this.u) * 155 : 0; this.slip = 0;
    this.ground(dt);
  }
  ground(dt) {
    const R = this.roads, sn = Math.sin(this.th), cs = Math.cos(this.th), P = [[-1.05, FZ], [1.05, FZ], [-1.05, RZ], [1.05, RZ], [-1.15, -5.35], [1.15, -5.35]]; let surf = null, bad = null, bp = null;
    const e = this.surf?.road?.e; if (e && (e.hi > .06 || this.pf)) { const q = R.nearest(this.x, this.z, this.y, 1.2, sn, -cs); this.pf = q && q.e.hi > .06 ? q.e : null; }
    for (let i = 0; i < 6; i++) {
      const [lx, lz] = P[i], px = this.x - sn * lz + cs * lx, pz = this.z + cs * lz + sn * lx, s = R.surface(px, pz, this.gh[i], sn, -cs, this.pf);
      if (s.ok) { this.gh[i] = s.h; if (!surf || s.road && !surf.road) surf = s; } else if (!bad || s.rail && !bad.rail) { bad = s; bp = [lx, lz, px, pz, this.gh[i]]; }
    }
    if (surf) this.surf = surf;
    const [a, b, c, d] = this.gh, slope = ((a + b) - (c + d)) / 2 / WB, y = (c + d) / 2 + slope * RZ, k = this.fresh ? 1 : Math.min(1, dt * 9); this.fresh = false;
    this.y += (y - this.y) * k;
    // 차체는 공기 스프링 위에서 천천히 흔들린다
    const tp = slope + clamp(this.ax, -5, 3) * .0042, tr = clamp(this.lat, -4, 4) * .0085, w = 6.5;
    this.pr += ((tp - this.pitch) * w * w - 2 * .5 * w * this.pr) * dt; this.pitch += this.pr * dt; this.rr += ((tr - this.roll) * w * w - 2 * .55 * w * this.rr) * dt; this.roll += this.rr * dt; this.vy = 0;
    for (let i = 0; i < 4; i++) this.wy[i] = 0;
    if (bad) this.bump(bad, bp, sn, cs);
  }
  bump(b, [lx, lz, px, pz, gy], sn, cs) {
    let nx = 0, nz = 0, push = .08; const rl = b.rail;
    if (rl && rl.over < 3) { const s = -Math.sign(rl.lat); nx = -rl.dz * s; nz = rl.dx * s; push = clamp(rl.over + .02, .02, .35); }
    else { for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; if (this.roads.surface(px + Math.cos(a) * 2.6, pz + Math.sin(a) * 2.6, gy, sn, -cs).ok) { nx += Math.cos(a); nz += Math.sin(a); } } let l = Math.hypot(nx, nz); if (l < .3) { nx = this.x - px; nz = this.z - pz; l = Math.hypot(nx, nz) || 1; } nx /= l; nz /= l; }
    this.x += nx * push; this.z += nz * push;
    const nf = nx * sn - nz * cs, ns = nx * cs + nz * sn, vn = (this.u - this.r * lx) * nf + (this.w - this.r * lz) * ns;
    if (vn < 0) { this.hit = -vn; this.u -= vn * nf * 1.05; this.u *= 1 - Math.min(.4, -vn * .03); this.r *= .5; }
  }
}

// ---------- 바깥 모양
const BODY = '#1f8f8a', BODY2 = '#eef1f2', GLASS = '#16202b', DARK = '#23262c';
function textTex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; return t; }
export const ledTex = () => { const t = textTex(512, 96, () => { }); t.set = (num, dest) => { const g = t.image.getContext('2d'); g.fillStyle = '#0b0905'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#ffb02e'; g.textBaseline = 'middle'; g.font = '68px DoHyeonS, sans-serif'; g.fillText(num, 16, 52); let s = 54; do g.font = s + 'px DoHyeonS, sans-serif'; while (g.measureText(dest).width > 350 && (s -= 2) > 20); g.textAlign = 'right'; g.fillText(dest, 498, 52); g.textAlign = 'left'; t.needsUpdate = true; }; return t; };

export class BusModel {
  constructor(scene, led) {
    const g = this.group = new THREE.Group(), paint = carMat({ side: THREE.DoubleSide }), b = new Boxes();
    b.box(0, .78, 0, 2.5, .82, 10.9, BODY).box(0, .42, 0, 2.52, .14, 10.92, DARK).box(0, 1.28, 0, 2.52, .18, 10.92, BODY2).box(0, 2.97, 0, 2.48, .38, 10.9, BODY2).box(0, 3.3, .6, 2.2, .3, 7.6, '#d6dde0').box(0, 2.07, 5.4, 2.5, 1.42, .1, BODY).box(0, 2.25, 5.47, 2.0, .85, .04, GLASS).box(0, .95, 5.47, .6, .16, .04, '#f2c230');
    b.box(0, 2.07, -5.45, 2.3, 1.42, .04, GLASS).box(0, 1.33, -5.47, 2.44, .1, .05, DARK);
    for (const s of [-1, 1]) { b.box(s * 1.235, 2.07, 0, .04, 1.42, 10.7, GLASS); for (let i = 0; i < 6; i++) b.box(s * 1.25, 2.07, -3.6 + i * 1.7, .03, 1.42, .1, BODY); b.box(s * 1.21, 2.07, -5.38, .1, 1.42, .14, DARK).box(s * 1.21, 2.07, 5.3, .14, 1.42, .3, BODY); b.box(s * 1.5, 2.2, -5.75, .16, .42, .22, DARK).box(s * 1.36, 2.62, -5.6, .36, .06, .08, DARK); }
    g.add(new THREE.Mesh(b.geo(), paint));
    // 문: 두 짝이 앞뒤로 밀려 열린다
    this.doors = [-4.35, .4].map((z) => [-1, 1].map((s) => { const d = new Boxes().box(0, 1.6, 0, .05, 2.3, .58, DARK).box(.012, 1.9, 0, .05, 1.45, .46, '#2b3d4d').geo(), m = new THREE.Mesh(d, paint); m.position.set(1.25, 0, z + s * .29); m.userData = { z: z + s * .29, s }; g.add(m); return m; }));
    const wm = objMat(), wg = new Boxes(); wg.add(new THREE.CylinderGeometry(.48, .48, .34, 18).rotateZ(Math.PI / 2), new THREE.Matrix4(), '#17181b').add(new THREE.CylinderGeometry(.29, .29, .35, 12).rotateZ(Math.PI / 2), new THREE.Matrix4(), '#b6bcc2'); for (let i = 0; i < 6; i++) wg.box(0, Math.sin(i * 1.047) * .18, Math.cos(i * 1.047) * .18, .36, .06, .06, '#6a7178');
    const geo = wg.geo(); this.wheels = [[-1.1, FZ], [1.1, FZ], [-1.1, RZ], [1.1, RZ]].map(([x, z]) => { const h = new THREE.Group(), w = new THREE.Mesh(geo, wm); h.position.set(x, .48, z); h.add(w); g.add(h); return [h, w]; });
    const lamp = (col, f) => { const l = new Boxes(); f(l, col); const m = new THREE.Mesh(l.geo(), glowMat()); g.add(m); return m; };
    this.head = lamp('#fff6dc', (l, c) => { for (const s of [-1, 1]) l.box(s * .9, .8, -5.47, .42, .14, .04, c); }); this.tail = lamp('#ff2a1c', (l, c) => { for (const s of [-1, 1]) l.box(s * .98, 1.05, 5.47, .26, .4, .04, c); }); this.brake = lamp('#ff6a50', (l, c) => { for (const s of [-1, 1]) l.box(s * .98, 1.05, 5.49, .27, .41, .03, c); l.box(0, 2.85, 5.47, .6, .07, .03, c); });
    this.bl = [-1, 1].map((s) => lamp('#ffa21f', (l, c) => l.box(s * 1.05, .8, -5.48, .16, .14, .05, c).box(s * .98, 1.4, 5.48, .24, .2, .05, c).box(s * 1.27, 1.0, -2, .03, .1, .22, c)));
    // 행선 표시판
    const sign = (w, h, x, y, z, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: led })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); };
    sign(1.7, .32, 0, 2.97, -5.46, Math.PI); sign(1.3, .25, 1.255, 2.95, -2.4, Math.PI / 2); sign(.7, .14, 0, 2.97, 5.46, 0);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 11.8).rotateX(-Math.PI / 2).translate(0, .05, 0), SHADOW); g.add(sh); g.traverse((o) => { o.frustumCulled = false; }); g.rotation.order = 'YXZ'; g.visible = false; scene.add(g);
  }
  setColor() { }
  doorsAt(a) { this.doors.forEach((d, i) => d.forEach((m) => { m.position.z = m.userData.z + m.userData.s * .56 * a[i]; m.position.x = 1.25 + .05 * a[i]; })); }
  update(car, st) {
    const g = this.group; g.position.set(car.x, car.y, car.z); g.rotation.set(car.pitch, -car.th, -car.roll);
    this.wheels.forEach(([h, w], i) => { if (i < 2) h.rotation.y = -(car.wa || 0); w.rotation.x = -(car.spin || 0) % (Math.PI * 2); });
    this.head.visible = st.lights; this.tail.visible = st.lights; this.brake.visible = car.brk > .05; this.bl[0].visible = st.blinkL; this.bl[1].visible = st.blinkR;
  }
}

// ---------- 운전석과 실내
export class BusCockpit {
  constructor(gaugeCanvas, mapCanvas, led) {
    this.scene = new THREE.Scene(); const g = this.g = new THREE.Group(); this.scene.add(g); this.cam = new THREE.PerspectiveCamera(62, 1, .05, 24);
    const M = this.mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: `attribute vec3 color; varying vec3 c; uniform float uAmb,uDif,uNight; uniform vec3 uTint,uSun; void main(){ vec3 n=normalize(mat3(modelMatrix)*normal); c=color*(uTint*uAmb*(.78+.22*n.y)+uSun*uDif*max(n.y*.8+n.z*.35,0.))*1.25+color*uNight*vec3(.2,.16,.12); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec3 c; void main(){ gl_FragColor=vec4(c,1.); }`, side: THREE.DoubleSide });
    const b = new Boxes(), dk = '#343a48', dk2 = '#242834', wall = '#c9ced4', floor = '#5b6068', pole = '#f2b90c', seat = '#2f6f8f';
    // 바닥, 천장, 벽과 기둥
    b.box(0, .42, 0, 2.4, .06, 10.8, floor).box(-.72, .74, -4.4, .95, .6, 1.7, '#4a4f59').box(0, 3.14, 0, 2.44, .06, 10.9, '#dfe2e6').box(0, 3.02, -5.4, 2.4, .2, .12, dk2).box(0, .95, 5.36, 2.4, 1.1, .1, wall).box(0, 2.9, 5.36, 2.4, .45, .1, wall);
    b.box(-1.21, 1.06, 0, .05, 1.3, 10.8, wall).box(-1.21, 2.93, 0, .06, .36, 10.8, wall).box(1.21, 2.93, 0, .06, .36, 10.8, wall);
    for (const [z0, z1] of [[-3.55, -.35], [1.15, 5.4]]) b.box(1.21, 1.06, (z0 + z1) / 2, .05, 1.3, z1 - z0, wall);
    for (const z of [-3.5, -1.8, -.1, 1.6, 3.3, 5.0]) { b.box(-1.2, 2.22, z, .06, 1.1, .09, dk2); if (Math.abs(z - .4) > .8) b.box(1.2, 2.22, z, .06, 1.1, .09, dk2); }
    for (const s of [-1, 1]) b.bar(new THREE.Vector3(s * 1.19, 1.62, -5.36), new THREE.Vector3(s * 1.17, 3.0, -5.32), .075, dk2);
    b.box(.16, 2.3, -5.39, .025, 1.35, .025, dk2); // 앞유리 가운데 기둥
    for (const z of [-5.02, -3.68]) b.box(1.2, 1.7, z, .09, 2.6, .07, dk2); for (const z of [-.33, 1.13]) b.box(1.2, 1.7, z, .09, 2.6, .07, dk2);
    // 앞 계기대
    b.box(0, 1.5, -5.22, 2.36, .5, .34, dk).box(0, 1.76, -5.28, 2.36, .04, .34, dk2).box(-.72, 1.79, -5.1, .6, .04, .26, dk).box(.06, 1.68, -4.98, .36, .22, .2, dk2).box(-1.08, 1.6, -4.85, .22, .22, .55, dk2);
    b.box(-1.08, 1.72, -4.98, .05, .04, .05, '#ff5a45').box(-1.08, 1.72, -4.86, .05, .04, .05, '#3dff9a').box(-1.08, 1.72, -4.74, .05, .04, .05, '#ffc46b');
    b.box(0, .95, -5.34, 2.36, .6, .05, wall);
    // 운전석 의자와 뒤 칸막이
    b.box(-.72, 1.28, -4.05, .5, .12, .48, dk2).box(-.72, 1.75, -3.8, .5, .9, .1, dk2).box(-.72, 1.1, -4.05, .14, .3, .14, dk).box(-.75, 1.25, -3.55, .85, 1.15, .05, '#8b949c');
    // 요금통과 카드 단말기
    b.box(.34, .95, -4.55, .34, 1.0, .34, '#8d949b').box(.34, 1.5, -4.55, .36, .1, .36, dk2).box(.62, 1.5, -3.85, .14, .22, .1, '#1f8f8a').box(.62, 1.55, -3.79, .1, .09, .012, '#bff3d0').box(.62, .95, -3.85, .05, 1.0, .05, pole).box(1.0, 1.45, .95, .14, .2, .1, '#1f8f8a');
    // 손잡이 기둥과 의자
    for (const z of [-3.55, -1.9, -.4, 1.2, 2.9, 4.4]) for (const s of [-1, 1]) { if (s > 0 && z < -3) continue; b.box(s * .42, 1.8, z, .035, 2.68, .035, pole); }
    for (const s of [-1, 1]) b.box(s * .42, 2.72, .45, .035, .035, 7.9, pole);
    this.seats = [];
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const z = -2.9 + i * .93; if (s > 0 && z > -.5 && z < 1.4) continue; const y = z > 1.6 ? .98 : .88, x = s * .86; b.box(x, y, z, .62, .1, .44, seat).box(x, y + .42, z + .22, .62, .72, .09, seat).box(x, y - .24, z, .5, .4, .08, dk2).box(s * .58, y + .82, z + .22, .05, .05, .09, pole); this.seats.push([x, y, z]); }
    g.add(new THREE.Mesh(b.geo(), M));
    // 문
    this.doors = [-4.35, .4].map((z) => [-1, 1].map((s) => { const d = new Boxes(); for (const q of [-.29, .29]) d.box(0, 1.6, q, .04, 2.35, .04, dk2); d.box(0, .44, 0, .04, .1, .6, dk2).box(0, 1.05, 0, .04, .06, .6, dk2).box(0, 2.76, 0, .04, .08, .6, dk2).box(0, .75, 0, .03, .6, .56, '#7d868f'); const m = new THREE.Mesh(d.geo(), M); m.position.set(1.17, 0, z + s * .3); m.userData = { z: z + s * .3, s }; g.add(m); return m; }));
    // 핸들
    const w = new Boxes(); w.add(new THREE.TorusGeometry(.25, .022, 8, 32), new THREE.Matrix4(), '#15171d').box(0, 0, 0, .17, .12, .04, dk2).box(.13, 0, 0, .18, .035, .025, '#4a505c').box(-.13, 0, 0, .18, .035, .025, '#4a505c').box(0, -.14, 0, .035, .2, .025, '#4a505c').box(0, .25, 0, .02, .045, .045, '#ff7a1a');
    this.wheel = new THREE.Group(); const wt = new THREE.Group(); wt.position.set(-.72, 1.74, -4.84); wt.rotation.x = -.95; wt.add(this.wheel); this.wheel.add(new THREE.Mesh(w.geo(), M)); g.add(wt);
    g.add(new THREE.Mesh(new Boxes().box(-.72, 1.52, -4.95, .09, .36, .09, dk2).geo(), M));
    const panel = (tex, pw, ph, x, y, z, rx, ry = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ map: tex })); q.position.set(x, y, z); q.rotation.set(rx, ry, 0, 'YXZ'); g.add(q); return q; };
    const tex = (c) => { const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; return t; };
    this.gt = tex(gaugeCanvas); panel(this.gt, .44, .165, -.72, 1.94, -5.08, -.45);
    this.mt = tex(mapCanvas); this.mt.repeat.set(1, .7); this.mt.offset.set(0, .1); panel(this.mt, .3, .21, -.22, 1.9, -5.05, -.35, -.3);
    panel(led, .7, .13, .6, 2.9, -5.25, .15); // 실내 앞 노선 표시
    // 하차벨 표시등
    this.bell = new THREE.Group(); const lamp = new Boxes(); lamp.box(-.38, 1.9, -5.16, .13, .07, .03, '#ff3b26'); for (const s of [-1, 1]) for (const z of [-2, 2.4]) lamp.box(s * 1.17, 2.65, z, .02, .06, .1, '#ff3b26'); this.bell.add(new THREE.Mesh(lamp.geo(), glowMat())); this.bell.visible = false; g.add(this.bell);
    // 거울: 왼쪽, 오른쪽, 실내
    this.mirrors = [
      { n: '왼쪽', p: [-1.38, 2.22, -5.42], s: [.24, .38], ry: .6, yaw: -.16, pitch: -.1, cp: [-1.55, 2.2, -5.6], fov: 40, a: .64 },
      { n: '오른쪽', p: [.9, 2.16, -6.25], s: [.26, .4], ry: -.5, yaw: .16, pitch: -.1, cp: [1.55, 2.2, -5.6], fov: 40, a: .64 },
      { n: '룸', p: [-.28, 2.7, -5.2], s: [.46, .13], ry: -.25, yaw: 0, pitch: -.05, cp: [0, 2.4, 5.9], fov: 18, a: 3.4 }];
    for (const m of this.mirrors) {
      m.cam = new THREE.PerspectiveCamera(m.fov, m.a, .4, 450); m.cam.rotation.order = 'YXZ'; m.dy = 0; m.dp = 0; m.rt = null;
      m.mesh = new THREE.Mesh(new THREE.PlaneGeometry(...m.s), new THREE.MeshBasicMaterial({ color: 0xffffff })); m.mesh.position.set(...m.p); m.mesh.rotation.order = 'YXZ'; m.mesh.rotation.y = m.ry; const uv = m.mesh.geometry.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, 1 - uv.getX(i)); g.add(m.mesh);
      const hm = new THREE.Mesh(new Boxes().box(0, 0, -.035, m.s[0] + .03, m.s[1] + .03, .05, dk2).geo(), M); hm.position.copy(m.mesh.position); hm.rotation.copy(m.mesh.rotation); g.add(hm);
      m.frame = new THREE.Mesh(new THREE.PlaneGeometry(m.s[0] + .035, m.s[1] + .035), new THREE.MeshBasicMaterial({ color: '#ff7a1a' })); m.frame.position.z = -.004; m.frame.visible = false; m.mesh.add(m.frame);
    }
    this.setRes(256); this.turn = 0;
  }
  setColor() { }
  setRes(w) { for (const m of this.mirrors) { m.rt?.dispose(); const W = w ? m.a > 2 ? w * 1.25 | 0 : m.a < 1 ? w * .75 | 0 : w : 0; m.rt = w ? new THREE.WebGLRenderTarget(W, W / m.a | 0, { depthBuffer: true }) : null; m.mesh.material.map = m.rt?.texture || null; m.mesh.material.color.set(w ? '#ffffff' : '#30384a'); m.mesh.material.needsUpdate = true; } }
  doorsAt(a) { this.doors.forEach((d, i) => d.forEach((m) => { m.position.z = m.userData.z + m.userData.s * .52 * a[i]; })); }
}
BusCockpit.prototype.renderMirrors = Cockpit.prototype.renderMirrors;
