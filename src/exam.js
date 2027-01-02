import { ROUTE, HILL, BAY, BAYP, BX, ISL, OUT, MID, LOT, LANE, HW, EDGE, STOP, START, FINISH, ACC, sigAt, sd } from './course.js';

/* 2종 보통(자동) 장내 기능시험과 주차 연습의 진행·채점.
   감점과 실격은 도로교통법 시행규칙 별표 24(제1·2종 보통연습면허)를 따른다 */
const E = Math.PI / 2, NOSE = 2.29, WX = [1.38, 1.38, -1.32, -1.32], WY = [-.84, .84, -.84, .84];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), T1 = ROUTE.P.map((p, i) => i / 2);
const LEG = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ROUTE.leg(k) / 2), TURN = [0, 1, 2, 3, 4, 5, 6].map((k) => k ? ROUTE.turn(k) / 2 : 0);
const DIRS = { 1: -1, 2: -1, 3: 1, 5: 1, 6: -1 }, TNAME = { 1: '다음 삼거리에서 좌회전', 2: '신호를 보고 좌회전', 3: '길 끝에서 우회전', 5: '다음 삼거리에서 우회전', 6: '길 끝에서 좌회전' };
export const PARK = [
  { n: '직각주차', d: '시험과 똑같은 T자 코스', h: '확인선에 뒷바퀴 닿기' },
  { n: '후면주차', d: '마트에서 뒤로 넣기' }, { n: '전면주차', d: '마트에서 앞으로 넣기' }, { n: '평행주차', d: '길가에 선 차 사이에 넣기' }];
export const LEVELS = ['쉬움', '보통', '어려움'];
export const LIMIT = Math.round(ROUTE.len / (15 / 3.6) + 40 + 120 + 300);
const segD = (x, z, [a, b, c, d]) => { const ex = c - a, ez = d - b, t = Math.max(0, Math.min(1, ((x - a) * ex + (z - b) * ez) / (ex * ex + ez * ez))); return Math.hypot(x - a - ex * t, z - b - ez * t); };
export const clock = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;

