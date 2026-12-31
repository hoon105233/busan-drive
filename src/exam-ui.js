import * as THREE from 'three';
import { Course, CourseMap } from './course.js';
import { Exam, PARK, LEVELS, LIMIT, clock } from './exam.js';
import { Boxes, glowMat, objMat, U } from './world.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const EX = [{ n: '기능시험 보기', d: '2종 보통 자동, 80점 이상이면 합격' }, { n: '코스 연습', d: '실격 없이 감점 이유를 보며 돌기' }];

/** 면허시험·주차 연습 화면: 메뉴, 장면 바꾸기, 결과표, 후방 카메라, 위에서 보기 */
export class ExamMode {
  constructor(g) {
    this.g = g; this.on = false; this.hand = false; this.top = true; try { this.rec = JSON.parse(localStorage.getItem('busan-drive-exam') || '{}'); } catch { this.rec = {}; }
    const { act, st, S } = g; Object.assign(act, { belt: () => this.on && this.x.setBelt(), haz: () => { if (this.on) st.haz = !st.haz; }, wiper: () => { if (this.on) this.x.wip = !this.x.wip; }, high: () => { if (this.on) this.x.high = !this.x.high; }, pbrake: () => { this.hand = this.on && !this.hand; } });
    for (const b of $$('#tabs button')) b.onclick = () => { S.tab = b.dataset.t; g.save(); g.syncMenu(); };
  }
  sync() {
    $('#result').hidden = true;
    const { S, save, syncMenu } = this.g, tab = S.tab, ul = $('#spots2'); $$('#tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === tab)); $('#spots').hidden = tab !== 'free'; ul.hidden = tab === 'free';
    $('#startt').textContent = tab === 'free' ? $('#resume').hidden ? '출발하기' : '새로 출발' : tab === 'exam' && !S.exam ? '시험 시작' : '연습 시작'; if (tab === 'free') return;
    const L = tab === 'exam' ? EX : PARK, key = tab === 'exam' ? 'exam' : 'park'; ul.replaceChildren(); L.forEach((o, i) => { const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('small'); let d = o.d; if (tab === 'exam' && !i && this.rec.best !== undefined) d += ` · 최고 ${this.rec.best}점${this.rec.pass ? ' 합격' : ''}`; if (tab === 'park') { const r = this.rec['p' + i + (i ? '-' + S.plevel : '')]; if (r) d += ' · ' + '★'.repeat(r); } b.textContent = o.n; s.textContent = d; b.append(s); b.setAttribute('aria-pressed', S[key] === i); b.onclick = () => { S[key] = i; save(); syncMenu(); }; li.append(b); ul.append(li); });
    if (tab === 'park' && S.park) { const li = document.createElement('li'); li.className = 'lvl'; LEVELS.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t; b.setAttribute('aria-pressed', S.plevel === i); b.onclick = () => { S.plevel = i; save(); syncMenu(); }; li.append(b); }); ul.append(li); }
  }
  build() {
    const { scene, cock, st } = this.g; this.course = new Course(scene); this.map = new CourseMap($('#map'));
    this.x = new Exam(this.course, { toast: this.g.toast, say: (m) => this.say(m), tone: (k) => this.tone(k), done: (r) => { clearTimeout(this.rt); this.rt = setTimeout(() => this.on && this.result(r), r.kind === 'park' ? 900 : 1800); } });
    // 운전석에 다는 것: 와이퍼, 돌발등, 후방 카메라 화면
    const dk = objMat({ side: THREE.DoubleSide }), add = this.dash = new THREE.Group(); this.arms = [[-.58, .6], [.12, .56]].map(([x, l]) => { const p = new THREE.Group(), a = new THREE.Group(); p.position.set(x, .93, -1.19); p.rotation.x = .98; a.add(new THREE.Mesh(new Boxes().box(0, l / 2, 0, .012, l, .012, '#0b0d12').box(0, l * .62, -.006, .02, l * .72, .01, '#14171d').geo(), dk)); p.add(a); add.add(p); return a; });
    this.lampM = new THREE.Mesh(new Boxes().box(.0, .975, -.8, .16, .07, .06, '#ff2a1c').geo(), glowMat()); add.add(this.lampM, new THREE.Mesh(new Boxes().box(0, .935, -.8, .19, .02, .08, '#14171d').geo(), dk));
    this.rrt = new THREE.WebGLRenderTarget(320, 176, { depthBuffer: true, stencilBuffer: true }); const q = this.rearQ = new THREE.Mesh(new THREE.PlaneGeometry(.305, .168), new THREE.MeshBasicMaterial({ map: this.rrt.texture })); q.position.set(.12, .9, -.7065); const uv = q.geometry.attributes.uv; for (let i = 0; i < 4; i++) uv.setX(i, 1 - uv.getX(i)); add.add(q);
    this.rcam = new THREE.PerspectiveCamera(82, 320 / 176, .1, 200); this.rcam.rotation.order = 'YXZ'; this.rcam.layers.enable(1); cock.g.add(add);
    const n = 14, ln = this.guideL = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ vertexColors: true, depthTest: false })); ln.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 4 * 3 + 36), 3)); ln.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4 * 3 + 36), 3)); ln.frustumCulled = false; ln.renderOrder = 20; ln.visible = false; this.course.scene.add(ln); this.gn = n;
    this.ocam = new THREE.OrthographicCamera(-9, 9, 9, -9, 1, 60); this.ocam.layers.enable(1);
  }
  enter() {
    const { S, st, car, cock, model } = this.g; if (!this.course) this.build(); this.on = true; this.hand = false; this.g.clear(); this.hist = [];
    car.roads = this.course.roads; this.home ||= model.group.parent; this.course.scene.add(model.group); document.body.classList.add('examing'); this.dash.visible = true; $('#result').hidden = true; this.top = S.tab === 'park'; st.time = this.g.time();
    this.x.begin(S.tab === 'park' ? 'park' : S.exam ? 'course' : 'exam', car, st, { type: S.park, level: S.park ? S.plevel : 1, dark: S.time !== 'day' }); this.course.update(0, st.time, null); $('#guide').textContent = '';
  }
  leave() { clearTimeout(this.rt); $('#result').hidden = true; if (!this.on) return; const { car, model, roads, st } = this.g; this.on = false; this.hand = false; $('#limit').style.display = ''; st.haz = st.high = false; st.sig = 0; car.roads = roads; car.pf = null; car.surf = null; this.home.add(model.group); document.body.classList.remove('examing'); this.dash.visible = false; $('#topv').style.display = 'none'; $('#guide').textContent = ''; try { speechSynthesis.cancel(); } catch { } }
  get frozen() { return this.on && !!this.x.over; }
  back() { this.x.back(); this.g.clear(); }
  key(c) {
    if (!this.on) return false; const { act } = this.g; if (this.x.over) return true; const k = { KeyB: 'belt', KeyV: 'wiper', KeyU: 'high', KeyT: 'haz' }[c]; if (k) { act[k](); return true; } if (c === 'KeyY') { this.top = !this.top; return true; } return false;
  }
  say(m) { const { S } = this.g; if (!S.sound || !S.voice || !window.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(m); u.lang = 'ko-KR'; u.rate = 1.05; const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').startsWith('ko')); if (v) u.voice = v; if (speechSynthesis.pending) speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { } }
  tone(k) { if (!this.g.S.sound) return; const T = { ok: [[880, .12, .12], [1320, .12, .18, 120]], bad: [[330, .2, .16], [247, .2, .3, 150]], siren: [[960, .2, .22], [720, .2, .24, 230]], pass: [[660, .16, .15], [880, .16, .15, 150], [1320, .16, .4, 300]], fail: [[392, .2, .25], [262, .2, .5, 240]] }[k] || []; for (const [f, v, d, w] of T) w ? setTimeout(() => this.g.snd.tick(f, v, d), w) : this.g.snd.tick(f, v, d); }
  update(dt) {
    const { car, st, inp } = this.g; st.time = this.g.time(); this.x.update(dt, inp, !$('#touch').hidden); st.high = st.lights && this.x.high; this.course.update(dt, st.time, car);
    this.wt = this.x.wip || this.wt % 1 > .02 ? (this.wt || 0) + dt * .85 : 0; const a = (1 - Math.cos((this.wt % 1) * Math.PI * 2)) / 2; for (const m of this.arms) m.rotation.z = -1.5 + a * 1.75; this.lampM.visible = this.x.lampOn && st.time * 4 % 1 < .6;
  }
  ui() {
    const { x } = this, { car, S } = this.g; this.map.draw(car.x, car.z, car.th); $('#rname').textContent = x.title; const l = $('#limit'); l.textContent = 20; l.style.display = x.kind === 'park' ? 'none' : ''; l.classList.toggle('over', Math.abs(car.v) * 3.6 > 20.6 && !x.inAcc); $('#score').textContent = x.kind === 'park' ? `${clock(x.t)} · ${x.type ? '부딪힘' : '실수'} ${x.hits}` : x.ph === 'ready' ? '100점에서 시작해요' : `${x.score}점 · 남은 시간 ${clock(LIMIT + x.overT - x.t)}`; const g = $('#guide'); if (g.textContent !== x.guide) g.textContent = x.guide;
    for (const [a, v] of [['belt', x.belt], ['haz', this.g.st.haz], ['wiper', x.wip], ['high', x.high], ['pbrake', this.hand]]) $(`#tb3 [data-a=${a}]`).classList.toggle('on', !!v);
  }
  render() {
    const { r, cam, cock, car, st, S, model, inp } = this.g, sc = this.course.scene, ck = S.view === 'cockpit', gl = r.getContext(); this.f = (this.f || 0) + 1;
    model.update(car, st); model.group.visible = true; if (ck) {
      cock.renderMirrors(r, sc, car, S.quality === 'low' ? this.f & 1 : S.quality === 'high' ? 2 : 1, model); const back = car.gear === 'R'; this.rearQ.visible = back; if (back && (S.quality === 'high' || this.f & 1)) this.rear(r, sc, car, inp, model);
    }
    model.group.visible = S.view === 'chase'; r.clear(); if (ck) { gl.depthRange(0, .02); r.render(cock.scene, cock.cam); gl.depthRange(.02, 1); } r.render(sc, cam); if (ck) gl.depthRange(0, 1);
    const el = $('#topv'), show = this.top && !this.x.over; el.style.display = show ? 'block' : 'none'; if (show) { // 위에서 보기
      const w = innerWidth, h = innerHeight, z = Math.round(Math.min(236, w * .27, h * .36)), x0 = w - 16 - z; let y0; if (this.tz !== z) { this.tz = z; el.style.width = el.style.height = z + 'px'; }
      const lf = ck && h > 520, y1 = lf ? $('#touch').hidden ? 14 : 122 : 66, x1 = lf ? 16 : x0; el.style.left = x1 + 'px'; el.style.top = y1 + 'px'; y0 = h - y1 - z;
      const o = this.ocam, fx = Math.sin(car.th), fz = -Math.cos(car.th); o.position.set(car.x, 40, car.z); o.up.set(fx, 0, fz); o.lookAt(car.x, 0, car.z); o.updateMatrixWorld(); model.group.visible = true; const sky = this.course.sky; if (sky) sky.visible = false; const fd = U.uFogD.value; U.uFogD.value = 1e6;
      r.setViewport(x1, y0, z, z); r.setScissor(x1, y0, z, z); r.setScissorTest(true); r.clear(true, true, true); r.render(sc, o); r.setScissorTest(false); r.setViewport(0, 0, w, h); if (sky) sky.visible = true; U.uFogD.value = fd; model.group.visible = S.view === 'chase';
    }
  }
  /** 후방 카메라: 핸들에 따라 휘는 안내선을 겹친다 */
  rear(r, sc, car, inp, model) {
    const c = this.rcam, s = Math.sin(car.th), k = Math.cos(car.th), at = (rt, f) => [car.x + s * f + k * rt, car.z - k * f + s * rt]; const [x, z] = at(0, -2.34); c.position.set(x, car.y + .98, z); c.rotation.set(-.62, -car.th + Math.PI, 0); c.updateMatrixWorld();
    const P = this.guideL.geometry.attributes.position, C = this.guideL.geometry.attributes.color, d = inp.steer * .6, cu = Math.tan(d) / 2.7; let i = 0; const put = (a, b, col) => { for (const q of [a, b]) { P.setXYZ(i, q[0], car.y + .03, q[1]); C.setXYZ(i++, ...col); } };
    const pt = (side, q) => { const l = 1.02 + q, a = -cu * l, f = Math.abs(cu) < 1e-3 ? [0, -l] : [(1 - Math.cos(a)) / cu, Math.sin(a) / cu]; return at(f[0] + side * Math.cos(a), -1.32 + f[1] + side * Math.sin(a) * 1); }; // 뒷바퀴 축을 중심으로 도는 길
    const R = [1, .2, .15], Y = [1, .8, .2], G = [.3, 1, .5]; for (const e of [-.95, .95]) for (let j = 0; j < this.gn; j++) { const a = .1 + j * .28, b = a + .28; put(pt(e, a), pt(e, b), a < .6 ? R : a < 1.7 ? Y : G); } for (const [q, col] of [[.5, R], [1.5, Y], [3, G]]) put(pt(-.95, q), pt(.95, q), col); while (i < P.count) put([0, 0], [0, 0], R); P.needsUpdate = C.needsUpdate = true;
    model.group.visible = false; this.guideL.visible = true; r.setRenderTarget(this.rrt); r.clear(); r.render(sc, c); r.setRenderTarget(null); this.guideL.visible = false;
  }
  result(r) {
    const { S, start, menu } = this.g, box = $('#result .sheet'), el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.textContent = h; return e; }; box.replaceChildren(); const top = el('div', 'top'), l = el('div'), b = el('div', 'bt'), btn = (t, f) => { const q = el('button', '', t); q.onclick = f; b.append(q); return q; };
    if (r.kind === 'park') {
      const id = 'p' + r.type + (r.type ? '-' + r.level : ''), nx = r.type < 3 ? r.type + 1 : 0; this.rec[id] = Math.max(this.rec[id] || 0, r.stars); box.className = 'sheet' + (r.stars ? '' : ' bad'); l.append(el('h3', '', r.stars === 3 ? '완벽해요' : r.stars === 2 ? '잘했어요' : r.stars ? '주차 완료' : '다시 해 봐요'), el('p', '', PARK[r.type].n + (r.type ? ' · ' + LEVELS[r.level] : ''))); const s = el('div', 'stars', '★'.repeat(r.stars)); s.append(el('i', '', '★'.repeat(3 - r.stars))); s.setAttribute('aria-label', `별 ${r.stars}개`); top.append(l, s); const o = el('ol'), row = (a, v) => { const li = el('li'); li.style.gridTemplateColumns = '1fr auto'; li.append(el('span', '', a), el('span', '', v)); o.append(li); };
      row('걸린 시간', clock(r.t)); if (r.type) { row('기울기', r.ang.toFixed(1) + '°'); row(r.type === 3 ? '연석과 거리' : '가운데에서 벗어남', Math.round(r.lat * 100) + ' cm'); row('부딪힘', r.hits + '번'); } else { row('확인선', r.ok ? '닿음' : '안 닿음'); row('검지선 접촉 등 실수', r.hits + '번'); } row('앞뒤로 바꾼 횟수', r.moves + '번'); box.append(top, o, b); btn('다시 하기', () => start(true)); btn('다음: ' + PARK[nx].n, () => { S.park = nx; this.g.save(); this.g.syncMenu(); start(true); });
    } else {
      const test = r.kind === 'exam'; if (test) { if (!r.why) this.rec.best = Math.max(this.rec.best || 0, r.score); if (r.ok) this.rec.pass = 1; } box.className = 'sheet' + (r.ok ? '' : ' bad'); l.append(el('h3', '', test ? r.ok ? '합격' : r.why ? '실격' : '불합격' : '연습 끝'), el('p', '', r.why || (test ? '2종 보통 장내 기능시험' : r.log.some((q) => q.dq) ? '시험이라면 실격이에요' : r.ok ? '시험이라면 합격이에요' : '시험이라면 불합격이에요'))); const big = el('div', 'big', String(r.score)); big.append(el('small', '', '점')); top.append(l, big); const o = el('ol'); for (const q of r.log) { const li = el('li'); li.append(el('time', '', clock(q.t)), el('span', '', q.m), el('b', '', q.dq ? '실격' : `-${q.n}`)); o.append(li); } box.append(top); if (r.log.length) box.append(o); else box.append(el('p', '', '감점이 하나도 없어요.')); box.append(b);
      btn(test ? '다시 시험 보기' : '다시 연습하기', () => start(true)); if (test) btn(r.ok ? '주차 연습 하기' : '코스 연습 하기', () => { if (r.ok) S.tab = 'park'; else S.exam = 1; this.g.save(); this.g.syncMenu(); start(true); });
    }
    btn('메뉴', () => { $('#result').hidden = true; menu(); }); try { localStorage.setItem('busan-drive-exam', JSON.stringify(this.rec)); } catch { } $('#result').hidden = false; $('#guide').textContent = ''; b.firstChild.focus();
  }
}
