import * as THREE from 'three';
import { sigState } from './data.js';
import { carBody, carLights, SHADOW } from './car.js';
import { objMat, glowMat } from './world.js';
const COL = ['#f2f3f4', '#f2f3f4', '#1f2226', '#8b9198', '#c3c8cc', '#30466b', '#8f2f2c', '#e0782c', '#d9dcde', '#4a5a50'];
const MAX = 46;
/** 다른 차: 도로 그래프를 따라 달리고 신호와 앞차를 지킨다 */
export class Traffic {
  constructor(roads, scene) {
    this.r = roads; this.cars = []; this.n = 0; const { body, glass } = carBody('#ffffff'), L = carLights(); const ds = { side: THREE.DoubleSide };
    const mk = (g, m) => { const i = new THREE.InstancedMesh(g, m, MAX); i.frustumCulled = false; i.count = 0; scene.add(i); return i; };
    this.body = mk(body, objMat(ds)); this.glass = mk(glass, objMat(ds)); this.head = mk(L.head, glowMat()); this.tail = mk(L.tail, glowMat()); this.sh = mk(new THREE.PlaneGeometry(2.6, 5.2).rotateX(-Math.PI / 2).translate(0, .04, 0), SHADOW);
    this.main = roads.edges.filter((e) => e.cls < 3 && e.len > 30 && !e.link); this.o = {}; this.c = new THREE.Color(); this.e = new THREE.Euler(0, 0, 0, 'YXZ');
  }
  setCount(n) { this.n = Math.min(n, MAX); while (this.cars.length > this.n) this.cars.pop(); while (this.cars.length < this.n) { const i = this.cars.length; this.cars.push({ dead: true, i }); this.body.setColorAt(i, this.c.set(COL[i % COL.length])); } if (this.n) this.body.instanceColor.needsUpdate = true; this.tail.instanceColor || this.cars.forEach((_, i) => this.tail.setColorAt(i, this.c.set('#fff'))); for (const m of [this.body, this.glass, this.head, this.tail, this.sh]) m.count = this.n; }
  spawn(c, px, pz, far, hx, hz) {
    for (let t = 0; t < 24; t++) {
      const e = this.main[Math.random() * this.main.length | 0], s = 5 + Math.random() * (e.len - 10), dir = e.dir || (Math.random() < .5 ? 1 : -1); this.r.at(e, s, this.o); const d = Math.hypot(this.o.x - px, this.o.z - pz);
      if (d > 520 || d < (far ? 230 : 45)) continue; if (far && d < 330 && ((this.o.x - px) * hx + (this.o.z - pz) * hz) / d > .5) continue;
      if (this.cars.some((k) => !k.dead && Math.hypot(k.x - this.o.x, k.z - this.o.z) < 14)) continue;
      const lane = Math.random() * e.lanes | 0; Object.assign(c, { dead: false, e, dir, s: dir > 0 ? s : e.len - s, lane, v: e.spd / 3.6 * .6, stuck: 0, k: .82 + Math.random() * .25 }); this.target(c, 0, c); c.x = c.tx; c.y = c.ty; c.z = c.tz; c.hx = c.tdx; c.hz = c.tdz; c.next = this.pick(c); return;
    } c.dead = true;
  }
  target(c, a, out) { // 차로 위의 한 점
    const e = c.e, o = this.r.at(e, c.dir > 0 ? c.s + a : e.len - c.s - a, this.o), l = this.r.laneOff(e, Math.min(c.lane, e.lanes - 1)), dx = o.dx * c.dir, dz = o.dz * c.dir; out.tx = o.x - dz * l; out.tz = o.z + dx * l; out.ty = o.y; out.tdx = dx; out.tdz = dz;
  }
  pick(c) {
    const e = c.e, nd = c.dir > 0 ? e.b : e.a, L = this.r.out[nd]; this.r.at(e, c.dir > 0 ? e.len : 0, this.o); const dx = this.o.dx * c.dir, dz = this.o.dz * c.dir; let best = null, bs = -1e9;
    for (const [g, d] of L) { if (g === e) continue; this.r.at(g, d > 0 ? 0 : g.len, this.o); const cs = (this.o.dx * dx + this.o.dz * dz) * d; if (cs < -.5) continue; const s = cs * 1.2 + (g.cls < 3 ? 2 : g.cls * -.6) + (g.name === e.name ? .6 : 0) + Math.random() * 1.8; if (s > bs) { bs = s; best = [g, d]; } }
    return best;
  }
  update(dt, t, P, model) {
    const m = this.m ||= new THREE.Matrix4(), hx = Math.sin(P.th), hz = -Math.cos(P.th); let bc = false;
    for (const c of this.cars) {
      if (c.dead) { if (Math.random() < dt * 3 || t < 1) this.spawn(c, P.x, P.z, t > 1.5, hx, hz); if (c.dead) { m.makeScale(0, 0, 0); this.put(c.i, m); continue; } }
      const e = c.e; let vt = e.spd / 3.6 * c.k; const rem = e.len - c.s;
      if (c.next && rem < 30) { const g = c.next[0]; vt = Math.min(vt, Math.max(g.spd / 3.6 * c.k, 5)); this.r.at(g, c.next[1] > 0 ? 0 : g.len, this.o); const cs = (this.o.dx * c.tdx + this.o.dz * c.tdz) * c.next[1]; if (cs < .8) vt = Math.min(vt, 5 + rem * .35); }
      // 신호
      for (const a of e.sig) if (a.dir === c.dir) { const d = rem - a.off - 3; if (d > -1.5 && d < 60) { const s = sigState(a, t); if (s === 0 || (s === 1 && d > c.v * c.v / 7)) vt = Math.min(vt, Math.sqrt(Math.max(0, 2 * 3 * (d - .5)))); } }
      // 앞차
      let gap = 99; const chk = (x, y, z, ox, oz, me) => { const dx = x - c.x, dz = z - c.z; if (Math.abs(dx) > 45 || Math.abs(dz) > 45 || Math.abs(y - c.y) > 3) return; const f = dx * c.hx + dz * c.hz; if (f < .5) return; const s = Math.abs(-dx * c.hz + dz * c.hx), al = ox * c.hx + oz * c.hz; if (al < -.5 && !me) return; if (s < (al > .6 || me ? 1.7 : 2.2) && f < (al > .6 || me ? 45 : 13)) gap = Math.min(gap, f); };
      chk(P.x, P.y, P.z, hx, hz, true); const pg = gap; if (c.stuck < 7) for (const k of this.cars) if (k !== c && !k.dead) chk(k.x, k.y, k.z, k.hx, k.hz, false); if (gap < 45) vt = Math.min(vt, Math.max(0, (gap - 6.8) * .62));
      c.v += Math.max(-7.5 * dt, Math.min(2.2 * dt, vt - c.v)); if (c.v < .05) c.v = 0; if (c.v < .3 && gap < 12 && pg > 12) c.stuck += dt; else if (c.v > 3) c.stuck = 0;
      c.s += c.v * dt;
      if (c.s > e.len) { if (!c.next) { c.dead = true; continue; } c.s -= e.len;[c.e, c.dir] = c.next; if (c.e.lanes === 1) c.lane = 0; else if (c.lane >= c.e.lanes) c.lane = c.e.lanes - 1; c.next = this.pick(c); }
      this.target(c, 0, c); // 끌려가는 트레일러처럼 부드럽게
      const lx = c.tx - (c.x - c.hx * 2.4), lz = c.tz - (c.z - c.hz * 2.4), l = Math.hypot(lx, lz) || 1; const mv = Math.min(1, c.v * dt * 1.2); if (l < 14) { const nx = lx / l, nz = lz / l, k = Math.min(1, mv * .9); c.hx += (nx - c.hx) * k; c.hz += (nz - c.hz) * k; const q = Math.hypot(c.hx, c.hz) || 1; c.hx /= q; c.hz /= q; }
      const ex = c.tx - c.x, ez = c.tz - c.z, el = Math.hypot(ex, ez), st = Math.min(el, c.v * dt * 1.35); if (el > 25) { c.x = c.tx; c.z = c.tz; c.hx = c.tdx; c.hz = c.tdz; } else if (el > 0) { c.x += ex / el * st; c.z += ez / el * st; } c.y += c.v * Math.sin(c.p || 0) * dt; c.y += (c.ty - c.y) * Math.min(1, dt * 8);
      if (Math.hypot(c.x - P.x, c.z - P.z) > 560) { c.dead = true; continue; }
      if (e.hi > .1) { const y0 = this.r.at(c.e, c.dir > 0 ? c.s : c.e.len - c.s, this.o).y, y1 = this.r.at(c.e, c.dir > 0 ? c.s + 3 : c.e.len - c.s - 3, this.o).y; c.p = (c.p || 0) + (Math.atan2(y1 - y0, 3) - (c.p || 0)) * Math.min(1, dt * 5); } else c.p = (c.p || 0) * (1 - Math.min(1, dt * 5));
      m.makeRotationFromEuler(this.e.set(c.p, Math.atan2(-c.hx, -c.hz), 0)).setPosition(c.x, c.y, c.z); this.put(c.i, m);
      const b = vt < c.v - .4 || c.v < .2; if (b !== c.b) { c.b = b; this.tail.setColorAt(c.i, this.c.set(b ? '#ffffff' : '#7a7a7a')); bc = true; }
    }
    if (this.n) { for (const k of [this.body, this.glass, this.head, this.tail, this.sh]) k.instanceMatrix.needsUpdate = true; if (bc) this.tail.instanceColor.needsUpdate = true; }
  }
  put(i, m) { this.body.setMatrixAt(i, m); this.glass.setMatrixAt(i, m); this.head.setMatrixAt(i, m); this.tail.setMatrixAt(i, m); this.sh.setMatrixAt(i, m); }
  /** 플레이어와 부딪힘: 두 원씩 비교 */
  collide(P) {
    const hx = Math.sin(P.th), hz = -Math.cos(P.th);
    for (const c of this.cars) { if (c.dead || Math.abs(c.x - P.x) > 6 || Math.abs(c.z - P.z) > 6 || Math.abs(c.y - P.y) > 2) continue;
      for (const a of [-1.25, 1.25]) for (const b of [-1.25, 1.25]) { const dx = P.x + hx * a - c.x - c.hx * b, dz = P.z + hz * a - c.z - c.hz * b, d = Math.hypot(dx, dz); if (d < 1.8 && d > 0) return { nx: dx / d, nz: dz / d, pen: 1.8 - d, rel: Math.abs(P.v * (hx * dx + hz * dz) / d - c.v * (c.hx * dx + c.hz * dz) / d), c }; } }
    return null;
  }
}