export class Exam {
  /** hook: { toast(글, 나쁨), say(음성), tone(종류), done(결과) } */
  constructor(course, hook) { this.c = course; this.k = hook; this.guide = this.title = ''; this.limit = 20; }
  get test() { return this.kind === 'exam'; }
  get route() { return this.kind !== 'park'; }
  begin(kind, car, st, o = {}) {
    Object.assign(this, { kind, type: o.type || 0, level: o.level ?? 1, car, st, ph: 'ready', t: 0, wait: 0, score: 100, log: [], s: 0, over: null, belt: false, lampOn: false, arm: {}, cd: {}, turned: {}, sigT: { '-1': -9, 1: -9 }, ops: null, op: null, hill: { t: 0, ok: false, max: -1e9, back: 0 }, acc: 0, sig: {}, bay: { n: 0 }, sd: { on: false, done: false }, off: 0, hits: 0, moves: 0, lastG: '', parkT: 0, overT: 0, tip: 0 });
    st.sig = 0; st.haz = st.wip = st.hb = st.pb = false; st.lights = !!o.dark; car.engine = false; car.rpm = 0; car.gear = 'P'; car.cond = 100; car.odo = 0;
    if (this.route) { this.c.setLot(this.scenery(), this.stalls(2.5).lines); this.put(ROUTE.P[0][0], ROUTE.P[0][1], E); this.sdAt = [LEG[2] + 52, LEG[5] + 40, LEG[6] + 18][Math.random() * 3 | 0]; } else this.setPark();
    this.title = kind === 'exam' ? '기능시험' : kind === 'course' ? '코스 연습' : PARK[this.type].n;
  }
  put(x, z, th) { const s = this.c.roads.surface(x, z); this.car.reset(x, s.h, z, th); }
  say(m) { this.k.say(m); }
  // ---------- 주차 연습장
  stalls(w) { const lines = [], xs = [], L = '#eef0ee', x0 = 108, n = Math.floor(54 / w); for (let i = 0; i <= n; i++) { const x = x0 + i * w; lines.push([x - .06, 3.25, x + .06, 8.25, L], [x - .06, -8.25, x + .06, -3.25, L]); if (i < n) xs.push(x + w / 2); } lines.push([x0, 8.19, x0 + n * w, 8.31, L], [x0, -8.31, x0 + n * w, -8.19, L]); return { lines, xs }; }
  scenery(skip = -1, w = 2.5) { const { xs } = this.stalls(w), col = ['#e8ebee', '#23262b', '#8a9098', '#c9ccd0', '#2456a6', '#b3202a', '#dcd7ca'], q = (i) => { const v = Math.sin(i * 12.98 + this.type * 3 + this.level) * 43758.5; return v - Math.floor(v); }, out = []; xs.forEach((x, i) => { for (const r of [0, 1]) { const near = r && Math.abs(i - skip) === 1; if (r && i === skip || !near && q(i * 2 + r) > .72) continue; out.push({ x: x + (q(i + r * 50) - .5) * .16, z: (r ? 5.75 : -5.75) + (q(i + 9 + r) - .5) * .3, th: (q(i + r * 31) > .35 ? r ? 0 : Math.PI : r ? Math.PI : 0) + (q(i + 77) - .5) * .03, c: col[q(i * 3 + r) * col.length | 0] }); } }); return out; }
  setPark() {
    const k = this.type, l = this.level, w = [2.8, 2.5, 2.35][l]; let cars, lines, goal = null;
    if (k === 0) { cars = this.scenery(); lines = this.stalls(2.5).lines; this.put(-22, -LANE, -E); this.goal = null; }
    else if (k < 3) { const S = this.stalls(w), i = Math.floor(S.xs.length * .5), x = S.xs[i]; cars = this.scenery(i, w); lines = S.lines; goal = [x - w / 2, 3.25, x + w / 2, 8.25]; this.put(x - 15, k === 1 ? .3 : -1, E); }
    else { const g = [8, 7, 6.2][l], x = 136, z = LOT.z1 - 1.12; cars = [...this.scenery(), { x: x + g / 2 + 2.5, z, th: E, c: '#c9ccd0' }, { x: x - g / 2 - 2.5, z, th: E + .02, c: '#2456a6' }, { x: x + g / 2 + 8.4, z, th: E, c: '#23262b' }]; lines = [...this.stalls(2.5).lines]; for (const q of [x - g / 2, x + g / 2]) lines.push([q - .06, LOT.z1 - 2.2, q + .06, LOT.z1 - .1, '#eef0ee']); lines.push([x - g / 2 - 6, LOT.z1 - 2.26, x + g / 2 + 12, LOT.z1 - 2.14, '#eef0ee']); goal = [x - g / 2, LOT.z1 - 2.2, x + g / 2, LOT.z1]; this.put(x - 15, LOT.z1 - 3.6, E); }
    this.goal = goal; this.c.setLot(cars, lines, goal);
  }
  /** 감점. key가 같은 감점은 상황이 끝날 때까지 다시 매기지 않는다 */
  minus(n, m) { this.score = Math.max(0, this.score - n); this.log.push({ n, m, t: this.t }); this.k.toast(`${m}  -${n}점`, true); this.k.tone('bad'); }
  fail(m) {
    if (this.over) return; if (this.test) { this.over = 'fail'; this.log.push({ n: 0, m, t: this.t, dq: true }); this.k.tone('fail'); this.say(`${m}. 실격입니다.`); this.end(m); }
    else if (this.t - (this.cd['f' + m] ?? -99) > 6) { this.cd['f' + m] = this.t; this.log.push({ n: 0, m, t: this.t, dq: true }); this.k.toast(`시험이라면 실격: ${m}`, true); this.k.tone('bad'); }
  }
  end(why) {
    const ok = !why && this.score >= 80; this.over = ok ? 'pass' : 'fail'; if (!why) { this.k.tone(ok ? 'pass' : 'fail'); this.say(this.test ? ok ? `${this.score}점, 합격입니다.` : `${this.score}점, 불합격입니다.` : '코스 연습을 마쳤습니다.'); }
    this.k.done({ kind: this.kind, ok, why, score: this.score, log: this.log, t: this.t });
  }
  once(key, on) { const a = this.arm; if (on) { const r = !a[key]; a[key] = 1; a[key + 't'] = this.t; return r; } if (a[key] && this.t - a[key + 't'] > 1) a[key] = 0; return false; }
  hit(v) { if (this.over) return; if (this.route) { this.fail('충돌'); return; } if (this.t - (this.cd.hit ?? -9) > 1) { this.cd.hit = this.t; this.hits++; this.k.toast('부딪혔어요', true); this.k.tone('bad'); } }
  n(id) { return this.k.key(id); }
  key(id, t) { return this.touch ? `${({ 안전띠: '사람 모양', 시동: '전원 모양', 비상등: '삼각형' })[t] || ''} ${t} 버튼으로` : `${this.n(id)} 키로`; }
  setBelt() { this.belt = !this.belt; this.k.toast(this.belt ? '안전띠를 맸어요' : '안전띠를 풀었어요'); }

