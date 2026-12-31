/** 승용차 주행 엔진: 엔진·토크컨버터·6단 자동변속기, 타이어 옆미끄럼, 네 바퀴 서스펜션 하중 이동 */
const G = 9.81, M = 1470, IZ = 2450, IX = 560, IY = 2300, WB = 2.7, A = 1.22, B = WB - A, H = .52, CG = .16; // CG: 모델 원점에서 무게중심까지(앞쪽 +)
const AX = [1.38, 1.38, -1.32, -1.32], AY = [-.79, .79, -.79, .79]; // 왼앞 오른앞 왼뒤 오른뒤
const KS = [24000, 24000, 21500, 21500], CS = [2150, 2150, 2000, 2000], ARB = [16000, 9500], F0F = M * G * B / WB / 2, F0R = M * G * A / WB / 2;
const WR = .32, RATIO = [4.212, 2.637, 1.8, 1.386, 1, .772], REV = 3.385, FINAL = 3.195, JE = .17;
const TQ = [[0, 90], [800, 122], [1500, 158], [2500, 180], [3500, 191], [4500, 195], [5500, 184], [6200, 168], [6450, 0], [9000, 0]];
export const STEER_MAX = .6;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, mix = (a, b, t) => a + (b - a) * t, sst = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const tmax = (r) => { for (let i = 1; i < TQ.length; i++) if (r <= TQ[i][0]) { const [a, b] = TQ[i - 1], [c, d] = TQ[i]; return b + (d - b) * (r - a) / (c - a); } return 0; };
/** 타이어 옆힘: 하중이 쏠릴수록 효율이 떨어진다 */
const tyre = (al, fz, ca, mu) => { const D = mu * fz * (1.04 - .000022 * fz); return D > 1 ? -D * Math.sin(1.35 * Math.atan(ca * fz / (1.35 * D) * al)) : 0; };

