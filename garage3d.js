/* PARKORA — 3D model (pure CSS 3D, no libraries). window.Parkora3D.mount(container) → cleanup() */
(function () {
const CSS = `
.p3{display:grid;grid-template-columns:minmax(0,1fr) 390px;height:calc(100vh - var(--hh,118px));min-height:560px}
.s3{position:relative;overflow:hidden;contain:layout paint style;perspective:1700px;perspective-origin:50% 35%;touch-action:none;cursor:grab;
  background:radial-gradient(120% 90% at 50% 20%,light-dark(#f8fbfa,#14382f) 0%,light-dark(#dde7e4,#0b211e) 75%)}
.s3.drag{cursor:grabbing}
.w3{position:absolute;left:50%;top:56%;width:0;height:0;transform-style:preserve-3d;will-change:transform}
.w3.anim{transition:transform .9s cubic-bezier(.3,.7,.2,1)}
.s3.drag .w3{transition:none}
.bx,.g,.pl,.bb,.part{position:absolute;left:0;top:0;transform-style:preserve-3d}
.part{transition:transform 1.1s cubic-bezier(.2,.85,.25,1)}
.part.out{visibility:hidden}
.fc{position:absolute;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--c,#ccc);overflow:hidden}
.fc::after{content:"";position:absolute;inset:0;background:#000;opacity:var(--sh,0);pointer-events:none}
.f-front{--sh:.07}.f-right,.f-left{--sh:.18}.f-back{--sh:.26}.f-bottom{--sh:.45}
.mat .fc{background-color:var(--matc)}
.wood{--matc:#c99d69}
.pla{--matc:#f1d5c3}
.floor .f-top{background:light-dark(#9aa1a6,#7f878d) !important;background-image:none !important}
.wood .floor .f-top{background:#b98d5c !important}
.pla .floor .f-top{background:#efd0bd !important}
.chan{position:absolute;inset:7px 12px;display:flex;gap:12px}
.chan i{flex:1;border-radius:2px;background:repeating-linear-gradient(172deg,#c0392b 0 2px,transparent 2px 6px,#f1c40f 6px 8px,transparent 8px 12px,#2f80ed 12px 14px,transparent 14px 18px),#3a3330;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.frame{border:3px solid rgba(140,95,70,.45);border-radius:2px}
.frame i,.hole{position:absolute;background:#2a2320;border-radius:1px}
.ring{border-radius:50%;border:4px solid rgba(140,95,70,.5)}
.well{background:#2a2320}
.lane{background:rgba(140,95,70,.55)}
.letters{font:800 36px/42px Archivo,sans-serif;letter-spacing:3px;text-align:center;color:var(--matc);text-shadow:1px 1px 0 #c9a18b,2px 2px 0 #bf957e,3px 3px 0 #b48a73,4px 4px 6px rgba(0,0,0,.25)}
.wood .letters{text-shadow:1px 1px 0 #a87d4f,2px 2px 0 #9c7146,3px 3px 0 #8f653d,4px 4px 6px rgba(0,0,0,.25)}
.ramptop{background:var(--matc);filter:brightness(.96)}
.rampside{background:var(--matc);filter:brightness(.8)}
.qr{position:absolute;inset:6px;background:#fff;display:grid;grid-template-columns:repeat(9,1fr);padding:4px;gap:0}
.team{position:absolute;inset:5px 10px;display:grid;grid-template-columns:1fr 1fr;gap:0 18px;direction:rtl;align-content:space-evenly;border:2px solid rgba(140,95,70,.45);border-radius:3px;padding:2px 8px}
.team span{display:flex;align-items:center;gap:5px;font:700 10.5px/1.25 system-ui,"Segoe UI",Tahoma,sans-serif;color:#6e4a38;white-space:nowrap}
.team i{font-style:normal;display:inline-grid;place-items:center;width:11px;height:11px;border-radius:50%;background:#12b9a8;color:#fff;font-size:7px;flex:none}
.team b{font-weight:700}.team em{font:600 8.5px/1 "IBM Plex Sans",sans-serif;color:#8a6a58;margin-inline-start:auto;direction:ltr}
.qr b{background:#111}.qr s{background:none}
.pl>div{position:absolute}
.bay{font:800 22px/1 Archivo,sans-serif;color:rgba(120,80,58,.8);display:flex;align-items:flex-start;justify-content:center;padding-top:42px;border-left:2px solid rgba(140,95,70,.55);border-right:2px solid rgba(140,95,70,.55)}
.bay.res{background:rgba(18,185,168,.22)}
.stripes{background:repeating-linear-gradient(90deg,#d7263d 0 12px,#fff 12px 24px) !important}
.lcdface{background:#1f4fbf;display:flex;flex-direction:column;justify-content:center;padding:0 3px;box-shadow:inset 0 0 0 2px #133a8f}
.lcdface span{font:700 8px/1.3 "IBM Plex Mono",monospace;color:#e8f0ff;white-space:pre;letter-spacing:.2px}
.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:2px;padding:3px;background:#111}
.keys span{background:#e9e9e9;font:700 8px/10px "IBM Plex Sans";color:#222;text-align:center;border-radius:1px}
.keys span.k{background:#12b9a8}
.pcb-blue{--c:#1d5fa8}.pcb-red{--c:#b8262f}.pcb-dark{--c:#14324a}
.eye{position:absolute;width:var(--e,10px);height:var(--e,10px);border-radius:50%;background:#9aa3a9;box-shadow:inset 0 0 0 3px #d9dee1;top:5px}
.led .fc{background:#4b1010}
.led.on .fc{background:#ff2a2a}.led.on .f-top{background:#ff8080}
.lamp .fc{background:#7a6a33}
.lights .lamp .fc{background:#fff6c2}
.pool{background:radial-gradient(closest-side,rgba(255,226,120,.55),rgba(255,226,120,0));opacity:0;transition:opacity .6s}
.lights .pool{opacity:1}
.beam{background:linear-gradient(180deg,rgba(19,168,168,.55),rgba(19,168,168,0));opacity:0;transition:opacity .3s}
.beam.on{opacity:1}
.irbeam{background:linear-gradient(270deg,rgba(255,60,60,.55),rgba(255,60,60,0));opacity:0;transition:opacity .3s}
.irbeam.on{opacity:1}
.win{position:absolute;inset:2px 3px;background:linear-gradient(160deg,#bfe0f5,#4f7fa3);border-radius:2px}
.hl-part .fc{outline:2px solid #12b9a8;outline-offset:-2px}
.lbl{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font:600 15px/1 "IBM Plex Sans",sans-serif;background:light-dark(#0d2c27,#e6f2ef);color:light-dark(#fff,#0d2c27);padding:7px 10px;border-radius:6px;pointer-events:none}
.lbl::after{content:"";position:absolute;left:50%;bottom:-4px;width:8px;height:8px;margin-left:-4px;background:inherit;transform:rotate(45deg)}
.nolabels .lb,.quiet .lb{display:none}
.smoke{display:none}.gas .smoke{display:block}
.puff{position:absolute;width:40px;height:40px;margin:-20px;border-radius:50%;background:radial-gradient(rgba(120,120,120,.75),rgba(120,120,120,0) 70%);opacity:0}
.gas .puff{animation:puff 2.4s ease-out infinite}
@keyframes puff{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:.9}100%{opacity:0;transform:translateY(-120px) scale(2.6)}}
.ov{position:absolute;inset:0;pointer-events:none;transition:opacity .6s}
.night{background:rgba(8,16,32,.38);opacity:0}
.s3.dark .night{opacity:1}
.alarm{background:radial-gradient(closest-side,rgba(215,38,61,0),rgba(215,38,61,.45));opacity:0}
.s3.alarmon .alarm{animation:alarm 1s steps(2) infinite}
@keyframes alarm{0%{opacity:1}50%{opacity:.15}}
.buz.on .fc{box-shadow:0 0 0 3px rgba(215,38,61,.8)}
.t3{position:absolute;left:10px;top:10px;display:flex;gap:6px;flex-wrap:wrap;z-index:3}
.cap3{position:absolute;left:12px;right:12px;bottom:12px;display:flex;justify-content:center;pointer-events:none;z-index:3}
.cap3 span{background:color-mix(in srgb,var(--panel,#fff) 94%,transparent);border:1px solid var(--line,#ddd);border-radius:10px;padding:10px 14px;font-size:15px;max-width:720px;text-align:center}
.seg{display:flex;border:1px solid var(--line,#ddd);border-radius:10px;overflow:hidden;margin:14px 0 4px}
.seg button{flex:1;min-height:44px;border:0;background:none;font-weight:600;cursor:pointer;color:var(--mute)}
.seg button[aria-pressed=true]{background:var(--acc,#12b9a8);color:#062a25}
.chk{display:flex;align-items:center;gap:8px;min-height:40px;font-size:14px;cursor:pointer}
.chk input{width:18px;height:18px;accent-color:#12b9a8}
.scn{display:grid;gap:8px;margin-top:12px}
.scn button{text-align:left;min-height:52px;padding:8px 14px;border:1px solid var(--line,#ddd);border-radius:10px;background:var(--panel,#fff);cursor:pointer}
.scn button b{display:block;font-size:15px}.scn button small{color:var(--mute);font-size:13px}
.scn button[aria-pressed=true]{border-color:#12b9a8;box-shadow:0 0 0 3px color-mix(in srgb,#12b9a8 35%,transparent)}
.log{margin:12px 0 0;padding:0;list-style:none;font-size:14px}
.log li{padding:6px 0;border-top:1px solid var(--line,#ddd)}
.log li:first-child{font-weight:600}
@media(max-width:900px){.p3{grid-template-columns:minmax(0,1fr);height:auto}.s3{height:68vh;min-height:440px}.p3 aside{border-left:0;border-top:1px solid var(--line)}}
@media(prefers-reduced-motion:reduce){.part{transition:none}.gas .puff,.s3.alarmon .alarm{animation:none}}
`;

/* Layout follows the printed 280 × 280 mm board (1 mm ≈ 2.29 px): back = −z, front = +z, entry ramp left, exit ramp right. */
const G = 30;                                  // deck height (hollow base with wire channel)
const BAYS = [-152, -72, 8, 88], BAY_Z = -138, LANE_Z = 20;
const ENTRY_GX = -202, EXIT_GX = 266, GATE_Z = -38;    // servo housings, arms swing across the lane
const US_IN_X = -269, US_OUT_X = 192;                  // HC-SR04 housings, looking across the lane

function el(tag, cls, parent, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function box(parent, o) {
  const b = el('div', 'bx ' + (o.cls || ''), parent);
  b.style.transform = 'translate3d(' + (o.x || 0) + 'px,' + (-((o.y || 0) + o.h / 2)) + 'px,' + (o.z || 0) + 'px)' + (o.ry ? ' rotateY(' + o.ry + 'deg)' : '');
  if (o.c) b.style.setProperty('--c', o.c);
  const F = [['front', o.w, o.h, 'translateZ(' + o.d / 2 + 'px)'], ['back', o.w, o.h, 'rotateY(180deg) translateZ(' + o.d / 2 + 'px)'],
    ['right', o.d, o.h, 'rotateY(90deg) translateZ(' + o.w / 2 + 'px)'], ['left', o.d, o.h, 'rotateY(-90deg) translateZ(' + o.w / 2 + 'px)'],
    ['top', o.w, o.d, 'rotateX(90deg) translateZ(' + o.h / 2 + 'px)'], ['bottom', o.w, o.d, 'rotateX(-90deg) translateZ(' + o.h / 2 + 'px)']];
  F.forEach(([n, w, h, t]) => {
    if ((o.skip || ['bottom']).indexOf(n) >= 0) return;
    const f = el('div', 'fc f-' + n, b);
    f.style.cssText += 'width:' + w + 'px;height:' + h + 'px;left:' + (-w / 2) + 'px;top:' + (-h / 2) + 'px;transform:' + t;
    if (o.faces && o.faces[n]) f.innerHTML = o.faces[n];
    if (o.fcls && o.fcls[n]) f.className += ' ' + o.fcls[n];
  });
  return b;
}
function plane(parent, o) {                    // flat on the floor, readable from the front
  const p = el('div', 'pl', parent);
  p.style.transform = 'translate3d(' + o.x + 'px,' + (-(o.y || G) - .5) + 'px,' + o.z + 'px) rotateX(90deg)' + (o.rz ? ' rotateZ(' + o.rz + 'deg)' : '');
  const d = el('div', o.cls || '', p, o.html || null);
  d.style.cssText += 'width:' + o.w + 'px;height:' + o.d + 'px;left:' + (-o.w / 2) + 'px;top:' + (-o.d / 2) + 'px';
  return d;
}
function vplane(parent, o) {                   // vertical, facing +z, rotated by ry
  const p = el('div', 'pl', parent);
  p.style.transform = 'translate3d(' + o.x + 'px,' + (-o.y) + 'px,' + o.z + 'px) rotateY(' + (o.ry || 0) + 'deg)';
  const d = el('div', o.cls || '', p);
  d.style.cssText += 'width:' + o.w + 'px;height:' + o.h + 'px;left:' + (-o.w / 2) + 'px;top:' + (-o.h / 2) + 'px';
  return d;
}
function grp(parent, t, cls) { const g = el('div', 'g ' + (cls || ''), parent); if (t) g.style.transform = t; return g; }
let BBS = [];
function billboard(parent, cls, x, y, z) { const b = el('div', 'bb ' + cls, parent); BBS.push({ el: b, x, y: -y, z }); return b; }
function label(parent, text, x, y, z) { const b = billboard(parent, 'lb', x, y, z); el('span', 'lbl', b, null).textContent = text; return b; }

const STEPS = [
  { k: 'base', t: 'Base plate', d: '280 × 280 mm, 3D-printed in PLA. The base is hollow: every cable runs in the channel under the deck, visible through the front windows.' },
  { k: 'lines', t: 'Bays P1–P4 and the lane', d: 'Four numbered bays along the back. The lane runs left to right in front of them with a dashed centre line.' },
  { k: 'walls', t: 'Rim, ramps and décor', d: 'Low rim on the back and sides, a ramp on each side (entry left, exit right), the PARKORA letters, the robot sign and the trees.' },
  { k: 'gates', t: 'Barrier gates', d: 'An SG90 sits in each housing at the back edge of the lane; its striped arm swings across the lane. Entry servo GPIO13, exit servo GPIO14, 5 V.' },
  { k: 'us', t: 'HC-SR04 at the entry', d: 'In the left housing, looking across the lane, so it sees the car waiting at the entry barrier. TRIG GPIO23, ECHO GPIO35 through the 1k/2k divider.' },
  { k: 'slotir', t: 'Slot sensors + LEDs', d: 'At the back of each bay: a slot for the IR sensor and a ring for its LED (GPIO36, 39, 32, 33). The LED follows the sensor, so it lights when the bay is taken.' },
  { k: 'exitir', t: 'HC-SR04 at the exit', d: 'In the right housing, looking across the lane before the exit barrier. TRIG GPIO12, ECHO GPIO27 through a 1k/2k divider. A car closer than 8 cm opens the exit gate.' },
  { k: 'console', t: 'Driver console', d: 'Front deck, left: LCD 16×2 on I2C (SDA 21, SCL 22) above the 4×4 keypad on an angled panel. Their cables drop through the holes in the pad behind it.' },
  { k: 'pir', t: 'PIR + garage light', d: 'PIR in its frame on the front deck (GPIO26). Motion switches the garage light (GPIO15, the lamps by the ramps) on; off after 30 s.' },
  { k: 'mq2', t: 'MQ-2 + buzzer', d: 'MQ-2 in its frame on the front deck (GPIO34 via divider), buzzer in the round socket beside it (GPIO25).' },
  { k: 'elec', t: 'ESP32', d: 'The ESP32 DevKitC sits in the open pocket on the front deck; 5 V from the 2 A supply comes in through the wire channel.' },
  { k: 'final', t: 'Finished model', d: 'QR sign and team plaque go on last. Two cars parked in P1 and P3. Switch to Live demo to see it work.' }
];
const LIFT = { base: 0, lines: 8, walls: 70, gates: 150, us: 120, slotir: 170, exitir: 150, console: 190, pir: 230, mq2: 200, elec: 140, final: 60 };

const SCEN = [
  { id: 'booked', t: 'Driver with a booking', s: 'PIN 4821 → slot P2' },
  { id: 'walkin', t: 'Walk-in driver', s: 'Presses A → free slot P4' },
  { id: 'wrong', t: 'Wrong PIN ×3', s: 'Keypad locks for 30 s' },
  { id: 'leave', t: 'Car leaves', s: 'Exit ultrasonic opens the exit gate' },
  { id: 'gas', t: 'Gas / smoke alarm', s: 'Siren, exit opens, entry locked' },
  { id: 'pir', t: 'Motion lighting', s: 'Someone walks in → lights on' }
];

function mount(host) {
  if (!document.getElementById('p3css')) { const st = el('style', null, document.head); st.id = 'p3css'; st.textContent = CSS; }
  host.innerHTML = '';
  const root = el('div', 'p3', host);
  const stage = el('div', 's3', root);
  const world = el('div', 'w3 pla', stage);
  el('div', 'ov night', stage); el('div', 'ov alarm', stage);
  const tools = el('div', 't3', stage);
  const cap = el('div', 'cap3', stage); const capText = el('span', null, cap);
  const aside = el('aside', null, root);

  /* ---------- camera ---------- */
  BBS = [];
  const HOME = { rx: -34, ry: -22, s: 1, cx: 0, cy: 0, cz: 0 };
  const cam = Object.assign({}, HOME);
  let autoCam = true;
  const FOCUS = {
    base: HOME, walls: HOME, final: HOME,
    lines: { rx: -58, ry: 0, s: 1.4, cx: -30, cy: 0, cz: -70 },
    gates: { rx: -24, ry: -30, s: 2.2, cx: -150, cy: 40, cz: 10 },
    us: { rx: -18, ry: -24, s: 2.7, cx: -260, cy: 40, cz: -20 },
    slotir: { rx: -30, ry: 0, s: 2, cx: -30, cy: 40, cz: -190 },
    exitir: { rx: -18, ry: 24, s: 2.7, cx: 210, cy: 40, cz: -20 },
    console: { rx: -14, ry: -8, s: 2.7, cx: -216, cy: 70, cz: 170 },
    pir: { rx: -32, ry: 12, s: 2.8, cx: 130, cy: 30, cz: 150 },
    mq2: { rx: -32, ry: 0, s: 2.8, cx: 45, cy: 30, cz: 145 },
    elec: { rx: -40, ry: -8, s: 2.8, cx: -67, cy: 20, cz: 145 }
  };
  const fitScale = () => { const w = stage.clientWidth, hgt = stage.clientHeight; return Math.max(.32, Math.min(1.25, Math.min(w / 860, hgt / 640))); };
  let base = fitScale(), raf = 0, bbShown = true;
  function paint() {
    raf = 0;
    const k = cam.s * base;
    world.style.transform = 'scale3d(' + k + ',' + k + ',' + k + ') rotateX(' + cam.rx + 'deg) rotateY(' + cam.ry + 'deg) translate3d(' + (-cam.cx) + 'px,' + cam.cy + 'px,' + (-cam.cz) + 'px)';
    if (bbShown || world.classList.contains('gas')) {
      const r = ' rotateY(' + (-cam.ry) + 'deg) rotateX(' + (-cam.rx) + 'deg) scale(' + (1 / Math.max(1, cam.s)).toFixed(3) + ')';
      for (const b of BBS) b.el.style.transform = 'translate3d(' + b.x + 'px,' + b.y + 'px,' + b.z + 'px)' + r;
    }
  }
  const applyCam = () => { if (!raf) raf = requestAnimationFrame(paint); };
  function focus(f, smooth) { world.classList.toggle('anim', smooth !== false); Object.assign(cam, f); applyCam(); }
  const ro = new ResizeObserver(() => { base = fitScale(); applyCam(); }); ro.observe(stage);
  const ptrs = new Map(); let last = null, pinch = null;
  stage.addEventListener('pointerdown', e => { if (e.target.closest('.t3')) return; stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); stage.classList.add('drag'); world.classList.remove('anim'); last = { x: e.clientX, y: e.clientY }; });
  stage.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) cam.s = Math.min(4, Math.max(.4, cam.s * d / pinch)); pinch = d; applyCam(); return; }
    cam.ry += (e.clientX - last.x) * .35; cam.rx = Math.max(-82, Math.min(-6, cam.rx - (e.clientY - last.y) * .25)); last = { x: e.clientX, y: e.clientY }; applyCam();
  });
  const endPtr = e => { ptrs.delete(e.pointerId); pinch = null; if (!ptrs.size) stage.classList.remove('drag'); else last = [...ptrs.values()][0]; };
  stage.addEventListener('pointerup', endPtr); stage.addEventListener('pointercancel', endPtr);
  stage.addEventListener('wheel', e => { e.preventDefault(); world.classList.remove('anim'); cam.s = Math.min(4, Math.max(.4, cam.s * Math.exp(-e.deltaY * .0012))); applyCam(); }, { passive: false });
  const tb = (txt, fn, lab) => { const b = el('button', 'tb', tools); b.textContent = txt; if (lab) b.setAttribute('aria-label', lab); b.onclick = fn; return b; };
  tb('+', () => focus({ s: Math.min(4, cam.s * 1.25) }), 'Zoom in');
  tb('−', () => focus({ s: Math.max(.4, cam.s / 1.25) }), 'Zoom out');
  tb('Overview', () => focus(HOME));
  tb('Front', () => focus({ rx: -20, ry: 0, s: 1.05, cx: 0, cy: 20, cz: 0 }));
  tb('Top', () => focus({ rx: -80, ry: 0, s: 1, cx: 0, cy: 0, cz: 0 }));
  const bAuto = tb('Auto camera', () => { autoCam = !autoCam; bAuto.setAttribute('aria-pressed', autoCam); });
  bAuto.setAttribute('aria-pressed', 'true');

  /* ---------- model (parts drawn large so they read clearly) ---------- */
  const parts = {};
  const P = k => { const p = el('div', 'part', world); p.dataset.k = k; parts[k] = p; return p; };
  const refs = {};
  const ARM_Y = G + 30;
  const mb = o => Object.assign({ cls: 'mat' }, o);
  const tilt = (parent, x, z, deg) => grp(parent, 'translate3d(' + x + 'px,' + (-G) + 'px,' + z + 'px) rotateX(' + deg + 'deg)');

  // base: hollow deck, wire channel windows on the front face
  let p = P('base');
  box(p, { x: 0, y: 0, z: 0, w: 640, h: G, d: 640, cls: 'mat floor', faces: { front: '<div class="chan">' + '<i></i>'.repeat(8) + '</div>' } });
  label(p, 'Base 280 × 280 mm · wire channel', 0, 44, 320);

  // bays + lane
  p = P('lines');
  refs.bays = BAYS.map((x, i) => plane(p, { x, z: BAY_Z, w: 80, d: 173, cls: 'bay' + (i === 1 ? ' res' : ''), html: 'P' + (i + 1) }));
  for (let x = -225; x <= 225; x += 40) plane(p, { x, z: LANE_Z, w: 20, d: 3, cls: 'lane' });
  [-240, 240].forEach(x => { plane(p, { x, z: LANE_Z, w: 3, d: 22, cls: 'lane' }); plane(p, { x: x + (x < 0 ? 6 : -6), z: LANE_Z, w: 12, d: 3, cls: 'lane' }); });
  label(p, 'Bays P1–P4', -32, 34, BAY_Z); label(p, 'Lane', 0, 30, LANE_Z + 30);

  // rim, ramps, decor
  p = P('walls');
  box(p, mb({ x: 0, y: G, z: -316, w: 640, h: 8, d: 8 }));
  [-316, 316].forEach(x => box(p, mb({ x, y: G, z: -179, w: 8, h: 8, d: 282 })));
  [-1, 1].forEach(side => {
    const run = 70, hyp = Math.hypot(run, G), a = Math.atan2(G, run) * 180 / Math.PI, xc = side * (320 + run / 2);
    const t = el('div', 'pl', p); t.style.transform = 'translate3d(' + xc + 'px,' + (-G / 2) + 'px,' + LANE_Z + 'px) rotateZ(' + (side * a) + 'deg) rotateX(90deg)';
    const d = el('div', 'ramptop', t); d.style.cssText += 'width:' + hyp + 'px;height:115px;left:' + (-hyp / 2) + 'px;top:-57.5px';
    [-57.5, 57.5].forEach(dz => { const sd = vplane(p, { x: xc, y: G / 2, z: LANE_Z + dz, w: run, h: G, cls: 'rampside' }); sd.style.clipPath = side > 0 ? 'polygon(0 0,0 100%,100% 100%)' : 'polygon(100% 0,0 100%,100% 100%)'; });
  });
  box(p, mb({ x: -102, y: G, z: -276, w: 200, h: 6, d: 18 }));
  const lt = vplane(p, { x: -102, y: G + 27, z: -274, w: 200, h: 42, cls: 'letters' }); lt.textContent = 'PARKORA';
  box(p, mb({ x: -6, y: G, z: -276, w: 14, h: 18, d: 10 })); box(p, mb({ x: -6, y: G + 18, z: -276, w: 14, h: 12, d: 12 })); box(p, mb({ x: -6, y: G + 30, z: -276, w: 2, h: 7, d: 2 }));
  box(p, mb({ x: 90, y: G, z: -278, w: 110, h: 36, d: 10, faces: { front: '<div style="position:absolute;inset:4px;border:2px solid rgba(140,95,70,.5);display:grid;place-items:center;align-content:center;font:700 12px/1.2 system-ui,sans-serif;color:#7a5440;direction:rtl">إديك في الجركن<small style="font-size:9px">— تركن —</small></div>' } }));
  for (let i = 0; i < 11; i++) box(p, mb({ x: -190 + i * 32, y: G, z: -240, w: 18, h: 7, d: 10 }));
  const tree = (x, z) => { box(p, mb({ x, y: G, z, w: 6, h: 8, d: 6 })); [[26, 14], [18, 12], [10, 12]].forEach((q, i) => box(p, mb({ x, y: G + 8 + i * 12, z, w: q[0], h: q[1], d: q[0] }))); };
  const bush = (x, z) => { box(p, mb({ x, y: G, z, w: 20, h: 6, d: 20 })); box(p, mb({ x, y: G + 6, z, w: 24, h: 12, d: 24 })); box(p, mb({ x, y: G + 18, z, w: 16, h: 6, d: 16 })); };
  bush(-282, -290); tree(-237, -290); bush(-282, -245); tree(242, -262); bush(278, -290); bush(290, -240);
  label(p, 'Entry ramp', -355, 40, LANE_Z); label(p, 'Exit ramp', 355, 40, LANE_Z); label(p, 'PARKORA sign', -40, 90, -276);

  // servo housings + barrier arms
  p = P('gates');
  const gate = (gx, zc, dd) => {
    box(p, mb({ x: gx, y: G, z: zc, w: 32, h: 44, d: dd, faces: { front: '<i class="hole" style="left:8px;right:8px;top:8px;height:16px"></i>' } }));
    box(p, { x: gx, y: G + 26, z: GATE_Z + 3, w: 22, h: 12, d: 6, c: '#2f6fd6', skip: ['bottom', 'back'] });
    const piv = grp(p, 'translate3d(' + gx + 'px,' + (-ARM_Y) + 'px,' + (GATE_Z + 8) + 'px) rotateX(0deg)');
    piv.style.transition = 'transform .9s ease-in-out';
    box(piv, { x: 0, y: -3, z: 62, w: 6, h: 6, d: 124, c: '#fff', fcls: { left: 'stripes', right: 'stripes' } });
    box(piv, { x: 0, y: -5, z: 0, w: 10, h: 10, d: 10, c: '#e9eef1' });
    return piv;
  };
  refs.entryArm = gate(ENTRY_GX, -74, 71); refs.exitArm = gate(EXIT_GX, -58, 64);
  label(p, 'Servo SG90 · GPIO13', ENTRY_GX, 90, GATE_Z); label(p, 'Servo SG90 · GPIO14', EXIT_GX, 90, GATE_Z);

  // HC-SR04 housings (sensor faces the lane)
  const usHouse = (x, w) => box(p, mb({ x, y: G, z: -57, w, h: 30, d: 38, faces: { front: '<i class="eye" style="--e:22px;left:' + (w / 2 - 30) + 'px;top:4px"></i><i class="eye" style="--e:22px;left:' + (w / 2 + 8) + 'px;top:4px"></i>' } }));
  p = P('us');
  usHouse(US_IN_X, 102);
  refs.usBeam = plane(p, { x: US_IN_X, z: 16, w: 56, d: 108, cls: 'beam' });
  label(p, 'HC-SR04 entry · TRIG 23 / ECHO 35', US_IN_X, 62, -57);

  // slot IR + LEDs at the back of each bay
  p = P('slotir');
  refs.leds = BAYS.map(x => {
    plane(p, { x: x - 10, z: -207, w: 26, d: 8, cls: 'well' });
    box(p, { x: x - 10, y: G, z: -207, w: 24, h: 16, d: 4, cls: 'pcb-red', skip: ['bottom', 'back'], faces: { front: '<i class="eye" style="--e:8px;left:3px;top:3px"></i><i class="eye" style="--e:8px;left:13px;top:3px"></i>' } });
    plane(p, { x: x + 22, z: -206, w: 16, d: 16, cls: 'ring' });
    return box(p, { x: x + 22, y: G, z: -206, w: 9, h: 9, d: 9, cls: 'led' });
  });
  label(p, 'IR ×4 · GPIO36/39/32/33', -32, 60, -207);

  // exit ultrasonic
  p = P('exitir');
  usHouse(US_OUT_X, 102);
  refs.exitBeam = plane(p, { x: US_OUT_X, z: 16, w: 56, d: 108, cls: 'beam' });
  label(p, 'HC-SR04 exit · TRIG 12 / ECHO 27', US_OUT_X, 62, -57);

  // driver console: cable pad + angled panel with LCD over keypad
  p = P('console');
  plane(p, { x: -216, z: 131, w: 138, d: 96, cls: 'frame', html: '<i style="left:46px;top:14px;width:42px;height:16px"></i><i style="left:30px;top:42px;width:74px;height:12px"></i>' });
  const lcdHtml = '<div class="lcdface" style="position:absolute;left:34px;right:34px;top:6px;height:30px"><span>PARKORA</span><span>Free 1 of 4</span></div>';
  const keyHtml = '<div class="keys" style="position:absolute;left:52px;right:52px;bottom:6px;height:56px">' + '123A456B789C*0#D'.split('').map(k => '<span data-k="' + k + '">' + k + '</span>').join('') + '</div>';
  const panel = tilt(p, -216, 196, 22);
  const head = box(panel, mb({ x: 0, y: 0, z: 0, w: 176, h: 104, d: 8, faces: { front: lcdHtml + keyHtml } }));
  [-70, 70].forEach(x => box(p, mb({ x: -216 + x, y: G, z: 214, w: 6, h: 30, d: 6 })));
  refs.lcd = head.querySelectorAll('.lcdface span'); refs.keys = {}; head.querySelectorAll('.keys span').forEach(s => refs.keys[s.dataset.k] = s);
  label(p, 'LCD 16×2 + keypad 4×4', -216, 130, 196);

  // PIR frame + garage light (lamps by the ramps)
  p = P('pir');
  plane(p, { x: 138, z: 150, w: 71, d: 83, cls: 'frame', html: '<i style="left:24px;top:46px;width:18px;height:10px"></i>' });
  box(p, { x: 138, y: G, z: 140, w: 34, h: 4, d: 34, c: '#2d6a3e' });
  box(p, { x: 138, y: G + 4, z: 140, w: 26, h: 14, d: 26, c: '#f4f4f4', faces: { top: '<i style="position:absolute;inset:3px;border-radius:50%;background:#e3e3e3;box-shadow:inset 0 0 0 3px #fff"></i>' } });
  [[-307, 51], [294, 51]].forEach(q => { box(p, mb({ x: q[0], y: G, z: q[1], w: 6, h: 40, d: 6 })); box(p, { x: q[0], y: G + 40, z: q[1], w: 16, h: 6, d: 16, cls: 'lamp' }); });
  refs.pool = plane(p, { x: 0, z: 0, w: 640, d: 640, cls: 'pool' });
  label(p, 'PIR · GPIO26', 138, 50, 140); label(p, 'Light · GPIO15', -307, 70, 51);

  // MQ-2 frame + buzzer socket
  p = P('mq2');
  plane(p, { x: 19, z: 150, w: 64, d: 83, cls: 'frame', html: '<i style="left:20px;top:46px;width:18px;height:10px"></i>' });
  box(p, { x: 19, y: G, z: 140, w: 34, h: 4, d: 30, cls: 'pcb-blue' });
  box(p, { x: 19, y: G + 4, z: 140, w: 22, h: 14, d: 22, c: '#9aa3a9', faces: { top: '<i style="position:absolute;inset:3px;border-radius:50%;background:repeating-radial-gradient(#7d868c 0 1px,#c7cdd1 1px 3px)"></i>' } });
  plane(p, { x: 77, z: 128, w: 32, d: 32, cls: 'ring' });
  refs.buz = box(p, { x: 77, y: G, z: 128, w: 20, h: 14, d: 20, c: '#1d1f22', cls: 'buz', faces: { top: '<i style="position:absolute;inset:6px;border-radius:50%;background:#555"></i>' } });
  const puffs = grp(p, null, 'smoke');
  [[19, 60, 140], [40, 50, 165], [0, 72, 125], [32, 44, 132]].forEach((q, i) => { const b = billboard(puffs, '', q[0], q[1], q[2]); const pf = el('i', 'puff', b); pf.style.animationDelay = (i * .55) + 's'; });
  label(p, 'MQ-2 · GPIO34', 19, 50, 140); label(p, 'Buzzer · GPIO25', 77, 36, 128);

  // ESP32 pocket
  p = P('elec');
  [[-67, 90, 58, 4], [-67, 198, 58, 4]].forEach(q => box(p, mb({ x: q[0], y: G, z: q[1], w: q[2], h: 10, d: q[3] })));
  [-96, -38].forEach(x => box(p, mb({ x, y: G, z: 144, w: 4, h: 10, d: 108 })));
  plane(p, { x: -67, y: G - 4.5, z: 144, w: 54, d: 104, cls: 'well' });
  box(p, { x: -67, y: G - 4, z: 144, w: 34, h: 4, d: 86, cls: 'pcb-dark' });
  box(p, { x: -67, y: G, z: 130, w: 22, h: 3, d: 26, c: '#c3cbd1' });
  label(p, 'ESP32 DevKitC', -67, 34, 144);

  // QR sign + team plaque, then cars
  p = P('final');
  let qr = '', seed = 7; for (let i = 0; i < 81; i++) { const r = i % 9, c = (i / 9) | 0, f = (r < 3 && c < 3) || (r > 5 && c < 3) || (r < 3 && c > 5); seed = (seed * 9301 + 49297) % 233280; qr += (f ? ((r === 1 && c === 1) || (r === 7 && c === 1) || (r === 1 && c === 7) ? '<s></s>' : '<b></b>') : (seed / 233280 > .5 ? '<b></b>' : '<s></s>')); }
  box(tilt(p, 227, 141, 22), mb({ x: 0, y: 0, z: 0, w: 96, h: 70, d: 6, faces: { front: '<div class="qr" style="left:20px;right:20px">' + qr + '</div>' } }));
  const TEAM = [['روان محمد ماهر', 'Network'], ['ابراهيم احمد محمد', 'Network'], ['روان مصطفى عبدالله', 'Software'], ['مصطفى حسين مصطفى', 'Network'],
    ['منه الله عادل احمد', 'Software'], ['مصطفى شعبان عوض', 'Software'], ['ايه محمد عبد المجيد', 'Network'], ['اسراء ربيع محمد', 'Network'], ['مريم محمد هاشم', 'Network'], ['حسناء محمود محمد', 'Network']];
  const team = '<div class="team">' + TEAM.map(m => '<span><i>✔</i><b>' + m[0] + '</b><em>' + m[1] + '</em></span>').join('') + '</div>';
  box(p, mb({ x: 102, y: G, z: 268, w: 410, h: 3, d: 84, faces: { top: team } }));
  label(p, 'QR code', 227, 90, 141);
  function car(color) {
    const g = grp(world, null, 'car'); g.style.display = 'none';
    box(g, { x: 0, y: 5, z: 0, w: 44, h: 16, d: 84, c: color });
    box(g, { x: 0, y: 21, z: 8, w: 38, h: 13, d: 42, c: color, faces: { front: '<i class="win"></i>', back: '<i class="win"></i>', left: '<i class="win"></i>', right: '<i class="win"></i>' } });
    [-23, 23].forEach(sx => [-27, 27].forEach(sz => box(g, { x: sx, y: 0, z: sz, w: 7, h: 14, d: 14, c: '#1b1f23', skip: ['bottom', 'top', sx < 0 ? 'right' : 'left'] })));
    box(g, { x: -14, y: 11, z: -42.5, w: 9, h: 5, d: 1, c: '#fff1b8', skip: ['back', 'left', 'right', 'top', 'bottom'] }); box(g, { x: 14, y: 11, z: -42.5, w: 9, h: 5, d: 1, c: '#fff1b8', skip: ['back', 'left', 'right', 'top', 'bottom'] });
    box(g, { x: -14, y: 11, z: 42.5, w: 9, h: 5, d: 1, c: '#e0313e', skip: ['front', 'left', 'right', 'top', 'bottom'] }); box(g, { x: 14, y: 11, z: 42.5, w: 9, h: 5, d: 1, c: '#e0313e', skip: ['front', 'left', 'right', 'top', 'bottom'] });
    return { el: g, x: 0, z: 0, h: 0 };
  }
  const cars = { a: car('#d23b3b'), b: car('#eceff1'), c: car('#2f6fd6'), d: car('#2f9e6e') };
  const person = grp(world, null, 'car'); person.style.display = 'none';
  box(person, { x: 0, y: 0, z: 0, w: 12, h: 30, d: 10, c: '#3b4a6b' }); box(person, { x: 0, y: 30, z: 0, w: 10, h: 10, d: 10, c: '#e2b48c' });
  const personObj = { el: person, x: 0, z: 0, h: 0 };

  /* ---------- animation helpers ---------- */
  let token = 0;
  const Y = o => -(o.y == null ? G : o.y);
  const place = (o, s) => { o.y = null; Object.assign(o, s); o.el.style.transition = 'none'; o.el.style.transform = 'translate3d(' + o.x + 'px,' + Y(o) + 'px,' + o.z + 'px) rotateY(' + o.h + 'deg)'; o.el.style.display = ''; };
  const sleep = (ms, t) => new Promise((res, rej) => setTimeout(() => (t === token ? res() : rej('cancel')), ms));
  const move = (o, s, ms, t) => { Object.assign(o, s); void o.el.offsetWidth; o.el.style.transition = 'transform ' + ms + 'ms ease-in-out'; o.el.style.transform = 'translate3d(' + o.x + 'px,' + Y(o) + 'px,' + o.z + 'px) rotateY(' + o.h + 'deg)'; return sleep(ms, t); };
  const arm = (which, open) => { const a = which === 'entry' ? refs.entryArm : refs.exitArm, x = which === 'entry' ? ENTRY_GX : EXIT_GX; a.style.transform = 'translate3d(' + x + 'px,' + (-ARM_Y) + 'px,' + (GATE_Z + 8) + 'px) rotateX(' + (open ? 88 : 0) + 'deg)'; state[which] = open ? 'open' : 'closed'; hud(); };
  const lcd = (a, b) => { refs.lcd[0].textContent = a; refs.lcd[1].textContent = b; state.lcd = [a, b]; if (lm1) { lm1.textContent = (a + ' '.repeat(16)).slice(0, 16); lm2.textContent = (b + ' '.repeat(16)).slice(0, 16); } };
  const led = (i, on) => { refs.leds[i].classList.toggle('on', on); state.occ[i] = on; hud(); };
  const lights = on => { world.classList.toggle('lights', on); stage.classList.toggle('dark', !on && mode === 'demo'); state.light = on; hud(); };
  async function press(k, t) { const s = refs.keys[k]; s.classList.add('k'); await sleep(260, t); s.classList.remove('k'); await sleep(140, t); }
  const say = txt => { capText.textContent = txt; const li = document.createElement('li'); li.textContent = txt; logEl.prepend(li); while (logEl.children.length > 8) logEl.lastChild.remove(); };

  /* ---------- state + panel ---------- */
  const state = { occ: [true, false, true, false], booked: 1, entry: 'closed', exit: 'closed', light: false, gas: 'normal', lcd: ['PARKORA', ''] };
  let mode = 'build', step = 0, playing = null, exploded = false, lm1 = null, lm2 = null;
  aside.innerHTML = '<h2>3D model</h2><p class="lead muted">The printed 280 × 280 mm board, built part by part. Then run it.</p>';
  const seg = el('div', 'seg', aside);
  const bBuild = el('button', null, seg, 'Build'), bDemo = el('button', null, seg, 'Live demo');
  const buildBox = el('div', null, aside), demoBox = el('div', null, aside);

  // build panel
  const ctrl = el('div', 'row', buildBox);
  const bPlay = el('button', 'btn pri', ctrl, 'Assemble'); const bPrev = el('button', 'btn', ctrl, 'Previous'); const bNext = el('button', 'btn', ctrl, 'Next');
  const opts = el('div', null, buildBox); opts.style.marginTop = '10px';
  const mk = (txt, on, fn) => { const l = el('label', 'chk', opts); const i = el('input', null, l); i.type = 'checkbox'; i.checked = on; el('span', null, l).textContent = txt; i.onchange = () => fn(i.checked); return i; };
  mk('Exploded view', false, v => { exploded = v; render(); if (v) focus(Object.assign({}, HOME, { s: .85, cy: 120 })); });
  const labChk = mk('Show labels', true, v => { stage.classList.toggle('nolabels', !v); bbShown = v; applyCam(); });
  const matRow = el('label', 'chk', opts); el('span', null, matRow).textContent = 'Model material';
  const sel = el('select', 'tb', matRow); sel.innerHTML = '<option value="pla">3D print (PLA)</option><option value="wood">Wood (MDF)</option>';
  sel.onchange = () => { world.classList.remove('wood', 'pla'); world.classList.add(sel.value); };
  el('h3', null, buildBox).textContent = 'Assembly steps';
  const ol = el('ol', 'steps', buildBox);
  const stepLis = STEPS.map((s, i) => { const li = el('li', null, ol); li.innerHTML = '<b></b><br><span class="muted"></span>'; li.querySelector('b').textContent = s.t; li.querySelector('span').textContent = s.d; li.onclick = () => { stopPlay(); go(i); }; return li; });

  // demo panel
  el('p', 'muted', demoBox).textContent = 'Each scenario runs the same logic as the firmware. Drag the model to watch from any side.';
  const scnBox = el('div', 'scn', demoBox);
  const scnBtns = SCEN.map(s => { const b = el('button', null, scnBox); b.innerHTML = '<b></b><small></small>'; b.querySelector('b').textContent = s.t; b.querySelector('small').textContent = s.s; b.onclick = () => runScenario(s.id, b); return b; });
  el('h3', null, demoBox).textContent = 'LCD right now';
  const lcdMirror = el('div', 'lcd', demoBox); lm1 = el('div', null, lcdMirror); lm2 = el('div', null, lcdMirror);
  el('h3', null, demoBox).textContent = 'Live status';
  const hudT = el('table', 'kv', demoBox); const hudB = el('tbody', null, hudT);
  el('h3', null, demoBox).textContent = 'What just happened';
  const logEl = el('ul', 'log', demoBox);
  function hud() {
    const free = state.occ.filter(o => !o).length;
    const rows = [['Slots', state.occ.map((o, i) => 'P' + (i + 1) + (o ? ' ■' : ' □')).join('  ')], ['Free for walk-ins', String(Math.max(0, free - (state.booked >= 0 && !state.occ[state.booked] ? 1 : 0)))], ['Booked', state.booked >= 0 ? 'P' + (state.booked + 1) : '—'], ['Entry gate', state.entry], ['Exit gate', state.exit], ['Light', state.light ? 'on' : 'off'], ['Gas', state.gas]];
    hudB.innerHTML = ''; rows.forEach(r => { const tr = el('tr', null, hudB); el('td', null, tr).textContent = r[0]; el('td', null, tr).textContent = r[1]; });
  }

  function render() {
    STEPS.forEach((s, i) => {
      const part = parts[s.k], inn = mode === 'demo' || i <= step;
      part.classList.toggle('out', !inn);
      part.style.transform = !inn ? 'translate3d(0,-700px,0)' : (exploded && mode === 'build' ? 'translate3d(0,' + (-LIFT[s.k]) + 'px,0)' : 'none');
      part.classList.toggle('hl-part', mode === 'build' && i === step && step < STEPS.length - 1);
      part.classList.toggle('quiet', mode === 'build' && !exploded && i !== step);
    });
    stepLis.forEach((li, i) => li.className = i === step ? 'cur' : '');
    const showCars = mode === 'demo' || step >= STEPS.length - 1;
    if (showCars && !cars.a.el.style.display.length) {}
    if (showCars) { if (cars.a.el.style.display === 'none') place(cars.a, { x: BAYS[0], z: BAY_Z, h: 0 }); if (cars.b.el.style.display === 'none') place(cars.b, { x: BAYS[2], z: BAY_Z, h: 0 }); }
    else { cars.a.el.style.display = 'none'; cars.b.el.style.display = 'none'; }
    const ex = exploded && mode === 'build' ? -LIFT.final : 0;
    [cars.a, cars.b].forEach(c => { if (c.el.style.display !== 'none') c.el.style.transform = 'translate3d(' + c.x + 'px,' + (-G + ex) + 'px,' + c.z + 'px) rotateY(' + c.h + 'deg)'; });
    if (mode === 'build') { capText.textContent = (step + 1) + ' / ' + STEPS.length + ' · ' + STEPS[step].t + ' — ' + STEPS[step].d; led(0, step >= STEPS.length - 1); led(2, step >= STEPS.length - 1); }
    bPrev.disabled = step === 0; bNext.disabled = step === STEPS.length - 1;
  }
  function go(i) { step = Math.max(0, Math.min(STEPS.length - 1, i)); render(); if (autoCam && mode === 'build') focus(exploded ? HOME : FOCUS[STEPS[step].k]); }
  function stopPlay() { if (playing) clearInterval(playing); playing = null; bPlay.textContent = 'Assemble'; }
  bPlay.onclick = () => {
    if (playing) return stopPlay();
    if (step >= STEPS.length - 1) go(0);
    bPlay.textContent = 'Pause';
    playing = setInterval(() => { if (step >= STEPS.length - 1) return stopPlay(); go(step + 1); }, 2200);
  };
  bPrev.onclick = () => { stopPlay(); go(step - 1); };
  bNext.onclick = () => { stopPlay(); go(step + 1); };

  function setMode(m) {
    mode = m; token++; stopPlay();
    bBuild.setAttribute('aria-pressed', m === 'build'); bDemo.setAttribute('aria-pressed', m === 'demo');
    buildBox.style.display = m === 'build' ? '' : 'none'; demoBox.style.display = m === 'demo' ? '' : 'none';
    resetDemo();
    stage.classList.toggle('nolabels', m === 'demo' || !labChk.checked); bbShown = m === 'build' && labChk.checked;
    if (m === 'build') { stage.classList.remove('dark'); world.classList.remove('lights'); render(); }
    else { render(); lights(false); capText.textContent = 'Pick a scenario on the right.'; }
  }
  bBuild.onclick = () => setMode('build'); bDemo.onclick = () => setMode('demo');

  function resetDemo() {
    token++; if (mode === 'demo') focus(HOME);
    stage.classList.remove('alarmon'); world.classList.remove('gas');
    [cars.c, cars.d].forEach(c => c.el.style.display = 'none'); person.style.display = 'none';
    if (mode === 'demo' || step >= STEPS.length - 1) { place(cars.a, { x: BAYS[0], z: BAY_Z, h: 0 }); place(cars.b, { x: BAYS[2], z: BAY_Z, h: 0 }); }
    Object.assign(state, { occ: [true, false, true, false], booked: 1, gas: 'normal' });
    refs.bays.forEach((b, i) => b.classList.toggle('res', i === 1));
    [0, 1, 2, 3].forEach(i => led(i, state.occ[i]));
    arm('entry', false); arm('exit', false);
    refs.usBeam.classList.remove('on'); refs.exitBeam.classList.remove('on'); refs.buz.classList.remove('on');
    lcd('PARKORA', 'Free 1 of 4');
    scnBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
    hud();
  }

  /* ---------- scenarios ---------- */
  async function arrive(c, t) {
    place(c, { x: -480, z: LANE_Z, h: -90, y: 0 });
    say('A car drives up the entry ramp.');
    await move(c, { x: -392 }, 800, t);
    await move(c, { x: -318, y: G }, 900, t);
    await move(c, { x: -262 }, 700, t);
    refs.usBeam.classList.add('on'); say('HC-SR04 reads 6 cm — car detected at the barrier.');
    await sleep(500, t);
    lcd('Welcome! Free:1', 'A=Walk-in PIN+#'); say('LCD asks: A for walk-in, or PIN then #.');
    if (autoCam) focus(FOCUS.console);
    await sleep(900, t);
  }
  async function driveIn(c, bay, t) {
    if (autoCam) focus(HOME);
    arm('entry', true); lights(true); say('Entry servo turns to 90° — barrier up. Motion turns the light on.');
    await sleep(800, t);
    const x1 = Math.max(BAYS[bay], -150);
    await move(c, { x: x1 }, 1200, t); refs.usBeam.classList.remove('on');
    say('Ultrasonic clear for 2 s → barrier down.'); arm('entry', false); lcd('PARKORA', 'Welcome in');
    if (x1 !== BAYS[bay]) await move(c, { x: BAYS[bay] }, Math.abs(BAYS[bay] - x1) * 6, t);
    await move(c, { h: 0 }, 600, t);
    await move(c, { z: BAY_Z }, 1500, t);
    led(bay, true); say('P' + (bay + 1) + ' sensor goes LOW → LED on, dashboard updates.');
  }
  async function runScenario(id, btn) {
    resetDemo(); const t = token;
    btn.setAttribute('aria-pressed', 'true'); logEl.innerHTML = '';
    try {
      if (id === 'booked') {
        await arrive(cars.c, t);
        let typed = ''; for (const k of '4821') { await press(k, t); typed += '*'; lcd('Enter PIN', 'PIN: ' + typed); }
        await press('#', t); say('Driver types 4821 #. ESP32 compares the PIN hash with the active booking.');
        await sleep(500, t); lcd('Booking OK', 'Go to slot P2'); say('Match → “Go to slot P2”.');
        state.booked = -1; refs.bays[1].classList.remove('res'); hud();
        await sleep(900, t); await driveIn(cars.c, 1, t);
        lcd('PARKORA', 'Free 1 of 4'); say('Done. The booking is marked arrived.');
      } else if (id === 'walkin') {
        await arrive(cars.d, t);
        await press('A', t); say('Driver presses A. Free (2) − bookings (1) = 1 → allowed.');
        lcd('Gate opening...', 'Free: P4'); await sleep(900, t);
        await driveIn(cars.d, 3, t);
        lcd('PARKORA', 'Free 0 of 4'); say('Walk-in parked in P4. Only the booked P2 is left.');
      } else if (id === 'wrong') {
        await arrive(cars.c, t);
        for (let n = 1; n <= 3; n++) {
          let typed = ''; for (const k of '1111') { await press(k, t); typed += '*'; lcd('Enter PIN', 'PIN: ' + typed); }
          await press('#', t); refs.buz.classList.add('on');
          if (n < 3) { lcd('Wrong PIN (' + n + '/3)', 'Try again'); say('Wrong PIN ' + n + ' of 3 — triple beep.'); }
          await sleep(700, t); refs.buz.classList.remove('on');
        }
        lcd('Locked 30s', 'Too many tries'); say('Third wrong PIN → keypad locked 30 s, pin_fail event sent to the dashboard.');
        await sleep(2600, t); lcd('Welcome! Free:1', 'A=Walk-in PIN+#'); say('After 30 s the keypad works again. The barrier never opened.');
      } else if (id === 'leave') {
        const c = cars.a; say('The red car in P1 starts to leave.'); lights(true);
        await move(c, { z: LANE_Z }, 1500, t); led(0, false); say('P1 sensor clears → LED off, slot free on the dashboard.');
        await move(c, { h: -90 }, 600, t);
        await move(c, { x: US_OUT_X }, (US_OUT_X - BAYS[0]) * 5, t);
        if (autoCam) focus(FOCUS.exitir);
        refs.exitBeam.classList.add('on'); say('Exit ultrasonic reads 6 cm → exit servo opens. No PIN needed to leave.');
        arm('exit', true); lcd('PARKORA', 'Free 2 of 4'); await sleep(900, t);
        if (autoCam) focus(HOME);
        await move(c, { x: 318 }, 900, t); refs.exitBeam.classList.remove('on');
        await move(c, { x: 392, y: 0 }, 900, t);
        await move(c, { x: 480 }, 700, t);
        c.el.style.display = 'none'; say('Exit ultrasonic clear for 2 s → barrier down, exit event logged.');
        await sleep(600, t); arm('exit', false);
      } else if (id === 'gas') {
        say('Smoke reaches the MQ-2 on the front deck.'); world.classList.add('gas'); applyCam(); if (autoCam) focus(FOCUS.mq2);
        await sleep(1800, t);
        if (autoCam) focus(HOME);
        state.gas = 'ALARM'; stage.classList.add('alarmon'); refs.buz.classList.add('on'); lights(true);
        lcd('!! GAS ALERT !!', 'EVACUATE NOW'); arm('exit', true);
        say('3 readings above threshold → siren, lights on, exit gate opens, entry locked, Telegram alert + dashboard banner.');
        await sleep(5200, t);
        world.classList.remove('gas'); say('Smoke clears. Readings stay under the threshold…');
        await sleep(2400, t);
        stage.classList.remove('alarmon'); refs.buz.classList.remove('on'); state.gas = 'normal'; arm('exit', false); lcd('PARKORA', 'Free 1 of 4');
        say('10 s below threshold → back to normal. The alert stays on the dashboard until acknowledged.');
      } else if (id === 'pir') {
        lights(false); place(personObj, { x: -140, z: LANE_Z + 34, h: -90 }); say('The garage is dark — the light is off to save energy.');
        await sleep(1000, t);
        const walk = move(personObj, { x: 160 }, 4200, t);
        await sleep(700, t); lights(true); say('PIR detects motion → light on, 30 s timer starts.');
        await walk; person.style.display = 'none';
        for (let s = 30; s > 0; s -= 5) { capText.textContent = 'No motion · light off in ' + s + ' s (sped up)'; await sleep(600, t); }
        lights(false); say('30 s without motion → light off.');
      }
    } catch (e) { if (e !== 'cancel') throw e; }
  }

  paint(); setMode('build'); go(0);
  // auto-play the assembly once on open
  setTimeout(() => { if (mode === 'build' && step === 0 && !playing) bPlay.onclick(); }, 600);

  return () => { token++; stopPlay(); ro.disconnect(); if (raf) cancelAnimationFrame(raf); host.innerHTML = ''; };
}
window.Parkora3D = { mount };
})();