  update(dt, inp, touch) {
    if (this.over) return; this.touch = touch; this.t += dt; const { car, st } = this, sn = Math.sin(car.th), cs = Math.cos(car.th); this.v = Math.abs(car.v) * 3.6; this.bx = car.x + sn * NOSE; this.bz = car.z - cs * NOSE; this.inp = inp;
    this.wh = WX.map((a, i) => [car.x + sn * a + cs * WY[i], car.z - cs * a + sn * WY[i]]); this.rearX = car.x - sn * 1.32; this.rearZ = car.z + cs * 1.32;
    if (st.sig) this.sigT[st.sig] = this.t; if (inp.hand && this.v < .3) this.handT = (this.handT || 0) + dt; else if (!inp.hand) this.handT = 0;
    if (this.route) this.runExam(dt); else this.runPark(dt);
  }
  sign(d, w = 2) { return this.t - this.sigT[d] < w; }

  // ---------- 기능시험
  runExam(dt) {
    const { car, st } = this;
    if (this.ph === 'ready') {
      this.guide = !this.belt ? `${this.key('belt', '안전띠')} 안전띠를 매세요` : !car.engine ? `${this.key('engine', '시동')} 시동을 거세요` : ''; this.t = 0;
      if (!this.guide) { this.ph = 'ops'; this.wait = 2.6; this.say('시험을 시작합니다. 안내에 따라 조작하세요.'); this.guide = '안내에 따라 조작하세요'; const all = ['light', 'sig', 'wiper', 'gear']; for (let i = 3; i; i--) { const j = Math.random() * (i + 1) | 0; [all[i], all[j]] = [all[j], all[i]]; } this.ops = all.slice(0, 3); } return;
    }
    if (this.test && !this.belt) return this.fail('안전띠 미착용');
    if (this.ph !== 'end' && this.once('stall', !car.engine) && this.ph !== 'ready') this.minus(5, '시동 꺼짐');
    if (this.once('rpm', car.rpm > 4000)) this.minus(5, '엔진 회전수 4,000 초과');
    if (this.ph === 'ops') { this.runOps(dt); return; }
    if (this.t > LIMIT + this.overT + 5) { this.overT += 5; this.minus(3, '지정 시간 초과'); }
    this.lines(); if (this.over) return;
    if (this.ph === 'go') { this.wait -= dt; this.guide = this.v < 1 ? `왼쪽 방향지시등을 켜고 출발하세요  ${Math.ceil(Math.max(0, this.wait))}` : '출발선을 지나세요'; if (this.wait < 0) { this.wait = 1e9; this.fail('30초 안에 출발하지 못함'); } if (this.bx > START) { this.ph = 'run'; if (!this.sign(-1, 5)) this.minus(5, '출발할 때 방향지시등 안 켬'); } return; }
    this.progress(dt); if (this.over) return; const s = this.s; this.guide = '';
    this.hillStep(dt); this.turns(); this.signal(dt); this.bayStep(dt); this.accel(); this.sudden(dt); if (this.over) return;
    if (this.once('spd', this.v > 20.6 && !this.inAcc)) this.minus(3, '시속 20 km 초과');
    if (s > LEG[6] + 4) { this.title = '종료 코스'; this.guide ||= this.sign(1, 1) ? '종료선을 지나세요' : '오른쪽 방향지시등을 켜고 종료선을 지나세요'; if (this.once('fin', true)) this.say('종료 지점입니다. 우측 방향지시등을 켜세요.'); if (this.bx > FINISH) { if (!this.sign(1, 3)) this.minus(5, '종료할 때 방향지시등 안 켬'); if (this.sd.on && !this.sd.done && !this.sd.failed) this.minus(10, '돌발상황 대처'); this.ph = 'end'; this.end(); } }
  }
  runOps(dt) {
    const { car, st } = this; if (Math.abs(car.v) > .6) { this.once('roll', true) && this.k.toast('브레이크를 밟고 있으세요'); }
    if (!this.op) { if ((this.wait -= dt) > 0) return; const id = this.ops.shift(); if (!id) { this.ph = 'go'; this.wait = 30; st.sig = 0; this.say('출발하세요.'); return; }
      const d = Math.random() < .5 ? -1 : 1, D = { light: ['전조등을 켜고 상향등을 켰다가 끄세요', `${this.n('light')} 전조등, ${this.n('high')} 상향등`], sig: [`${d < 0 ? '왼쪽' : '오른쪽'} 방향지시등을 켜세요`, this.n(d < 0 ? 'left' : 'right')], wiper: ['와이퍼를 켜세요', this.n('wiper')], gear: ['기어를 D로 바꿨다가 다시 P로 바꾸세요', `브레이크를 밟고 ${this.n('gD')}, 그다음 ${this.n('gP')}`] }[id]; this.op = { id, d, t: 12, a: 0, m: D[0], key: D[1] }; st.sig = 0; this.st.wip = false; this.st.hb = false; this.say(D[0] + '.'); }
    const o = this.op; o.t -= dt; this.guide = `${o.m}${this.touch ? '' : ` (${o.key})`}  ${Math.ceil(Math.max(0, o.t))}`; let ok = false;
    if (o.id === 'light') { if (st.lights && this.st.hb) o.a = 1; ok = o.a && !this.st.hb; } else if (o.id === 'sig') ok = st.sig === o.d; else if (o.id === 'wiper') ok = this.st.wip; else { if (car.gear === 'D') o.a = 1; ok = o.a && car.gear === 'P'; }
    if (ok || o.t < 0) { if (!ok) this.minus(5, { light: '전조등 조작', sig: '방향지시등 조작', wiper: '와이퍼 조작', gear: '기어 조작' }[o.id] + ' 못 함'); else this.k.tone('ok'); this.op = null; this.wait = 1.6; this.guide = ok ? '좋아요' : ''; this.opEnd = true; }
    if (this.opEnd && !this.op) { this.opEnd = false; if (o.id === 'wiper') setTimeout(() => this.st.wip = false, 1500); }
  }
  progress(dt) {
    if (this.bay.in) return; const { car } = this, P = ROUTE.P, i0 = Math.round(this.s * 2); let b = i0, bd = 1e9; for (let i = Math.max(0, i0 - 16); i < Math.min(P.length, i0 + 24); i++) { const d = Math.hypot(P[i][0] - car.x, P[i][1] - car.z) + Math.abs(i - i0) * .002; if (d < bd) { bd = d; b = i; } } this.s = b / 2; this.k0 = P[b][2];
    const nearBay = Math.abs(car.x - BX) < 9 && car.z < 2 && car.z > -20 && this.k0 === 2; if (bd > 4.5 && !nearBay) { this.off += dt; if (this.off > .5) { this.off = -4; if (this.test) this.fail('코스 이탈'); else { this.k.toast(this.touch ? '코스를 벗어났어요' : `코스를 벗어났어요. ${this.n('road')} 키를 누르면 돌아가요`, true); } } } else if (this.off > 0) this.off = 0;
  }
  back() { const { car } = this; if (!this.route) { this.setPark(); return; } if (this.test || this.ph !== 'run') return; const i = Math.max(4, Math.round(this.s * 2) - 6), p = ROUTE.P[i], q = ROUTE.P[Math.min(i + 1, ROUTE.P.length - 1)]; this.put(p[0], p[1], Math.atan2(q[0] - p[0], -(q[1] - p[1]))); this.bay.in = false; this.s = i / 2; this.hill.max = -1e9; }
  /** 차로 준수와 연석 */
  lines() {
    let touch = false, bay = false, curb = false; const inX = (x, z) => Math.abs(x - BX) < 3.4 && z < -2.4 && z > -8.25 || x > BAY.x0 - 1.4 && x < BAY.gx + 1.4 && z <= -5 && z > BAY.top - 1.4;
    for (const [x, z] of this.wh) {
      if (this.c.roads.curb(x, z) < .03) curb = true; if (inX(x, z)) { if (z < -HW + .1 && sd(BAYP, x, z) > -.1) bay = true; continue; }
      let d = -sd(OUT, x, z); for (const i of ISL) d = Math.min(d, sd(i.full, x, z)); if (d < EDGE + .13) touch = true; else for (const m of MID) if (segD(x, z, m) < .14) { touch = true; break; }
    }
    if (curb && !this.onHill()) { if (this.once('curb', true)) this.fail('바퀴가 연석에 닿음'); } else this.once('curb', false); if (this.over) return;
    if (this.once('lane', touch)) this.minus(15, '차로 이탈(선 밟음)'); if (this.once('bayl', bay)) { if (this.kind === 'park') { this.hits++; this.k.toast('검지선을 밟았어요', true); this.k.tone('bad'); } else this.minus(10, '직각주차 검지선 접촉'); }
  }
  onHill() { return this.car.x > HILL.x0 && this.car.x < HILL.x1 && this.car.z > 28; }
  hillStep(dt) {
    if (this.k0 !== 0) return; const h = this.hill, b = this.bx, A = HILL.x0 + 1, B = HILL.crest - 1; if (b < HILL.x0 - 9) return; if (b > HILL.x1 + NOSE) return;
    this.title = '경사로 코스'; if (this.once('hs', true)) this.say('경사로 구간입니다. 정지 구간에 멈추세요.');
    if (!h.ok) { const inn = b > A && b < B; if (inn && this.v < .25) { h.t += dt; h.max = Math.max(h.max, b); this.guide = `멈춘 채로 기다리세요  ${Math.max(1, Math.ceil(3 - h.t))}`; if (h.t >= 3) { h.ok = true; h.go = 30; h.max = b; this.k.tone('ok'); this.say('출발하세요.'); } } else { this.guide = b < A ? '오르막 흰 선 두 줄 사이에 멈추세요' : '지금 멈추세요'; if (!inn || h.max < -1e8) h.t = 0; } if (b > B + .4) { h.ok = true; h.go = 1e9; h.miss = true; this.fail('경사로에서 멈추지 않음'); } }
    if (h.max > -1e8 && !h.miss) { h.max = Math.max(h.max, b); const r = h.max - b; if (r > 1 && !h.dq) { h.dq = true; this.fail('경사로에서 1 m 넘게 밀림'); } else if (r > .5 && !h.back) { h.back = 1; this.minus(10, '경사로에서 50 cm 넘게 밀림'); } }
    if (h.ok && !h.miss && b < HILL.down) { h.go -= dt; this.guide = `뒤로 밀리지 않게 출발하세요  ${Math.max(0, Math.ceil(h.go))}`; if (h.go < 0) { h.go = 1e9; this.fail('경사로에서 30초 안에 출발하지 못함'); } }
  }
  turns() {
    const s = this.s; for (const k in DIRS) { const at = TURN[k] - (k == 2 ? 5 : 1); if (this.turned[k] || s < at - 24) continue; if (s < at) { if (k == 3 && !this.bay.done && this.bay.n < 1) break; if (this.k0 === 0 && this.bx < HILL.down) break; const d = DIRS[k]; this.title = k == 2 ? '신호교차로' : '코스 주행'; this.guide = `${d < 0 ? '◀ ' : ''}${TNAME[k]}${this.sign(d, 1) ? '' : ', 방향지시등 켜기'}${d > 0 ? ' ▶' : ''}`; if (!this.arm['say' + k]) { this.arm['say' + k] = 1; this.say(d < 0 ? '좌회전하세요.' : '우회전하세요.'); } } else { this.turned[k] = 1; if (!this.sign(DIRS[k], 3)) this.minus(5, DIRS[k] < 0 ? '좌회전 방향지시등 안 켬' : '우회전 방향지시등 안 켬'); } break; }
  }
  signal(dt) {
    const T = this.st.time; for (const [i, k, z, d] of [[0, 1, STOP, -1], [1, 5, -STOP, 1]]) {
      const q = this.sig[i] ||= { t: 0 }; if (q.done || this.k0 !== k) continue; const rem = (z - this.bz) * d, c = sigAt(T, i); if (rem > 24) continue; this.title = '신호교차로';
      if (rem > -.05) { if (c !== 2) { this.guide = '정지선 앞에서 신호를 기다리세요'; if (this.v < .5 && rem < 10) this.overT += dt; q.t = 0; } else { this.guide = i ? '초록불이에요. 직진하세요' : '초록불이에요. 좌회전하세요' + (this.sign(-1, 1) ? '' : ', 방향지시등 켜기'); if (this.v < .5) { q.t += dt; if (q.t > 20) { q.t = -1e9; this.minus(5, '신호교차로에서 20초 넘게 정차'); } } } q.c = c; q.y = c === 1 ? (q.y || 0) + dt : 0; }
      else { q.done = true; if (c === 0 || c === 1 && q.y > 1.2) this.fail('신호 위반(정지선 넘음)'); }
    }
  }
  bayStep(dt) {
    const b = this.bay, { car } = this; if (this.kind !== 'park' && this.k0 !== 2 && !b.in) return;
    if (!b.in && !b.done && car.x < BX + 26 && car.x > BX - 4 && car.z > -5) { this.title = '직각주차 코스'; this.guide = '오른쪽 노란 선 안으로 들어가세요'; if (this.once('bs', true)) this.say('직각주차 구간입니다.'); }
    if (!b.in && !b.done && !b.n && car.z < -4.85 && Math.abs(car.x - BX) < 4) { b.in = true; b.n = 1; b.t = 0; b.over = 0; }
    if (b.in) {
      this.title = '직각주차 코스'; b.t += dt; const ing = this.rearZ > BAY.g0 && this.rearZ < BAY.g1 && Math.abs(wrap(car.th + E)) < .5;
      if (!b.touch && ing && this.rearX > BAY.line - .16) { b.touch = true; this.k.tone('ok'); this.say('확인되었습니다.'); }
      if (b.touch && !b.hand && this.handT > .4) { b.hand = true; this.k.tone('ok'); }
      this.guide = (!b.touch ? ing || car.x > BX + 1.2 ? '흰 확인선에 뒷바퀴가 닿을 때까지 후진하세요' : car.z < -8.75 ? '핸들을 돌려 오른쪽 차고로 후진하세요' : '차고를 지나 앞으로 가세요' : !b.hand ? (this.touch ? '멈추고 동그라미 P 모양 사이드 버튼을 누르세요' : `멈추고 ${this.n('hand')} 키로 주차브레이크를 거세요`) : this.inp.hand ? this.touch ? '동그라미 P 모양 사이드 버튼을 다시 눌러 푸세요' : `${this.n('hand')} 키를 다시 눌러 주차브레이크를 푸세요` : '왼쪽으로 나가 도로에서 우회전하세요') + `  ${clock(b.t)}`;
      if (b.t > 120 + b.over) { b.over += 120; if (this.kind === 'park') this.k.toast('시험이라면 시간 초과 -10점', true); else this.minus(10, '직각주차 120초 초과'); }
      if (car.z > -HW) { b.in = false; b.done = true; if (!b.touch) this.fail('확인선에 닿지 않고 나옴'); else if (!b.hand) { if (this.kind === 'park') this.hits++; else this.minus(10, '주차브레이크 안 걸음'); } if (!this.over && this.kind !== 'park') { this.k.toast(`직각주차 ${clock(b.t)}`); let i = 0; ROUTE.P.forEach((p, j) => { if (p[2] === 2 && Math.abs(p[0] - car.x) < .3) i = j; }); if (i) this.s = i / 2; } }
    } else if (!b.done && this.kind !== 'park' && car.x < BX - 8) { b.done = true; this.fail('직각주차를 하지 않음'); }
  }
  accel() {
    const x = this.bx; this.inAcc = this.k0 === 4 && x > ACC[0] && this.car.x < ACC[1] + 6; if (this.k0 !== 4 || x > ACC[1] + 4) return; if (x < ACC[0]) { this.title = '가속 코스'; this.guide = '노란 선부터 시속 20 km를 넘기세요'; if (this.once('as', true)) this.say('가속 구간입니다. 속도를 높이세요.'); return; }
    this.title = '가속 코스'; this.acc = Math.max(this.acc, this.v); if (x < ACC[1]) this.guide = this.acc > 20 ? '좋아요. 구간 끝에서 다시 20 km 아래로 줄이세요' : `더 밟으세요  ${Math.round(this.v)} km/h`; else if (!this.arm.accd) { this.arm.accd = 1; if (this.acc <= 20) this.minus(10, '가속 구간에서 시속 20 km를 넘지 못함'); }
  }
  sudden(dt) {
    const d = this.sd, { st, car } = this; if (d.done) return; if (!d.on) { if (this.s >= this.sdAt && this.s < this.sdAt + 8 && this.v > 5 && !this.bay.in) Object.assign(d, { on: true, t: 0, st: 0, step: 0 }); else return; this.k.tone('siren'); }
    d.t += dt; this.lampOn = d.step < 2; this.title = '돌발'; const bad = (m) => { if (!d.failed) { d.failed = true; this.minus(10, m); } };
    if (d.step === 0) { this.guide = '돌발! 바로 멈추세요'; if ((d.b = (d.b || 0) - dt) < 0) { d.b = .5; this.k.tone('siren'); } if (this.v < .4) { d.step = 1; } else if (d.t > 2) bad('돌발상황에 2초 안에 멈추지 못함'); if (d.t > 8) d.done = !(this.lampOn = false); }
    else if (d.step === 1) { d.st += dt; this.guide = `${this.key('haz', '비상등')} 비상등을 켜세요`; if (st.haz) { d.step = 2; d.st = 0; d.odo = car.odo; this.k.tone('ok'); } else if (d.st > 3) { bad('3초 안에 비상등을 켜지 않음'); if (d.st > 8 || this.v > 3) d.done = !(this.lampOn = false); } }
    else { this.guide = st.haz ? '비상등을 끄고 출발하세요' : '출발하세요'; if (st.haz && car.odo - d.odo > 1) bad('비상등을 끄지 않고 출발'); if (car.odo - d.odo > 1.5) d.done = true; }
  }

