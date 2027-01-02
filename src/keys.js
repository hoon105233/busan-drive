/* 키 배치: 동작마다 기본 키와 보조 키. 사용자가 바꾼 것만 S.keys에 남긴다 */
export const ACTS = [
  ['운전', [['up', '가속', 'ArrowUp', 'KeyW'], ['dn', '브레이크', 'ArrowDown', 'KeyS'], ['lt', '핸들 왼쪽', 'ArrowLeft', 'KeyA'], ['rt', '핸들 오른쪽', 'ArrowRight', 'KeyD'], ['engine', '시동', 'KeyE'], ['gup', '기어 업', 'ShiftLeft', 'ShiftRight'], ['gdn', '기어 다운', 'KeyQ'], ['gP', '기어 P', 'Digit1'], ['gR', '기어 R', 'Digit2'], ['gN', '기어 N', 'Digit3'], ['gD', '기어 D', 'Digit4'], ['hand', '주차 브레이크', 'Space'], ['eb', '엔진 브레이크', 'KeyB'], ['cruise', '크루즈 컨트롤', 'KeyT'], ['belt', '안전띠 (시험)', 'KeyV']]],
  ['등화와 소리', [['left', '왼쪽 방향지시등', 'BracketLeft'], ['right', '오른쪽 방향지시등', 'BracketRight'], ['haz', '비상등', 'KeyF'], ['light', '전조등', 'KeyL'], ['high', '상향등', 'KeyK'], ['flash', '하이빔 (누르는 동안)', 'KeyJ'], ['horn', '경적', 'KeyH'], ['wiper', '와이퍼', 'KeyP']]],
  ['화면', [['cam', '시점 바꾸기', 'KeyC'], ['ll', '왼쪽 보기', 'KeyZ'], ['lr', '오른쪽 보기', 'KeyX'], ['disp', '계기판 정보', 'KeyI'], ['topv', '위에서 보기 (시험·주차)', 'KeyY'], ['road', '도로로 돌아가기', 'KeyR'], ['mirror', '거울 고르기', 'KeyG'], ['atlas', '전체 지도', 'KeyM']]],
  ['버스', [['door1', '앞문', 'Comma'], ['door2', '뒷문', 'Period'], ['multi', '다인승 요금', 'Enter'], ['annc', '안내방송', 'KeyN']]],
  ['거울을 고른 동안', [['mi', '거울 위로', 'KeyI'], ['mk', '거울 아래로', 'KeyK'], ['mj', '거울 왼쪽', 'KeyJ'], ['ml', '거울 오른쪽', 'KeyL']]],
];
const ALL = ACTS.flatMap(([, l]) => l), MIR = new Set(['mi', 'mk', 'mj', 'ml']);
const NM = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Space: 'Space', ShiftLeft: 'Shift', ShiftRight: '오른쪽 Shift', ControlLeft: 'Ctrl', ControlRight: '오른쪽 Ctrl', BracketLeft: '[', BracketRight: ']', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`', Enter: 'Enter', Tab: 'Tab', CapsLock: 'Caps', Backspace: 'Backspace' };
export const codeName = (c) => !c ? '없음' : NM[c] || c.replace(/^(Key|Digit)/, '').replace(/^Numpad/, '숫자판 ');
const BAN = new Set(['Escape', 'MetaLeft', 'MetaRight', 'OSLeft', 'OSRight', 'AltLeft', 'AltRight', 'ContextMenu', 'F5', 'F11', 'F12']);

export class Keys {
  constructor(S, save, box) { this.S = S; this.save = save; this.box = box; this.down = new Set(); this.wait = null; this.bad = ''; if (!S.keys || typeof S.keys !== 'object') S.keys = {}; this.index(); this.draw(); }
  of(id) { const d = ALL.find((a) => a[0] === id); return this.S.keys[id] || [d[2] || null, d[3] || null]; }
  index() { this.map = new Map(); this.mmap = new Map(); for (const [id] of ALL) for (const c of this.of(id)) if (c) (MIR.has(id) ? this.mmap : this.map).set(c, id); this.ctrl = [...this.map.keys()].some((c) => c.startsWith('Control')); }
  /** 거울을 고른 동안에는 거울 키가 먼저다 */
  act(c, mir) { return mir && this.mmap.get(c) || this.map.get(c); }
  has(id, mir) { for (const c of this.down) if (this.act(c, mir) === id) return true; return false; }
  name(id) { const [a, b] = this.of(id); return codeName(a || b); }
  set(id, i, c) {
    this.bad = ''; if (BAN.has(c)) { this.bad = '이 키는 브라우저나 메뉴가 쓰고 있어서 고를 수 없어요.'; return; }
    if (c) for (const [o, n] of ALL) { if (MIR.has(o) !== MIR.has(id)) continue; const q = [...this.of(o)]; let ch = false; q.forEach((x, j) => { if (x === c && !(o === id && j === i)) { q[j] = null; ch = true; if (o !== id) this.bad = `‘${n}’에 있던 ${codeName(c)} 키를 옮겼어요.`; } }); if (ch) this.S.keys[o] = q; }
    const q = [...this.of(id)]; q[i] = c; this.S.keys[id] = q; if (c?.startsWith('Control')) this.bad += ' Ctrl을 누른 채 W를 누르면 브라우저가 탭을 닫으려고 해요. 가속은 ↑ 키로 하는 게 안전해요.'; this.index(); this.save();
  }
  /** 새 키를 기다리는 중이면 키 입력을 가져간다 */
  listen(e) { if (!this.wait) return false; e.preventDefault(); if (e.repeat) return true; const [id, i] = this.wait; this.wait = null; if (e.code !== 'Escape') this.set(id, i, e.code === 'Backspace' || e.code === 'Delete' ? null : e.code); this.draw([id, i]); return true; }
  stop() { if (this.wait) { this.wait = null; this.draw(); } }
  draw(focus) {
    const B = this.box, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }; B.replaceChildren(); B.append(el('p', 'kh', '칸을 누르고 쓰고 싶은 키를 누르세요. Backspace는 비우기, Esc는 취소예요.'));
    const msg = el('p', 'km', this.bad); msg.setAttribute('role', 'status'); msg.hidden = !this.bad;
    for (const [g, l] of ACTS) { const t = el('div', 'kt'); t.append(el('b', '', g), el('i', '', '기본'), el('i', '', '보조')); for (const [id, n] of l) { t.append(el('span', '', n)); this.of(id).slice(0, 2).forEach((c, i) => { const w = this.wait && this.wait[0] === id && this.wait[1] === i, b = el('button', w ? 'w' : c ? '' : 'no', w ? '키 누르기' : c ? codeName(c) : '없음'); b.setAttribute('aria-label', `${n} ${i ? '보조' : '기본'} 키: ${codeName(c)}`); b.onclick = () => { this.bad = ''; this.wait = [id, i]; this.draw([id, i]); }; if (focus && focus[0] === id && focus[1] === i) this.fb = b; t.append(b); }); } B.append(t); }
    const f = el('button', 'kr', '처음 키 배치로 되돌리기'); f.onclick = () => { this.S.keys = {}; this.wait = null; this.bad = '처음 키 배치로 되돌렸어요.'; this.index(); this.save(); this.draw(); }; B.append(f); if (this.fb) { this.fb.focus({ preventScroll: true }); const r = this.fb; this.fb = null; if (this.bad) { msg.style.gridColumn = '1/-1'; let q = r; while (q.previousElementSibling && q.tagName !== 'SPAN') q = q.previousElementSibling; q.before(msg); } } else B.children[0].after(msg);
  }
}
