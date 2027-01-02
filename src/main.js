import './three-setup.js';
import * as THREE from 'three';
import { loadData, unpackCity, outline, Roads, sigState } from './data.js';
import { buildWorld, setTime, TIMES, U } from './world.js';
import { Car, CarModel, Cockpit, WHEEL_TURNS } from './car.js';
import { Traffic } from './traffic.js';
import { buildStreet, signTex, numTex, noiseTex } from './street.js';
import { drawGauge, MiniMap, Sound } from './hud.js';
import { ExamMode } from './exam-ui.js';
import { Keys } from './keys.js';
import { BusMode } from './bus-ui.js';
import { MapView, paintLand, toXZ } from './mapview.js';

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const SPOTS = [
  { n: '광안리 해변', d: '광안대교를 보며 해변로 달리기', at: [129.1176, 35.1518], road: '광안해변로', h: 30 },
  { n: '광안대교', d: '바다 위 복층 다리, 해운대 방향', at: [129.1215, 35.1405], road: '광안대로', h: 40 },
  { n: '해운대 해수욕장', d: '백사장 옆 해운대해변로', at: [129.1590, 35.1600], road: '해운대해변로', h: 80 },
  { n: '마린시티', d: '초고층 빌딩 사이 바둑판 길', at: [129.1435, 35.1580], road: '', h: 120 },
  { n: '센텀시티', d: '벡스코와 영화의전당 앞 큰길', at: [129.1300, 35.1700], road: '센텀남대로', h: 60 },
  { n: '서면', d: '부산 한가운데, 중앙대로', at: [129.0590, 35.1560], road: '중앙대로', h: 0 },
  { n: '부산역', d: '역 앞 중앙대로에서 남포동으로', at: [129.0405, 35.1150], road: '중앙대로', h: 200 },
  { n: '영도', d: '태종대로 가는 태종로', at: [129.0690, 35.0800], road: '태종로', h: 150 },
  { n: '동래', d: '충렬대로와 동래역 둘레', at: [129.0790, 35.2050], road: '충렬대로', h: 90 },
  { n: '김해공항', d: '공항 앞 공항로', at: [128.9530, 35.1720], road: '공항로', h: 180 },
  { n: '다대포', d: '낙동강 하구와 다대로', at: [128.9680, 35.0560], road: '다대로', h: 180 },
  { n: '기장', d: '동쪽 바닷가로 가는 기장대로', at: [129.2150, 35.2440], road: '기장대로', h: 20 },
];
const COLORS = ['#e8ebee', '#23262b', '#ff7a1a', '#2456a6', '#b3202a', '#8fa39a'];
const OPT = [
  ['time', '시간', [['day', '낮'], ['dusk', '노을'], ['night', '밤']]],
  ['traffic', '다른 차', [[0, '없음'], [30, '적게'], [56, '보통'], [90, '많이']]],
  ['view', '시점', [['cockpit', '운전석'], ['chase', '뒤에서'], ['hood', '앞']]],
  ['color', '차 색상', COLORS.map((c) => [c, c])],
  ['rules', '위반 감점', [[1, '켜기'], [0, '끄기']]],
  ['damage', '충돌 파손', [[1, '켜기'], [0, '끄기']]],
  ['touch', '터치 조작', [['auto', '자동'], ['on', '켜기'], ['off', '끄기']]],
  ['pedal', '터치 페달', [['slide', '슬라이드'], ['button', '버튼']]],
  ['quality', '화질', [['auto', '자동'], ['low', '낮음'], ['mid', '보통'], ['high', '높음']]],
  ['mirror', '거울 화질', [[128, '낮음'], [256, '보통'], [384, '높음']]],
  ['sound', '소리', [[1, '켜기'], [0, '끄기']]],
  ['turnlook', '회전할 때 시점', [[1, '따라 돌기'], [0, '고정']]],
  ['fps', '프레임 표시', [[1, '켜기'], [0, '끄기']]],
  ['voice', '안내 음성', [[1, '켜기'], [0, '끄기']]],
];
const S = { time: 'dusk', traffic: 56, view: 'cockpit', color: COLORS[0], rules: 1, damage: 0, touch: 'auto', pedal: 'slide', quality: 'auto', mirror: 256, sound: 1, turnlook: 0, fps: 0, spot: 0, res: .95, tab: 'free', exam: 0, park: 0, plevel: 1, voice: 1, keys: {}, run: 0 };
try { const o = JSON.parse(localStorage.getItem('busan-drive') || '{}'); for (const k in S) if (k in o) S[k] = o[k]; S.traffic = { 16: 30, 46: 90 }[S.traffic] ?? (S.traffic === 30 && !o.v ? 56 : S.traffic); } catch { }
const save = () => { try { localStorage.setItem('busan-drive', JSON.stringify({ ...S, v: 2 })); } catch { } };

const canvas = $('#view'); let r;
try { r = new THREE.WebGLRenderer({ canvas, antialias: S.quality !== 'low' && !new URLSearchParams(location.search).has('noaa'), powerPreference: 'high-performance', stencil: true }); } catch { $('#err').textContent = '이 브라우저에서 3D 화면(WebGL)을 켤 수 없어요. 크롬 설정에서 그래픽 가속을 켜 주세요.'; throw new Error('no webgl'); }
r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(62, 1, .4, 9000), frame = new THREE.Object3D(); frame.rotation.order = 'YXZ'; cam.rotation.order = 'YXZ'; cam.layers.enable(1);
scene.matrixWorldAutoUpdate = true;
const gauge = $('#gauge'), snd = new Sound(), inp = { thr: 0, brk: 0, steer: 0, hand: false };
let D, roads, W, car, model, cock, traffic, map, mode = 'load', time = 0, scale = 1, last = 0, touching = false;
const st = { lights: false, sig: 0, blinkL: false, blinkR: false, horn: false, look: 0, lookT: 0, pitch: 0, mir: -1, score: 100, spdT: 0, spdCd: 0, hitCd: 0, blinkOn: false, turned: 0 };
const K = new Keys(S, () => save(), $('#keys'));