  // ---------- 주차 연습
  runPark(dt) {
    const { car, st } = this, k = this.type; if (this.ph === 'ready') { this.guide = !car.engine ? `${this.key('engine', '시동')} 시동을 거세요` : ''; this.t = 0; if (this.guide) return; this.ph = 'run'; }
    const g = car.v > .15 ? 1 : car.v < -.15 ? -1 : 0; if (g && g !== this.lastG) { if (this.lastG) this.moves++; this.lastG = g; }
    if (k === 0) { this.lines(); this.k0 = 2; this.guide = ''; this.bayStep(dt); if (this.bay.done) this.parkEnd(); return; }
    const { x0, z0, x1, z1 } = { x0: this.goal[0], z0: this.goal[1], x1: this.goal[2], z1: this.goal[3] }, cx = (x0 + x1) / 2, sn = Math.sin(car.th), cs = Math.cos(car.th);
    const C = [[2.29, -.9], [2.29, .9], [-2.29, -.9], [-2.29, .9]].map(([a, b]) => [car.x + sn * a + cs * b, car.z - cs * a + sn * b]); let out = 0; for (const [x, z] of C) out = Math.max(out, x0 - x, x - x1, z0 - z, k === 3 ? 0 : z - z1);
    const want = k === 1 ? 0 : k === 2 ? Math.PI : E, da = wrap(car.th - want), lat = k === 3 ? z1 - Math.max(...C.map((c) => c[1])) : car.x - cx; this.m = { out, da, lat };
    if (k === 3 && this.once('cb', this.wh.some(([x, z]) => this.c.roads.curb(x, z) < .02))) this.hit(1);
    const ang = Math.abs(da) * 180 / Math.PI, d = car.x - cx;
    this.guide = out < .04 && ang < 12 ? this.v < .3 ? (this.touch ? 'P를 눌러 주차를 끝내세요' : `${this.n('gP')} 키를 눌러 기어를 P로 바꾸세요`) : '좋아요. 천천히 멈추세요' : k === 1 ? ang > 50 ? d < 3.2 && car.v >= 0 && car.gear !== 'R' ? '주황 칸을 지나 앞으로 가세요' : 'R로 바꾸고 핸들을 오른쪽으로 돌려 후진하세요' : '거울로 옆 차 간격을 보며 똑바로 후진하세요' : k === 2 ? ang > 50 ? '멀리 붙어서 오른쪽으로 크게 도세요' : '차를 똑바로 세우고 들어가세요' : car.gear !== 'R' && ang < 8 && d < this.goal[2] - cx + 1.6 ? '앞차 옆까지 나란히 가세요' : ang < 12 && lat > 1.2 ? '오른쪽으로 돌리며 후진하세요' : '뒤가 들어가면 핸들을 왼쪽으로 돌리세요';
    if (car.gear === 'P' && this.v < .2 && car.odo > 3) { this.parkT += dt; if (this.parkT > .6) { if (out < .04 && ang < 12) this.parkEnd(); else if (!this.arm.po) { this.arm.po = 1; this.k.toast(ang >= 12 && ang < 90 && out < .3 ? `차가 ${Math.round(ang)}° 기울었어요` : ang >= 90 && out < .04 ? (k === 1 ? '후면주차는 뒤로 넣어야 해요' : '전면주차는 앞으로 넣어야 해요') : out > 2 ? '주황 칸 안에 세우세요' : `칸 밖으로 ${Math.max(1, Math.round(out * 100))} cm 나갔어요`, true); } } } else { this.parkT = 0; this.arm.po = 0; }
  }
  parkEnd() {
    const k = this.type, r = { kind: 'park', type: k, level: this.level, hits: this.hits, moves: this.moves, t: this.t }; if (k) { r.ang = Math.abs(this.m.da) * 180 / Math.PI; r.lat = k === 3 ? Math.max(0, this.m.lat) : Math.abs(this.m.lat); } else { r.ok = !!this.bay.touch; r.bt = this.bay.t; }
    r.stars = k ? this.hits === 0 && r.ang < 3 && r.lat < (k === 3 ? .35 : .2) ? 3 : this.hits <= 1 && r.ang < 7 ? 2 : 1 : !r.ok ? 0 : this.hits === 0 && r.bt <= 120 ? 3 : this.hits <= 1 ? 2 : 1;
    this.over = 'done'; this.k.tone(r.stars ? 'pass' : 'fail'); this.say(r.stars ? '주차를 마쳤습니다.' : '확인선에 닿지 않았습니다.'); this.k.done(r);
  }
}
