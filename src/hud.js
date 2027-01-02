export function drawGauge(c, s) {
  const g = c.getContext('2d'), W = 768, H = 288; g.clearRect(0, 0, W, H);
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0b1130'); bg.addColorStop(1, '#141c48'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const dial = (x, y, r, max, step, big, v, unit, red) => {
    const a0 = Math.PI * .78, a1 = Math.PI * 2.22, A = (q) => a0 + (a1 - a0) * q / max; g.lineCap = 'butt';
    g.lineWidth = 5; g.strokeStyle = '#2f3c78'; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke();
    if (red) { g.strokeStyle = '#e03a26'; g.beginPath(); g.arc(x, y, r, A(red), a1); g.stroke(); }
    if (s.on) { g.strokeStyle = '#ff7a1a'; g.beginPath(); g.arc(x, y, r, a0, A(Math.min(v, max))); g.stroke(); }
    g.fillStyle = '#dfe6ff'; g.strokeStyle = '#dfe6ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '500 21px PlexKR';
    for (let q = 0; q <= max + 1e-6; q += step) { const b = Math.abs(q / big - Math.round(q / big)) < 1e-6, a = A(q), k = b ? 15 : 8; g.lineWidth = b ? 3 : 1.5; g.beginPath(); g.moveTo(x + Math.cos(a) * (r - 5), y + Math.sin(a) * (r - 5)); g.lineTo(x + Math.cos(a) * (r - 5 - k), y + Math.sin(a) * (r - 5 - k)); g.stroke(); if (b) g.fillText(Math.round(q), x + Math.cos(a) * (r - 37), y + Math.sin(a) * (r - 37)); }
    g.fillStyle = '#8f9cd4'; g.font = '500 16px PlexKR'; g.fillText(unit, x, y + 48);
    const a = A(Math.min(Math.max(v, 0), max)); g.strokeStyle = '#ff7a1a'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - Math.cos(a) * 14, y - Math.sin(a) * 14); g.lineTo(x + Math.cos(a) * (r - 24), y + Math.sin(a) * (r - 24)); g.stroke(); g.fillStyle = '#28356f'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill();
  };
  if (s.ev) dial(138, 156, 122, 4, .5, 1, s.rpm / 1000, '모터 x1000', 0); else dial(138, 156, 122, 8, .5, 1, s.rpm / 1000, 'x1000 rpm', 6.3); dial(630, 156, 122, 200, 10, 40, s.kmh, 'km/h');
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '64px DSEG'; g.fillStyle = '#1b2554'; g.fillText('888', 384, 134); g.textAlign = 'right'; g.fillStyle = s.on ? '#ffc46b' : '#46528c'; g.fillText(String(Math.round(s.kmh)), 384 + g.measureText('888').width / 2, 134);
  g.textAlign = 'center'; 'PRND'.split('').forEach((k, i) => { const x = 318 + i * 44, on = k === s.gear; if (on) { g.fillStyle = '#ff7a1a'; g.fillRect(x - 18, 148, 36, 38); } g.font = '30px DoHyeonS'; g.fillStyle = on ? '#160a02' : '#7f8cc6'; g.fillText(k === 'D' && on && !s.ev ? 'D' + (s.g + 1) : k, x, 177); });
  const tri = (x, d, on) => { g.fillStyle = on ? '#3dff9a' : '#222d60'; g.beginPath(); g.moveTo(x + d * 24, 42); g.lineTo(x, 24); g.lineTo(x, 60); g.fill(); }; tri(296, -1, s.L); tri(472, 1, s.R);
  g.font = '500 17px PlexKR'; const t = (x, w, on, c) => { g.fillStyle = on ? c : '#2b3770'; g.fillText(w, x, 48); }; t(352, s.high ? '상향등' : '전조등', s.lights, s.high ? '#4f8dff' : '#7fd0ff'); t(422, '사이드', s.hand, '#ff5a45');
  g.fillStyle = '#8f9cd4'; g.font = '500 17px PlexKR'; if (s.cruise) g.fillStyle = '#ffb45c'; const mm = Math.floor((s.tt || 0) / 60), av = s.tt > 1 ? s.odo / s.tt * 3.6 : 0; g.fillText((s.cruise ? `크루즈 ${s.cruise} km/h` : s.disp === 1 ? `주행 ${mm}분 ${Math.floor((s.tt || 0) % 60)}초` : s.disp === 2 ? `평균 ${av.toFixed(0)} km/h` : (s.odo / 1000).toFixed(1) + ' km') + (s.dmg ? '   차 상태 ' + Math.ceil(s.cond) + '%' : ''), 384, 214);
}
export class MiniMap {
  /** 차 둘레 1.2 km만 그려 두고, 가장자리에 가까워지면 다시 그린다 */
  constructor(roads, c, land) { this.c = c; this.r = roads; this.land = land; this.k = .35; this.R = 1250; this.x = this.z = 1e9; const m = this.m = document.createElement('canvas'); m.width = m.height = this.R * 2 * this.k; }
  paint(x, z) {
    this.x = x; this.z = z; const g = this.m.getContext('2d'), k = this.k, R = this.R, p = this.r.p; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0a0f2a'; g.fillRect(0, 0, this.m.width, this.m.height); g.setTransform(k, 0, 0, k, (R - x) * k, (R - z) * k); g.fillStyle = '#17204d'; g.fill(this.land, 'evenodd');
    g.lineCap = g.lineJoin = 'round'; const P = [new Path2D(), new Path2D(), new Path2D(), new Path2D()]; for (const e of this.r.around(x, z, R)) { const t = P[e.low ? 3 : e.cls >= 3 ? 0 : e.cls ? 1 : 2]; for (let j = 0; j < e.n; j++) { const q = (e.o + j) * 3; t[j ? 'lineTo' : 'moveTo'](p[q], p[q + 2]); } }
    const route = this.route; for (const t of [3, 0, 1, 2]) { g.strokeStyle = ['#46528f', '#c3cdf5', '#ffb45c', '#8a6a3c'][t]; g.lineWidth = [1.6, 4, 4.4, 4][t] / k; g.stroke(P[t]); }
    if (route) { g.strokeStyle = '#ff7a1a'; g.lineWidth = 7 / k; g.stroke(route); }
  }
  draw(x, z, th, v) { if (Math.hypot(x - this.x, z - this.z) > 380) this.paint(x, z); const g = this.c.getContext('2d'), S = 340, z0 = Math.max(1.1, 2.3 - Math.abs(v) * .045); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0a0f2a'; g.fillRect(0, 0, S, S); g.translate(S / 2, S * .62); g.rotate(-th); g.scale(z0, z0); g.drawImage(this.m, -(x - this.x + this.R) * this.k, -(z - this.z + this.R) * this.k); g.setTransform(1, 0, 0, 1, S / 2, S * .62); g.fillStyle = '#ff7a1a'; g.strokeStyle = '#0a0f2a'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -17); g.lineTo(12, 13); g.lineTo(0, 6); g.lineTo(-12, 13); g.closePath(); g.stroke(); g.fill(); }
}
export class Sound {
  init() {
    if (this.a) { this.a.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = this.a = new A(); this.m = a.createGain(); this.m.gain.value = .5; this.m.connect(a.destination);
    const f = this.f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 300; this.eg = a.createGain(); this.eg.gain.value = 0; f.connect(this.eg).connect(this.m); this.o = [['sawtooth', 1, .3], ['square', .5, .28], ['sine', 2, .18]].map(([t, k, v]) => { const o = a.createOscillator(), g = a.createGain(); o.type = t; g.gain.value = v; o.connect(g).connect(f); o.start(); return [o, k]; });
    const b = a.createBuffer(1, a.sampleRate, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = a.createBufferSource(); n.buffer = b; n.loop = true; const nf = this.nf = a.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 500; this.ng = a.createGain(); this.ng.gain.value = 0; n.connect(nf).connect(this.ng).connect(this.m); n.start();
    this.hg = a.createGain(); this.hg.gain.value = 0; this.hg.connect(this.m); for (const q of [415, 523]) { const o = a.createOscillator(); o.type = 'square'; o.frequency.value = q; o.connect(this.hg); o.start(); }
  }
  up(car, mute, horn) { if (!this.a) return; const t = this.a.currentTime, r = car.rpm; this.m.gain.setTargetAtTime(mute ? 0 : .5, t, .05); for (const [o, k] of this.o) o.frequency.setTargetAtTime(Math.max(12, r / 30 * k), t, .03); this.f.frequency.setTargetAtTime(150 + r * .11 + (car.te || 0) * 620, t, .05); const sf = car.sh < 1 ? .55 : 1; this.eg.gain.setTargetAtTime(r > 200 ? (.055 + (car.te || 0) * .15 + r * 4e-6) * sf * (car.ev ? 0 : 1) : 0, t, .05); const jolt = Math.min(1, Math.abs(car.vy || 0) * 3); const s = Math.abs(car.v); this.ng.gain.setTargetAtTime(Math.min(.16, s * .0045) + jolt * Math.min(.2, s * .05) + Math.min(.25, (car.slip || 0) * .6), t, .08); this.nf.frequency.setTargetAtTime(car.slip > .1 ? 1300 : 350 + s * 14, t, .08); this.hg.gain.setTargetAtTime(horn ? .11 : 0, t, .01); }
  /** 방향지시등: 켜질 때 '똑', 꺼질 때 '딱' */
  blink(on) { this.tick(on ? 1250 : 900, .5, .045); this.tick(on ? 2600 : 1900, .22, .02); }
  tick(f, v = .1, d = .03) { if (!this.a) return; const o = this.a.createOscillator(), g = this.a.createGain(), t = this.a.currentTime; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(this.m); o.start(t); o.stop(t + d); }
}
