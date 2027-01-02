/* 버스 노선 운행: 정류장, 문, 승객, 요금, 하차벨, 안내방송, 시간표, 게임 캐시 */
import * as THREE from 'three';
import { Bus, BusModel, BusCockpit, ledTex } from './bus.js';
import { LINE, buildRoute } from './route.js';
import { toXZ } from './mapview.js';
import { Boxes, objMat, mat } from './world.js';

const $ = (s) => document.querySelector(s);
const FARE = { 성인: 1550, 청소년: 800, 어린이: 0, 환승: 0 };
const RUNS = [
  { n: '해운대 방향 전 구간', d: '남천역에서 중동역까지 10개 정류장, 25분 안팎', back: false },
  { n: '남천 방향 전 구간', d: '중동역에서 남천역까지, 30분 안팎', back: true },
  { n: '짧은 구간', d: '벡스코에서 해운대역까지 5개 정류장, 10분 안팎', back: false, from: '벡스코', to: '해운대역' },
];
const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원';
const mmss = (s) => `${Math.floor(Math.abs(s) / 60)}:${String(Math.floor(Math.abs(s) % 60)).padStart(2, '0')}`;
const pick = (a) => a[Math.random() * a.length | 0];

/** 승객 한 사람: 몸통과 두 다리 */
const COATS = ['#e9e6df', '#23262d', '#3f5f8f', '#a33b3b', '#6f7f5f', '#d8b56a', '#8892a6', '#4a3f5e', '#c97b9b', '#2f6f6a'];
let MAT, LEG, BODIES;
function person(i) {
  MAT ||= objMat(); LEG ||= new Boxes().box(0, -.44, 0, .15, .88, .17, '#2c3140').geo(); BODIES ||= COATS.map((c) => new Boxes().box(0, 1.17, 0, .4, .56, .22, c).box(0, 1.58, 0, .19, .24, .2, '#d9a987').box(0, 1.69, .02, .22, .13, .24, '#1d1a19').box(-.25, 1.14, 0, .1, .56, .13, c).box(.25, 1.14, 0, .1, .56, .13, c).geo());
  const g = new THREE.Group(), body = new THREE.Mesh(BODIES[i % BODIES.length], MAT), legs = [-.1, .1].map((x) => { const l = new THREE.Mesh(LEG, MAT); l.position.set(x, .9, 0); g.add(l); return l; });
  g.add(body); g.userData = { legs, f: 0 }; return g;
}
const swing = (g, dt, walking) => { const u = g.userData; u.f += dt * 7; const a = walking ? Math.sin(u.f) * .5 : 0; u.legs[0].rotation.x = a; u.legs[1].rotation.x = -a; };