// ---------- 메뉴
SPOTS.forEach((s, i) => { const li = document.createElement('li'), b = document.createElement('button'); b.innerHTML = `${s.n}<small>${s.d}</small>`; b.onclick = () => { S.spot = i; save(); syncMenu(); }; li.append(b); $('#spots').append(li); });
for (const [k, name, vals] of OPT) { const d = document.createElement('div'); d.className = 'opt'; d.innerHTML = `<span>${name}</span><div class="seg" role="group" aria-label="${name}"></div>`; vals.forEach(([v, t], i) => { const b = document.createElement('button'); if (k === 'color') { b.className = 'sw'; b.style.background = v; b.setAttribute('aria-label', '색상 ' + ['흰색', '검정', '주황', '파랑', '빨강', '연녹색'][i]); } else b.textContent = t; b.dataset.v = v; b.onclick = () => { S[k] = v; save(); syncMenu(); apply(k); }; d.lastChild.append(b); }); d.dataset.k = k; $('#opts').append(d); }
function syncMenu() { $$('#spots button').forEach((b, i) => b.setAttribute('aria-pressed', i === S.spot)); X?.sync(); $$('.opt').forEach((d) => d.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === String(S[d.dataset.k])))); }
let X = null, B = null, sedan = null; syncMenu(); $('#menu').classList.add('in');
function apply(k) {
  if (!W) return; const all = !k;
  if (all || k === 'time') { setTime(S.time); if (mode === 'drive' || all) st.lights = S.time !== 'day'; }
  if (all || k === 'traffic') traffic.setCount(X?.on ? 0 : S.traffic);
  if (all || k === 'color') { model.setColor(S.color); cock.setColor(S.color); }
  if (all || k === 'mirror' || k === 'quality') cock.setRes(S.quality === 'low' ? Math.min(S.mirror, 192) : S.mirror);
  if (all || k === 'quality') { scale = S.quality === 'auto' ? S.res : 1; U.uFogD.value = { low: 1100, mid: 1700, high: 2400, auto: 1700 }[S.quality]; resize(); }
  if (k === 'view' || all) $('#hud').classList.toggle('cock', S.view === 'cockpit');
  if (all || k === 'touch') setTouch(S.touch === 'on' || (S.touch === 'auto' && touching));
  $('#score').hidden = !S.rules && !X?.on; $('#fps').hidden = !S.fps;
}
function setTouch(on) { $('#touch').hidden = !on || mode !== 'drive'; document.body.classList.toggle('touching', on); }
function resize() {
  const w = innerWidth, h = innerHeight, base = { low: .75, mid: 1, high: Math.min(devicePixelRatio, 1.5), auto: 1 }[S.quality]; r.setPixelRatio(base * scale); r.setSize(w, h, false);
  const a = w / h, vf = a >= 1.7 ? 62 : Math.min(82, 2 * Math.atan(Math.tan(31 * Math.PI / 180) * 1.7 / a) * 180 / Math.PI); for (const c of [cam, cock?.cam]) if (c) { c.aspect = a; c.fov = vf; c.updateProjectionMatrix(); }
}
addEventListener('resize', resize);

let toastT = 0; function toast(m, bad) { if (!m) return; const t = $('#toast'); t.textContent = m; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(() => t.className = '', 2600); }

// ---------- 시작 위치
function place(x, z, want, heading, y) {
  let b = null, bd = 1e9; const o = {}; for (const e of roads.around(x, z, 1500)) { if (e.cls > 2 || (want && e.name !== want)) continue; if (e.len < 25 || (y !== undefined && Math.abs(e.hi - y) > 6) || (y === undefined && e.low)) continue;
    for (let s = 12; s < e.len - 8; s += 8) { roads.at(e, s, o); const d = Math.hypot(o.x - x, o.z - z); for (const dir of e.dir ? [1] : [1, -1]) { const th = Math.atan2(o.dx * dir, -o.dz * dir), q = heading === undefined ? 0 : (1 - Math.cos(th - heading)) * 80; if (d + q < bd) { bd = d + q; b = { e, s, dir, th }; } } } }
  if (!b) return false; roads.at(b.e, b.s, o); const l = roads.laneOff(b.e, b.e.lanes - 1), dx = o.dx * b.dir, dz = o.dz * b.dir; car.reset(o.x - dz * l, o.y, o.z + dx * l, b.th); return true;
}
function goSpot() { const s = SPOTS[S.spot], [x, z] = toXZ(...s.at); place(x, z, s.road, s.h * Math.PI / 180) || place(x, z, '', s.h * Math.PI / 180); }
/** 전체 지도에서 찍은 도로 위에 차를 놓는다 */
function placePin(p) { const e = p.e, s = Math.max(8, Math.min(e.len - 8, p.s)), o = {}; roads.at(e, s, o); const l = roads.laneOff(e, e.lanes - 1); car.reset(o.x - o.dz * l, o.y, o.z + o.dx * l, Math.atan2(o.dx, -o.dz)); }
let atlas = null, from = 'menu';
function openAtlas() { if (!W || X.on) return; from = mode; mode = 'map'; K.stop(); K.down.clear(); st.horn = false; tp.thr = tp.brk = 0; tw.id = drag = null; snd.up({ rpm: 0, thr: 0, v: 0 }, true, false); atlas ||= new MapView({ dom: D.meta.dom, roads, land: paintLand(D, outline) }, { close: closeAtlas, go: goPin }); atlas.route = map.route; atlas.show(from === 'drive' ? car : null); }
function closeAtlas() { atlas.hide(); mode = from; last = 0; if (mode === 'drive') canvas.focus(); else $('#pickmap').focus(); }
function goPin(p) { const was = from; closeAtlas(); if (B.on && was === 'drive') return toast('버스 운행 중에는 지도에서 옮길 수 없어요'); if (was !== 'drive') return start(true, p); placePin(p); Object.assign(st, { cross: null, cruise: 0, ci: 0, sig: 0, road: null }); prevSig = null; traffic.cars.forEach((c) => c.dead = true); toast((p.e.name || '고른 길') + '에서 달려요'); hold(car.x, car.z); }
$('#pickmap').onclick = openAtlas;
function toRoad() { if (X.on) return X.back(); if (B.on) return B.back(); const y = car.y; let best = null, bd = 1e9; const o = {}; for (const e of roads.around(car.x, car.z, 600)) { if (e.cls > 5) continue; for (let s = 4; s < e.len; s += 10) { roads.at(e, s, o); const d = Math.hypot(o.x - car.x, o.z - car.z) + Math.abs(o.y - y) * 6 + e.cls; if (d < bd) { bd = d; best = { e, s, dir: e.dir || (o.dx * Math.sin(car.th) - o.dz * Math.cos(car.th) >= 0 ? 1 : -1) }; } } } if (!best) return goSpot(); const e = best.e; roads.at(e, best.s, o); const dx = o.dx * best.dir, dz = o.dz * best.dir, l = roads.laneOff(e, e.lanes - 1); car.reset(o.x - dz * l, o.y, o.z + dx * l, Math.atan2(dx, -dz)); toast('가까운 도로로 옮겼어요'); }

