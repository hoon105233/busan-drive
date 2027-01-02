/* 버스 노선: 정류장 좌표를 지금 맵의 도로에서 이어 경로를 만든다.
   도로 번호를 저장하지 않으므로 지도를 다시 만들어도 노선이 살아 있다 */
export const LINE = {
  id: '77', name: '파도 77번', company: '파도교통',
  // [이름, 경도, 위도] 남천 → 해운대 방향
  stops: [
    ['남천역', 129.1082, 35.1420], ['금련산역', 129.1112, 35.1495], ['광안역', 129.1131, 35.1580], ['수영역', 129.1144, 35.1630],
    ['센텀시티역', 129.1315, 35.1690], ['벡스코', 129.1366, 35.1691], ['시립미술관', 129.1410, 35.1681], ['동백사거리', 129.1495, 35.1622],
    ['해운대역', 129.1590, 35.1636], ['중동역', 129.1680, 35.1667],
  ],
};

const angDiff = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** 좌표 둘레에서 버스를 세울 수 있는 (도로, 방향) 후보 */
function candidates(roads, x, z, R) {
  const L = [], o = {};
  for (const e of roads.around(x, z, R)) {
    if (e.cls > 3 || e.link || e.hi > .06 || e.low || e.len < 30) continue;
    let bd = 1e9, bs = 0; for (let s = 8; s < e.len - 8; s += 4) { roads.at(e, s, o); const d = Math.hypot(o.x - x, o.z - z); if (d < bd) { bd = d; bs = s; } }
    if (bd > R) continue;
    // 정류장은 교차로에서 조금 떨어뜨린다
    const s = Math.max(Math.min(24, e.len / 2), Math.min(e.len - Math.min(24, e.len / 2), bs));
    for (const dir of e.dir ? [1] : [1, -1]) L.push({ e, dir, s: dir > 0 ? s : e.len - s, off: bd + e.cls * 12 + (e.len < 60 ? 25 : 0) });
  }
  return L.sort((a, b) => a.off - b.off).slice(0, 10);
}

/** 교차로에서 나갈 수 있는 길과 드는 값 */
function* nexts(roads, e, dir) {
  const nd = dir > 0 ? e.b : e.a, o = {}; roads.at(e, dir > 0 ? e.len : 0, o); const th = Math.atan2(o.dz * dir, o.dx * dir), ex = o.x, ez = o.z;
  const a = e.sig.find((q) => q.dir === dir && q.mv);
  for (const [h, d] of roads.out[nd]) {
    if (h === e || h.cls > 4) continue; roads.at(h, d > 0 ? 0 : h.len, o); if (Math.hypot(o.x - ex, o.z - ez) > 30) continue;
    const t = angDiff(Math.atan2(o.dz * d, o.dx * d) - th); if (Math.abs(t) > 2.2) continue; // 유턴 없음
    const m = t > .6 ? 4 : t < -.6 ? 1 : 2;
    if (a) { const k = roads.turn(a, roads.legAng(h, d < 0)); if (k && !(a.mv & k)) continue; }
    yield [h, d, (m === 1 ? 45 : m === 4 ? 25 : 0) + (a ? 15 : 0)];
  }
}

/** 한 후보에서 다음 정류장 후보들까지 가장 싼 길 */
function legs(roads, from, goals, limit) {
  const key = (e, d) => e.i * 2 + (d > 0 ? 0 : 1), want = new Map(), out = new Array(goals.length);
  goals.forEach((g, i) => { const k = key(g.e, g.dir); if (k === key(from.e, from.dir) && g.s > from.s + 20) out[i] = { cost: g.s - from.s, path: [from] }; else { let w = want.get(k); if (!w) want.set(k, w = []); w.push(i); } });
  const heap = [], push = (c, n) => { let i = heap.push([c, n]) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= c) break; heap[i] = heap[p]; i = p; } heap[i] = [c, n]; };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= last[0]) break; heap[i] = heap[c]; i = c; } heap[i] = last; } return top; };
  const best = new Map(), w8 = (e) => 1 + Math.max(0, e.cls - 1) * .35;
  const grow = (node, cost) => { for (const [h, d, t] of nexts(roads, node.e, node.dir)) { const k = key(h, d), c = cost + t; if (c < (best.get(k) ?? 1e9)) { best.set(k, c); push(c, { e: h, dir: d, prev: node }); } } };
  grow({ e: from.e, dir: from.dir, prev: null }, (from.e.len - from.s) * w8(from.e));
  let left = goals.length - out.filter(Boolean).length;
  while (heap.length && left > 0) {
    const [c, n] = pop(); if (c > limit) break; const k = key(n.e, n.dir); if (c > best.get(k)) continue;
    for (const i of want.get(k) || []) if (!out[i]) { const path = []; for (let q = n; q; q = q.prev) path.unshift(q); out[i] = { cost: c + goals[i].s * w8(n.e), path }; left--; }
    grow(n, c + n.e.len * w8(n.e));
  }
  return out;
}