export class BusMode {
  constructor(g) {
    this.g = g; this.on = false; this.routes = {};
    try { this.rec = JSON.parse(localStorage.getItem('busan-drive-bus') || '{}'); } catch { this.rec = {}; }
    this.rec.cash ||= 0; this.rec.runs ||= 0;
    const el = this.el = document.createElement('div'); el.id = 'bus'; el.hidden = true;
    el.innerHTML = '<div class="bi"><p class="bn"></p><b class="bs"></b><p class="bd"></p><p class="bt"></p><p class="bp"></p></div><div class="bm" role="status" hidden></div><div class="bk"><button data-b="door1">앞문</button><button data-b="door2">뒷문</button><button data-b="multi">다인승</button><button data-b="annc">방송</button></div>';
    $('#hud').after(el);
    for (const b of el.querySelectorAll('button')) { b.addEventListener('pointerdown', (e) => { if (e.button > 0) return; e.preventDefault(); this.act(b.dataset.b); $('#view').focus(); }); b.onclick = (e) => { if (e.detail === 0 && e.pointerType !== 'touch') this.act(b.dataset.b); }; }
  }
  save() { try { localStorage.setItem('busan-drive-bus', JSON.stringify(this.rec)); } catch { } }
  /** 메뉴의 노선 고르기 */
  menu(ul) {
    const { S, save, syncMenu } = this.g; ul.replaceChildren();
    RUNS.forEach((o, i) => { const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('small'); b.textContent = `${LINE.id}번 ${o.n}`; s.textContent = o.d; b.append(s); b.setAttribute('aria-pressed', S.run === i); b.onclick = () => { S.run = i; save(); syncMenu(); }; li.append(b); ul.append(li); });
    const p = document.createElement('li'); p.className = 'cash'; p.textContent = `${LINE.company} · 모은 캐시 ${won(this.rec.cash)}`; ul.append(p);
  }
  build() {
    const { roads, scene } = this.g; this.led = ledTex(); this.bus = new Bus(roads); this.model = new BusModel(scene, this.led); this.cock = new BusCockpit(this.g.gauge, $('#map'), this.led);
    this.group = new THREE.Group(); scene.add(this.group);
    // 길 안내 띠
    const N = this.N = 60, geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); geo.setAttribute('a', new THREE.BufferAttribute(new Float32Array(N * 2), 1)); const ix = []; for (let i = 0; i < N - 1; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); geo.setIndex(ix);
    this.ribbon = new THREE.Mesh(geo, mat(`attribute float a; varying float vA; void main(){ vA=a; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, `varying float vA; void main(){ gl_FragColor=vec4(1.,.48,.1,vA*.5); }`, { transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -12 }));
    this.ribbon.frustumCulled = false; this.ribbon.layers.set(1); this.group.add(this.ribbon);
    // 정차 위치 표시
    this.mark = new THREE.Mesh(new Boxes().box(0, 0, -5.9, 3.0, .02, .18, '#ffd23e').box(-1.5, 0, 0, .14, .02, 11.8, '#ffd23e').box(1.5, 0, 0, .14, .02, 11.8, '#ffd23e').box(0, 0, 5.9, 3.0, .02, .18, '#ffd23e').geo(), objMat()); this.group.add(this.mark);
    this.furn = []; this.seated = []; this.walkers = [];
  }
  route(back) {
    const k = back ? 'b' : 'f'; return this.routes[k] ||= buildRoute(this.g.roads, toXZ, back);
  }
  /** 승용차와 버스를 바꿔 끼우고 첫 정류장에 세운다 */
  enter() {
    const { S, st } = this.g; if (!this.bus) this.build(); const run = RUNS[S.run] || RUNS[0], R = this.route(run.back);
    let a = 0, b = R.stops.length - 1; if (run.from) { a = R.stops.findIndex((s) => s.name === run.from); b = R.stops.findIndex((s) => s.name === run.to); }
    this.R = R; this.run = run; const S0 = R.stops.slice(a, b + 1); this.stops = S0; this.on = true;
    this.g.use({ car: this.bus, cock: this.cock, model: this.model });
    const p = S0[0]; this.bus.reset(p.x, p.y, p.z, p.th); this.bus.doorLock = false;
    // 시간표: 평균 시속 21 km에 정류장마다 20초
    let t = 30; this.sched = S0.map((s, i) => { if (i) t += (s.d - S0[i - 1].d) / (21 / 3.6) + 20; return Math.round(t / 10) * 10; });
    this.i = 0; this.t = 0; this.door = [0, 0]; this.want = [false, false]; this.queue = []; this.qt = 0; this.riders = []; this.phase = 'at'; this.bell = false; this.bellAt = null; this.multi = null; this.pos = 0; this.hint = 0;
    this.score = { fare: 0, taps: 0, off: 0, onTime: 0, checked: 0, comfort: 100, miss: 0, early: 0, park: 0 }; this.cd = 0; this.served = false; this.departed = false; this.over = false; this.msg = ''; this.msgT = 0;
    this.led.set(LINE.id, S0[S0.length - 1].name);
    // 정류장 시설과 기다리는 사람
    for (const f of this.furn) this.group.remove(f.g); this.furn = []; for (const w of this.walkers) this.group.remove(w.g); this.walkers = []; for (const s of this.seated) this.cock.g.remove(s.g); this.seated = [];
    S0.forEach((s, i) => this.furnish(s, i, i === S0.length - 1 ? 0 : i ? Math.floor(Math.random() * 5) : 3 + Math.floor(Math.random() * 3)));
    this.g.W.noStop = (q) => S0.some((s) => Math.hypot(q.x - s.cx, q.z - s.cz) < 35); this.g.W.fresh = true;
    // 지도에 노선 그리기
    const path = new Path2D(); const from = R.stops[a].d, to = R.stops[b].d; let first = true; for (const q of R.pts) if (q[3] >= from - 5 && q[3] <= to + 5) { path[first ? 'moveTo' : 'lineTo'](q[0], q[2]); first = false; } this.g.map.route = path; this.g.map.x = 1e9; this.path = path;
    this.end = to; this.pos = from; this.k = R.pts.findIndex((q) => q[3] >= from); if (this.k < 0) this.k = 0;
    document.body.classList.add('busing'); this.el.hidden = false; st.guide = 3; this.ribT = -1;
    this.say(`${LINE.company} ${LINE.id}번, ${S0[S0.length - 1].name} 방면입니다.`);
  }
  leave() {
    if (!this.on) return; this.on = false; document.body.classList.remove('busing'); this.el.hidden = true; $('#result').hidden = true;
    for (const f of this.furn) this.group.remove(f.g); this.furn = []; for (const w of this.walkers) this.group.remove(w.g); this.walkers = [];
    this.ribbon.visible = this.mark.visible = false; this.model.group.visible = false; this.g.W.noStop = null; this.g.W.fresh = true; this.g.map.route = null; this.g.map.x = 1e9; this.g.use(null); try { speechSynthesis.cancel(); } catch { }
  }
  furnish(s, i, n) {
    const g = new THREE.Group(), o = [s.cx - s.x, s.cz - s.z], l = Math.hypot(...o) || 1, rx = o[0] / l, rz = o[1] / l; g.position.set(s.cx, Math.max(0, s.y) + .12, s.cz); g.rotation.y = -s.th; // 지역 좌표: +x 보도 쪽, −z 차가 가는 쪽
    const b = new Boxes(), GR = '#5d666f'; for (const z of [-1.9, 1.9]) b.box(2.5, 1.25, z, .09, 2.5, .09, GR).box(1.6, 1.25, z, .09, 2.5, .09, GR);
    b.box(2.0, 2.55, 0, 1.6, .12, 4.5, '#dfe5ea').box(2.0, 2.68, 0, 1.4, .12, 4.2, '#1f8f8a').box(2.52, 1.3, 0, .03, 1.7, 3.7, '#9fc0cf').box(2.25, .48, 0, .4, .08, 2.8, '#a9744a').box(.55, 1.45, -5.6, .08, 2.9, .08, GR);
    g.add(new THREE.Mesh(b.geo(), objMat()));
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 192; const c = cv.getContext('2d'); c.fillStyle = '#17508f'; c.fillRect(0, 0, 256, 192); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; let z = 52; do c.font = z + 'px DoHyeonS, sans-serif'; while (c.measureText(s.name).width > 236 && (z -= 2) > 20); c.fillText(s.name, 128, 56); c.fillStyle = '#ffd23e'; c.fillRect(20, 100, 216, 70); c.fillStyle = '#16202b'; c.font = '56px DoHyeonS, sans-serif'; c.fillText(LINE.id + '번', 128, 138);
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; const sm = new THREE.MeshBasicMaterial({ map: tex });
    for (const ry of [0, Math.PI]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(1.15, .86), sm); q.position.set(.55, 2.75, -5.6 + (ry ? -.02 : .02)); q.rotation.y = ry; g.add(q); }
    const wait = []; for (let k = 0; k < n; k++) { const p = person(i * 3 + k * 7), x = .7 + (k % 2) * .65 + Math.random() * .2, zz = -3.6 + k * .85; p.position.set(x, 0, zz); p.rotation.y = Math.PI / 2 + (Math.random() - .5); g.add(p); wait.push(p); }
    this.group.add(g); this.furn[i] = { g, wait, s, rx, rz };
  }
  // ---------- 소리와 방송
  say(m, keep) {
    const { S } = this.g; if (!S.sound || !S.voice || !window.speechSynthesis) return;
    try { const u = new SpeechSynthesisUtterance(m); u.lang = 'ko-KR'; u.rate = 1.05; const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith('ko')); if (v) u.voice = v; if (!keep) speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { }
  }
  tone(list) { const { S, snd } = this.g; if (!S.sound) return; for (const [f, v, d, w] of list) w ? setTimeout(() => snd.tick(f, v, d), w) : snd.tick(f, v, d); }
  announce() {
    const S = this.stops, next = S[this.i + 1];
    if (this.phase === 'at' || this.near) this.say(`이번 정류장은 ${S[this.i].name}, ${S[this.i].name}입니다.` + (next ? ` 다음 정류장은 ${next.name}입니다.` : ' 마지막 정류장입니다. 안녕히 가십시오.'));
    else this.say(`다음 정류장은 ${S[this.i].name}, ${S[this.i].name}입니다.`);
  }
  note(m, t = 3) { this.msg = m; this.msgT = t; }
  act(a) {
    if (!this.on || this.over || this.g.mode() !== 'drive') return; const car = this.bus;
    if (a === 'door1' || a === 'door2') {
      const k = a === 'door1' ? 0 : 1;
      if (!this.want[k] && Math.abs(car.v) > .3) return this.g.toast('버스를 완전히 세우고 문을 여세요');
      if (this.want[k] && this.queue.some((q) => q.door === k && q.t > 0)) { this.tone([[300, .15, .2]]); return this.note('“잠깐만요, 아직 타는 중이에요!”'); }
      if (!this.want[k] && !car.engine) return this.g.toast('시동이 꺼져 있어요');
      this.want[k] = !this.want[k]; this.hiss(); if (this.want[k]) this.opened(); else if (!this.want[0] && !this.want[1]) this.closed();
    } else if (a === 'multi') { if (this.multi) { this.multi.ok = true; this.tone([[1200, .12, .08]]); this.note('두 명 요금으로 바꿨어요. 카드를 대 주세요', 2); } else this.note('다인승은 “두 명이요” 할 때 눌러요', 2); }
    else if (a === 'annc') this.announce();
  }
  hiss() { const { snd, S } = this.g, a = snd.a; if (!a || !S.sound) return; const b = a.createBuffer(1, a.sampleRate * .5, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2); const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); n.buffer = b; f.type = 'highpass'; f.frequency.value = 2200; g.gain.value = .22; n.connect(f).connect(g).connect(snd.m); n.start(); }
  /** 문을 열었을 때: 정류장에 잘 댔는지 보고 승객을 움직인다 */
  opened() {
    if (this.served && this.queue.length) return;
    const s = this.stops[this.i], e = this.errs();
    if (Math.abs(e.along) > 9 || e.curb > 3.6) { this.note(Math.abs(e.along) > 9 ? '정류장 표시 칸에 맞춰 세워 주세요' : '보도 쪽으로 더 붙여 세워 주세요', 4); return; }
    if (this.served) return; this.served = true; this.phase = 'at'; const sc = this.score; sc.checked++;
    const late = this.t - this.sched[this.i]; if (late < 60 && late > -60) sc.onTime++;
    sc.park += Math.max(0, 1 - Math.abs(e.along) / 9) * Math.max(0, 1 - Math.max(0, e.curb - .6) / 3);
    this.g.toast(e.curb < .9 && Math.abs(e.along) < 2 ? `${s.name}: 딱 맞게 세웠어요` : `${s.name}에 도착했어요`);
    const F = this.furn[this.i], last = this.i === this.stops.length - 1;
    for (const r of this.riders) if (r.to <= this.i || last) this.queue.push({ door: 1, off: r, t: 0 });
    F.wait.forEach((p) => this.queue.push({ door: 0, on: p, t: 0 })); this.bell = false; this.cock.bell.visible = false;
  }
  closed() { this.multi = null; }
  /** 문 앞에 선 오차: along 앞뒤(+지나침), curb 차 오른쪽과 보도 사이 */
  errs() {
    const s = this.stops[this.i], c = this.bus, dx = c.x - s.x, dz = c.z - s.z, along = dx * s.dx + dz * s.dz, o = Math.hypot(s.cx - s.x, s.cz - s.z), lat = -dx * s.dz + dz * s.dx;
    return { along, curb: Math.abs(o - lat - 1.26), d: Math.hypot(dx, dz) };
  }
  /** 길 위에서 버스가 얼마나 갔는지 */
  track() {
    const P = this.R.pts, c = this.bus; let bd = 1e9, bk = this.k;
    for (let k = Math.max(0, this.k - 12); k < Math.min(P.length, this.k + 40); k++) { const d = (P[k][0] - c.x) ** 2 + (P[k][2] - c.z) ** 2; if (d < bd) { bd = d; bk = k; } }
    if (bd > 60 * 60) for (let k = 0; k < P.length; k++) { const d = (P[k][0] - c.x) ** 2 + (P[k][2] - c.z) ** 2; if (d < bd && Math.abs(P[k][3] - this.pos) < 900) { bd = d; bk = k; } }
    this.k = bk; const a = P[bk], b = P[Math.min(P.length - 1, bk + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, t = Math.max(-3, Math.min(l, ((c.x - a[0]) * (b[0] - a[0]) + (c.z - a[2]) * (b[2] - a[2])) / l));
    this.pos = a[3] + t; this.off = Math.sqrt(bd);
  }
  /** R 키: 노선 위의 가까운 곳으로 */
  back() { const P = this.R.pts, k = Math.min(P.length - 2, this.k), a = P[k], b = P[k + 1]; this.bus.reset(a[0], a[1], a[2], Math.atan2(b[0] - a[0], -(b[2] - a[2]))); this.g.toast('노선 위로 옮겼어요'); }
  pointAt(d) { const P = this.R.pts; let lo = 0, hi = P.length - 1; while (hi - lo > 1) { const m = lo + hi >> 1; if (P[m][3] <= d) lo = m; else hi = m; } const a = P[lo], b = P[hi], t = Math.max(0, Math.min(1, (d - a[3]) / (b[3] - a[3] || 1))), l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, (b[0] - a[0]) / l, (b[2] - a[2]) / l]; }
  ribbonAt() {
    if (Math.abs(this.pos - this.ribT) < 2) return; this.ribT = this.pos;
    const P = this.ribbon.geometry.attributes.position, A = this.ribbon.geometry.attributes.a, roads = this.g.roads;
    for (let i = 0; i < this.N; i++) {
      const d = this.pos + 9 + i * 2.6, [x, y, z, dx, dz] = this.pointAt(Math.min(d, this.end + 4)), h = (Math.abs(y) < .06 ? roads.raised(x, z) * .14 : y) + .07;
      P.setXYZ(i * 2, x + dz * .45, h, z - dx * .45); P.setXYZ(i * 2 + 1, x - dz * .45, h, z + dx * .45);
      const a = d > this.end + 4 ? 0 : Math.min(1, i / 4) * Math.min(1, (this.N - i) / 14) * (i % 3 === 2 ? .25 : 1); A.setX(i * 2, a); A.setX(i * 2 + 1, a);
    }
    P.needsUpdate = A.needsUpdate = true;
  }
  // ---------- 매 프레임
  update(dt, inp) {
    if (this.over) return; const car = this.bus, S = this.stops, sc = this.score; this.t += dt; this.msgT -= dt; this.track();
    const open = this.want[0] || this.want[1]; car.doorLock = open || this.door[0] > .05 || this.door[1] > .05;
    for (const k of [0, 1]) this.door[k] = Math.max(0, Math.min(1, this.door[k] + (this.want[k] ? dt : -dt) / .9)); this.model.doorsAt(this.door); this.cock.doorsAt(this.door);
    if (car.doorLock && inp.thr > .3 && (this.hint -= dt) < 0) { this.hint = 4; this.g.toast('문이 열려 있으면 출발할 수 없어요'); }
    const s = S[this.i], ahead = s.d - this.pos, e = this.errs();
    // 가까워지면 안내방송, 내릴 사람이 있으면 하차벨
    if (this.phase === 'run' && !this.near && ahead < 220 && ahead > 0) { this.near = true; this.announce(); }
    if (this.bellAt !== null && !this.bell && this.pos > this.bellAt) { this.bell = true; this.cock.bell.visible = true; this.tone([[988, .25, .3], [784, .25, .5, 220]]); this.note('삐— 하차벨이 울렸어요', 3); }
    // 정류장을 지나침
    if (!this.served && ahead < -22 && this.phase === 'run') {
      const need = this.bell || this.furn[this.i].wait.length;
      if (need) { sc.miss++; sc.checked++; this.g.penalty(10, `${s.name} 무정차 통과`); }
      for (const r of this.riders) if (r.to === this.i) r.to = this.i + 1;
      this.arriveDone();
    }
    // 출발: 문을 닫고 움직이면 다음 정류장으로
    if (this.served && !open && Math.abs(car.v) > 1.5 && this.i < S.length - 1) {
      const early = this.sched[this.i] - this.t; if (early > 60) { sc.early++; this.g.toast(`${s.name}에서 ${mmss(early)} 일찍 출발했어요`, true); }
      for (const q of this.queue) { if (q.off) q.off.to = this.i + 1; if (q.on && q.t > 0) this.board(q.on); }
      const left = this.queue.filter((q) => q.on && q.t <= 0).length; if (left) { sc.miss++; this.g.penalty(5, `승객 ${left}명을 두고 출발`); }
      this.queue = []; this.arriveDone();
    }
    this.serve(dt);
    // 승차감: 급가속·급제동·급회전
    this.cd -= dt; if (this.riders.length && this.cd < 0) { const m = car.ax < -3.1 ? '“아이고, 살살 좀 밟아요!”' : car.ax > 1.9 ? '“어어, 천천히 출발해 주세요”' : Math.abs(car.lat) > 2.3 ? '“기사님, 너무 빨리 돌아요”' : ''; if (m) { this.cd = 5; sc.comfort = Math.max(0, sc.comfort - 6); this.note(m, 3); this.tone([[220, .18, .2]]); } }
    // 걷는 사람들
    for (const w of this.walkers) { w.t += dt; if (w.t > w.life) { this.group.remove(w.g); w.dead = true; continue; } const u = Math.min(1, w.t / w.dur); w.g.position.lerpVectors(w.a, w.b, u); swing(w.g, dt, u < 1); } this.walkers = this.walkers.filter((w) => !w.dead);
    // 정차 칸과 길 안내
    this.mark.visible = !this.served && ahead < 150; if (this.mark.visible) { const o = Math.hypot(s.cx - s.x, s.cz - s.z), l = o - 1.26 - .5; this.mark.position.set(s.x - s.dz * l, Math.max(0, s.y) + .06, s.z + s.dx * l); this.mark.rotation.y = -s.th; }
    this.ribbonAt(); this.ribbon.visible = true;
    // 전기 모터 소리
    this.whine(car);
    if (this.served && this.i === S.length - 1 && !this.queue.length && !this.riders.length) { if ((this.endT = (this.endT || 0) + dt) > 2.5) this.finish(); } else this.endT = 0;
  }
  arriveDone() {
    if (this.i >= this.stops.length - 1) { if (!this.served) this.finish(); return; }
    this.i++; this.served = false; this.near = false; this.phase = 'run'; this.bell = false; this.cock.bell.visible = false; const S = this.stops, prev = S[this.i - 1].d, s = S[this.i];
    this.bellAt = this.riders.some((r) => r.to <= this.i) ? prev + (s.d - prev) * (.35 + Math.random() * .35) : null;
    this.say(`다음 정류장은 ${s.name}, ${s.name}입니다.`, true);
  }
  /** 문이 열린 동안 한 명씩 타고 내린다 */
  serve(dt) {
    if (!this.queue.length) return; const F = this.furn[this.i], c = this.bus;
    for (const k of [1, 0]) {
      if (this.door[k] < .95) continue; const q = this.queue.find((x) => x.door === k); if (!q) continue;
      if (k === 0 && q.on) {
        if (!q.t) { q.t = .001; q.two = Math.random() < .08; if (q.two) { this.multi = { q, ok: false, t: 6 }; this.note('“기사님, 두 명이요!”  [다인승]을 눌러 주세요', 6); this.say('두 명이요', true); } }
        q.t += dt; if (q.two && !this.multi?.ok && q.t < 6) continue; if (q.t < 1.3) continue;
        this.board(q.on, q.two, q.two && this.multi?.ok); this.multi = null; this.queue.splice(this.queue.indexOf(q), 1); F.wait.splice(F.wait.indexOf(q.on), 1);
      } else if (q.off) {
        q.t += dt; if (q.t < .9) continue; this.queue.splice(this.queue.indexOf(q), 1); this.alight(q.off, F);
      }
    }
    if (this.want[0] && this.door[0] > .95 && !this.want[1] && this.queue.some((q) => q.off) && (this.hint -= dt) < 0) { this.hint = 4; this.note('“뒷문 열어 주세요!”', 3); this.say('뒷문 열어 주세요', true); }
    if (!this.queue.length) { this.g.toast('타고 내리기가 끝났어요. 문을 닫고 출발하세요'); if (this.t < this.sched[this.i] - 60) this.note(`시간표보다 빨라요. ${mmss(this.sched[this.i] - this.t)} 뒤 출발`, 6); }
  }
  board(p, two, paid) {
    const S = this.stops, sc = this.score, n = S.length - 1 - this.i;
    const add = () => { const to = this.i + 1 + Math.floor(Math.random() * n), r = { to }; const free = this.cock.seats.map((_, k) => k).filter((k) => !this.seated.some((s) => s.seat === k)); if (free.length) { const seat = pick(free), [x, y, z] = this.cock.seats[seat], g = person(this.seated.length * 3 + seat); g.userData.legs.forEach((l) => l.rotation.x = -1.45); g.position.set(x, y - .86, z + .04); this.cock.g.add(g); r.fig = { g, seat }; this.seated.push(r.fig); } this.riders.push(r); };
    const roll = Math.random(), type = two ? '성인' : roll < .68 ? '성인' : roll < .8 ? '청소년' : roll < .85 ? '어린이' : roll < .97 ? '환승' : '잔액 부족';
    // 카드 단말기 소리와 안내
    if (type === '잔액 부족') { this.tone([[330, .2, .15], [262, .2, .3, 160]]); this.note('“잔액이 부족합니다” 다음에 내겠다고 해요'); }
    else { const fare = FARE[type] * (paid ? 2 : 1); sc.fare += fare; sc.taps++; this.tone([[1760, .16, .09], ...(type === '환승' ? [[2090, .14, .09, 110]] : [])]); this.note(`삑 · ${paid ? '성인 2명' : type} ${won(fare)}`, 2); if (type === '환승') this.say('환승입니다', true); else if (Math.random() < .35) this.say('감사합니다', true); }
    p.parent?.remove(p); add(); if (paid) add();
  }
  alight(r, F) {
    this.riders.splice(this.riders.indexOf(r), 1); this.score.off++; if (r.fig) { this.cock.g.remove(r.fig.g); this.seated.splice(this.seated.indexOf(r.fig), 1); }
    this.tone([[1760, .08, .07]]);
    const c = this.bus, s = Math.sin(c.th), k = Math.cos(c.th), at = (x, z) => new THREE.Vector3(c.x + k * x - s * z, Math.max(0, c.y) + .14, c.z + s * x + k * z), a = at(1.5, .4), dir = Math.random() < .5 ? -1 : 1, b = at(3.4, .4 + dir * (6 + Math.random() * 5));
    const g = person(Math.random() * 10 | 0); g.position.copy(a); g.rotation.y = Math.atan2(-(b.x - a.x), -(b.z - a.z)) + Math.PI; this.group.add(g); this.walkers.push({ g, a, b, t: 0, dur: 6, life: 7 });
  }
  whine(car) {
    const { snd, S } = this.g, a = snd.a; if (!a) return;
    if (!this.o) { this.og = a.createGain(); this.og.gain.value = 0; this.og.connect(snd.m); this.o = [1, 2.51].map((k) => { const o = a.createOscillator(), g = a.createGain(); o.type = 'sine'; g.gain.value = k > 1 ? .35 : 1; o.connect(g).connect(this.og); o.start(); return [o, k]; }); }
    const v = Math.abs(car.v), t = a.currentTime; for (const [o, k] of this.o) o.frequency.setTargetAtTime((170 + v * 34) * k, t, .04); this.og.gain.setTargetAtTime(car.engine && S.sound && v > .15 ? .012 + car.te * .045 : 0, t, .06);
  }
  quiet() { if (this.og) this.og.gain.value = 0; }
  ui() {
    const S = this.stops, s = S[this.i], sc = this.score, q = (c) => this.el.querySelector(c), ahead = s.d - this.pos, late = this.t - this.sched[this.i];
    const set = (c, t) => { const e = q(c); if (e.textContent !== t) e.textContent = t; };
    set('.bn', `${LINE.id}번 · ${S[S.length - 1].name} 방면 · ${this.i + 1}/${S.length}`); set('.bs', s.name);
    const turn = this.R.turns.find((t) => t.d > this.pos + 2 && t.d < this.pos + 250);
    set('.bd', this.off > 35 ? '노선을 벗어났어요 (R 키로 돌아가기)' : this.served ? '정차 중' : (ahead > 0 ? `${ahead > 1000 ? (ahead / 1000).toFixed(1) + ' km' : Math.round(ahead / 10) * 10 + ' m'} 앞` : '지금 정류장이에요') + (turn ? ` · ${Math.round((turn.d - this.pos) / 10) * 10} m 뒤 ${turn.t > 0 ? '우회전' : '좌회전'}` : ''));
    set('.bt', `도착 예정 ${mmss(this.sched[this.i])} · 지금 ${mmss(this.t)} · ${late > 30 ? mmss(late) + ' 늦음' : this.served && late < -30 ? mmss(-late) + ' 빠름' : '정시'}`);
    set('.bp', `손님 ${this.riders.length}명 · 요금 ${won(sc.fare)} · 승차감 ${sc.comfort}`);
    const m = q('.bm'); m.hidden = !(this.msgT > 0); if (!m.hidden && m.textContent !== this.msg) m.textContent = this.msg;
    for (const [a, v] of [['door1', this.want[0]], ['door2', this.want[1]], ['multi', !!this.multi && !this.multi.ok]]) q(`[data-b=${a}]`).classList.toggle('on', v);
    const car = this.bus, g = $('#guide'), t = !$('#touch').hidden, K = this.g.key; let h = '';
    if (!car.engine) h = t ? '시동 버튼을 누르세요' : `${K('engine')} 키로 시동을 거세요`;
    else if (this.served && !this.want[0] && !this.want[1] && this.queue.length) h = t ? '앞문·뒷문을 여세요' : `[${K('door1')}] 앞문 · [${K('door2')}] 뒷문을 여세요`;
    else if (!this.served && ahead < 12 && ahead > -12 && Math.abs(car.v) < .4) h = t ? '앞문·뒷문을 여세요' : `[${K('door1')}] 앞문 · [${K('door2')}] 뒷문`;
    else if (car.gear !== 'D' && car.gear !== 'R') h = t ? '브레이크를 누른 채 D를 누르세요' : `${K('dn')} 브레이크를 밟고 ${K('gD')} 키로 D`;
    if (g.textContent !== h) g.textContent = h;
  }
  finish() {
    if (this.over) return; this.over = true; this.quiet();
    const sc = this.score, n = this.stops.length, safety = this.g.st.score, avgPark = sc.checked ? sc.park / sc.checked : 0;
    const rows = [['요금 수입', sc.fare], [`정시 운행 ${sc.onTime}/${n}`, sc.onTime * 1000], ['정류장 정차 솜씨', Math.round(avgPark * 50) * 100], ['승차감 수당', sc.comfort * 60], ['안전 운전 수당', this.g.S.rules ? safety * 60 : 0], [`무정차·두고 출발 ${sc.miss}번`, -sc.miss * 2000], [`일찍 출발 ${sc.early}번`, -sc.early * 1000]];
    const total = Math.max(0, rows.reduce((a, r) => a + r[1], 0)); this.rec.cash += total; this.rec.runs++; this.save();
    const box = $('#result .sheet'), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.textContent = h; return e; }; box.replaceChildren(); box.className = 'sheet';
    const top = el('div', 'top'), l = el('div'); l.append(el('h3', '', '운행 끝'), el('p', '', `${LINE.id}번 ${this.run.n} · ${mmss(this.t)} · 태운 손님 ${sc.taps}명`)); top.append(l);
    const o = el('ol'); for (const [k, v] of rows) { const li = el('li'); li.style.gridTemplateColumns = '1fr auto'; li.append(el('span', '', k), el('span', '', won(v + 0))); o.append(li); }
    const b = el('div', 'bt'), btn = (t, f) => { const q = el('button', '', t); q.onclick = f; b.append(q); };
    btn('다시 운행', () => { $('#result').hidden = true; this.g.start(true); }); btn('메뉴', () => { $('#result').hidden = true; this.g.menu(); });
    box.append(top, o, el('p', '', `이번에 번 캐시 ${won(total)} · 모은 캐시 ${won(this.rec.cash)}`), b); $('#result').hidden = false; $('#guide').textContent = ''; b.firstChild.focus();
  }
}