function start(fresh, pin) {
  snd.init(); if (fresh) { X.leave(); B.leave(); Object.assign(st, { pb: false, hh: false, haz: false, wip: false, hb: false, cruise: 0, ci: 0, tt: 0, gq: null }); } if (fresh && (S.tab === 'exam' || S.tab === 'park')) { st.guide = 3; X.enter(); } else if (fresh) { if (S.tab === 'bus' && !pin) B.enter(); else pin ? placePin(pin) : goSpot(); car.engine = false; car.rpm = 0; car.gear = 'P'; car.cond = 100; car.odo = 0; st.score = 100; st.sig = 0; traffic.cars.forEach((c) => c.dead = true); time = 0; st.guide = 0; }
  K.stop(); mode = 'drive'; $('#menu').hidden = true; $('#hud').hidden = false; apply(); canvas.focus(); last = 0; if (!X.on) hold(car.x, car.z);
}
/** 승용차와 버스를 바꾼다. v가 없으면 승용차 */
function use(v) { model.group.visible = false; ({ car, cock, model } = v || sedan); traffic.all = null; }
/** 둘레 맵이 준비될 때까지 차를 세워 두고 알린다 */
function hold(x, z) { W.stream(x, z); st.wait = W.ready(260) < 1; $('#wait').hidden = !st.wait; }
function menu() { B?.quiet(); mode = 'menu'; $('#wait').hidden = true; K.down.clear(); st.horn = false; tp.thr = tp.brk = 0; tw.id = drag = null; $('#menu').hidden = false; $('#hud').hidden = true; $('#touch').hidden = true; $('#resume').hidden = X.on && !!X.x.over; X.sync(); }
$('#start').onclick = () => start(true); $('#resume').onclick = () => start(false);