/** 정류장 순서대로 지나는 길. back이면 반대 방향 */
export function buildRoute(roads, toXZ, back = false) {
  const list = back ? [...LINE.stops].reverse() : LINE.stops;
  const C = list.map(([n, lon, lat]) => { const [x, z] = toXZ(lon, lat); let L = candidates(roads, x, z, 90); if (!L.length) L = candidates(roads, x, z, 250); if (!L.length) throw new Error(n + ' 정류장 둘레에 길이 없어요'); return L; });
  // 정류장마다 후보를 하나씩 골라 전체 값이 가장 작은 조합을 찾는다(반대편 차로에 걸려 빙 돌지 않게)
  let T = C[0].map((c) => ({ cost: c.off * 6, chain: [c], paths: [] }));
  for (let i = 1; i < C.length; i++) {
    const U = C[i].map(() => null), a = C[i - 1], b = C[i];
    T.forEach((t, j) => { if (!t) return; legs(roads, a[j], b, 5000).forEach((l, k) => { if (!l) return; const cost = t.cost + l.cost + b[k].off * 6; if (!U[k] || cost < U[k].cost) U[k] = { cost, chain: [...t.chain, b[k]], paths: [...t.paths, l.path] }; }); });
    if (!U.some(Boolean)) throw new Error(list[i][0] + ' 정류장까지 가는 길을 못 찾았어요'); T = U;
  }
  const best = T.filter(Boolean).sort((p, q) => p.cost - q.cost)[0];
  return shape(roads, list, best);
}

/** 길을 오른쪽 차로를 따라가는 점들로 바꾼다. pts: [x, y, z, 누적거리] */
function shape(roads, list, best) {
  const pts = [], stops = [], turns = [], o = {};
  const add = (x, y, z) => { const p = pts[pts.length - 1]; const d = p ? Math.hypot(x - p[0], z - p[2]) : 0; if (p && d < .5) return;
    // 이음매에서 뒤로 되돌아가는 점은 버린다
    const o2 = pts[pts.length - 2]; if (o2 && d < 20 && (x - p[0]) * (p[0] - o2[0]) + (z - p[2]) * (p[2] - o2[2]) < 0) return;
    pts.push([x, y, z, p ? p[3] + d : 0]); };
  const at = (e, dir, s) => { roads.at(e, dir > 0 ? s : e.len - s, o); const l = roads.laneOff(e, e.lanes - 1, dir > 0 ? s : e.len - s); return { x: o.x - o.dz * dir * l, y: o.y, z: o.z + o.dx * dir * l, dx: o.dx * dir, dz: o.dz * dir }; };
  // 구간 이어 붙이기: 같은 (도로, 방향)이 겹치면 하나로
  const seq = [];
  best.chain.forEach((st, i) => {
    if (!i) seq.push({ e: st.e, dir: st.dir, s0: st.s, marks: [[0, st.s]] });
    else { const path = best.paths[i - 1]; for (let k = 1; k < path.length; k++) seq.push({ e: path[k].e, dir: path[k].dir, s0: 0, marks: [] }); seq[seq.length - 1].marks.push([i, st.s]); }
  });
  let prev = null;
  seq.forEach((g, i) => {
    const { e, dir } = g, last = i === seq.length - 1, trim = (h) => Math.min(e.len * .4, h ? h.w / 2 + 2 : 0);
    const a = i ? trim(seq[i - 1].e) : g.s0, b = last ? g.marks[g.marks.length - 1][1] : e.len - trim(seq[i + 1].e), p = at(e, dir, a);
    if (prev) { // 교차로 안은 두 방향이 만나는 점을 지나는 곡선
      const X = prev.dx * p.dz - prev.dz * p.dx; let c = null; if (Math.abs(X) > .3) { const t = ((p.x - prev.x) * p.dz - (p.z - prev.z) * p.dx) / X; if (t > 0 && t < Math.min(80, Math.hypot(p.x - prev.x, p.z - prev.z) * 1.2)) c = [prev.x + prev.dx * t, prev.z + prev.dz * t]; }
      c ||= [(prev.x + p.x) / 2, (prev.z + p.z) / 2];
      for (let k = 1; k < 8; k++) { const t = k / 8, q = 1 - t; add(q * q * prev.x + 2 * q * t * c[0] + t * t * p.x, prev.y + (p.y - prev.y) * t, q * q * prev.z + 2 * q * t * c[1] + t * t * p.z); }
      const turn = Math.atan2(prev.dx * p.dz - prev.dz * p.dx, prev.dx * p.dx + prev.dz * p.dz); if (Math.abs(turn) > .6) turns.push({ d: pts[pts.length - 1][3] - 8, t: turn > 0 ? 1 : -1, name: e.name });
    }
    const marks = [...g.marks]; let s = a;
    for (;;) {
      while (marks.length && marks[0][1] <= s + 4) { const [k, ms] = marks.shift(), q = at(e, dir, ms); roads.at(e, dir > 0 ? ms : e.len - ms, o); const w = e.w / 2; stops[k] = { name: list[k][0], x: q.x, y: q.y, z: q.z, dx: q.dx, dz: q.dz, cx: o.x - o.dz * dir * w, cz: o.z + o.dx * dir * w, th: Math.atan2(q.dx, -q.dz), d: pts.length ? pts[pts.length - 1][3] + Math.hypot(q.x - pts[pts.length - 1][0], q.z - pts[pts.length - 1][2]) : 0, e }; }
      if (s > b) break; const q = at(e, dir, s); add(q.x, q.y, q.z); s += 4;
    }
    prev = at(e, dir, Math.max(a, b));
  });
  return { pts, stops, turns, len: pts[pts.length - 1][3] };
}