export class Car {
  constructor(roads) { this.roads = roads; this.reset(0, 0, 0, 0); this.engine = false; this.gear = 'P'; this.cond = 100; this.odo = 0; }
  get v() { return this.u; } set v(x) { if (this.u) { const k = x / this.u; if (Math.abs(k) < 3) { this.w *= Math.min(1, Math.abs(k)); this.r *= Math.min(1, Math.abs(k)); } } this.u = x; }
  reset(x, y, z, th) {
    Object.assign(this, { x, y, z, th, u: 0, w: 0, r: 0, vy: 0, pitch: 0, pr: 0, roll: 0, rr: 0, steer: 0, wa: 0, rpm: this.rpm > 0 && this.engine ? 700 : 0, we: this.engine ? 74 : 0, g: 0, ax: 0, lat: 0, hit: 0, slip: 0, thr: 0, brk: 0, te: 0, pb: 0, lock: 0, sh: 1, r0: RATIO[0], hold: 0, af: 0, ar: 0, spin: 0, surf: null, tcs: false, abs: false, pf: null });
    this.gh = [y, y, y, y]; this.gf = [y, y, y, y]; this.wy = [0, 0, 0, 0]; this.fz = [F0F, F0F, F0R, F0R]; this.fresh = true;
  }
  start() {
    if (this.engine) { this.engine = false; return '시동을 껐어요'; }
    if (this.cond <= 0) return '차가 고장 났어요. 메뉴에서 수리하세요';
    this.engine = true; this.eng = 0; if (this.gear === 'D') { this.g = this.pick(); this.r0 = RATIO[this.g]; this.sh = 1; } this.we = 135; this.rpm = 1290; return '';
  }
  setGear(g, brake) {
    if (g === this.gear) return '';
    if (this.gear === 'P' && brake < .2) return '브레이크를 밟은 채로 기어를 바꾸세요';
    if (g === 'P' && Math.abs(this.u) > 1 || g === 'R' && this.u > 2 || g === 'D' && this.u < -2) return '차를 멈춘 뒤에 바꾸세요';
    this.gear = g; this.g = g === 'D' ? this.pick() : 0; this.sh = 1; this.r0 = RATIO[this.g]; this.hold = .75; this.since = 9; this.lock = 0; this.eng = 0; return '';
  }
  /** 지금 속도에 맞는 단: 달리다가 N에서 D로 돌아와도 1단부터 시작하지 않게 */
  pick() { const w = Math.max(0, this.u) / WR * FINAL * 9.549; let g = 0; while (g < 5 && w * RATIO[g] > 2100) g++; return g; }
  shift(n) { this.r0 = this.ratio(); this.down = n < this.g; this.g = n; this.sh = 0; this.hold = .75; this.since = 0; }
  ratio() { return this.gear === 'R' ? REV : mix(this.r0, RATIO[this.g], sst(0, 1, this.sh)); }
  /** 엔진 → 토크컨버터 → 변속기. 바퀴에 걸리는 힘(N)을 돌려준다 */
  drive(h, inp) {
    const on = this.engine, drv = this.gear === 'D' || this.gear === 'R'; let we = this.we;
    this.te += ((on ? inp.thr : 0) - this.te) * Math.min(1, h / .1); const rpm = we * 9.549, th = 1 - Math.pow(1 - this.te, 1.5);
    let T = -(14 + we * .055) * (1 - th); if (on) { T += th * tmax(rpm) * (this.cond > 30 ? 1 : .55); if (rpm < 760) T += Math.min(90, (760 - rpm) * .9); } else T -= 25; if (inp.eb && on && drv && this.te < .05 && rpm > 1200) T -= 32;
    if (!drv) { T -= we * .01; this.we = Math.max(0, we + T / JE * h); if (rpm > 4200 && th > .1) this.we = Math.min(this.we, 440); this.rpm = this.we * 9.549; return 0; }
    this.eng = Math.min(1, (this.eng || 0) + h / .45); // 단이 물리는 시간
    const dir = this.gear === 'R' ? -1 : 1, R = this.ratio(), wt = Math.max(0, this.u * dir) / WR * R * FINAL;
    if (this.sh < 1) { this.sh = Math.min(1, this.sh + h / .34); T *= 1 - .45 * Math.sin(Math.PI * this.sh) * (RATIO[this.g] < this.r0 ? 1 : .5); }
    const sr = we > 5 ? wt / we : 1; let tp, tr = 1;
    if (sr <= 1) { tp = .00305 * we * we * (sr < .86 ? 1 - .22 * sr : .811 * (1 - sr) / .14); tr = 1.95 - .95 * Math.min(1, sr / .86); } else tp = -.0022 * we * we * Math.min(1, (sr - 1) * 3.5);
    if (!on) tp *= .3;
    const want = inp.eb && this.gear === 'D' && this.u > 4 && this.sh >= 1 ? 1 : this.gear === 'D' && this.g >= 2 && this.u > 11 && this.te < .85 && this.sh >= 1 ? 1 : 0; this.lock += clamp(want - this.lock, -h / .12, h / .5);
    const tl = clamp((we - wt) * 7, -260, 260) * this.lock;
    this.we = clamp(we + (T - tp * this.eng - tl) / JE * h, on ? 45 : 0, 690); this.rpm = this.we * 9.549;
    if (this.gear === 'D' && inp.eb) { // 엔진 브레이크: 회전수가 허락하는 만큼 낮은 단으로 내려 버틴다
      this.hold -= h; const n = wt * 9.549; if (this.sh >= 1 && this.hold <= 0) { if (this.g > 0 && n * RATIO[this.g - 1] / RATIO[this.g] < 3700) this.shift(this.g - 1); else if (n > 5600 && this.g < 5) this.shift(this.g + 1); }
    } else if (this.gear === 'D') { // 변속 시점: 살살 밟으면 일찍, 깊이 밟으면 늦게
      this.hold -= h; this.since = (this.since ?? 9) + h; const n = wt * 9.549, off = this.te < .06;
      this.floor = this.te > .88 ? (this.floor || 0) + h : 0; this.lift = off ? (this.lift || 0) + h : 0; this.press = off ? 0 : (this.press || 0) + h; const kick = this.floor > 1;
      // 페달을 떼고 밟을 때마다 단이 오르내리지 않게, 밟은 정도를 천천히 따라가는 값으로 정한다
      if (!off || this.lift > 4) this.qf = (this.qf || 0) + (this.te - (this.qf || 0)) * Math.min(1, h / (this.te > (this.qf || 0) ? .45 : 1.8)); const q = kick ? this.te : this.qf;
      if (this.sh >= 1 && this.hold <= 0) {
        // 발을 떼고 있으면 쓰던 단을 지킨다. 회전수가 너무 높을 때만 한 단 올린다
        const up = 1600 + q * 1150 + q * q * q * 3100, dn = 1000 + q * 450 + q * q * 450, k = RATIO[this.g - 1] / RATIO[this.g];
        if (this.g < 5 && !(inp.brk > .1) && (off ? this.lift > .8 && n > 4000 : n > up && (this.press > 2.5 && (!this.down || this.since > 2.2) || this.since > 6 || n > Math.max(up + 900, 4200)))) this.shift(this.g + 1);
        else if (this.g > 0) { if (kick && n < 3000 && n * k < 4700) this.shift(this.g > 1 && n * RATIO[this.g - 2] / RATIO[this.g] < 3900 ? this.g - 2 : this.g - 1); else if (n < dn && n * k < up * .85 && (n < 1000 || this.since > 1.5)) this.shift(this.g - 1); }
      }
    } else if (this.u < -9) return 0;
    return dir * (tr * tp * this.eng + tl) * R * FINAL * .93 / WR;
  }
  step(dt, inp, dmgOn) {
    this.steer = inp.steer; const d = this.wa = inp.steer * STEER_MAX, sd = Math.sin(d), cd = Math.cos(d), R = this.roads; this.thr = this.engine ? inp.thr : 0; this.brk = inp.brk; this.hit = 0;
    let sn = Math.sin(this.th), cs = Math.cos(this.th); // 앞 = (sn, -cs), 오른쪽 = (cs, sn)
    const u0 = this.u, w0 = this.w, off = !this.surf?.road && !this.surf?.pave, mu = off ? .72 : 1.02, N = Math.max(1, Math.ceil(dt / .0034)), h = dt / N; let gx = 0, gy = 0;
    for (let n = 0; n < N; n++) {
      // 네 바퀴 서스펜션
      let sf = 0, mp = 0, mr = 0; const c = this.wy, F = this.fz, cr = this.cr ||= [0, 0, 0, 0];
      for (let i = 0; i < 4; i++) { const g0 = this.gf[i]; this.gf[i] += (this.gh[i] - g0) * Math.min(1, h * 38); const z = this.y + this.pitch * AX[i] - this.roll * AY[i], zv = this.vy + this.pr * AX[i] - this.rr * AY[i]; c[i] = this.gf[i] - z; cr[i] = (this.gf[i] - g0) / h - zv; }
      for (let i = 0; i < 4; i++) { const o = i ^ 1, st = i < 2 ? F0F : F0R; F[i] = Math.max(0, st + KS[i] * c[i] + CS[i] * cr[i] + ARB[i >> 1] * (c[i] - c[o]) + (Math.abs(c[i]) > .085 ? 90000 * (c[i] - Math.sign(c[i]) * .085) : 0)); const f = F[i] - st; sf += f; mp += f * AX[i]; mr -= f * AY[i]; }
      gx = ((this.gf[0] + this.gf[1]) - (this.gf[2] + this.gf[3])) / 2 / WB; gy = ((this.gf[1] + this.gf[3]) - (this.gf[0] + this.gf[2])) / 2 / 1.58;
      const ff = F[0] + F[1], fr = F[2] + F[3];
      // 타이어: 바퀴가 향한 쪽과 실제 가는 쪽의 차이가 옆힘을 만든다
      const u = this.u, w = this.w, r = this.r, su = Math.abs(u), vf = w + A * r, vr = w - B * r, af = Math.atan2(vf * cd - u * sd, Math.max(.6, Math.abs(u * cd + vf * sd))), ar = Math.atan2(vr, Math.max(.6, su)), rl = Math.min(1, h * (su + 1.5) / .45);
      this.af += (af - this.af) * rl; this.ar += (ar - this.ar) * rl; const hb = inp.hand && su > .5;
      let yf = tyre(this.af, F[0], 11.2, mu) + tyre(this.af, F[1], 11.2, mu), yr = (tyre(this.ar, F[2], 15, mu) + tyre(this.ar, F[3], 15, mu)) * (hb ? .42 : 1);
      // 앞바퀴 굴림 + 유압 브레이크(ABS·TCS)
      let fd = this.drive(h, inp); const lim = (y, f) => mu * f * Math.sqrt(Math.max(.05, 1 - (y / Math.max(1, mu * 1.06 * f)) ** 2)), lf = lim(yf, ff), lr = lim(yr, fr); this.tcs = Math.abs(fd) > lf * .98 && su > .3; fd = clamp(fd, -lf, lf);
      this.pb += (inp.brk - this.pb) * Math.min(1, h / .07); const want = Math.pow(this.pb, 1.25) * M * 10.2; let bf = Math.min(want * .66, lf * .97), br = Math.min(want * .34, lr * .95); this.abs = want * .66 > lf * .97 && su > 2; if (inp.hand) br = Math.max(br, fr * .62 * mu); if (this.gear === 'P') { bf = Math.max(bf, ff * .7); }
      const res = .39 * u * su + Math.sign(u) * M * G * (off ? .06 : .012) * Math.min(1, su * 3), fx = fd * cd - yf * sd + 0 - res - M * G * gx, fy = yf * cd + fd * sd + yr - M * G * gy;
      let nu = u + (fx / M + r * w) * h; const db = (bf + br) / M * h; nu = Math.abs(nu) <= db ? 0 : nu - Math.sign(nu) * db; const bl = -Math.sign(u) * bf;
      let nw = w + (fy / M - r * u) * h, nr = r + (A * (yf * cd + (fd + bl) * sd) - B * yr) / IZ * h;
      const k = 1 - sst(1.6, 4.5, su); if (k > 0) { const rk = nu * Math.tan(d) / WB; nr = mix(nr, rk, k); nw = mix(nw, rk * B, k); } if (nu === 0) { nr = nw = 0; }
      const axx = (nu - u) / h - r * w, ayy = (nw - w) / h + r * u; this.u = nu; this.w = nw; this.r = nr;
      // 차체: 가속하면 뒤로, 돌면 바깥으로 기운다
      const ah = M * H * .78; this.vy += sf / M * h; this.pr += (mp + ah * axx) / IY * h; this.rr += (mr - M * H * ayy) / IX * h; this.y += this.vy * h; this.pitch += this.pr * h; this.roll += this.rr * h;
      const rm = this.r * h / 2, s1 = Math.sin(this.th + rm), c1 = Math.cos(this.th + rm), wo = this.w - this.r * CG; this.x += (s1 * this.u + c1 * wo) * h; this.z += (-c1 * this.u + s1 * wo) * h; this.th += this.r * h; this.spin += this.u * h / WR;
    }
    this.odo += Math.abs(this.u) * dt; this.ax += ((this.u - u0) / dt - this.ax) * Math.min(1, dt * 9); this.lat += (this.r * this.u - this.lat) * Math.min(1, dt * 9); this.slip = Math.max(0, (Math.max(Math.abs(this.af), Math.abs(this.ar)) - .09) * 5) * (Math.abs(this.u) > 3 ? 1 : 0) + (this.tcs || this.abs ? .25 : 0) + (inp.hand && Math.abs(this.u) > 3 ? .4 : 0);
    // 바닥: 바퀴 네 곳
    { const e = this.surf?.road?.e; if (e && (e.hi > .06 || this.pf)) { const q = R.nearest(this.x, this.z, this.y, 1.2, Math.sin(this.th), -Math.cos(this.th)); let keep = false; if (this.pf && q && q.e !== this.pf) R.each(this.x, this.z, (k, s, lat, h, dx, dz, ov) => { if (k === this.pf && ov < .05 && Math.abs(lat) < k.w / 2 - .3) keep = true; }); if (!keep) this.pf = q && q.e.hi > .06 ? q.e : null; } }
    sn = Math.sin(this.th); cs = Math.cos(this.th); let bad = null, bi = 0, surf = null;
    for (let i = 0; i < 4; i++) {
      const px = this.x + sn * AX[i] * 1.18 + cs * AY[i], pz = this.z - cs * AX[i] * 1.18 + sn * AY[i], s = R.surface(px, pz, this.gh[i], sn, -cs, this.pf);
      if (s.ok) { const a = Math.abs(this.u);
        // 높이가 조금 다른 고가 도로로 갈아탈 때는 그 차이를 몇 미터에 걸쳐 나눈다(이음매에서 덜컹이지 않게)
        const go = this.go ||= [0, 0, 0, 0], hb = this.hb ||= [0, 0, 0, 0]; if (this.fresh) go[i] = 0; else if (s.road?.e?.hi > .06 && !s.raised) { const j = hb[i] - s.h; if (Math.abs(j) > .012 + a * dt * .2 && Math.abs(j) < .4) go[i] += j; } go[i] *= Math.exp(-a * dt / 4); hb[i] = s.h;
        this.gh[i] = s.h + go[i] + (a > 1 && !s.raised ? .0012 * Math.sin(px * 1.7 + pz * .9) + .0008 * Math.sin(px * 3.1 - pz * 3.7) : 0); if (!surf || s.road && !surf.road) surf = s; } else if (!bad || (s.rail && !bad.rail)) { bad = s; bi = i; }
    }
    if (surf) this.surf = surf; if (this.fresh) { this.fresh = false; for (let i = 0; i < 4; i++) this.gf[i] = this.gh[i]; this.pitch = (this.gh[0] - this.gh[2]) / WB; this.y = (this.gh[0] + this.gh[2]) / 2 - this.pitch * .03; }
    if (bad) this.bump(bad, bi, sn, cs);
    if (dmgOn && this.hit > 2.5) { this.cond = Math.max(0, this.cond - (this.hit - 2) * 1.6); if (this.cond <= 0) this.engine = false; }
  }
  /** 다른 차와 부딪힘. ov: 상대가 이쪽으로 오던 속도 */
  knock(nx, nz, ov, arm) { const sn = Math.sin(this.th), cs = Math.cos(this.th), nf = nx * sn - nz * cs, ns = nx * cs + nz * sn, vn = this.u * nf + this.w * ns - ov; if (vn >= 0) return 0; const j = -vn * .62; this.u += j * nf; this.w += j * ns; this.r = clamp(this.r + arm * ns * j * M / IZ * .6, -2.5, 2.5); return -vn; }
  /** 난간·벽: 부딪힌 모서리에서 바깥으로 가던 속도만 없애고 차를 돌려 놓는다 */
  bump(b, i, sn, cs) {
    const cx = AX[i] * 1.18, cy = AY[i], px = this.x + sn * cx + cs * cy, pz = this.z - cs * cx + sn * cy; let nx = 0, nz = 0, push = .06; const rl = b.rail;
    if (rl && rl.over < 3) { const s = -Math.sign(rl.lat); nx = -rl.dz * s; nz = rl.dx * s; push = clamp(rl.over + .02, .02, .35); }
    else { for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, q = this.roads.surface(px + Math.cos(a) * 2.6, pz + Math.sin(a) * 2.6, this.gh[i], sn, -cs); if (q.ok) { nx += Math.cos(a); nz += Math.sin(a); } } const l = Math.hypot(nx, nz); if (l < .3) { nx = this.x - px; nz = this.z - pz; } const q = Math.hypot(nx, nz) || 1; nx /= q; nz /= q; }
    this.x += nx * push; this.z += nz * push; const nf = nx * sn - nz * cs, ns = nx * cs + nz * sn, vn = (this.u - this.r * cy) * nf + (this.w + this.r * cx) * ns;
    if (vn < 0) { this.hit = -vn; const arm = cx * ns - cy * nf, j = -vn * 1.12 / (1 / M + arm * arm / IZ), k = 1 - Math.min(.5, -vn * .035 + .004); this.u += j * nf / M; this.w += j * ns / M; this.r = clamp(this.r + arm * j / IZ, -2.5, 2.5); this.u *= k; this.w *= k; }
  }
}