// ---------- 조작
const act = {
  engine() { const m = car.start(inp.brk); toast(m || '시동을 걸었어요'); snd.tick(90, .25, .3); },
  gear(g) { const m = car.setGear(g, inp.brk); st.gq = m ? { g, t: 3 } : null; toast(m && (/멈춘/.test(m) ? `차가 멈추면 ${g}로 바뀌어요` : `브레이크를 밟으면 ${g}${g === 'N' ? '으로' : '로'} 바뀌어요`)); if (!m) snd.tick(220, .12, .05); },
  left() { st.sig = st.sig === -1 ? 0 : -1; st.turned = 0; }, right() { st.sig = st.sig === 1 ? 0 : 1; st.turned = 0; },
  light() { st.lights = !st.lights; }, haz() { st.haz = !st.haz; }, wiper() { st.wip = !st.wip; }, high() { st.hb = !st.hb; if (st.hb && !st.lights) toast('전조등을 켜야 상향등이 켜져요'); }, belt() { if (X.on) X.x.setBelt(); }, topv() { if (X.on) X.top = !X.top; }, disp() { st.disp = ((st.disp || 0) + 1) % 3; },
  pbrake() { st.pb = !st.pb; snd.tick(st.pb ? 140 : 190, .3, .07); }, cruise() { if (st.cruise) { st.cruise = 0; st.ci = 0; toast('크루즈를 껐어요'); } else if (car.gear === 'D' && car.v * 3.6 >= 30) { st.cruise = Math.round(car.v * 3.6); st.ci = inp.thr; toast(`크루즈 ${st.cruise} km/h`); } else toast('시속 30 km부터 크루즈를 쓸 수 있어요'); },
  door1() { B.act('door1'); }, door2() { B.act('door2'); }, multi() { B.act('multi'); }, annc() { B.act('annc'); },
  cam() { const v = ['cockpit', 'chase', 'hood']; S.view = v[(v.indexOf(S.view) + 1) % 3]; save(); syncMenu(); apply('view'); }, menu, atlas: openAtlas,
  mirror() { st.mir = st.mir >= 2 ? -1 : st.mir + 1; cock.mirrors.forEach((m, i) => m.frame.visible = i === st.mir); toast(st.mir < 0 ? '거울 조절 끝' : cock.mirrors[st.mir].n + ' 거울: ' + ['mi', 'mj', 'mk', 'ml'].map((k) => K.name(k)).join(' ') + '로 각도 조절'); },
};
const press = { ...Object.fromEntries('PRND'.split('').map((g) => ['g' + g, () => act.gear(g)])), gup: () => shift(1), gdn: () => shift(-1), road: () => toRoad(), hand() { if (st.pb) act.pbrake(); else if (Math.abs(car.v) < .3) act.pbrake(); else st.hh = true; } };
/** P R N D 순서로 한 칸씩 */
function shift(d) { const g = 'PRND'['PRND'.indexOf(st.gq ? st.gq.g : car.gear) + d]; if (g) act.gear(g); }
addEventListener('keydown', (e) => {
  if (K.listen(e)) return; if (mode === 'map') { if (e.metaKey || e.altKey || e.ctrlKey) return; if (e.code === 'Escape' || K.act(e.code, false) === 'atlas') { e.preventDefault(); closeAtlas(); } else atlas.key(e); return; } if (e.metaKey || e.altKey || e.ctrlKey && !K.ctrl) return; if (e.code === 'Escape') { if (mode === 'drive') menu(); else if (mode === 'menu' && !$('#resume').hidden) start(false); return; } if (mode !== 'drive') return;
  if (X.frozen || B.on && B.over) return; const id = K.act(e.code, st.mir >= 0); if (!id) return; K.down.add(e.code); e.preventDefault(); if (e.repeat) return; (press[id] || act[id])?.();
});
addEventListener('keyup', (e) => { K.down.delete(e.code); });
// Ctrl을 기어에 쓰면 Ctrl+W로 탭이 닫힐 수 있어 한 번 물어본다
addEventListener('beforeunload', (e) => { if (K.ctrl && mode === 'drive') e.preventDefault(); });
addEventListener('blur', () => { K.down.clear(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'drive') menu(); if (document.hidden) snd.a?.suspend(); else snd.a?.resume(); });
addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && !touching) { touching = true; if (S.touch === 'auto' && mode === 'drive') setTouch(true); } }, true);
document.addEventListener('contextmenu', (e) => { if (e.target.closest('#touch,#view')) e.preventDefault(); });
// 누르는 순간 바로 반응한다. 클릭(onclick)은 다른 손가락이 페달을 누르고 있으면 오지 않는다. 메뉴만 손을 뗄 때 연다
for (const b of $$('#touch button,#tools button')) {
  const d = b.dataset, go = () => { d.g ? act.gear(d.g) : act[d.a](); canvas.focus(); };
  if (d.a === 'horn') { const ids = new Set(); b.onpointerdown = (e) => { ids.add(e.pointerId); st.horn = true; }; for (const n of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(n, (e) => { ids.delete(e.pointerId); if (!ids.size) st.horn = false; }); continue; }
  b.addEventListener(d.a === 'menu' ? 'pointerup' : 'pointerdown', (e) => { if (e.button > 0) return; e.preventDefault(); b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 140); go(); });
  b.onclick = (e) => { if (e.detail === 0 && e.pointerType !== 'touch') go(); }; // 키보드로 누를 때만
}
// 화면을 끌어서 둘러보기
let drag = null; canvas.addEventListener('pointerdown', (e) => { if (drag) return; drag = [e.clientX, e.clientY, st.look, st.pitch, e.pointerId]; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', (e) => { if (drag && e.pointerId === drag[4]) { st.look = Math.max(-2.6, Math.min(2.6, drag[2] - (e.clientX - drag[0]) * .005)); st.pitch = Math.max(-.6, Math.min(.5, drag[3] + (e.clientY - drag[1]) * .003)); } }); const un = (e) => { if (drag && e.pointerId === drag[4]) drag = null; }; canvas.addEventListener('pointerup', un); canvas.addEventListener('pointercancel', un);
// 터치 핸들: 손가락 각도만큼 돈다
const tw = { id: null, a: 0, ang: 0 }; { const w = $('#wheel'), A = (e) => { const b = w.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2); };
  w.onpointerdown = (e) => { if (tw.id !== null) return; tw.id = e.pointerId; tw.a = A(e); w.setPointerCapture(e.pointerId); }; w.onpointermove = (e) => { if (e.pointerId !== tw.id) return; const a = A(e); let d = a - tw.a; d = Math.atan2(Math.sin(d), Math.cos(d)); tw.a = a; tw.ang = Math.max(-WHEEL_TURNS, Math.min(WHEEL_TURNS, tw.ang + d * 180 / Math.PI)); }; w.onpointerup = w.onpointercancel = w.onlostpointercapture = (e) => { if (e.pointerId === tw.id) tw.id = null; }; }
const tp = { thr: 0, brk: 0 }; for (const p of $$('.ped')) { const k = p.dataset.p, set = (e) => { const b = p.getBoundingClientRect(); tp[k] = S.pedal === 'button' ? 1 : Math.max(0, Math.min(1, (b.bottom - e.clientY) / b.height * 1.15 - .05)); }; let id = null; p.onpointerdown = (e) => { if (id !== null) return; id = e.pointerId; p.setPointerCapture(id); set(e); }; p.onpointermove = (e) => { if (e.pointerId === id) set(e); }; p.onpointerup = p.onpointercancel = p.onlostpointercapture = (e) => { if (e.pointerId === id) { id = null; tp[k] = 0; } }; }

/** 크루즈 컨트롤: 맞춘 속도를 지키고, 브레이크를 밟으면 풀린다 */
function cruise(dt) {
  if (!st.cruise) return; if (inp.brk > .05 || inp.hand || car.gear !== 'D' || !car.engine || car.v < 5) { st.cruise = 0; st.ci = 0; toast('크루즈를 껐어요'); return; }
  const e = st.cruise / 3.6 - car.v; st.ci = Math.max(0, Math.min(.7, (st.ci || 0) + e * dt * .12)); if (e < -1.2) inp.brk = Math.min(.25, (-e - 1.2) * .08); inp.thr = Math.max(inp.thr, Math.max(0, Math.min(.85, st.ci + e * .28)));
}
function input(dt) {
  const has = (k) => K.has(k, st.mir >= 0), mv = (a, b, q) => a + Math.max(-q, Math.min(q, b - a)), s = Math.abs(car.v);
  const kt = has('up') ? 1 : 0, kb = has('dn') ? 1 : 0; inp.kt = mv(inp.kt || 0, kt, dt * (kt ? (inp.kt < .4 ? 2.4 : .42) : 5)); inp.kb = mv(inp.kb || 0, kb, dt * (kb ? (inp.kb < .3 ? 3 : .75) : 6)); inp.thr = Math.max(inp.kt, tp.thr); inp.brk = Math.max(inp.kb, tp.brk); if (!has('hand')) st.hh = false; inp.hand = st.pb || !!st.hh; inp.eb = has('eb'); cruise(dt);
  // 아직 못 바꾸는 기어는 3초 동안 기억했다가, 멈추거나 브레이크를 밟는 순간 바꾼다
  if (st.gq) { const q = st.gq; if ((q.t -= dt) < 0) st.gq = null; else if (!car.setGear(q.g, inp.brk)) { st.gq = null; snd.tick(220, .12, .05); } }
  if (st.pb && inp.thr > .25 && s < 1 && car.gear !== 'P' && time - (st.pbT ?? -9) > 4) { st.pbT = time; toast('주차 브레이크가 걸려 있어요'); }
  const d = (has('rt') ? 1 : 0) - (has('lt') ? 1 : 0);
  if (tw.id !== null) { inp.steer = tw.ang / WHEEL_TURNS; } else {
    // 빠를수록 적게 꺾고, 손을 놓으면 구르는 동안에만 저절로 풀린다. 꺾는 속도도 한 번에 붙지 않는다
    // 처음 조작감(빠름)과 물리에 맞춘 조작감(느림)의 가운데 값
    const heavy = car.ev ? .7 : 1, l0 = 1 / (1 + Math.pow(s / 10, 1.7)), l1 = Math.min(1, (Math.atan(2.7 * 5 / Math.max(1, s * s)) + Math.min(.02, s * .001)) / .6), lim = (Math.max(.045, l0) + l1) / 2, t = d * lim, back = d === 0 || d * inp.steer < 0;
    const r0 = back ? Math.max(1.1, Math.abs(inp.steer) * 3) * (s < .5 && !d ? .25 : 1) : .35 + l0 * .95, r1 = back ? (d ? .95 : Math.min(.85, s * .11)) : .22 + l1 * .55, rate = (r0 + r1) / 2 * heavy, e = t - inp.steer, want = Math.max(-rate, Math.min(rate, e * 10)); inp.sv = mv(inp.sv || 0, want, dt * (rate * 14 + 1.2)); inp.steer = Math.max(-1, Math.min(1, inp.steer + inp.sv * dt)); tw.ang = inp.steer * WHEEL_TURNS; }
  st.horn = has('horn') || (st.horn && touching); st.lookT = has('ll') ? 1.05 : has('lr') ? -1.05 : 0;
  if (st.mir >= 0) { const m = cock.mirrors[st.mir]; m.dy = Math.max(-.5, Math.min(.5, m.dy + ((has('mj') ? 1 : 0) - (has('ml') ? 1 : 0)) * dt * .25)); m.dp = Math.max(-.3, Math.min(.3, m.dp + ((has('mi') ? 1 : 0) - (has('mk') ? 1 : 0)) * dt * .2)); }
}

function penalty(n, m) { if (!S.rules) return; st.score = Math.max(0, st.score - n); toast(`${m}  -${n}점`, true); snd.tick(160, .3, .35); }
let prevSig = null;
function rules(dt) {
  const hx = Math.sin(car.th), hz = -Math.cos(car.th), n = roads.nearest(car.x, car.z, car.y, 1.5, hx, hz); st.road = n;
  if (!n) return; const e = n.e, k = Math.abs(car.v) * 3.6; st.spdCd -= dt; if (k > e.spd + 10) { st.spdT += dt; if (st.spdT > 2.5 && st.spdCd <= 0) { penalty(5, `과속: 제한속도 ${e.spd}`); st.spdCd = 12; } } else st.spdT = 0;
  const c = n.dx * hx + n.dz * hz, dir = c >= 0 ? 1 : -1; let cur = null; for (const a of e.sig) if (a.dir === dir && Math.abs(c) > .7) { const rem = (dir > 0 ? e.len - n.s : n.s) - a.off - (car.nose || 2.2); cur = { a, rem }; }
  if (Math.abs(car.v) < .8) st.halt = time; st.next = cur && cur.rem > -2 && cur.rem < 150 ? cur : null;
  // 정지선을 넘을 때의 신호를 기억했다가, 어느 쪽으로 도는지 보고 위반을 가린다
  if (cur && prevSig && prevSig.a === cur.a && prevSig.rem > 0 && cur.rem <= 0 && car.v > .5) { const q = sigState(cur.a, time, {}); st.cross = { a: cur.a, s: q.s, l: q.l, r: q.r, th: car.th, d: car.odo, halt: time - (st.halt ?? -9) < 6 }; } prevSig = cur;
  if (st.cross) { const k = st.cross; let t = car.th - k.th; t = Math.atan2(Math.sin(t), Math.cos(t)); const go = car.odo - k.d; let bad = ''; if (t > .6) { if (k.a.rs) { if (!k.r) bad = '우회전 신호 위반'; } else if (!k.s && k.l !== 2 && !k.halt) bad = '빨간불 우회전은 멈췄다가 가야 해요'; st.cross = null; } else if (t < -.6) { if (!(k.l || k.a.perm && k.s)) bad = k.s ? '좌회전 신호가 아니에요' : '신호 위반'; st.cross = null; } else if (go > 24) { if (!k.s && (k.a.mv & 2)) bad = '신호 위반'; st.cross = null; } if (bad) penalty(10, bad); }
  if (e.dir && Math.abs(car.v) > 4 && c * Math.sign(car.v) < -.7 && Math.abs(n.lat) < e.w / 2) { st.wrong = (st.wrong || 0) + dt; if (st.wrong > 2.5) { st.wrong = -8; penalty(10, '역주행이에요'); } } else if (st.wrong > 0) st.wrong = 0;
}
function guide() {
  const t = !$('#touch').hidden, g = $('#guide'); let m = ''; if (st.guide >= 3) { g.textContent = ''; return; }
  if (!car.engine) m = t ? '전원 모양 시동 버튼을 누르세요' : `${K.name('engine')} 키로 시동을 거세요`; else if (car.gear !== 'D' && car.gear !== 'R') m = t ? '브레이크를 누른 채 D를 누르세요' : `${K.name('dn')} 브레이크를 누른 채 ${K.name('gD')} 키를 눌러 D로 바꾸세요`; else if (car.odo < 6) m = t ? '액셀을 밀어 올리면 출발해요' : `${K.name('up')} 키로 출발하세요`; else st.guide = 3; if (g.textContent !== m) g.textContent = m;
}

const eye = new THREE.Vector3(), tmp = new THREE.Vector3(), chase = { x: 0, y: 0, z: 0, th: 0, on: false };
function camera(dt) {
  if (!drag) { st.lk = (st.lk ?? 0) + (st.lookT - (st.lk ?? 0)) * Math.min(1, dt * 9); if (Math.abs(car.v) > 3) { st.look *= 1 - Math.min(1, dt * 1.5); st.pitch *= 1 - Math.min(1, dt * 1.5); } }
  // 운전자는 도는 쪽을 먼저 본다. 가속·회전하면 머리도 조금 밀린다
  const tl = S.turnlook && S.view === 'cockpit' && car.u > .5 ? -Math.sign(car.steer) * Math.min(.42, Math.max(0, Math.abs(car.steer) - .12) * .75) : 0; st.auto = (st.auto || 0) + (tl - (st.auto || 0)) * Math.min(1, dt * 2.2); const hl = Math.max(-5, Math.min(5, car.lat)), ha = Math.max(-7, Math.min(4, car.ax)), hk = Math.min(1, dt * 5); st.hx = (st.hx || 0) + (-hl * .007 - (st.hx || 0)) * hk; st.hz = (st.hz || 0) + (ha * .009 - (st.hz || 0)) * hk;
  const lk = st.look + (st.lk || 0) + st.auto;
  if (S.view === 'chase') {
    let d = car.th - chase.th; d = Math.atan2(Math.sin(d), Math.cos(d)); chase.th += chase.on ? d * Math.min(1, dt * 3.2) : d; chase.on = true; const a = chase.th - lk * 1.2, R = (car.chase?.[0] || 6.4) + Math.abs(car.v) * .035, h = (car.chase?.[1] || 2.5) - st.pitch * 5; cam.position.set(car.x - Math.sin(a) * R, car.y < -.6 ? Math.min(car.y + Math.max(h, .6), car.y + 4) : Math.max(car.y + h, .5), car.z + Math.cos(a) * R); cam.lookAt(car.x + Math.sin(a) * 2, car.y + 1.15, car.z - Math.cos(a) * 2); cam.updateMatrixWorld(); return;
  }
  chase.on = false; frame.position.set(car.x, car.y, car.z); frame.rotation.set(car.pitch, -car.th, -car.roll); frame.updateMatrixWorld();
  const E = car.eye || [-.37, 1.235, .06]; if (S.view === 'hood') eye.set(...(car.hoodEye || [0, 1.08, -1.2])); else eye.set(E[0] - Math.sin(lk) * .05 + st.hx, E[1], E[2] + st.hz);
  cock.cam.position.copy(eye); cock.cam.rotation.set(st.pitch - (car.ev ? .14 : .07), lk, 0, 'YXZ'); cock.cam.updateMatrixWorld(); cam.matrixWorld.multiplyMatrices(frame.matrixWorld, cock.cam.matrixWorld); cam.matrixWorld.decompose(cam.position, cam.quaternion, tmp);
}

/** 차가 가는 쪽 맵을 미리 부르고, 프레임마다 조금씩 만든다 */
function feed() {
  if (X?.on && mode === 'drive') return; const dr = mode === 'drive' || from === 'drive' && mode === 'map', q = W.bridge, x = dr ? car.x : q.c.x, z = dr ? car.z : q.c.z; W.stream(x, z); W.work(st.wait ? 24 : mode === 'menu' ? 8 : pf.fps < 40 ? 2 : 3.5);
  if (st.wait && dr) { const k = W.ready(260); $('#wait b').textContent = W.err > 2 ? '인터넷이 끊겼어요. 다시 받는 중' : '둘레 길을 불러오는 중'; $('#wait i').style.width = k * 100 + '%'; if (k >= 1) { st.wait = false; $('#wait').hidden = true; if (Math.abs(car.v) < .1) car.fresh = true; last = 0; } }
  else if (mode === 'drive' && W.ready(1) < 1) { st.wait = true; $('#wait').hidden = false; } // 아직 안 온 칸에 들어서면 잠깐 기다린다
}
/** 땅속에서는 햇빛을 줄이고 등불 색으로 */
let dark = 0; function under() {
  const t = mode === 'drive' && !X.on ? Math.max(0, Math.min(1, (-car.y - 2) / 3)) : 0; if (t === dark && !t) return; dark = t; const T = TIMES[S.time], n = T.night; U.uAmb.value = T.amb + (.5 - T.amb) * t; U.uDif.value = T.dif * (1 - t); U.uTint.value.copy(T.tint).lerp(TUN, t * (1 - n * .4)); U.uFog.value.copy(T.fog).lerp(TUNF, t * .8);
}
const TUN = new THREE.Color('#ffe6bd'), TUNF = new THREE.Color('#6b5f4c');

// ---------- 매 프레임
const pf = { n: 0, t: 0, fps: 60, slow: 0, good: 0 };
let acc = 0, uiT = 0, mt = 0;
function tick(now) {
  requestAnimationFrame(tick); if (mode === 'map') { last = 0; return; } const raw = last ? (now - last) / 1000 : .016; last = now; const dt = Math.min(raw, .06); r.info.reset();
  U.uTime.value += dt; if (W) feed();
  if (mode === 'drive' && !X.on && st.wait) { camera(dt); } else if (mode === 'drive' && (X.frozen || B.on && B.over)) time += dt; else if (mode === 'drive') {
    time += dt; input(dt); const n = Math.max(1, Math.ceil(dt / .0125)); let hit = 0; for (let i = 0; i < n; i++) { car.step(dt / n, inp, S.damage); hit = Math.max(hit, car.hit); }
    if (!X.on) traffic.update(dt, time, car, model); const c = X.on ? X.course.collide(car) : traffic.collide(car, W.solid(car.x, car.z)); if (c) { car.x += c.nx * c.pen; car.z += c.nz * c.pen; const s = roads.surface(car.x, car.z, car.y); if (!s.ok) { car.x -= c.nx * c.pen; car.z -= c.nz * c.pen; } const rel = car.knock(c.nx, c.nz, c.ov, c.arm); if (rel > .3) { hit = Math.max(hit, rel); if (X.on) X.x.hit(rel); else c.c.v = Math.max(0, c.c.v - rel * .5); if (!X.on) c.c.a = 0; if (S.damage && rel > 2.5) { car.cond = Math.max(0, car.cond - rel * 1.6); if (!car.cond) car.engine = false; } } }
    st.hitCd -= dt; if (hit > 2.5 && st.hitCd <= 0) { st.hitCd = 1.5; snd.tick(60, .6, .25); if (X.on) X.x.hit(hit); else if (S.rules) penalty(5, '충돌'); } if (S.damage && car.cond <= 0 && !st.dead) { st.dead = true; toast('차가 고장 났어요. 메뉴에서 새로 출발하세요', true); } if (car.cond > 0) st.dead = false;
    st.high = st.lights && !!st.hb || K.has('flash', st.mir >= 0); if (car.v > .3 || car.v < -.3) st.tt = (st.tt || 0) + dt; X.wipe(dt); if (X.on) X.update(dt); else rules(dt); if (B.on) B.update(dt, inp); const b = (time * 1.45 % 1) < .5; if ((st.sig || st.haz) && b !== st.blinkOn) snd.blink(b); st.blinkOn = b; st.blinkL = (st.sig < 0 || !!st.haz) && b; st.blinkR = (st.sig > 0 || !!st.haz) && b;
    // 자동 꺼짐: 핸들을 130도 넘게 돌렸거나 차가 실제로 55도 넘게 돈 뒤, 핸들이 돌아오면 끈다. 차로 변경이나 굽은 길에서는 안 꺼진다
    if (st.sig !== st.sg0) { st.sg0 = st.sig; st.sth = car.th; }
    if (st.sig) { if (inp.steer * st.sig > .29 || (car.th - st.sth) * st.sig > .96) st.turned = 1; if (st.turned && Math.abs(inp.steer) < .03) { st.sig = 0; st.turned = 0; } }
    camera(dt); cock.wheel.rotation.z = -inp.steer * WHEEL_TURNS * Math.PI / 180; snd.up(car, !S.sound, st.horn);
    U.uCar.value.set(car.x, car.z, Math.sin(car.th), -Math.cos(car.th)); U.uCarY.value = car.y; U.uBeam.value = st.high ? 1.9 : st.lights ? 1 : 0;
  } else if (W) { // 메뉴 배경: 광안대교를 천천히 도는 카메라
    time += dt; mt += dt; const q = W.bridge, a = mt * .035 - .35; cam.position.set(q.c.x - q.rt.x * -1 * 620 * Math.cos(a) + q.ax.x * 620 * Math.sin(a), 46, q.c.z + q.rt.z * 620 * Math.cos(a) + q.ax.z * 620 * Math.sin(a)); cam.lookAt(q.c.x, 58, q.c.z); cam.rotateY(.3); cam.updateMatrixWorld(); U.uBeam.value = 0; snd.up({ rpm: 0, thr: 0, v: 0 }, true, false);
  }
  if (W && mode === 'drive' && X.on) X.render(); else if (W) {
    W.shadowOn = S.quality !== 'low'; W.cull(cam.position.x, cam.position.z, S.quality === 'auto' && pf.far || 1); W.updateSignals(time); under(); W.updateProps(mode === 'drive' ? car.x : cam.position.x, mode === 'drive' ? car.z : cam.position.z, 330); const px = mode === 'drive' ? car.x : cam.position.x, pz = mode === 'drive' ? car.z : cam.position.z; W.updateStreet(px, pz); W.updatePeople(dt, px, pz); W.pool.visible = U.uNight.value > .2;
    model.group.visible = mode === 'drive'; if (mode === 'drive') model.update(car, st); const ck = mode === 'drive' && S.view === 'cockpit', gl = r.getContext();
    if (ck) cock.renderMirrors(r, scene, car, S.quality === 'low' || S.quality === 'auto' && pf.half ? (pf.odd = !pf.odd) ? 1 : 0 : S.quality === 'high' ? 2 : 1, model);
    model.group.visible = mode === 'drive' && S.view === 'chase'; r.clear();
    if (ck) { gl.depthRange(0, .02); r.render(cock.scene, cock.cam); gl.depthRange(.02, 1); } // 운전석을 먼저 그려 가려지는 바깥은 칠하지 않는다
    r.render(scene, cam); if (ck) gl.depthRange(0, 1);
  }
  uiT += dt; if (mode === 'drive' && uiT > .05) { uiT = 0; ui(); }
  // 성능에 맞춰 해상도 자동 조절
  if (raw > .3 || time < 3) { pf.n = pf.t = 0; } pf.n++; pf.t += raw; if (pf.t > 1) { pf.fps = pf.n / pf.t; pf.n = pf.t = 0; if (S.fps) $('#fps').textContent = `${Math.round(pf.fps)} fps · 해상도 ${Math.round(r.getPixelRatio() * 100)}% · 그리기 ${r.info.render.calls}`; if (S.quality === 'auto' && W && !document.hidden) tune(); }
}
/** 느리면 거울 → 해상도 순으로 줄인다. 해상도를 줄여도 안 빨라지면 화면 탓이 아니므로 되돌리고 먼 물체를 줄인다 */
function tune() {
  const set = (v) => { S.res = scale = v; resize(); save(); };
  pf.hold = Math.max(0, (pf.hold || 0) - 1);
  if (pf.fps < 47) {
    pf.good = 0; if (++pf.slow < 2) return; pf.slow = 0;
    if (!pf.half) { pf.half = true; return; }
    if (pf.was) { const [v, f] = pf.was; pf.was = null; if (pf.fps < f * 1.06) { set(v); pf.far = .55; pf.hold = 30; return; } }
    if (!pf.hold && scale > .6) { pf.was = [scale, pf.fps]; set(Math.max(.6, scale - .1)); }
  } else { pf.slow = 0; pf.was = null; if (pf.fps > 57 && ++pf.good > 10) { pf.good = 0; if (scale < 1) set(Math.min(1, scale + .05)); else if (pf.far) pf.far = 0; else pf.half = false; } }
}
let ln = '', rt = 0;
function ui() {
  drawGauge(gauge, { rpm: car.rpm, kmh: Math.abs(car.v) * 3.6, gear: car.gear, g: car.g, L: st.blinkL, R: st.blinkR, lights: st.lights, high: st.high, hand: inp.hand || car.gear === 'P', odo: car.odo, tt: st.tt || 0, disp: st.disp || 0, cruise: st.cruise, on: car.engine, dmg: S.damage && !car.ev, cond: car.cond, ev: car.ev }); if (S.view === 'cockpit') { cock.gt.needsUpdate = true; if ((ui.n = (ui.n || 0) + 1) % 3 === 0) cock.mt.needsUpdate = true; }
  if (X.on) { X.ui(); touchUi(); return; }
  map.draw(car.x, car.z, car.th, car.v); const e = st.road?.e; if (e) { const nm = e.name || (e.link ? '연결로' : '이름 없는 길'); if (nm !== ln) { if (++rt > 4) { ln = nm; $('#rname').textContent = nm; rt = 0; } } else rt = 0; const l = $('#limit'); l.textContent = e.spd; l.classList.toggle('over', Math.abs(car.v) * 3.6 > e.spd + 5); }
  if (S.rules) $('#score').textContent = `안전 점수 ${st.score}`; if (B.on) B.ui(); else guide(); touchUi();
}
function touchUi() {
  if (!$('#touch').hidden) { $('#wheelg').setAttribute('transform', `rotate(${inp.steer * WHEEL_TURNS})`); for (const p of $$('.ped')) p.firstChild.style.height = inp[p.dataset.p] * 100 + '%'; for (const b of $$('#tb [data-g]')) b.classList.toggle('on', b.dataset.g === car.gear); for (const [a, v] of [['belt', X.on && X.x.belt], ['haz', st.haz], ['wiper', st.wip], ['high', st.hb], ['pbrake', st.pb]]) $(`#tb3 [data-a=${a}]`).classList.toggle('on', !!v); }
}

(async () => {
  try {
    D = await loadData('map/city.bin?v=' + BUILD, (p) => $('#bar').style.width = p * 60 + '%'); unpackCity(D); roads = new Roads(D); U.uNz.value = noiseTex(); U.uSg.value = signTex(); U.uNm.value = numTex(); W = buildWorld(D, roads, scene, 'map/'); buildStreet(roads, scene, W, W.clear); car = new Car(roads); model = new CarModel(scene, S.color); cock = new Cockpit(gauge, $('#map')); traffic = new Traffic(roads, scene); map = new MiniMap(roads, $('#map'), outline(D, 'land')); sedan = { car, cock, model }; B = new BusMode({ S, st, roads, scene, W, map, gauge, snd, toast, penalty, menu, start, save, syncMenu, use, mode: () => mode, key: (id) => K.name(id) }); X = new ExamMode({ busMenu: (ul) => B.menu(ul), S, st, inp, car, cock, model, snd, r, cam, scene, roads, act, toast, menu, start, save, syncMenu, clear: () => { K.down.clear(); tw.ang = 0; tw.id = null; inp.steer = 0; }, time: () => time, key: (id) => K.name(id) });
    if (document.fonts) await Promise.race([Promise.all([document.fonts.load('78px DSEG', '8'), document.fonts.load('30px DoHyeonS', '부'), document.fonts.load('500 20px PlexKR', '부')]), new Promise((f) => setTimeout(f, 2500))]).catch(() => { });
    W.refont();
    // 첫 화면에 보이는 광안대교 둘레를 먼저 만든다
    for (const t0 = performance.now(); performance.now() - t0 < 20000;) { W.stream(W.bridge.c.x, W.bridge.c.z); W.work(30); const k = W.ready(700); $('#bar').style.width = 60 + k * 40 + '%'; if (k >= 1) break; await new Promise((f) => setTimeout(f, 4)); }
    goSpot(); mode = 'menu'; apply(); $('#bar').style.width = 0; $('#start').disabled = $('#pickmap').disabled = false; X.sync(); window.__g = { X, B, K, get car() { return car; }, S, st, inp, roads, traffic, r, pf, place, get time() { return time; }, cam, cock, W, scene, act, U, sig: (a, t) => sigState(a, t, {}) };
  } catch (e) { console.error(e); $('#err').textContent = '맵을 불러오지 못했어요. 새로고침해 주세요. ' + (e.message || ''); }
})();
requestAnimationFrame(tick);
