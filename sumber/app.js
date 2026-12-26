
/* ==================== V43: MINIGAME SHOWCASE 3D (Mario Party Jamboree Style) ==================== */
const MINIGAME_INFO = {
  panas: {
    title: 'Oper Balonnya!',
    tag: 'BALON PANAS',
    color: '#ff4d6d',
    icon: 'balloon',
    desc: 'Tabrak lawan untuk mengoper balon air raksasa sebelum meletus!',
    goal: 'Oper balon sebelum meletus!',
    voice: 'Oper Balonnya! Tabrak temanmu untuk mengoper balon air raksasa sebelum meletus!',
    steps: [
      'Awas! Balon besar melayang di atas kepala pemegangnya.',
      'Tabrak lawan atau tekan Dash untuk mengoper balon dengan cepat!',
      'Yang masih memegang balon saat waktu habis langsung basah kuyup!'
    ]
  },
  sandal: {
    title: 'Hujan Sandal Emak!',
    tag: 'REAKSI KILAT',
    color: '#22c55e',
    icon: 'sandal',
    desc: 'Baca petak merah di lantai dan lari ke petak aman sebelum sandal mendarat!',
    goal: 'Hindari petak merah!',
    voice: 'Hujan Sandal Emak! Perhatikan petak merah di lantai dan segera menghindar sebelum sandal jatuh!',
    steps: [
      'Petak merah berkedip menandakan lokasi jatuhnya sandal.',
      'Lari atau tekan Dash menuju petak aman yang tidak berwarna merah.',
      'Bertahan paling kering sampai akhir untuk keluar sebagai juara!'
    ]
  },
  ayam: {
    title: 'Tangkap Ayam!',
    tag: 'KEJAR-KEJARAN',
    color: '#f59e0b',
    icon: 'chicken',
    desc: 'Adu lari mengejar ayam kampung yang gesit. Tangkap 3 kali untuk menang!',
    goal: 'Tangkap 3 ayam!',
    voice: 'Tangkap Ayam! Kejar ayam kampung yang berlari di arena. Siapa yang menangkap tiga kali, langsung menang!',
    steps: [
      'Ayam kampung 3D akan berlari lincah menghindari pemain.',
      'Gunakan Dash untuk menyergap dan memotong jalur larinya!',
      'Pemain pertama yang mengumpulkan 3 tangkapan langsung juara!'
    ]
  },
  licin: {
    title: 'Sumo Licin!',
    tag: 'DORONG KE LAUT',
    color: '#06b6d4',
    icon: 'es',
    desc: 'Rakit sabun di tengah laut. Dorong lawan sampai nyemplung!',
    goal: 'Jangan sampai nyemplung!',
    voice: 'Sumo Licin! Dorong lawanmu ke laut!',
    steps: [
      'Gerak pelan-pelan, lantainya meluncur.',
      'Tekan Dash untuk menyeruduk lawan.',
      'Rakit menyusut. Yang tercebur kalah!'
    ]
  },
  tarkam: {
    title: 'Gawang Tarkam!',
    tag: 'ADU GOL',
    color: '#f97316',
    icon: 'es',
    desc: 'Empat gawang, satu lapangan. Jaga punyamu, bobol punya lawan!',
    goal: 'Jangan sampai kebobolan 3 kali!',
    voice: 'Gawang Tarkam!',
    steps: [
      'Berdiri di depan gawang warnamu.',
      'Tekan Dash untuk menendang keras.',
      'Kebobolan 3 kali, kamu gugur!'
    ]
  }
};

function makeChicken3D() {
  const g = new THREE.Group();
  const white = mat(0xfff7e6, { roughness: 0.45 });
  const red = mat(0xe63946, { roughness: 0.4 });
  const orange = mat(0xff9f1c, { roughness: 0.4 });
  const body = mesh(ball(0.28, 16), white, g, 0, 0.34, 0); body.scale.set(0.95, 0.9, 1.15);
  mesh(ball(0.18, 14), white, g, 0, 0.58, 0.19);
  const comb = mesh(ball(0.08, 10), red, g, 0, 0.74, 0.22); comb.scale.set(0.55, 1.0, 1.35);
  mesh(ball(0.055, 8), red, g, 0, 0.7, 0.1);
  const beak = mesh(cone(0.06, 0.16, 8), orange, g, 0, 0.56, 0.36); beak.rotation.x = Math.PI / 2;
  mesh(ball(0.03, 8), 0x14243d, g, -0.075, 0.62, 0.31);
  mesh(ball(0.03, 8), 0x14243d, g, 0.075, 0.62, 0.31);
  const wL = mesh(ball(0.13, 10), mat(0xf3e4c3), g, -0.25, 0.36, 0); wL.scale.set(0.45, 0.7, 1.2);
  const wR = mesh(ball(0.13, 10), mat(0xf3e4c3), g, 0.25, 0.36, 0); wR.scale.set(0.45, 0.7, 1.2);
  const tail = mesh(cone(0.1, 0.22, 8), white, g, 0, 0.44, -0.31); tail.rotation.x = -0.8;
  const legL = mesh(cyl(0.025, 0.025, 0.16, 6), orange, g, -0.09, 0.1, 0);
  const legR = mesh(cyl(0.025, 0.025, 0.16, 6), orange, g, 0.09, 0.1, 0);
  const sh = mesh(cyl(0.32, 0.32, 0.012, 16), mat(0x0c1a30, { transparent: true, opacity: 0.24 }), g, 0, 0.01, 0); sh.castShadow = false;
  g.userData = { wL, wR, legL, legR };
  return g;
}

function makeHotBalloon3D() {
  const g = new THREE.Group();
  const shellMat = mat(0xff4d6d, { emissive: 0xaa1133, emissiveIntensity: 0.35, roughness: 0.18, metalness: 0.05 });
  const body = mesh(ball(0.34, 18), shellMat, g, 0, 0.38, 0); body.scale.set(1.0, 1.15, 1.0);
  mesh(cone(0.08, 0.13, 10), mat(0xffc933), g, 0, 0.0, 0);
  const shine = mesh(ball(0.09, 10), mat(0xffffff, { transparent: true, opacity: 0.48 }), g, -0.14, 0.5, 0.22); shine.scale.set(0.65, 1.2, 0.4);
  g.userData = { shellMat, body };
  return g;
}

let _miniVoiceEl = null;
let _miniVoiceSrc = null;
function stopMiniVoice() {
  try {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (_miniVoiceSrc) { _miniVoiceSrc.stop(); _miniVoiceSrc.disconnect(); _miniVoiceSrc = null; }
    if (_miniVoiceEl) { _miniVoiceEl.pause(); _miniVoiceEl.currentTime = 0; _miniVoiceEl = null; }
  } catch (e) {}
}
function speakMini(id) {
  stopMiniVoice();
  if (SET.vol <= 0) return;
  const key = 'mini_' + id;
  try { Snd.init(); } catch (e) {}
  if (Snd.play) Snd.kentong();
  try {
    const c = Snd.ctx, buf = Snd.buffers && Snd.buffers[key];
    if (c && c.state === 'suspended') c.resume().catch(() => {});
    if (c && buf && c.state === 'running') {
      const src = c.createBufferSource();
      src.buffer = buf;
      const g = c.createGain();
      g.gain.value = 1.0;
      src.connect(g).connect(Snd.master);
      _miniVoiceSrc = src;
      src.onended = () => { if (_miniVoiceSrc === src) _miniVoiceSrc = null; };
      src.start(0);
      return;
    }
    const uri = (window.BYUR_AUDIO || {})[key];
    if (uri) {
      const a = new Audio(uri);
      a.setAttribute('playsinline', '');
      a.volume = Math.max(0, Math.min(1, SET.vol));
      a.playbackRate = 1.0;
      _miniVoiceEl = a;
      a.onended = () => { if (_miniVoiceEl === a) _miniVoiceEl = null; };
      a.play().catch(() => {});
      return;
    }
    if (window.speechSynthesis && MINIGAME_INFO[id]) {
      const u = new SpeechSynthesisUtterance(MINIGAME_INFO[id].voice);
      u.lang = 'id-ID'; u.volume = Math.min(1, SET.vol); speechSynthesis.cancel(); speechSynthesis.speak(u);
    }
  } catch (e) {}
}

function launchMiniWithIntro(id, practiceMode = false) {
  window.__mini = id;
  if (!setup.humans || setup.humans < 1) setup.humans = 1;
  if (setup.bots == null) setup.bots = 3;
  const players = [];
  const used = [];
  for (let i = 0; i < setup.humans; i++) { players.push({ kid: setup.picks[i] ?? i, human: true }); used.push(players[i].kid); }
  const free = KIDS.map((_, i) => i).filter(i => !used.includes(i));
  for (let i = 0; i < Math.max(1, 4 - setup.humans); i++) players.push({ kid: free[i % free.length], human: false, level: setup.diff || 2 });
  const arenaMap = { panas: 1, sandal: 12, ayam: 5, licin: 6, tarkam: 12 };
  match = { level: arenaMap[id] || 1, star: 1, players, wins: players.map(() => 0), round: 1, stats: players.map(() => ({ own: 0, hit: 0, near: 0 })), miniMode: id };
  menuKids.clear(); menuKids.removeFromParent();
  startRound();
  if (practiceMode) startMiniPractice();
  else openMiniIntro(id);
}

function openMiniIntro(id) {
  const info = MINIGAME_INFO[id];
  if (!info || !G || G.miniIntroActive) return;
  G.miniIntroActive = true;
  G.miniPractice = false;
  G.miniIntroT = 0;
  G.intro = 4.0;
  const el = $('#mini-intro');
  el.style.setProperty('--mc', info.color);
  $('#mi-tag').textContent = info.tag;
  $('#mi-title').textContent = info.title;
  $('#mi-desc').textContent = info.desc;
  $('#mi-emblem').innerHTML = ICONS[info.icon] || '';
  $('#mi-steps').innerHTML = info.steps.map((st, idx) =>
    '<div class="mi-step"><div class="mi-step-num">' + (idx + 1) + '</div><span>' + st + '</span></div>'
  ).join('');
  el.hidden = false;
  $('#card').classList.remove('on');
  $('#mini-practice-bar').hidden = true;
  $('#hud').hidden = true;
  $('#pad').hidden = true;
  if (G.vis.showcaseProp) G.vis.showcaseProp.removeFromParent();
  const prop = (() => {
    if (id === 'ayam') {
      const c = makeChicken3D(); c.scale.setScalar(1.05); return c;
    }
    if (id === 'panas') {
      const b = makeHotBalloon3D(); b.scale.setScalar(0.82); return b;
    }
    if (id === 'licin') {
      const ig = new THREE.Group();
      const crystal = mesh(new THREE.OctahedronGeometry(0.55, 0), mat(0x38bdf8, { emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.88 }), ig, 0, 0.35, 0);
      crystal.scale.set(0.95, 1.25, 0.95);
      mesh(new THREE.RingGeometry(0.62, 0.82, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.75 }), ig, 0, -0.1, 0);
      return ig;
    }
    if (id === 'tarkam') {
      const bg = new THREE.Group();
      mesh(ball(0.52, 20), mat(0xffffff, { roughness: 0.35 }), bg, 0, 0.32, 0);
      mesh(new THREE.TorusGeometry(0.51, 0.04, 10, 24), mat(0xf97316, { roughness: 0.3 }), bg, 0, 0.32, 0);
      const t2 = mesh(new THREE.TorusGeometry(0.51, 0.04, 10, 24), mat(0x14243d, { roughness: 0.4 }), bg, 0, 0.32, 0);
      t2.rotation.y = Math.PI / 2;
      return bg;
    }
    const sg = new THREE.Group();
    mesh(box(0.52, 0.1, 1.05, 0.05), mat(0xffffff), sg, 0, 0.25, 0);
    mesh(box(0.54, 0.14, 0.18, 0.03), mat(0xef3f4f), sg, 0, 0.35, 0.08);
    sg.rotation.z = 0.24; sg.rotation.x = 0.12;
    sg.scale.setScalar(1.08);
    return sg;
  })();
  // Place cleanly above arena props so never blocked by kentongan/bamboo
  prop.position.set(0, 1.72, 0);
  G.group.add(prop);
  G.vis.showcaseProp = prop;
  speakMini(id);
}

function closeMiniIntro() {
  if (!G) return;
  G.miniIntroActive = false;
  if ($('#mini-intro')) $('#mini-intro').hidden = true;
  stopMiniVoice();
  if (G.vis && G.vis.showcaseProp) { G.vis.showcaseProp.removeFromParent(); G.vis.showcaseProp = null; }
}

function startMiniPractice() {
  if (!G) return;
  closeMiniIntro();
  G.miniPractice = true;
  G.sim.practice = true;
  G.intro = 0;
  $('#card').classList.remove('on');
  $('#hud').hidden = true;
  $('#pad').hidden = !TOUCH;
  $('#mini-practice-bar').hidden = false;
  Snd.play('beep_hi', 0.6, 1.1);
}

function startMiniFromShowcase() {
  if (!G) return;
  closeMiniIntro();
  G.miniPractice = false;
  G.sim.practice = false; G.sim.ring = null; G.sim.gol = null; G.sim.miniSet = false; G.sim.event = null; G.sim.eventCool = 0.45; G.sim.time = Math.max(G.sim.time, 90);
  $('#mini-practice-bar').hidden = true;
  $('#hud').hidden = false;
  $('#pad').hidden = !TOUCH;
  G.intro = 3.95;
  G.count = 4;
  Snd.countVoice(3);
}

/* ==================== PENGATURAN ==================== */
const $ = s => document.querySelector(s);
const SET = { vol: 0.8, music: true, quality: 'auto', vibrate: true, subs: true, shake: true, cards: true, seen: false };
try { Object.assign(SET, JSON.parse(localStorage.getItem('byur.set') || '{}')); } catch (e) {}
const saveSet = () => { try { localStorage.setItem('byur.set', JSON.stringify(SET)); } catch (e) {} };
const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
const vibrate = ms => { if (SET.vibrate && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } };

/* ==================== IKON SVG FLAT (tanpa emot & tanpa outline) ==================== */
const ICONS = {
  bag: '<svg viewBox="0 0 24 24"><path d="M9 5h6l-1 2.5q5 1.8 4.5 6.8a6.5 6.5 0 0 1-13 0Q5 9.3 10 7.5z" fill="#32b9ff"/><rect x="8.5" y="6.2" width="7" height="2" rx="1" fill="#ff4d5e"/><ellipse cx="9.6" cy="13.5" rx="1.6" ry="2.8" fill="#fff" opacity=".55"/></svg>',
  drop: '<svg viewBox="0 0 24 24"><path d="M12 2.5C9.5 6.5 5.5 10.2 5.5 14a6.5 6.5 0 0 0 13 0c0-3.8-4-7.5-6.5-11.5z" fill="#20b8ff"/><ellipse cx="9.8" cy="13.5" rx="1.4" ry="2.4" fill="#fff" opacity=".5"/></svg>',
  sandal: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="5.5" fill="#7bd35b"/><path d="M7.5 11.2L12 7.2l4.5 4-1.6 1.5L12 10.2l-2.9 2.5z" fill="#fff"/></svg>',
  dash: '<svg viewBox="0 0 24 24"><path d="M13.5 2L5 13h6l-1 9 9-11h-6l.5-9z" fill="#ffb703"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#22b562"/><path d="M7.2 12.4l3.1 3.1 6.5-6.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 2.5l8 3.2v5.8c0 5-3.4 8.6-8 10.5-4.6-1.9-8-5.5-8-10.5V5.7l8-3.2z" fill="#ffc933"/><path d="M12 5.5l5 2v4c0 3.2-2.1 5.6-5 7v-13z" fill="#ffe27a" opacity=".55"/></svg>',
  panci: '<svg viewBox="0 0 24 24"><circle cx="9.5" cy="12" r="6.5" fill="#b8c4d0"/><circle cx="9.5" cy="12" r="4" fill="#dce4ec"/><rect x="15" y="10.4" width="7" height="3.2" rx="1.6" fill="#4f5d70"/></svg>',
  es: '<svg viewBox="0 0 24 24"><polygon points="12,2 20.5,12 12,22 3.5,12" fill="#47e6ff"/><polygon points="12,5 17,12 12,12" fill="#b9f8ff" opacity=".75"/></svg>',
  sabun: '<svg viewBox="0 0 24 24"><rect x="3" y="9" width="15" height="10" rx="4" fill="#e8f7ff"/><circle cx="18.5" cy="6.8" r="2.8" fill="#8be0ff"/><circle cx="14.2" cy="5.2" r="1.6" fill="#c7f2ff"/></svg>',
  jumbo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13.5" r="8" fill="#ef3f4f"/><rect x="8.8" y="2.8" width="6.4" height="3.2" rx="1.4" fill="#ffc933"/><ellipse cx="9" cy="11.5" rx="1.6" ry="2.8" fill="#fff" opacity=".4"/></svg>',
  pantul: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="#52d645"/><rect x="5" y="10.8" width="14" height="2.4" rx="1.2" fill="#fff" opacity=".8"/></svg>',
  ganda: '<svg viewBox="0 0 24 24"><circle cx="9" cy="13.5" r="6" fill="#d946ef"/><circle cx="15.2" cy="10.5" r="6" fill="#f0abfc"/></svg>',
  dorong: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="#00b4f0"/><path d="M7.5 12h8.2m-3.2-3.5l3.8 3.5-3.8 3.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  organik: '<svg viewBox="0 0 24 24"><path d="M5 19c4-1 13-5 14-14-9 1-13 10-14 14z" fill="#28a75e"/><path d="M6.5 17.5L14 10" stroke="#c7f7d8" stroke-width="1.8" stroke-linecap="round"/></svg>',
  anorganik: '<svg viewBox="0 0 24 24"><rect x="7.5" y="6.5" width="9" height="14.5" rx="2.5" fill="#f5b400"/><rect x="9.5" y="3" width="5" height="3.5" rx="1" fill="#1b74d8"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v9l-8 4-8-4V8z" fill="#ffc933"/><path d="M12 12l8-4v9l-8 4V12z" fill="#f0a800"/><path d="M4 8l8 4 8-4-8-4-8 4z" fill="#ffe175"/></svg>',
  galon: '<svg viewBox="0 0 24 24"><rect x="5.5" y="7" width="13" height="14.5" rx="3.2" fill="#2ca4f4"/><rect x="8.8" y="2.8" width="6.4" height="4.2" rx="1.2" fill="#1563be"/></svg>',
  jumbo_g: '<svg viewBox="0 0 24 24"><rect x="2.5" y="8" width="8.5" height="13" rx="2.2" fill="#1563be"/><rect x="13" y="8" width="8.5" height="13" rx="2.2" fill="#2ca4f4"/></svg>',
  kasur: '<svg viewBox="0 0 24 24"><rect x="2.5" y="9" width="19" height="10" rx="3" fill="#fff0d4"/><rect x="6.2" y="9" width="2.4" height="10" fill="#e04352"/><rect x="10.8" y="9" width="2.4" height="10" fill="#e04352"/><rect x="15.4" y="9" width="2.4" height="10" fill="#e04352"/></svg>',
  meja: '<svg viewBox="0 0 24 24"><rect x="2.5" y="7" width="19" height="4.2" rx="1.4" fill="#9c6639"/><rect x="5.2" y="11" width="2.8" height="9" rx="1" fill="#734824"/><rect x="16" y="11" width="2.8" height="9" rx="1" fill="#734824"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12,2 15.1,8.6 22.2,9.5 17,14.4 18.4,21.5 12,18 5.6,21.5 7,14.4 1.8,9.5 8.9,8.6" fill="#ffc933"/></svg>',
  star_off: '<svg viewBox="0 0 24 24"><polygon points="12,2 15.1,8.6 22.2,9.5 17,14.4 18.4,21.5 12,18 5.6,21.5 7,14.4 1.8,9.5 8.9,8.6" fill="#cfd8e3"/></svg>',
  fire: '<svg viewBox="0 0 24 24"><path d="M12.8 2.2c.4 3.2-1.8 5.2-1.8 5.2S10 5.4 8.5 5.4c0 2.8-3 4.8-3 8.6a6.5 6.5 0 0 0 13 0c0-4.9-3.6-7.6-5.7-11.8z" fill="#ffcf33"/><path d="M12 10.5c-.8 1.5-2.5 2.7-2.5 4.6a2.5 2.5 0 0 0 5 0c0-1.9-1.7-3.1-2.5-4.6z" fill="#ff5a2a"/></svg>',
  crown: '<svg viewBox="0 0 24 24"><path d="M3 18L2 7l5.5 4.2L12 4l4.5 7.2L22 7l-1 11H3z" fill="#ffc933"/><rect x="3.5" y="18.2" width="17" height="3" rx="1.5" fill="#f09c00"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10.5" rx="3" fill="#64748b"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="#64748b" stroke-width="2.6" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.7" fill="#fff"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.8" fill="#1e9bff"/><rect x="8.2" y="5" width="7.6" height="12" rx="1" fill="#dff4ff"/><circle cx="12" cy="19.1" r="1.1" fill="#fff"/></svg>',
  kb: '<svg viewBox="0 0 24 24"><rect x="2.5" y="6.5" width="19" height="11" rx="2.6" fill="#334155"/><rect x="5" y="9" width="2.4" height="2" rx=".5" fill="#fff"/><rect x="8.8" y="9" width="2.4" height="2" rx=".5" fill="#fff"/><rect x="12.6" y="9" width="2.4" height="2" rx=".5" fill="#fff"/><rect x="16.4" y="9" width="2.6" height="2" rx=".5" fill="#fff"/><rect x="6.5" y="13" width="11" height="2.2" rx=".8" fill="#ffc933"/></svg>',
  bot: '<svg viewBox="0 0 24 24"><rect x="4.5" y="7" width="15" height="12" rx="4" fill="#64748b"/><circle cx="9.5" cy="13" r="1.8" fill="#5ce1ff"/><circle cx="14.5" cy="13" r="1.8" fill="#5ce1ff"/><rect x="11" y="3" width="2" height="4" rx="1" fill="#94a3b8"/><circle cx="12" cy="2.8" r="1.6" fill="#ffc933"/></svg>',
  think: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#ffc933"/><circle cx="8.8" cy="10.2" r="1.4" fill="#14243d"/><circle cx="15.2" cy="10.2" r="1.4" fill="#14243d"/><rect x="8.5" y="14.6" width="7" height="2.2" rx="1.1" fill="#14243d"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8.5" y="7.5" width="11" height="13" rx="2.5" fill="#14243d"/><rect x="4.5" y="3.5" width="11" height="13" rx="2.5" fill="#20b8ff"/></svg>',
  chicken: '<svg viewBox="0 0 32 32"><path d="M13 4c2-2 5-1.5 6 1 2-.5 3.5 1 2.5 3-1 1.5-2.5 1.5-3.5 1H13z" fill="#e63946"/><ellipse cx="16" cy="18" rx="9" ry="8" fill="#fff7e6"/><circle cx="20" cy="11" r="5" fill="#fff7e6"/><polygon points="24,10 29,11.5 24,13" fill="#ff9f1c"/><circle cx="21.2" cy="10" r="1.2" fill="#14243d"/><ellipse cx="14" cy="18.5" rx="4.5" ry="3" fill="#f0d9b5"/><path d="M13 25v4M19 25v4" stroke="#ff9f1c" stroke-width="2.4" stroke-linecap="round"/></svg>',
  balloon: '<svg viewBox="0 0 24 24"><path d="M12 2c4.4 0 7.5 3.5 7.5 7.8 0 4.5-3.2 8.2-7.5 8.2s-7.5-3.7-7.5-8.2C4.5 5.5 7.6 2 12 2z" fill="#ff4d6d"/><polygon points="10.2,18 12,20.8 13.8,18" fill="#ff4d6d"/><ellipse cx="9.2" cy="7.5" rx="1.5" ry="2.8" fill="#fff" opacity=".55"/></svg>',
  wheel: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ff5a2a"/><path d="M32 32L32 4A28 28 0 0 1 56 18z" fill="#ffc933"/><path d="M32 32L56 18A28 28 0 0 1 56 46z" fill="#20c4ff"/><path d="M32 32L56 46A28 28 0 0 1 32 60z" fill="#52e046"/><path d="M32 32L32 60A28 28 0 0 1 8 46z" fill="#d946ef"/><path d="M32 32L8 46A28 28 0 0 1 8 18z" fill="#ff8f1f"/><circle cx="32" cy="32" r="8" fill="#fff"/></svg>'
};

/* ikon kartu skor: bentuk tebal, flat cerah, tanpa garis tepi */
(() => {
  const svg = (body, a, b) => '<svg viewBox="0 0 32 32"><defs><linearGradient id="g' + a.slice(1) + '" x1="0" y1="0" x2="0" y2="1"><stop stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient></defs><g fill="url(#g' + a.slice(1) + ')">' + body + '</g></svg>';
  Object.assign(ICONS, {
    bag: svg('<path d="M12 10C4 14 3 22 6 26q10 7 20 0c3-4 2-12-6-16l4-7-6 3-2-4-2 4-6-3z"/><rect x="10" y="8" width="12" height="4" rx="2" fill="#ff4d5e"/><ellipse cx="10" cy="19" rx="2" ry="4" fill="#fff" opacity=".6"/>', '#9ee8ff', '#1597e5'),
    drop: svg('<path d="M11 2h10v9h9v10h-9v9H11v-9H2V11h9z"/><circle cx="16" cy="16" r="4" fill="#fff"/>', '#6fe3ff', '#0876d8'),
    sandal: svg('<rect x="7" y="1" width="18" height="30" rx="9"/><path d="M8 15L16 6l8 9-3 2-5-6-5 6z" fill="#e4213f"/>', '#ffffff', '#9fc6ee'),
    dash: svg('<path d="M19 1L5 18h9l-3 13 16-19h-9z"/>', '#ffe966', '#ff9500'),
    check: svg('<circle cx="16" cy="16" r="14"/><path d="M9.5 16.5l4.2 4.2 8.8-9.2" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>', '#5be882', '#1fa855')
  });
})();
const ico = (name, txt = '') => '<span class="st">' + (ICONS[name] || '') + (txt !== '' ? '<span>' + txt + '</span>' : '') + '</span>';
const inlineIco = (name, cls = 'ui-ico') => '<span class="' + cls + '" aria-hidden="true">' + (ICONS[name] || '') + '</span>';

/* ==================== AUDIO: BGM asli + SFX MP3 tertanam offline ==================== */
const Snd = {
  ctx: null, master: null, buffers: {}, bgmEl: null, bgmList: [], bgmIdx: 0, bgmTenseEl: null, rainEl: null, loading: false, tension: 0, musicOn: false, baseRate: 1.0, tenseMix: 0,
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain();
    this.master.gain.value = SET.vol;
    this.master.connect(c.destination);
    const bank = window.BYUR_AUDIO || {};
    const bgmKeys = Object.keys(bank).filter(k => k === 'bgm' || /^bgm_\d+$/.test(k)).sort((a, b) => (a === 'bgm' ? 1 : +a.slice(4)) - (b === 'bgm' ? 1 : +b.slice(4)));
    this.bgmList = bgmKeys.map(k => {
      const a = new Audio(bank[k]);
      a.loop = bgmKeys.length === 1;
      a.preload = 'auto';
      a.setAttribute('playsinline', '');
      a.playbackRate = 1.0;
      a.volume = Math.min(1, SET.vol * 0.48);
      a.addEventListener('ended', () => {
        if (!this.musicOn || !SET.music) return;
        if (this.bgmList.length > 1) this.nextTrack();
        else { a.currentTime = 0; this.safePlay(a, 'bgmPending'); }
      });
      return a;
    });
    if (this.bgmList.length) {
      this.bgmIdx = Math.floor(Math.random() * this.bgmList.length);
      this.bgmEl = this.bgmList[this.bgmIdx];
    }
    if (bank.bgm_tense) {
      this.bgmTenseEl = new Audio(bank.bgm_tense);
      this.bgmTenseEl.loop = true;
      this.bgmTenseEl.preload = 'auto';
      this.bgmTenseEl.setAttribute('playsinline', '');
      this.bgmTenseEl.playbackRate = 1.0;
      this.bgmTenseEl.volume = 0;
      this.bgmTenseEl.addEventListener('ended', () => {
        if (this.musicOn && SET.music && this.tenseMix > 0.02) {
          this.bgmTenseEl.currentTime = 0;
          this.bgmTenseEl.play().catch(() => {});
        }
      });
    }
    if (bank.rain) {
      this.rainEl = new Audio(bank.rain);
      this.rainEl.loop = true;
      this.rainEl.volume = Math.min(1, SET.vol * 0.35);
    }
    if (!this.loading) {
      this.loading = true;
      for (const [k, uri] of Object.entries(bank)) {
        if (k === 'bgm' || /^bgm_\d+$/.test(k) || k === 'bgm_tense' || k === 'rain' || k === 'tut_story') continue;
        try {
          const bin = atob(uri.split(',')[1]);
          const u8 = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
          c.decodeAudioData(u8.buffer, buf => { this.buffers[k] = buf; }, () => {});
        } catch (e) {}
      }
    }
  },
  setVol(v) {
    const cv = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.value = cv;
    if (this.bgmEl) this.bgmEl.volume = Math.min(1, cv * 0.48);
    if (this.bgmList) this.bgmList.forEach(a => { a.volume = Math.min(1, cv * 0.48); });
    if (this.rainEl) this.rainEl.volume = Math.min(1, cv * 0.35);
    if (this.storyEl) this.storyEl.volume = Math.min(1, cv * 0.95);
    if (this.ttsEl) this.ttsEl.volume = Math.min(1, cv * 0.95);
    if (_miniVoiceEl) _miniVoiceEl.volume = Math.min(1, cv);
  },
  play(name, gain = 0.85, rate = 1) {
    const c = this.ctx, buf = this.buffers[name];
    if (c && c.state === 'suspended') c.resume().catch(() => {});
    if (c && buf && c.state === 'running') {
      const src = c.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      const g = c.createGain();
      g.gain.value = gain;
      src.connect(g).connect(this.master);
      src.start(0);
      return;
    }
    const uri = (window.BYUR_AUDIO || {})[name];
    if (!uri) return;
    try {
      const a = new Audio(uri);
      a.volume = Math.max(0, Math.min(1, SET.vol * gain));
      a.playbackRate = rate;
      a.play().catch(() => {});
    } catch (e) {}
  },
  place() { this.play('place', 0.72, 0.94 + Math.random() * 0.12); },
  stretch() {},
  byur(chain = 0) { this.play('byur', 1.0, Math.pow(2, Math.min(chain, 6) / 24) * (0.95 + Math.random() * 0.1)); },
  crate() { this.play('crate', 0.85, 0.92 + Math.random() * 0.16); },
  kentong() { this.play('kentong', 0.85); },
  freeze() { this.play('freeze', 0.9); },
  dash() { this.play('dash', 0.65); },
  slip() { this.play('slip', 0.65); },
  wet() { this.play('wet', 0.9); },
  nyaris() { this.play('pickup', 0.75, 1.25); },
  pickup() { this.play('pickup', 0.8); },
  saved() { this.play('saved', 0.85); },
  wrong() { this.play('wrong', 0.75); },
  beep(hi) { this.play(hi ? 'beep_hi' : 'beep', 0.75); },
  curCountSrc: null,
  curCountAudio: null,
  stopCountVoice() {
    try { if (this.curCountSrc) { this.curCountSrc.stop(); this.curCountSrc.disconnect(); } } catch (e) {}
    this.curCountSrc = null;
    try { if (this.curCountAudio) { this.curCountAudio.pause(); this.curCountAudio.currentTime = 0; } } catch (e) {}
    this.curCountAudio = null;
  },
  countVoice(n) {
    this.stopCountVoice();
    const key = n === 3 ? 'count_3' : n === 2 ? 'count_2' : n === 1 ? 'count_1' : 'count_byur';
    const c = this.ctx, buf = this.buffers[key];
    if (c && c.state === 'suspended') c.resume().catch(() => {});
    if (c && buf && c.state === 'running') {
      const src = c.createBufferSource();
      src.buffer = buf;
      const g = c.createGain();
      g.gain.value = 1.05;
      src.connect(g).connect(this.master);
      this.curCountSrc = src;
      src.onended = () => { if (this.curCountSrc === src) this.curCountSrc = null; };
      src.start(0);
      return;
    }
    const uri = (window.BYUR_AUDIO || {})[key];
    if (uri) {
      try {
        const a = new Audio(uri);
        a.volume = Math.max(0, Math.min(1, SET.vol * 1.0));
        this.curCountAudio = a;
        a.onended = () => { if (this.curCountAudio === a) this.curCountAudio = null; };
        a.play().catch(() => {});
        return;
      } catch (e) {}
    }
    this.beep(n === 0);
  },
  storyEl: null,
  playStory(on) {
    const bank = window.BYUR_AUDIO || {};
    if (!on) { if (this.storyEl) { this.storyEl.pause(); this.storyEl.currentTime = 0; } return; }
    if (!bank.tut_story) return;
    if (!this.storyEl) { this.storyEl = new Audio(bank.tut_story); this.storyEl.setAttribute('playsinline', ''); }
    this.storyEl.currentTime = 0;
    this.storyEl.volume = Math.min(1, SET.vol * 0.95);
    this.storyEl.play().catch(() => {});
  },
  ttsLast: 0,
  ttsCd: {},
  ttsEl: null,
  tts(key, cd = 8) {
    if (SET.vol <= 0) return;
    const now = performance.now() / 1000;
    if (now - this.ttsLast < 3.2 || now - (this.ttsCd[key] || 0) < cd) return;
    const uri = (window.BYUR_AUDIO || {})[key];
    if (!uri) return;
    this.ttsLast = now; this.ttsCd[key] = now;
    try {
      if (this.ttsEl) { this.ttsEl.pause(); this.ttsEl = null; }
      const a = new Audio(uri);
      a.volume = Math.max(0, Math.min(1, SET.vol * 0.95));
      this.ttsEl = a;
      a.onended = () => { if (this.ttsEl === a) this.ttsEl = null; };
      a.play().catch(() => {});
    } catch (e) {}
  },
  click() { this.play('click', 0.72); },
  hover() { this.play('hover', 0.42); },
  drip() { this.play('place', 0.4, 1.65); },
  win() { this.play('win', 0.95); },
  thunder() { this.play('thunder', 0.85); },
  tone() {},
  hiss() {},
  rain(on) {
    if (!this.rainEl) return;
    if (on) { this.rainEl.volume = Math.min(1, SET.vol * 0.35); this.rainEl.play().catch(() => {}); }
    else { this.rainEl.pause(); }
  },
  triggerTension(sec = 7) {
    this.tension = Math.max(this.tension, sec);
  },
  bgmPending: false,
  tensePending: false,
  safePlay(el, flag) {
    if (!el || !el.paused || this[flag]) return;
    this[flag] = true;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => { this[flag] = false; }).catch(() => { this[flag] = false; });
    } else {
      this[flag] = false;
    }
  },
  nextTrack() {
    if (!this.bgmList || this.bgmList.length <= 1) return;
    const prev = this.bgmEl;
    if (prev) { try { prev.pause(); prev.currentTime = 0; } catch (e) {} }
    this.bgmIdx = (this.bgmIdx + 1) % this.bgmList.length;
    this.bgmEl = this.bgmList[this.bgmIdx];
    this.bgmEl.playbackRate = 1.0;
    this.bgmEl.currentTime = 0;
    this.bgmPending = false;
    if (this.musicOn && SET.music && this.tenseMix < 0.98) {
      this.bgmEl.volume = Math.max(0, Math.min(1, SET.vol * 0.5 * (1 - this.tenseMix)));
      this.safePlay(this.bgmEl, 'bgmPending');
    }
  },
  updateMusic(dt, forceTense = false) {
    if (!this.musicOn || !SET.music) {
      if (this.bgmEl && !this.bgmEl.paused) this.bgmEl.pause();
      if (this.bgmTenseEl && !this.bgmTenseEl.paused) this.bgmTenseEl.pause();
      return;
    }
    this.tension = Math.max(0, this.tension - dt);
    const wantTense = forceTense || this.tension > 0;
    const target = wantTense ? 1 : 0;
    this.tenseMix += (target - this.tenseMix) * Math.min(1, dt * (wantTense ? 3.2 : 1.2));
    const maxV = Math.min(1, SET.vol * 0.5);
    if (this.bgmEl) {
      if (this.bgmEl.playbackRate !== 1.0) this.bgmEl.playbackRate = 1.0;
      this.bgmEl.volume = Math.max(0, Math.min(1, maxV * (1 - this.tenseMix)));
      if (this.tenseMix < 0.98) this.safePlay(this.bgmEl, 'bgmPending');
    }
    if (this.bgmTenseEl) {
      if (this.bgmTenseEl.playbackRate !== 1.0) this.bgmTenseEl.playbackRate = 1.0;
      this.bgmTenseEl.volume = Math.max(0, Math.min(1, maxV * this.tenseMix));
      if (this.tenseMix > 0.02) this.safePlay(this.bgmTenseEl, 'tensePending');
      else if (this.tenseMix <= 0.008 && !this.bgmTenseEl.paused) this.bgmTenseEl.pause();
    }
  },
  music(on, bpm = 120) {
    this.musicOn = !!on;
    this.baseRate = 1.0;
    if (on && SET.music) {
      if (bpm >= 135) this.triggerTension(4);
      this.updateMusic(0.05, false);
    } else {
      if (this.bgmEl && !this.bgmEl.paused) this.bgmEl.pause();
      if (this.bgmTenseEl && !this.bgmTenseEl.paused) this.bgmTenseEl.pause();
    }
  }
};

/* ==================== RENDERER ==================== */
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.88;
$('#stage').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 200);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = null;
const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
WORLD_ENV.map = envMap;
CHAR_RENDERER = renderer;
const hemi = new THREE.HemisphereLight(0xffffff, 0x886644, 1);
const sun = new THREE.DirectionalLight(0xffffff, 2.5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 10, bottom: -10, near: 1, far: 50 });
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.025;
const rim = new THREE.DirectionalLight(0xffdfb0, 0.85); rim.position.set(8, 4.5, -9);
scene.add(hemi, sun, rim);

let composer, bloom, high = true;
function setupComposer() {
  const rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.55, 0.98);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}
setupComposer();
function applyQuality(q) {
  high = q === 'high' || (q === 'auto' && !TOUCH);
  renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 1.75 : 1.25));
  sun.shadow.mapSize.set(high ? 2048 : 1024, high ? 2048 : 1024);
  if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; }
  resize();
}

let world = null, G = null, match = null;
let screen = 'boot';

function setTheme(th) {
  window.__byTema?.(th.sky[0]);
  const c = document.createElement('canvas'); c.width = 512; c.height = 256;
  const g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, th.sky[0]); gr.addColorStop(0.75, th.sky[1]);
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  ((G, T) => {for(let i=0;i<150;i++){let n=parseInt(T.sky[0].slice(1,3),16)<40,x=Math.random()*512,y=Math.random()*(n?200:130),r=n?.4+Math.random():6+Math.random()*20;G.fillStyle=n?'rgba(255,255,230,.8)':'rgba(255,252,244,.09)';G.beginPath();G.ellipse(x,y,r*(n?1:2.2),r*(n?1:.6),0,0,7);G.fill();}let U=G.createRadialGradient(80,30,4,80,30,190);U.addColorStop(0,'rgba(255,236,180,.75)');U.addColorStop(1,'rgba(255,236,180,0)');G.fillStyle=U;G.fillRect(0,0,512,256);})(g, th);
  if (scene.background && scene.background.dispose) scene.background.dispose();
  scene.background = new THREE.CanvasTexture(c); scene.background.colorSpace = THREE.SRGBColorSpace;
  scene.fog = new THREE.Fog(th.fog, 38, 80);
  const isNight = parseInt(th.sky[0].slice(1, 3), 16) < 40;
  hemi.color.set(th.hemi[0]).lerp(new THREE.Color(isNight ? 0x6ea8ff : 0xffe4b8), isNight ? 0.15 : 0.25);
  hemi.groundColor.set(th.hemi[1]).lerp(new THREE.Color(0x9f6b43), 0.22);
  hemi.intensity = th.hemi[2] * (isNight ? 1.55 : 1.72);
  sun.color.set(th.sun).lerp(new THREE.Color(isNight ? 0x99c7ff : 0xffcb80), isNight ? 0.1 : 0.35);
  sun.intensity = th.sunI * (isNight ? 1.3 : 1.48);
  sun.position.set(th.dir[0], Math.max(5.5, th.dir[1] * 0.82), th.dir[2]);
  rim.color.set(isNight ? 0x7ec8ff : 0xffd79e);
  rim.intensity = isNight ? 0.75 : 0.88;
  renderer.toneMappingExposure = th.exposure ? Math.min(1.06, th.exposure * 0.96) : 0.96;
}
function seaArena() {
  const r = world.root; r.clear(); world.live.length = 0; world.bulbs.length = 0; world.level = -6;
  const add = (g, c, x, y, z, o) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5 }, o))); m.position.set(x, y, z); m.receiveShadow = true; r.add(m); return m; };
  const sea = add(new THREE.PlaneGeometry(120, 90), 0x1593b8, 0, -0.45, 0, { roughness: 0.15, metalness: 0.2 }); sea.rotation.x = -Math.PI / 2;
  const raft = new THREE.Group(); r.add(raft);
  const part = (w, h, d, c, x, y, z) => { const m = add(new THREE.BoxGeometry(w, h, d), c, x, y, z); raft.add(m); return m; };
  for (let i = 0; i < 12; i++) part(1 / 12 - 0.004, 0.3, 1, i % 2 ? 0x67d3ea : 0x8ee4f2, -0.5 + (i + 0.5) / 12, -0.15, 0).material.roughness = 0.12;
  for (const s of [-1, 1]) { part(1, 0.08, 0.025, 0xffc933, 0, 0.01, s * 0.49); part(0.018, 0.08, 1, 0xffc933, s * 0.491, 0.01, 0); }
  const waves = [];
  for (let i = 0; i < 46; i++) { const a = i * 2.4, d = 8 + (i * 7 % 13); const w = add(new THREE.TorusGeometry(0.45, 0.035, 6, 16, Math.PI), 0xe9fbff, Math.cos(a) * d * 1.3, -0.43, Math.sin(a) * d * 0.8); w.rotation.x = -Math.PI / 2; waves.push(w); }
  world.live.push({ f: t => {
    const R = G && G.sim && G.sim.ring, hx = R ? R.hx : world.W / 2 - 0.3, hz = R ? R.hz : world.H / 2 - 0.3;
    raft.scale.set(hx * 2 + 0.4, 1, hz * 2 + 0.4);
    waves.forEach((w, i) => { w.position.y = -0.45 + Math.sin(t * 2 + i) * 0.05; });
    const korban = G && G.sim ? G.sim.players.filter(p => !p.alive) : [];
    sharks.forEach((s, i) => {
      const k = korban[i % (korban.length || 1)];
      const ox = k ? wx(k.x) : 0, oz = k ? wz(k.y) : 0, rx = k ? 1.1 : hx + 1.3 + i * 0.5, rz = k ? 1.1 : hz + 1.1 + i * 0.4;
      const a = t * (k ? 2.2 : 0.55) + i * 2.1;
      s.position.set(ox + Math.cos(a) * rx, -0.42 + Math.sin(t * 3 + i) * 0.04, oz + Math.sin(a) * rz);
      s.rotation.y = Math.atan2(-Math.sin(a) * rx, Math.cos(a) * rz);
    });
  } });
  const sharks = [0, 1, 2].map(() => {
    const s = new THREE.Group(); r.add(s); s.scale.setScalar(1.6);
    const part = (g, c, x, y, z) => { const m = add(g, c, x, y, z); s.add(m); return m; };
    part(new THREE.SphereGeometry(0.34, 14, 10), 0x4a5d73, 0, -0.04, 0).scale.set(0.7, 0.55, 2);
    const fin = part(new THREE.ConeGeometry(0.24, 0.6, 4), 0x5b7089, 0, 0.36, -0.05); fin.scale.x = 0.3; fin.rotation.x = -0.35;
    const tail = part(new THREE.ConeGeometry(0.18, 0.45, 4), 0x5b7089, 0, 0.14, -0.72); tail.scale.x = 0.3; tail.rotation.x = -0.6;
    return s;
  });
}

function pitchArena() {
  const r = world.root; r.clear(); world.live.length = 0; world.bulbs.length = 0; world.level = -12;
  const add = (g, c, x, y, z) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); m.position.set(x, y, z); m.receiveShadow = true; r.add(m); return m; };
  const hx = world.W / 2 - 0.4, hz = world.H / 2 - 0.4, w = 1.7;
  add(new THREE.BoxGeometry(60, 0.1, 45), 0x8a6b47, 0, -0.12, 0);
  for (let i = 0; i < 10; i++) add(new THREE.BoxGeometry(hx / 5, 0.1, hz * 2), i % 2 ? 0x4f9d45 : 0x5cad4f, -hx + (i + 0.5) * hx / 5, -0.05, 0);
  const mid = add(new THREE.TorusGeometry(1.4, 0.04, 6, 40), 0xffffff, 0, 0.01, 0); mid.rotation.x = -Math.PI / 2;
  add(new THREE.BoxGeometry(0.07, 0.02, hz * 2), 0xffffff, 0, 0.01, 0);
  const gates = [];
  for (let side = 0; side < 4; side++) {
    const hor = side > 1, sg = side % 2 ? 1 : -1, col = KIDS[match.players[side].kid].color, len = (hor ? hx : hz) - w;
    const put = (along, size, c, h) => add(new THREE.BoxGeometry(hor ? size : 0.25, h, hor ? 0.25 : size), c, hor ? along : sg * hx, h / 2, hor ? sg * hz : along);
    for (const e of [-1, 1]) { put(e * (w + len / 2), len, 0xf3e9d2, 0.35); put(e * w, 0.25, col, 1); }
    put(0, w * 2, col, 0.04);
    const closed = put(0, w * 2, 0x94a3b8, 0.65); closed.visible = false;
    gates.push(closed);
  }
  const balls = [0, 1, 2].map(() => { const b = add(new THREE.IcosahedronGeometry(0.36, 1), 0xffffff, 0, 0.36, 0); b.material.flatShading = true; const t = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 6, 20), new THREE.MeshStandardMaterial({ color: 0x14243d })); b.add(t); return b; });
  let lastT = null;
  world.live.push({ f: t => {
    const dt = lastT == null ? 0.016 : Math.min(0.05, Math.max(0, t - lastT)); lastT = t;
    const g = G && G.sim && G.sim.gol;
    gates.forEach((gm, side) => { const p = G && G.sim && G.sim.players[side]; gm.visible = !!(p && !p.alive); });
    balls.forEach((m, i) => {
      const b = g && g.balls[i]; m.visible = !!b;
      if (b) { m.position.set(b.x, 0.36, b.y); m.rotation.x += dt * b.vy * 1.6; m.rotation.z -= dt * b.vx * 1.6; }
    });
  } });
}

function loadWorld(level) {
  if (world) {
    scene.remove(world.root);
    world.root.traverse(o => { if (o.isMesh && o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); });
    geoCache.clear(); matCache.clear();
  }
  world = buildLevel(level);
  world.level = level;
  scene.add(world.root);
  setTheme(world.theme);
}

/* ---------- potret 3D untuk HUD dan pilih anak ---------- */
const PORTRAITS = [];
function makePortraits() {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(256, 300); r.toneMapping = THREE.ACESFilmicToneMapping;
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(28, 256 / 300, 0.1, 20);
  s.add(new THREE.HemisphereLight(0xffffff, 0x99775a, 2.1));
  const d = new THREE.DirectionalLight(0xfff0d8, 2.2); d.position.set(-2, 3, 3); s.add(d);
  c.position.set(0, 1.05, 3.9); c.lookAt(0, 0.8, 0);
  KIDS.forEach((k, i) => {
    const m = makeKid(i, 1);
    m.userData.ring.visible = false; m.userData.tag.visible = false;
    m.children.forEach(o => { if (o.geometry && o.geometry.type === 'RingGeometry') o.visible = false; });
    m.rotation.y = -0.18;
    s.add(m); r.render(s, c); PORTRAITS[i] = r.domElement.toDataURL(); s.remove(m);
  });
  r.dispose(); r.forceContextLoss();
}

/* ==================== KAMERA ==================== */
const camState = { dist: 20, shake: 0, offY: 0 };
function margins() {
  const w = innerWidth, h = innerHeight;
  if (screen !== 'game') return { l: 0, r: 0, t: 0, b: 0 };
  const tut = G && G.sim.tutorial;
  if (!TOUCH) return { l: 8, r: 8, t: 64, b: tut ? 100 : 74 };
  return w > h ? { l: 130, r: 120, t: tut ? 124 : 56, b: 4 } : { l: 4, r: 4, t: tut ? 220 : 130, b: 210 };
}
const PITCH = 55 * Math.PI / 180;
function placeCamera(dist, tx, ty, tz, pitch = PITCH) {
  camera.position.set(tx, ty + Math.sin(pitch) * dist, tz + Math.cos(pitch) * dist);
  camera.lookAt(tx, ty, tz);
}
function fit() {
  if (!world) return;
  const w = innerWidth, h = innerHeight, m = margins();
  camera.aspect = w / h;
  camera.clearViewOffset();
  camera.updateProjectionMatrix();
  const ax = (w - m.l - m.r) / w * 0.99, ay = (h - m.t - m.b) / h * 0.99;
  const pts = [];
  for (const x of [-world.W / 2 - 0.4, world.W / 2 + 0.4]) {
    pts.push(new THREE.Vector3(x, 0, world.H / 2 + 0.3), new THREE.Vector3(x, 0.8, -world.H / 2 - 0.5));
  }
  let lo = 6, hi = 90;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    placeCamera(mid, 0, 0, 0);
    camera.updateMatrixWorld();
    let mx = 0, y0 = 9, y1 = -9;
    for (const p of pts) { const q = p.clone().project(camera); mx = Math.max(mx, Math.abs(q.x)); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); }
    camState.offY = (y0 + y1) / 2;
    if (mx > ax || (y1 - y0) / 2 > ay) lo = mid; else hi = mid;
  }
  camState.dist = hi;
  camState.viewX = (m.r - m.l) / 2;
  camState.viewY = (m.b - m.t) / 2 - camState.offY * h / 2;
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(w, h);
  fit();
}
addEventListener('resize', resize);

/* ==================== EFEK ==================== */
const fxRoot = new THREE.Group(); scene.add(fxRoot);
const dummy = new THREE.Object3D();
function particlePool(n, geo, material, gravity) {
  const im = new THREE.InstancedMesh(geo, material, n);
  im.frustumCulled = false; im.castShadow = false;
  dummy.scale.setScalar(0); dummy.updateMatrix();
  for (let i = 0; i < n; i++) { im.setMatrixAt(i, dummy.matrix); im.setColorAt(i, new THREE.Color(0xffffff)); }
  const data = Array.from({ length: n }, () => ({ life: 0 }));
  let cur = 0;
  scene.add(im);
  return {
    spawn(x, y, z, vx, vy, vz, life, size, color) {
      const i = cur; cur = (cur + 1) % n;
      Object.assign(data[i], { x, y, z, vx, vy, vz, life, max: life, size, rx: Math.random() * 6 });
      if (color != null) { im.setColorAt(i, new THREE.Color(color)); im.instanceColor.needsUpdate = true; }
    },
    update(dt) {
      for (let i = 0; i < n; i++) {
        const p = data[i];
        if (p.life <= 0) continue;
        p.life -= dt; p.vy -= gravity * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
        if (p.y < 0.03) { p.y = 0.03; p.vx *= 0.8; p.vz *= 0.8; p.vy = 0; }
        dummy.position.set(p.x, p.y, p.z);
        dummy.rotation.set(p.rx + p.life * 5, p.life * 3, 0);
        dummy.scale.setScalar(p.life <= 0 ? 0 : p.size * Math.min(1, p.life / p.max * 2.5));
        dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
    },
    clear() { data.forEach((p, i) => { p.life = 0; dummy.scale.setScalar(0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); im.instanceMatrix.needsUpdate = true; }
  };
}
let drops, chips, rainLines, flat = {};
function initEffects() {
  drops = particlePool(900, new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x1a6fb8, emissiveIntensity: 0.45, roughness: 0.1, transparent: true, opacity: 0.88 }), 11);
  chips = particlePool(260, new THREE.BoxGeometry(1, 0.22, 0.7), new THREE.MeshStandardMaterial({ roughness: 0.95 }), 12);
  const frame = canvasTex(128, 128, g => {
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(8, 8, 112, 112);
    g.strokeStyle = '#fff'; g.lineWidth = 11; g.strokeRect(9, 9, 110, 110);
  });
  const water = canvasTex(128, 128, g => {
    const gr = g.createRadialGradient(64, 64, 6, 64, 64, 90);
    gr.addColorStop(0, '#d9f7ff'); gr.addColorStop(0.4, '#45c4ff'); gr.addColorStop(1, '#1466be');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(rnd() * 128, rnd() * 128, R(8, 26), rnd() * 6, rnd() * 6 + 2.5); g.stroke(); }
  });
  const stain = canvasTex(128, 128, g => {
    g.fillStyle = 'rgba(14,30,52,.75)';
    for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(64 + R(-34, 34), 64 + R(-34, 34), R(8, 24), 0, 7); g.fill(); }
  });
  flat.frame = frame; flat.water = water; flat.stain = stain;
  flat.plane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  flat.plane.userData.shared = true;
  const n = 700, pos = new Float32Array(n * 6);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  rainLines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: 0.55 }));
  rainLines.userData.d = Array.from({ length: n }, () => [Math.random() * 18 - 9, Math.random() * 9, Math.random() * 15 - 7.5]);
  rainLines.visible = false; rainLines.frustumCulled = false;
  scene.add(rainLines);
}
function flatPlane(tex, opacity, color) {
  const m = new THREE.Mesh(flat.plane, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity, depthWrite: false, color: color || 0xffffff }));
  fxRoot.add(m);
  return m;
}
const wx = x => x - (world.W - 1) / 2, wz = y => y - (world.H - 1) / 2;
function burst(x, z, n, power = 1) {
  window.__byByur?.(power);
  if (n > 5) for (let i = 0; i < 28; i++) { const q = i / 28 * 6.283, v = (1.5 + Math.random() * 0.7) * power; drops.spawn(x, 0.12, z, Math.cos(q) * v, (0.9 + Math.random() * 0.8) * power, Math.sin(q) * v, 0.45 + Math.random() * 0.25, 0.025 + Math.random() * 0.035, i % 3 ? 0x9de4ff : 0xffffff); }
  for (let i = 0; i < n; i++) drops.spawn(x + (Math.random() - 0.5) * 0.6, 0.2, z + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 2.6 * power, (1.8 + Math.random() * 3) * power, (Math.random() - 0.5) * 2.6 * power, 0.5 + Math.random() * 0.4, 0.03 + Math.random() * 0.055, Math.random() < 0.4 ? 0xe8faff : 0x6fd0ff);
}

/* ==================== TAKARIR & TEKS MELAYANG ==================== */
const floats = [];
function floatText(text, obj, cls, life = 1.2, lift = 1.7) {
  if (cls === 'bubble' && obj) {
    for (let i = floats.length - 1; i >= 0; i--) {
      if (floats[i].obj === obj && floats[i].el.classList.contains('bubble')) {
        floats[i].el.remove();
        floats.splice(i, 1);
      }
    }
  }
  const el = document.createElement('div');
  el.className = 'float ' + cls; el.textContent = text;
  $('#floats').appendChild(el);
  floats.push({ el, obj, life, lift });
}
function fx(iconName, cls) {
  const el = document.createElement('div');
  el.className = 'bigfx ' + cls;
  el.innerHTML = ICONS[iconName] || '';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3100);
}
let hotEl, dark, hen;
function darkness(v) {
  if (!dark) {
    dark = document.createElement('canvas'); dark.className = 'dark'; document.body.appendChild(dark);
    hen = document.createElement('div'); hen.className = 'hen'; hen.innerHTML = ICONS.chicken; document.body.appendChild(hen);
  }
  const ev = G && screen === 'game' && G.sim.event, live = ev && ev.phase === 'active';
  hen.style.display = 'none';
  if (G && G.vis) {
    if (live && ev.ch) {
      if (!G.vis.chicken3d) {
        const chNew = makeChicken3D();
        chNew.scale.setScalar(1.3);
        const halo = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.62, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd426, transparent: true, opacity: 0.9, depthWrite: false }));
        halo.position.y = 0.04;
        chNew.add(halo);
        chNew.userData.halo = halo;
        G.vis.chicken3d = chNew;
        G.group.add(chNew);
      }
      const ch = G.vis.chicken3d; ch.visible = true;
      const cx = wx(ev.ch.x), cz = wz(ev.ch.y);
      const dx = ev.ch.tx - ev.ch.x, dz = ev.ch.ty - ev.ch.y;
      ch.position.set(cx, Math.abs(Math.sin(T * 11)) * 0.14, cz);
      if (Math.abs(dx) + Math.abs(dz) > 0.01) ch.rotation.y = Math.atan2(dx, dz);
      const cu = ch.userData;
      cu.wL.rotation.z = Math.sin(T * 18) * 0.5;
      cu.wR.rotation.z = -Math.sin(T * 18) * 0.5;
      cu.legL.rotation.x = Math.sin(T * 16) * 0.6;
      cu.legR.rotation.x = -Math.sin(T * 16) * 0.6;
      if (cu.halo) cu.halo.scale.setScalar(1 + Math.sin(T * 10) * 0.14);
      if (Math.random() < 0.18) drops.spawn(cx + (Math.random() - 0.5) * 0.4, 0.45, cz + (Math.random() - 0.5) * 0.4, 0, 0.55, 0, 0.45, 0.045, 0xffd426);
    } else if (G.vis.chicken3d) { G.vis.chicken3d.visible = false; }
  }
  const off = live && ev.id === 'lampu';
  dark.style.display = off ? 'block' : 'none';
  if (!off) return;
  if (dark.width !== innerWidth || dark.height !== innerHeight) { dark.width = innerWidth; dark.height = innerHeight; }
  const c = dark.getContext('2d');
  c.fillStyle = 'rgba(5,3,20,.96)'; c.fillRect(0, 0, dark.width, dark.height);
  c.globalCompositeOperation = 'destination-out';
  for (const p of G.sim.players) if (p.alive) {
    v.copy(G.vis.players[p.i].obj.position); v.y += 0.6; v.project(camera);
    const x = (v.x + 1) / 2 * innerWidth, y = (1 - v.y) / 2 * innerHeight, r = Math.min(innerWidth, innerHeight) * 0.13;
    const g = c.createRadialGradient(x, y, r * 0.4, x, y, r);
    g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
/* ---------- basah menetes & lempar kantong ke juara (3D) ---------- */
let dropGeo, dropMat, party = null, clockW = 0;
function water() {
  if (dropGeo) return;
  dropGeo = new THREE.SphereGeometry(1, 10, 8);
  dropMat = new THREE.MeshPhysicalMaterial({ color: 0x55c8ff, roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.85 });
}
function drip(obj, secs) {
  water();
  let g = obj.userData.drip;
  if (!g) {
    g = obj.userData.drip = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(dropGeo, dropMat), a = i * 2.4;
      m.userData = { x: Math.cos(a) * 0.27, z: Math.sin(a) * 0.27, o: (i * 0.37) % 1, top: 0.7 + (i % 5) * 0.16 };
      g.add(m);
    }
    const pud = new THREE.Mesh(dropGeo, dropMat); pud.name = 'pud'; pud.position.y = 0.02; g.add(pud);
    obj.add(g);
  }
  g.userData.t = secs; g.userData.age = 0;
}
function updateDrips(dt) {
  clockW += dt;
  for (const pv of G ? G.vis.players : []) {
    const g = pv && pv.obj.userData.drip;
    if (!g) continue;
    g.userData.t -= dt; g.userData.age += dt; g.visible = g.userData.t > 0;
    for (const m of g.children) {
      if (m.name === 'pud') { const r = Math.min(0.55, g.userData.age * 0.2); m.scale.set(r, 0.015, r); continue; }
      const u = m.userData, k = (clockW * 1.3 + u.o) % 1;
      m.position.set(u.x, u.top * (1 - k * k), u.z);
      m.scale.set(0.028, 0.028 + k * 0.05, 0.028);
    }
  }
}
function lemparJuara() {
  if (!G || G.champ < 0 || party) return;
  water();
  const win = G.vis.players[G.champ].obj, others = G.vis.players.filter((p, i) => p && i !== G.champ).map(p => p.obj);
  const all = [win, ...others];
  const keep = all.map(o => ({ o, p: o.position.clone(), r: o.rotation.clone(), s: o.scale.clone(), v: o.visible }));
  const crown = new THREE.Group(), gold = new THREE.MeshStandardMaterial({ color: 0xffc933, metalness: 0.8, roughness: 0.25 });
  crown.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.1, 20, 1, true), gold));
  gold.side = THREE.DoubleSide;
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.17, 8), gold);
    c.position.set(Math.cos(i * 1.047) * 0.2, 0.12, Math.sin(i * 1.047) * 0.2); crown.add(c);
  }
  win.parent.add(crown);
  const balls = others.map((o, i) => { const m = new THREE.Mesh(dropGeo, dropMat); win.parent.add(m); return { m, i, hit: false }; });
  party = { t: 0, win, others, keep, crown, balls, cam: camera.position.clone(), q: camera.quaternion.clone() };
  $('#result').style.visibility = 'hidden';
}
window.__lempar = lemparJuara;
function updateParty(dt) {
  const P = party;
  if (!P) return;
  P.t += dt;
  const n = P.others.length;
  const stand = (o, x, z, face) => { o.visible = true; o.scale.set(1, 1, 1); o.position.set(x, 0, z); o.rotation.set(0, face, 0); };
  stand(P.win, 0, 0, 0);
  P.others.forEach((o, i) => { const x = (i - (n - 1) / 2) * 1.6, z = 2 - Math.abs(x) * 0.4; stand(o, x, z, Math.atan2(-x, -z)); });
  let wet = false;
  for (const b of P.balls) {
    const k = (P.t - 0.5 - b.i * 0.45) / 0.7, from = P.others[b.i].position;
    b.m.visible = k >= 0 && k < 1;
    if (b.m.visible) {
      b.m.position.set(from.x * (1 - k), 1 + Math.sin(k * Math.PI) * 1.3, from.z * (1 - k));
      b.m.scale.set(0.2, 0.22 + Math.sin(k * 14) * 0.03, 0.2);
    }
    if (k >= 1 && !b.hit) {
      b.hit = true; Snd.wet(); burst(0, 0, 30, 1.2); drip(P.win, 6);
      if (P.win.userData.setWet) P.win.userData.setWet(true);
    }
    wet = wet || b.hit;
  }
  if (!wet) P.crown.position.set(0, 1.75, 0);
  else { const f = P.t - 1.2; P.crown.position.set(f * 1.1, Math.max(0.1, 1.75 + f * 2 - f * f * 4), f * 0.4); P.crown.rotation.z = -Math.min(f * 7, 7.85); }
  camera.position.set(0, 3.2, 6.4); camera.lookAt(0, 0.9, 0);
  if (P.t > 4 || screen !== 'result') {
    for (const k of P.keep) { k.o.position.copy(k.p); k.o.rotation.copy(k.r); k.o.scale.copy(k.s); k.o.visible = k.v; }
    camera.position.copy(P.cam); camera.quaternion.copy(P.q);
    P.crown.removeFromParent(); P.balls.forEach(b => b.m.removeFromParent());
    $('#result').style.visibility = '';
    party = null;
  }
}
function updateFloats(dt) {
  updateDrips(dt); updateParty(dt);
  const v = new THREE.Vector3();
  const ev = G && G.sim.event, holderVis = ev && ev.holder != null ? G.vis.players[ev.holder] : null;
  const on = screen === 'game' && ev && ev.phase === 'active' && !!holderVis;
  if (!hotEl) { hotEl = document.createElement('div'); hotEl.className = 'hot'; document.body.appendChild(hotEl); }
  hotEl.style.display = on ? 'inline-flex' : 'none';
  if (!on && G && G.vis && G.vis.hotBalloon3d) G.vis.hotBalloon3d.visible = false;
  darkness(v);
  if (on) {
    if (!G.vis.hotBalloon3d) { G.vis.hotBalloon3d = makeHotBalloon3D(); G.group.add(G.vis.hotBalloon3d); }
    const hb = G.vis.hotBalloon3d; hb.visible = true;
    const pulse = 1 + Math.sin(T * (ev.t < 3 ? 18 : 7)) * (ev.t < 3 ? 0.18 : 0.08);
    hb.position.set(holderVis.obj.position.x, 1.55 + Math.sin(T * 6) * 0.12, holderVis.obj.position.z);
    hb.scale.setScalar(pulse);
    hb.userData.shellMat.color.setHex(ev.t < 3 && Math.floor(T * 10) % 2 === 0 ? 0xff1e27 : 0xff4d6d);
    v.copy(holderVis.obj.position); v.y += 2.55; v.project(camera);
    hotEl.innerHTML = inlineIco('balloon', 'hot-ico') + '<span>' + Math.ceil(ev.t) + '</span>';
    hotEl.style.left = (v.x + 1) / 2 * innerWidth + 'px'; hotEl.style.top = (1 - v.y) / 2 * innerHeight + 'px';
  }
  for (let i = floats.length - 1; i >= 0; i--) {
    const f = floats[i];
    f.life -= dt;
    if (f.life <= 0) { f.el.remove(); floats.splice(i, 1); continue; }
    v.copy(f.obj.position); v.y += f.lift; v.project(camera);
    f.el.style.transform = 'translate(-50%,-100%) translate(' + ((v.x + 1) / 2 * innerWidth) + 'px,' + ((1 - v.y) / 2 * innerHeight) + 'px)';
  }
}
function say(i, text) {
  const v = G && G.vis.players[i];
  if (!v || !SET.subs || G.clock - (v.said || -9) < 4) return;
  v.said = G.clock;
  floatText(text || KIDS[G.sim.players[i].kid].say[Math.random() < 0.5 ? 0 : 1], v.obj, 'bubble', 1.6, 1.75);
}
let bannerTimer;
function banner(text, ms = 2200) {
  const b = $('#banner');
  b.textContent = text; b.classList.add('on');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.remove('on'), ms);
}

function shout(text) {
  const el = $('#shout');
  el.textContent = text; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}

/* ==================== RONDE ==================== */
function clearRound() {
  stopAllVoice();
  if ($('#mini-intro')) $('#mini-intro').hidden = true;
  if ($('#mini-practice-bar')) $('#mini-practice-bar').hidden = true;
  if (!G) return;
  G.group.removeFromParent();
  G.vis.players.forEach(p => p.obj.userData.rig.dispose());
  $('#shout').classList.remove('on');
  [...fxRoot.children].forEach(o => { fxRoot.remove(o); o.material.dispose(); });
  floats.splice(0).forEach(f => f.el.remove());
  drops.clear(); chips.clear(); rainLines.visible = false; Snd.rain(false);
  G = null;
  const pill = $('#event-pill'); if (pill) pill.hidden = true;
}

function startRound() {
  clearRound();
  const level = match.level;
  if (!world || world.level !== level) loadWorld(level);
  else setTheme(world.theme);
  const tutorial = level === 0;
  const isCoop = !!(LEVELS[level] && LEVELS[level].coop);
  const card = !tutorial && !isCoop && SET.cards && match.round > 1 ? CARDS[Math.floor(Math.random() * CARDS.length)] : null;
  const best = Math.max(...match.wins);
  const players = match.players.map((p, i) => Object.assign({}, p, {
    bonus: !isCoop && best - match.wins[i] >= 2 ? ['keran', 'karet', 'jas'][Math.floor(Math.random() * 3)] : null
  }));
  if (window.__mini === 'licin' && match.miniMode === 'licin') seaArena();
if (window.__mini === 'tarkam' && match.miniMode === 'tarkam') pitchArena();
  const sim = new Sim({ mini: window.__mini, level, players, coop: isCoop, diff: isCoop ? (window.__coopDiff || 2) : setup.diff, card: card && card.id, seed: (Math.random() * 1e9) | 0, round: match.round, star: match.star || setup.star || 1, randomLayout: !tutorial && !isCoop && (setup.randomLayout !== false), lives: isCoop ? 1 : (setup.lives || 1) });
  const group = new THREE.Group(); world.root.add(group);
  const vis = { crates: new Map(), bags: new Map(), splashes: new Map(), items: new Map(), balls: new Map(), cargo: new Map(), foams: new Map(), warns: new Map(), barrels: new Map(), gates: new Map(), switches: new Map(), sprinklers: new Map(), sayurCart: null, wave2Warns: new Map(), players: [], flood: [], dying: [] };
  for (let y = 0; y < sim.H; y++) for (let x = 0; x < sim.W; x++) {
    const t = sim.grid[y][x].t;
    let m = null;
    if (t === 'crate') {
      m = bake(crateMesh(level, x, y));
      vis.crates.set(x + ',' + y, m);
    } else if (t === 'bell') {
      m = new THREE.Group();
      for (const s of [-0.3, 0.3]) mesh(box(0.08, 1, 0.08), 0x6b4527, m, s, 0.5, 0);
      mesh(box(0.72, 0.08, 0.1), 0x6b4527, m, 0, 1, 0);
      vis.kentong = mesh(cyl(0.14, 0.14, 0.55), 0xb5793a, m, 0, 0.62, 0);
      mesh(box(0.05, 0.36, 0.02), 0x3a2414, vis.kentong, 0, 0, 0.14);
    } else if (t === 'bucket') {
      m = new THREE.Group();
      mesh(cyl(0.34, 0.26, 0.5, 20), mat(0x9fb4c0, { metalness: 0.6, roughness: 0.35, side: THREE.DoubleSide }), m, 0, 0.25, 0);
      vis.bucketWater = mesh(cyl(0.31, 0.31, 0.04, 20), mat(0x2fb8ff, { emissive: 0x0d5fa8 }), m, 0, 0.45, 0);
      vis.bucketWater.visible = false;
    }
    if (m) { m.position.set(wx(x), 0, wz(y)); group.add(m); }
  }
  sim.players.forEach((p, i) => {
    const obj = makeKid(p.kid, i + 1);
    obj.position.set(wx(p.x), 0, wz(p.y));
    obj.scale.setScalar(1.16);
    group.add(obj);
    vis.players.push({ obj, px: p.x, py: p.y, ang: 0, said: -9 });
  });
  if (sim.bins && sim.bins.length) {
    for (const b of sim.bins) {
      const bm = makeTrashBin(b.kind); bm.visible = !["licin", "tarkam"].includes(sim.mini);
      bm.position.set(wx(b.x), 0, wz(b.y));
      group.add(bm);
    }
  }
  if (tutorial) {
    vis.arrow = new THREE.Group();
    mesh(cone(0.22, 0.42, 4), mat(0xffc933, { emissive: 0xaa7a00 }), vis.arrow).rotation.x = Math.PI;
    group.add(vis.arrow);
  }
  G = {
    sim, group, vis, acc: 0, clock: 0, intro: match.round === 1 ? 4.35 : 3.95, count: 4, card, hitStop: 0, slow: 0, done: 0, shown: false,
    combo: 0, comboT: 0, kills: match.players.map(() => 0), firstWet: false, finale: 0, focus: null, flags: {}
  };
  screen = 'game';
  showScreen(null);
  $('#hud').hidden = false; $('#pad').hidden = !TOUCH;
  const isAngkut = sim.coopGame === 'angkut';
  const isPilah = sim.coopGame === 'pilah';
  $('#goal-pill').hidden = false;
  $('#coop-prog').hidden = !isCoop;
  const hpb = $('#hp-badge'); if (hpb) { const n = getActivePadsList().length; hpb.hidden = n < 1; if (n > 0) hpb.textContent = n + ' HP'; }
  $('#toren-hud').hidden = isCoop || tutorial;
  $('#btn-pause').style.top = 'calc(env(safe-area-inset-top,0px) + 62px)';
  $('#go').hidden = !!sim.mini;
  $('#go').textContent = isAngkut ? 'PEGANG' : isPilah ? 'DASH' : 'BYUR';
  $('#dash').textContent = isAngkut ? 'LEMPAR' : 'DASH';
  $('#dash').hidden = isPilah;
  buildHud();
  resize();
  Snd.music(true, 120);
  if (TOUCH && innerHeight > innerWidth) banner('Putar HP mendatar biar arena lebih besar', 3200);
  if (tutorial) { $('#tut').hidden = false; tutText(); startStoryCutscene(); } else { $('#tut').hidden = true; stopStoryCutscene(); }
  if (!sim.tutorial && !sim.mini && !sim.coop) sim.players.forEach(p => { p.invul = 5.0; });
  if (sim.mini && !tutorial && match.round === 1 && !G.miniIntroShown) { G.miniIntroShown = true; openMiniIntro(sim.mini); }
  const lv = LEVELS[level];
  $('#card').innerHTML = card
    ? '<small>Kartu Sore</small><b>' + card.name + '</b><span>' + card.desc + '</span>' + (card.trivia ? '<small style="margin-top:4px;opacity:.75;max-width:360px">' + card.trivia + '</small>' : '')
    : '<small>' + (tutorial ? 'Latihan' : isCoop ? 'Mode Kerja Sama' : 'Ronde ' + match.round) + ' · ' + lv.time + '</small><b>' + lv.name + '</b><span>' + lv.lesson + '</span>';
  if (!G.storyActive && !G.miniIntroActive && !G.miniPractice) $('#card').classList.add('on');
}

const TUT = [
  'Ambil airnya di situ. Jalan ke petak yang ditunjuk panah.',
  'Robohkan kardusnya. Taruh Kantong Byur di sebelahnya, lalu lari!',
  'Kabur ke tikungan! Jangan sampai cipratannya kena kamu.',
  'Ambil Keran Deras itu, biar cipratanmu lebih jauh.',
  'Siram ember kosong di pojok kanan bawah sampai penuh.',
  'Ember penuh! Kamu sudah siap perang.'
];
const STORY_LINES = [
  { at: 0.0, spk: 'Pak Bara', txt: 'Halo rek! Sore ini panas banget di komplek Griya Sumber Asri, saatnya perang air!' },
  { at: 6.2, spk: 'Nino', txt: 'Siap, Pak Bara! Tapi inget, jangan asal siram biar toren air komplek nggak cepet habis.' },
  { at: 12.6, spk: 'Pak Bara', txt: 'Betul! Pertama, jalan ke tanda panah, taruh kantong air buat robohin kardus, terus lari!' },
  { at: 19.2, spk: 'Nino', txt: 'Kalau ada sampah organik atau plastik, pilah ke tong hijau atau kuning biar dapet jas hujan. Ayo mulai!' }
];
let storyTimers = [], story3D = null;
function stopStoryCutscene() {
  storyTimers.forEach(clearTimeout); storyTimers = [];
  Snd.playStory(false);
  const bar = $('#story-bar'); if (bar) bar.hidden = true;
  if (story3D) { scene.remove(story3D); story3D = null; }
  if (G && G.group) G.group.visible = true;
  if (G && G.storyActive) {
    G.storyActive = false;
    $('#hud').hidden = false;
    if (G.sim.tutorial) $('#tut').hidden = false;
    $('#goal-pill').hidden = false;
    $('#card').classList.add('on');
    if (camera) camera.clearViewOffset();
  }
}
function startStoryCutscene() {
  stopStoryCutscene();
  const bar = $('#story-bar'); if (!bar || !G) return;
  G.storyActive = true;
  G.storyT = 0;
  G.storySpeaker = 'Pak Bara';
  /* sembunyikan HUD & jeda gameplay selama cutscene 3D */
  $('#hud').hidden = true;
  $('#tut').hidden = true;
  $('#goal-pill').hidden = true;
  $('#card').classList.remove('on');
  $('#count').textContent = '';
  bar.hidden = false;

  /* sembunyikan isi arena sementara agar karakter tidak bertumpuk dengan kardus/pemain */
  if (G.group) G.group.visible = false;
  story3D = new THREE.Group();
  const stage = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 3.0, 0.24, 32),
    new THREE.MeshStandardMaterial({ color: 0xffe4b5, roughness: 0.72, metalness: 0.05 })
  );
  stage.position.set(0, -0.11, 0.3);
  stage.receiveShadow = true;
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(2.8, 0.08, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0x20c4ff, roughness: 0.35 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.set(0, 0.02, 0.3);
  const bara = makeKid(2, 0);
  bara.position.set(-1.12, 0, 0.35);
  bara.rotation.y = 0.52;
  bara.scale.setScalar(1.18);
  if (bara.userData.tag) bara.userData.tag.visible = false;
  if (bara.userData.ring) bara.userData.ring.visible = false;
  const nino = makeKid(0, 1);
  nino.position.set(1.12, 0, 0.35);
  nino.rotation.y = -0.52;
  nino.scale.setScalar(1.18);
  if (nino.userData.tag) nino.userData.tag.visible = false;
  if (nino.userData.ring) nino.userData.ring.visible = false;
  story3D.add(stage, rim, bara, nino);
  story3D.userData = { bara, nino };
  scene.add(story3D);

  $('#story-speaker').textContent = 'Pak Bara';
  $('#story-speaker').style.background = 'linear-gradient(180deg,#ffd426,#ff9f14)';
  $('#story-line').textContent = STORY_LINES[0].txt;
  Snd.playStory(true);

  STORY_LINES.forEach(line => {
    storyTimers.push(setTimeout(() => {
      if (screen !== 'game' || !G || !G.storyActive) return;
      G.storySpeaker = line.spk;
      const spEl = $('#story-speaker');
      spEl.textContent = line.spk;
      spEl.style.background = line.spk === 'Nino'
        ? 'linear-gradient(180deg,#4dd4ff,#1482ff)'
        : 'linear-gradient(180deg,#ffd426,#ff9f14)';
      $('#story-line').textContent = line.txt;
    }, line.at * 1000));
  });
  storyTimers.push(setTimeout(stopStoryCutscene, 26600));
}
function tutText() {
  const keys = TOUCH ? 'Geser jempol di sisi kiri untuk jalan, tombol BYUR dan DASH di kanan.' : 'WASD / panah untuk gerak, Spasi untuk BYUR, Shift untuk Dash.';
  $('#tut').innerHTML = '<b>Ibu Pak Bara</b><span>' + TUT[G.sim.step] + '</span>' + (G.sim.step < 2 ? '<small>' + keys + '</small>' : '');
}

/* ---------- HUD ---------- */
function buildHud() {
  $('#players').innerHTML = G.sim.players.map((p, i) => {
    const k = KIDS[p.kid];
    return '<div class="pc p' + i + '" style="--c:' + k.css + '"><img src="' + PORTRAITS[p.kid] + '" alt=""><div><b>' + (i + 1) + '. ' + k.name + (p.human ? '' : ' <i>bot</i>') + '</b><span class="stat"></span><span class="pips"></span></div></div>';
  }).join('');
  G.hud = [...document.querySelectorAll('.pc')];
  G.hudKey = [];
}
function updateHud() {
  const s = G.sim;
  const t = Math.ceil(s.time);
  $('#clock').textContent = s.tutorial ? 'Latihan' : s.coopGame === 'jaga' ? ('GEL ' + Math.max(1, s.wave) + '/' + s.maxWaves) : t > 0 ? Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0') : 'HUJAN!';
  $('#clock').classList.toggle('low', !s.tutorial && t <= 30);
  const goalEl = $('#goal-txt');
  if (s.coopGame === 'angkut') {
    const saved = s.cargo.filter(c => c.saved).length;
    $('#coop-prog').innerHTML = ICONS.box + '<span>' + saved + ' / ' + s.cargo.length + '</span>';
    const carrying = s.players.some(p => p.human && p.carrying != null);
    if (goalEl) goalEl.textContent = carrying ? 'Antar barang ke TERAS TEDUH (kanan)!' : 'Angkut ' + (s.cargo.length - saved) + ' barang lagi ke TERAS TEDUH!';
  } else if (s.coopGame === 'pilah') {
    $('#coop-prog').innerHTML = ICONS.box + '<span>' + s.pilahDone + ' / ' + s.pilahTotal + '</span>';
    const humW = s.players.find(p => p.human && p.waste);
    if (goalEl) goalEl.textContent = humW ? ('Antar ke Tong ' + (humW.waste === 'organik' ? 'HIJAU (Kiri)!' : 'KUNING (Kanan)!')) : ('Ambil sampah & pilah! Sisa ' + (s.pilahTotal - s.pilahDone) + ' lagi.');
  } else if (s.coopGame === 'jaga') {
    const hp = s.posRonda ? s.posRonda.hp : 0;
    $('#coop-prog').innerHTML = ICONS.shield + '<span>Gel ' + s.wave + '/' + s.maxWaves + ' · HP ' + hp + '/' + (s.posRonda ? s.posRonda.maxHp : 4) + '</span>';
    if (goalEl) goalEl.textContent = 'Lindungi Pos Ronda di tengah! Sisa ' + s.players.filter(p => p.enemy && p.alive).length + ' bocil tengil.';
  } else if (s.tutorial) {
    if (goalEl) goalEl.textContent = ['Jalan ke tanda panah!', 'Hancurkan kardus pakai Kantong!', 'Kabur ke tikungan aman!', 'Ambil Keran Deras!', 'Siram ember sampai penuh!', 'Siap perang!'][Math.min(5, s.step || 0)];
  } else if (!s.tutorial) {
    if (goalEl) {
      const hum = s.players.find(p => p.human && p.alive);
      if (hum && hum.waste) goalEl.textContent = 'Buang ' + (hum.waste === 'organik' ? 'Organik ke Tong HIJAU!' : 'Plastik ke Tong KUNING!');
      else goalEl.textContent = { licin: 'Seruduk lawan ke laut! Yang terakhir di rakit menang.', ayam: 'Tangkap ayam 3x! Dash ke lawan untuk mencuri.', panas: 'Tabrak teman untuk oper balon sebelum meletus!', sandal: 'Minggir dari petak merah!', tarkam: 'Jaga gawang warnamu! 3x kebobolan, gugur.' }[G.sim.mini] || 'Basahi semua lawan! Kering terakhir menang ronde.';
    }
    const pct = Math.round(s.toren);
    $('#toren-pct').textContent = pct + '%';
    const fill = $('#toren-fill');
    fill.style.width = pct + '%';
    fill.style.background = pct < 20 ? '#c7321f' : pct < 45 ? '#ffc933' : '#1e90ff';
    $('#toren-hud').classList.toggle('low', s.lowPressure > 0 || pct < 20);
  }
  s.players.forEach((p, i) => {
    const cd = Math.ceil(p.dashCd);
    const gcd = p.ghost ? Math.ceil(Math.max(0, p.ghostCd || 0)) : -1;
    const cObj = s.coop && p.carrying != null ? s.cargoById(p.carrying) : null;
    const key = [p.ayam || 0, p.alive, !!p.ghost, gcd, p.lives, p.maxLives, p.shield, p.panci, p.specialBag, p.waste, p.cleanPts || 0, p.ko || 0, p.frozen > 0, cd, p.range, p.maxBags, p.speed.toFixed(1), match.wins[i], cObj ? cObj.type : ''].join();
    if (key === G.hudKey[i]) return;
    G.hudKey[i] = key;
    const el = G.hud[i];
    if (!el) return;
    el.classList.toggle('out', !p.alive);
    if (s.mini) {
      const hati = n => '❤'.repeat(Math.max(0, n));
      el.querySelector('.stat').textContent = !p.alive ? (s.mini === 'licin' ? '🌊 Nyemplung!' : s.mini === 'tarkam' ? '❌ Gugur' : '💦 Basah!')
        : s.mini === 'ayam' ? '🐔 ' + (p.ayam || 0) + '/3' : s.mini === 'licin' ? 'Di rakit' : hati(p.lives);
      el.querySelector('.pips').innerHTML = '';
      return;
    }
    if (s.coopGame === 'angkut') {
      el.querySelector('.stat').innerHTML = cObj ? ico(cObj.icon, cObj.name) : 'Siap angkut';
      el.querySelector('.pips').innerHTML = '';
    } else if (s.coopGame === 'pilah') {
      el.querySelector('.stat').innerHTML = (p.waste ? ico(p.waste, p.waste === 'organik' ? 'Organik' : 'Plastik') : 'Cari sampah') + ' · ' + (p.cleanPts || 0);
      el.querySelector('.pips').innerHTML = '';
    } else if (s.coopGame === 'jaga') {
      el.querySelector('.stat').innerHTML = p.alive
        ? (ico('drop', p.range) + ico('bag', p.maxBags) + ico('star', p.ko || 0) + (p.shield ? ico('shield') : '') + (p.specialBag ? ico(p.specialBag) : ''))
        : 'Bangkit...';
      el.querySelector('.pips').innerHTML = '';
    } else {
      if (s.mini === 'ayam') {
        el.querySelector('.stat').innerHTML = p.alive ? ico('chicken', (p.ayam || 0) + '/3') + ico(cd ? 'dash' : 'check', cd || '') : 'Basah!';
        el.querySelector('.pips').innerHTML = Array.from({ length: 3 }, (_, n) => '<u class="' + (n < (p.ayam || 0) ? 'on' : '') + '"></u>').join('');
        return;
      }
      const livesHtml = (s.maxLives > 1 && p.alive)
        ? '<span class="st lives-st">' + Array.from({ length: p.maxLives }, (_, k) =>
            k < p.lives
              ? '<svg viewBox="0 0 24 24" fill="#ff4252"><path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 7 4c2.2 0 3.8 1.2 5 2.8C13.2 5.2 14.8 4 17 4c4 0 6.5 4 4.5 8-2.5 4.5-9.5 9-9.5 9z"/></svg>'
              : '<svg viewBox="0 0 24 24" fill="rgba(255,255,255,.28)"><path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 7 4c2.2 0 3.8 1.2 5 2.8C13.2 5.2 14.8 4 17 4c4 0 6.5 4 4.5 8-2.5 4.5-9.5 9-9.5 9z"/></svg>'
          ).join('') + '</span>'
        : '';
      el.querySelector('.stat').innerHTML = p.alive
        ? (livesHtml + (p.frozen > 0 ? ico('es', 'Beku!') : ico('bag', p.maxBags) + ico('drop', p.range) + ico('sandal', p.speed.toFixed(1)) + ico(cd ? 'dash' : 'check', cd || '') + (p.shield ? ico('shield') : '') + (p.panci ? ico('panci') : '') + (p.specialBag ? ico(p.specialBag) : '') + (p.waste ? ico(p.waste) : '')))
        : (p.ghost
            ? ico('bag', (p.ghostCd || 0) <= 0 ? 'Arwah SIAP!' : 'Arwah ' + Math.ceil(p.ghostCd) + 'd')
            : 'Basah kuyup!');
      el.querySelector('.pips').innerHTML = s.tutorial ? '' : Array.from({ length: CFG.winRounds }, (_, n) => '<u class="' + (n < match.wins[i] ? 'on' : '') + '"></u>').join('');
    }
  });
}

/* ---------- kejadian dari simulasi -> tampilan & suara ---------- */
function handleEvents() {
  const s = G.sim, v = G.vis;
  for (const e of s.events) {
    if (e.type === 'place') {
      Snd.place();
      if (e.p >= 0 && v.players[e.p]) {
        v.players[e.p].obj.userData.bounce = 1;
        if (s.players[e.p] && s.players[e.p].human) vibrate(40);
      } else if (e.p === -1) {
        burst(wx(e.x), wz(e.y), 10, 0.7);
      }
    } else if (e.type === 'pop') {
      G.combo = G.comboT > 0 ? G.combo + 1 : 0; G.comboT = 0.55;
      Snd.byur(G.combo);
      burst(wx(e.x), wz(e.y), 28, 1.25);
      if (G.combo >= 1) Snd.triggerTension(9.5);
      if (G.combo === 1) shout('BYUR GANDA!'); else if (G.combo === 2) shout('BYUR BERANTAI!'); else if (G.combo === 4) shout('BANJIR BANDANG!');
      camState.shake = Math.max(camState.shake, G.combo >= 2 ? 0.22 : 0.07);
    } else if (e.type === 'splash') {
      burst(wx(e.x), wz(e.y), high ? 11 : 5);
      const d = flatPlane(flat.stain, 0.34);
      d.position.set(wx(e.x), 0.008, wz(e.y)); d.rotation.y = Math.random() * 6; d.scale.setScalar(1.05);
      v.dying.push({ o: d, t: 8, max: 8, kind: 'stain' });
    } else if (e.type === 'crate') {
      Snd.crate();
      const k = e.x + ',' + e.y, c = v.crates.get(k);
      if (c) { v.crates.delete(k); v.dying.push({ o: c, t: 0.45, max: 0.45, kind: 'crate' }); }
      for (let i = 0; i < 12; i++) chips.spawn(wx(e.x), 0.3 + Math.random() * 0.3, wz(e.y), (Math.random() - 0.5) * 3, 1.5 + Math.random() * 2.5, (Math.random() - 0.5) * 3, 0.9 + Math.random() * 0.6, 0.09 + Math.random() * 0.1, Math.random() < 0.5 ? 0xa87a42 : 0x7d5a30);
    } else if (e.type === 'dash') {
      Snd.dash(); Snd.triggerTension(6.5);
    } else if (e.type === 'boot') {
      Snd.wrong();
    } else if (e.type === 'life_lost') {
      if (v.players[e.p]) drip(v.players[e.p].obj, 4);
      if (Snd.bonk) Snd.bonk(); else Snd.shield();
      burst(wx(e.x), wz(e.y), 20, 0.95);
      if (e.p >= 0 && v.players[e.p]) {
        const pl = s.players[e.p];
        floatText('Sisa ' + e.lives + ' nyawa!', v.players[e.p].obj, 'bubble', 1.35, 1.85);
        if (pl && pl.human) { vibrate(90); camState.shake = Math.max(camState.shake, 0.24); }
      }
      if (Math.random() < 0.55) Snd.tts('tts_nyaris', 5);
    } else if (e.type === 'shield') {
      Snd.nyaris(); burst(v.players[e.p].obj.position.x, v.players[e.p].obj.position.z, 20);
      floatText('Ditahan jas hujan!', v.players[e.p].obj, 'near', 1.1);
    } else if (e.type === 'pickup') {
      Snd.pickup();
      if (e.p >= 0 && v.players[e.p]) {
        v.players[e.p].obj.userData.bounce = 1;
        if (ITEM_INFO[e.item]) floatText(ITEM_INFO[e.item].desc, v.players[e.p].obj, 'gain', 1.1); camState.shake = Math.max(camState.shake, 0.04);
      } else {
        for (let i = 0; i < 12; i++) chips.spawn(wx(e.x), 0.5, wz(e.y), (Math.random() - 0.5) * 3, 1.8 + Math.random() * 2, (Math.random() - 0.5) * 3, 0.7, 0.08, 0xffd426);
        if (!s.coop) banner('Paket komplek turun: ' + (ITEM_INFO[e.item] ? ITEM_INFO[e.item].name : 'Bonus') + '!', 1600);
      }
    } else if (e.type === 'washed') {
      burst(wx(e.x), wz(e.y), 8);
    } else if (e.type === 'wet') {
      if (v.players[e.p]) { drip(v.players[e.p].obj, 99); floatText('KUYUP!', v.players[e.p].obj, 'bubble', 1.6); }
      G.slow = 0.7;
      if (Math.random() < 0.55) Snd.tts('tts_byur_combo', 11);
      const p = s.players[e.p], pv = v.players[e.p];
      Snd.wet();
      if (pv) {
        pv.obj.userData.setWet(true);
        burst(pv.obj.position.x, pv.obj.position.z, p && p.boss ? 48 : 34, p && p.boss ? 1.4 : 1.1);
        if (p && p.enemy && e.cause !== 'pos') floatText(p.boss ? 'BOS KALAH!' : '+100', pv.obj, 'gain', 1.0);
      } else {
        burst(wx(e.x), wz(e.y), 24, 1.0);
      }
      if (p && p.human) vibrate(200);
      if (pv && !(p && p.enemy)) { pv.said = -9; say(e.p, ['Yah, basah!', 'Lho, lho!', 'Curang, rek!', 'Sek, sandalku!'][Math.floor(Math.random() * 4)]); }
      if (!(p && p.enemy)) { G.hitStop = 0.08; G.slow = 0.35; }
      else { G.hitStop = 0.025; camState.shake = Math.max(camState.shake, 0.09); }
      const st = match.stats;
      if (e.by >= 0 && e.by !== e.p && s.players[e.by]) {
        G.kills[e.by] = (G.kills[e.by] || 0) + 1;
        if (s.coopGame === 'jaga') {
          if (G.kills[e.by] % 5 === 0) shout(KIDS[s.players[e.by].kid].name.toUpperCase() + ': ' + G.kills[e.by] + ' K.O.!');
        } else {
          if (G.kills[e.by] === 2) shout(KIDS[s.players[e.by].kid].name.toUpperCase() + ': DOBEL BASAH!');
          else if (!G.firstWet) shout('BASAH PERTAMA!');
          G.firstWet = true;
        }
      } else if (e.by === e.p && !(p && p.enemy)) shout('SENJATA MAKAN TUAN!');
      if (e.by === e.p) { if (st[e.p]) st[e.p].own++; } else if (e.by >= 0 && st[e.by]) st[e.by].hit++;
      if (!s.tutorial && !s.coop && s.players.filter(q => q.alive).length <= 1 && !G.finale && pv) { G.finale = 1.2; G.focus = pv.obj.position.clone(); }
    } else if (e.type === 'respawn') {
      v.players[0].obj.userData.setWet(false);
      banner('Kibaskan rambut, lanjut lagi!', 1600);
    } else if (e.type === 'nyaris') {
      Snd.nyaris(); Snd.tts('tts_nyaris', 12); if (match.stats[e.p]) match.stats[e.p].near++;
      const nyarisTxt = ['NYARIS!', 'HOKI PARAH!', 'TIPIS BET!', 'AMPUN BANG!'][Math.floor(Math.random() * 4)];
      floatText(nyarisTxt, v.players[e.p].obj, 'near', 0.95);
      $('#flash').classList.remove('on'); void $('#flash').offsetWidth; $('#flash').classList.add('on');
    } else if (e.type === 'bell') {
      Snd.kentong(); setTimeout(() => Snd.kentong(), 280);
      banner('Kentongan! Pak Darto menendang galon!', 1800);
      G.galonLane = flatPlane(null, 0.35, 0xffffff);
      G.galonLane.scale.set(s.W, 1, 0.9); G.galonLane.position.set(0, 0.03, wz(e.y));
      G.galon = galonMesh(G.group, -20, 0, wz(e.y));
      G.galon.rotation.order = 'ZXY';
    } else if (e.type === 'rain') {
      Snd.thunder(); Snd.rain(true); rainLines.visible = true;
      banner('Hujan Deras datang!', 2600);
    } else if (e.type === 'flood') {
      const f = flatPlane(flat.water, 0.82);
      f.position.set(wx(e.x), 0.05, wz(e.y));
      v.flood.push(f);
      burst(wx(e.x), wz(e.y), 6, 0.6);
    } else if (e.type === 'blackout') {
      banner('Genset batuk... lampu padam!', 2000);
      Snd.thunder();
    } else if (e.type === 'kick') { Snd.play('crate', 0.7, 1.3); }
    else if (e.type === 'slip') {
      Snd.slip();
      if (e.p != null && v.players[e.p]) {
        const slipTxt = ['ADUH LICIN!', 'EITS KEPLESET!', 'NGESOT BOS!', 'PRIKITIW!'][Math.floor(Math.random() * 4)];
        floatText(slipTxt, v.players[e.p].obj, 'bubble', 0.85);
      }
      if (Math.random() < 0.45) Snd.tts('tts_kepleset', 12);
    }
    else if (e.type === 'freeze') { Snd.freeze(); floatText('BEKU!', v.players[e.p].obj, 'near', 1.2); }
    else if (e.type === 'reflect') { Snd.kentong(); G.hitStop = 0.035; camState.shake = Math.max(camState.shake, 0.14); if (v.players[e.p]) floatText('PANTUL!', v.players[e.p].obj, 'near', 1.0); }
    else if (e.type === 'sort_ok') { Snd.saved(); floatText('+100 Bersih! Perisai!', v.players[e.p].obj, 'gain', 1.4); }
    else if (e.type === 'sort_bad') { Snd.wrong(); floatText(e.want === 'organik' ? 'Ke Tong Hijau!' : 'Ke Tong Kuning!', v.players[e.p].obj, 'bubble', 1.4); }
    else if (e.type === 'toren_low') { Snd.wrong(); Snd.triggerTension(8); banner('Toren air menipis! Tekanan turun sebentar', 2600); }
    else if (e.type === 'ayam') { banner('DAPAT AYAM ' + e.n + '/3!', 1100); }
    else if (e.type === 'gol') { Snd.play('horn', 0.7, 1.2); banner('GOL! Gawang ' + KIDS[G.sim.players[e.p].kid].name + ' kebobolan', 1500); }
    else if (e.type === 'bentur') { Snd.play('boing', 0.6, 1); }
    else if (e.type === 'ghost') { if (!G.lastGhostBanner || performance.now() - G.lastGhostBanner > 3500) { G.lastGhostBanner = performance.now(); banner('ARWAH JAHIL!', 1100); } Snd.play('boing', 0.45, 1.25); }
    else if (e.type === 'event_warn') { if (e.id === 'roda') fx('wheel', 'spin'); if (e.id === 'sandal') fx('sandal', 'drop'); banner(e.name + '! ' + e.hint, 2900); Snd.kentong(); Snd.play('beep', 0.5, 1); }
    else if (e.type === 'event_start') {
      shout(e.name + '!'); Snd.play('beep_hi', 0.6, 1);
      if (e.id === 'tarkam') Snd.tts('tts_tarkam', 10);
    }
    else if (e.type === 'pakrt') { Snd.kentong(); Snd.tts('tts_pakrt_prikitiw', 10); banner('PAK RT: ' + (e.line || 'PRIKITIW!'), 2800); }
    else if (e.type === 'sayur_start') { Snd.play('horn', 0.85, 1); Snd.tts('tts_sayur', 10); banner('SAYURRR! Minggir dari jalur gerobak!', 2400); }
    else if (e.type === 'barrel_roll') { Snd.tts('tts_barrel', 14); shout('KABUUUR! TONG AIR!'); }
    else if (e.type === 'barrel_pop') { Snd.byur(1); camState.shake = Math.max(camState.shake, 0.24); burst(wx(e.x), wz(e.y), 26, 1.4); }
    else if (e.type === 'gate_toggle') { Snd.play('click', 0.65, e.open ? 1.2 : 0.8); }
    else if (e.type === 'rush_push') { Snd.play('woosh', 0.85, 1); if (e.p != null && v.players[e.p]) floatText('WUSSSH!', v.players[e.p].obj, 'near', 0.85); }
    else if (e.type === 'wave2_warn') { Snd.play('beep_hi', 0.5, 1.3); shout('2X BYUR!'); }
    else if (e.type === 'event_cancel') { banner(e.why, 2000); }
    else if (e.type === 'spray') { Snd.byur(1); camState.shake = Math.max(camState.shake, 0.06); for (const [x, y] of e.spots) burst(wx(x), wz(y), 20, 1.3); }
    else if (e.type === 'toren_ok') { banner('Toren terisi kembali!', 1800); }
    else if (e.type === 'bucket') { v.bucketWater.visible = true; Snd.win(); }
    else if (e.type === 'tutstep') { Snd.click(); tutText(); }
    else if (e.type === 'grab') { Snd.click(); v.players[e.p].obj.userData.bounce = 0.7; }
    else if (e.type === 'drop') { Snd.place(); }
    else if (e.type === 'heavy') { Snd.wrong(); floatText('Berat! Ajak teman (x2)', v.players[e.p].obj, 'bubble', 1.5, 1.8); }
    else if (e.type === 'bounce') {
      Snd.play('boing', 0.78, 0.94 + Math.random() * 0.16);
      if (e.p != null && v.players[e.p]) {
        v.players[e.p].obj.userData.bounce = 1;
        const bTxt = e.text || ['BOING!', 'MANTUL!', 'MENTAL!'][Math.floor(Math.random() * 3)];
        floatText(bTxt, v.players[e.p].obj, 'gain', 0.8);
      }
    }
    else if (e.type === 'geyser_warn') { Snd.play('beep', 0.4, 1.25); }
    else if (e.type === 'geyser_pop') { Snd.byur(1); camState.shake = Math.max(camState.shake, 0.08); burst(wx(e.x), wz(e.y), 24, 1.35); }
    else if (e.type === 'sudden_start') { Snd.kentong(); Snd.triggerTension(20); Snd.music(true, 145); shout('BABAK GENTING LV ' + (e.star || 1) + '!'); banner((e.at || 40) + ' detik terakhir! Balon air jatuh dari langit!', 2600); }
    else if (e.type === 'coop_pair') { Snd.saved(); if (v.players[e.p]) floatText('Gotong royong!', v.players[e.p].obj, 'near', 1.2, 1.85); shout('GOTONG ROYONG!'); }
    else if (e.type === 'wave_start') { Snd.kentong(); Snd.triggerTension(10); banner('Gelombang ' + e.wave + ' / ' + e.maxWaves + ' datang!', 2200); }
    else if (e.type === 'seruduk') {
      Snd.play('bonk', 0.88, 0.95 + Math.random() * 0.12);
      if (e.p != null && v.players[e.p]) {
        const srTxt = ['BONK!', 'PERMISI!', 'MINGGIR!'][Math.floor(Math.random() * 3)];
        floatText(srTxt, v.players[e.p].obj, 'near', 0.8);
      }
    } else if (e.type === 'wave_clear') { Snd.saved(); banner('Gelombang ' + e.wave + ' bersih! Siap ' + e.nextWave + '...', 1800); }
    else if (e.type === 'pos_hit') { Snd.thunder(); Snd.triggerTension(10); camState.shake = Math.max(camState.shake, 0.35); shout('POS RONDA KENA! HP ' + e.hp + '/' + (s.posRonda ? s.posRonda.maxHp : 4)); }
    else if (e.type === 'toss') { Snd.dash(); }
    else if (e.type === 'drizzle') { Snd.triggerTension(25); Snd.thunder(); Snd.rain(true); rainLines.visible = true; Snd.music(true, 140); banner('Gerimis turun! Cepat angkut ke Teras Teduh!', 2600); }
    else if (e.type === 'saved') {
      Snd.saved();
      shout(e.swish ? 'LEMPARAN JITU!' : e.combo >= 2 ? 'MANTAP! KOMBO x' + e.combo + '!' : e.saved + '/' + e.total + ' AMAN!');
      const co = v.cargo.get(s.cargo.find(c => c.x === e.x && c.y === e.y && c.saved)?.id);
      for (let i = 0; i < 18; i++) chips.spawn(wx(e.x), 0.5, wz(e.y), (Math.random() - 0.5) * 4, 2 + Math.random() * 3, (Math.random() - 0.5) * 4, 0.9, 0.08, i % 2 ? 0xffc933 : 0x2e8b57);
    }
    else if (e.type === 'over') {
      G.done = G.finale ? 2.6 : 2;
      Snd.music(false);
      if (e.winner != null && (!s.coop || e.win)) {
        const o = v.players[e.winner].obj;
        for (let i = 0; i < 160; i++) chips.spawn(o.position.x, 1.6, o.position.z, (Math.random() - 0.5) * 6, 2 + Math.random() * 5, (Math.random() - 0.5) * 6, 1.6 + Math.random(), 0.09, [0xffc933, 0xf2691e, 0x2fb8ff, 0x8fcb6b, 0xfff4dc][i % 5]);
      }
      if (e.winner != null) { Snd.win(); G.vis.players[e.winner].said = -9; say(e.winner); }
    }
  }
  s.events.length = 0;
}

/* ---------- sinkronkan tampilan dengan simulasi ---------- */
function setKidGhost(o, on) {
  if (!o || !o.userData) return;
  if (!!o.userData._isGhost === !!on) return;
  o.userData._isGhost = !!on;
  const body = o.userData.body || o;
  body.traverse(ch => {
    if (!ch.isMesh || !ch.material) return;
    const mats = Array.isArray(ch.material) ? ch.material : [ch.material];
    mats.forEach(m => {
      if (m.userData._origOp == null) {
        m.userData._origOp = m.opacity;
        m.userData._origTr = m.transparent;
        m.userData._origDw = m.depthWrite;
      }
      if (on) {
        m.transparent = true;
        m.opacity = 0.42;
        m.depthWrite = false;
      } else {
        m.opacity = m.userData._origOp;
        m.transparent = m.userData._origTr;
        m.depthWrite = m.userData._origDw;
      }
      m.needsUpdate = true;
    });
  });
  if (o.userData.tag) o.userData.tag.material.opacity = on ? 0.65 : 1.0;
  if (o.userData.ring) {
    if (o.userData.ring.userData._origCol == null) o.userData.ring.userData._origCol = o.userData.ring.material.color.getHex();
    o.userData.ring.material.color.setHex(on ? 0x8fe8ff : o.userData.ring.userData._origCol);
    o.userData.ring.material.opacity = on ? 0.55 : 0.9;
  }
}

function syncVisuals(dt, alpha) {
  const s = G.sim, v = G.vis, t = G.clock;
  const keep = (map, list, make, update) => {
    const ids = new Set(list.map(o => o.id));
    for (const [id, o] of map) if (!ids.has(id)) { o.removeFromParent(); map.delete(id); }
    for (const item of list) {
      let o = map.get(item.id);
      if (!o) { o = make(item); map.set(item.id, o); }
      update(o, item);
    }
  };
  /* kantong: goyang, menggembung, lalu petak sasaran berkedip */
  const warn = new Map();
  keep(v.bags, s.bags, b => { const o = makeBag(b.kind || 'normal'); G.group.add(o); o.userData.born = t; return o; }, (o, b) => {
    const k = b.t / b.fuse;
    const tx = wx(b.x), tz = wz(b.y);
    if (b.carried) { o.position.x += (tx - o.position.x) * 0.4; o.position.z += (tz - o.position.z) * 0.4; }
    else if (b.kx || b.ky) { const f = Math.min(1, dt * 22); o.position.x += (tx - o.position.x) * f; o.position.z += (tz - o.position.z) * f; }
    else o.position.set(tx, 0, tz);
    const drop = Math.max(0, 1 - (t - o.userData.born) / 0.22);
    const swell = k > 0.6 ? (k - 0.6) / 0.4 : 0;
    const wob = Math.sin(b.t * (6 + k * k * 22)) * (0.035 + swell * 0.05);
    o.userData.inner.scale.set(1 + swell * 0.28 + wob + drop * 0.25, 1 + swell * 0.16 - wob - drop * 0.3, 1 + swell * 0.28 + wob + drop * 0.25);
    o.userData.inner.rotation.z = Math.sin(b.t * 7) * 0.07;
    o.userData.water.rotation.z = Math.sin(b.t * 9) * 0.25;
    o.userData.water.material.emissiveIntensity = 0.55 + (k > 0.88 ? Math.abs(Math.sin(t * 24)) * 1.4 : 0) + (s.blackout > 0 ? 1 : 0);
    if (k > 0.6 && !b.stretched) { b.stretched = true; Snd.stretch(); }
    const rem = b.fuse - b.t;
    if (rem < 1) for (const [x, y] of s.cross(b.x, b.y, b.range, b.kind)) {
      const op = rem <= 0.3 ? (Math.sin(t * 38) > 0 ? 0.95 : 0.4) : 0.2;
      const key = x + ',' + y;
      warn.set(key, Math.max(warn.get(key) || 0, op));
    }
  });
  for (const [k, at] of s.warned) warn.set(k, Math.max(warn.get(k) || 0, 0.25 + 0.6 * (1 - Math.max(0, at - s.t))));
  /* geyser & acara pesta: petak sasaran selalu ditandai sebelum kena */
  for (const gz of s.geysers) if (gz.t <= CFG.geyserWarn && gz.t > 0) for (const [x, y] of s.cross(gz.x, gz.y, 1)) warn.set(x + ',' + y, Math.max(warn.get(x + ',' + y) || 0, Math.sin(t * 14) > 0 ? 0.85 : 0.35));
  const ev = s.event, acara = new Set();
  for (const gz of s.geysers) if (gz.t <= CFG.geyserWarn) for (const c of s.cross(gz.x, gz.y, 1)) acara.add(c.join());
  if (ev) for (const k of ev.cells) acara.add(k);
  if (ev && (ev.phase === 'warn' || ev.id === 'sprinkler' || ev.id === 'licin')) for (const k of ev.cells) warn.set(k, Math.max(warn.get(k) || 0, ev.phase === 'warn' ? 0.35 + 0.5 * Math.abs(Math.sin(t * 8)) : 0.45));
  const pill = $('#event-pill');
  if (pill) { pill.hidden = !ev; if (ev) pill.textContent = EVENTS[ev.id].name + (ev.phase === 'warn' ? ' dalam ' : ' · ') + Math.max(1, Math.ceil(ev.t)); }
  for (const [k, o] of v.warns) if (!warn.has(k)) { fxRoot.remove(o); o.material.dispose(); v.warns.delete(k); }
  for (const [k, op] of warn) {
    let o = v.warns.get(k);
    if (!o) { o = flatPlane(flat.frame, op); const [x, y] = k.split(',').map(Number); o.position.set(wx(x), 0.04, wz(y)); o.scale.setScalar(0.98); o.renderOrder = 2; v.warns.set(k, o); }
    o.material.opacity = op;
    o.material.color.setHex(acara.has(k) ? 0xff5a1f : 0xffffff);
  }
  /* cipratan aktif: bertepi putih terang */
  keep(v.splashes, s.splashes, sp => {
    const g = new THREE.Group(); g.position.set(wx(sp.x), 0, wz(sp.y)); G.group.add(g);
    const base = new THREE.Mesh(flat.plane, new THREE.MeshBasicMaterial({ map: flat.water, transparent: true, depthWrite: false }));
    base.position.y = 0.07; g.add(base);
    const edge = new THREE.Mesh(flat.plane, new THREE.MeshBasicMaterial({ map: flat.frame, transparent: true, depthWrite: false }));
    edge.position.y = 0.09; g.add(edge);
    const jets = new THREE.Group(); g.add(jets);
    const jm = mat(0x8fdcff, { emissive: 0x1476c8, emissiveIntensity: 0.7, transparent: true, opacity: 0.78, roughness: 0.08 });
    for (let i = 0; i < 6; i++) {
      const j = mesh(ball(0.14, 10), jm, jets, Math.cos(i * 1.05) * 0.26, 0.2, Math.sin(i * 1.05) * 0.26);
      j.castShadow = false; j.userData.h = 0.8 + Math.random() * 1.4;
    }
    g.userData = { jets };
    return g;
  }, (o, sp) => {
    const k = sp.t / CFG.splash, rise = Math.sin(Math.min(1, k * 1.25) * Math.PI);
    o.userData.jets.children.forEach(j => { j.scale.set(1 - k * 0.6, 0.2 + rise * j.userData.h * 2, 1 - k * 0.6); j.position.y = 0.06 + rise * j.userData.h * 0.2; });
  });
  keep(v.foams, s.foams, () => { const o = makeFoam(); G.group.add(o); return o; }, (o, f) => { o.position.set(wx(f.x), 0, wz(f.y)); o.scale.setScalar(f.t > 5 ? Math.max(0.1, 6 - f.t) : 1); });
  /* V27: Sync Tong Air Terguling, Pintu Otomatis, Sakelar, Sprinkler 3D, dan Gerobak Sayur */
  keep(v.barrels, s.barrels, () => { const o = makeBarrelMesh(); G.group.add(o); return o; }, (o, b) => {
    o.position.set(wx(b.x), 0, wz(b.y));
    if (b.rolling) {
      o.userData.body.rotation.z = b.dx ? -t * 11 * b.dx : 0;
      o.userData.body.rotation.x = b.dy ? t * 11 * b.dy : 0;
    } else {
      o.userData.body.rotation.set(0, 0, Math.sin(t * 2 + b.id) * 0.02);
    }
  });
  keep(v.gates, s.gates, () => { const o = makeGateMesh(); G.group.add(o); return o; }, (o, g) => {
    o.position.set(wx(g.x), 0, wz(g.y));
    const targetY = g.open ? -0.58 : 0;
    o.userData.bar.position.y += (targetY - o.userData.bar.position.y) * Math.min(1, dt * 10);
    const lCol = g.warn ? ((Math.floor(t * 12) % 2 === 0) ? 0xef4444 : 0xfbbf24) : (g.open ? 0x34d399 : 0xef4444);
    o.userData.lamp.material.color.setHex(lCol);
    o.userData.lamp.material.emissive.setHex(lCol);
  });
  keep(v.switches, s.switches, () => { const o = makeSwitchMesh(); G.group.add(o); return o; }, (o, sw) => {
    o.position.set(wx(sw.x), 0, wz(sw.y));
    o.userData.pad.position.y = sw.pressed ? 0.05 : 0.10 + Math.sin(t * 4 + sw.id) * 0.015;
  });
  const spList = (s.event && s.event.id === 'sprinkler') ? s.event.spots.map((sp, idx) => ({ id: idx + 1, x: sp[0], y: sp[1] })) : [];
  keep(v.sprinklers, spList, () => { const o = makeSprinklerMesh(); G.group.add(o); return o; }, (o, sp) => {
    o.position.set(wx(sp.x), 0, wz(sp.y));
    if (s.event && s.event.phase === 'active') o.userData.head.rotation.y = t * 14;
  });
  if (s.sayurCart) {
    if (!v.sayurCart) { v.sayurCart = makeSayurCartMesh(); G.group.add(v.sayurCart); }
    v.sayurCart.position.set(wx(s.sayurCart.x), Math.abs(Math.sin(t * 14)) * 0.04, wz(s.sayurCart.y));
    v.sayurCart.rotation.y = s.sayurCart.dir > 0 ? 0 : Math.PI;
  } else if (v.sayurCart) {
    G.group.remove(v.sayurCart); v.sayurCart = null;
  }
  const w2List = s.delayedWaves.flatMap(dw => dw.cells.map(c => ({ id: dw.id + '_' + c[0] + '_' + c[1], x: c[0], y: c[1] })));
  keep(v.wave2Warns, w2List, () => {
    const m = mesh(new THREE.RingGeometry(0.24, 0.42, 20), new THREE.MeshBasicMaterial({ color: 0xe879f9, side: THREE.DoubleSide, transparent: true, opacity: 0.72, depthWrite: false }), G.group, 0, 0.05, 0);
    m.rotation.x = -Math.PI / 2; m.castShadow = false; return m;
  }, (o, w) => {
    o.position.set(wx(w.x), 0.05, wz(w.y));
    const sc = 0.8 + Math.sin(t * 20) * 0.2;
    o.scale.set(sc, sc, 1);
  });
  keep(v.items, s.items, it => { const o = makeItem(it.type); o.position.set(wx(it.x), 0, wz(it.y)); G.group.add(o); return o; }, o => {
    o.userData.spin.rotation.y = t * 2;
    o.userData.spin.position.y = 0.42 + Math.sin(t * 3) * 0.07;
  });
  /* update beacon penunjuk tujuan 3D & ring HP Pos Ronda */
  if (world && world.beacon) {
    let bx = null, bz = null, col = 0x20e5ff;
    if (s.coopGame === 'angkut') {
      const humCarry = s.players.find(p => p.human && p.carrying != null);
      if (humCarry && s.zone) { bx = wx(s.zone.cx); bz = wz(s.zone.cy); col = 0x52e046; }
      else {
        const nextC = s.cargo.find(c => !c.saved);
        if (nextC) { bx = wx(nextC.x); bz = wz(nextC.y); col = 0xffd426; }
      }
    } else if (s.coopGame === 'pilah') {
      const humW = s.players.find(p => p.human && p.waste);
      if (humW) {
        const bin = s.bins.find(b => b.kind === humW.waste);
        if (bin) { bx = wx(bin.x); bz = wz(bin.y); col = humW.waste === 'organik' ? 0x52e046 : 0xffd426; }
      } else if (s.items.length) {
        const it = s.items[0];
        bx = wx(it.x); bz = wz(it.y); col = it.type === 'organik' ? 0x52e046 : 0xffd426;
      }
    } else if (!s.coop && !s.tutorial) {
      const humW = s.players.find(p => p.human && p.alive && p.waste);
      if (humW) {
        const bin = s.bins.find(b => b.kind === humW.waste);
        if (bin) { bx = wx(bin.x); bz = wz(bin.y); col = humW.waste === 'organik' ? 0x52e046 : 0xffd426; }
      }
    }
    const bc = world.beacon;
    if (bx != null) {
      bc.visible = true;
      bc.position.set(bx, 0, bz);
      bc.userData.arrow.position.y = 1.9 + Math.sin(t * 6) * 0.25;
      bc.userData.arrow.rotation.y = t * 2.5;
      bc.userData.arrow.material.color.setHex(col);
      bc.userData.arrow.material.emissive.setHex(col);
      const sc = 0.85 + Math.sin(t * 5) * 0.16;
      bc.userData.ring.scale.set(sc, sc, 1);
    } else bc.visible = false;
  }
  if (world && world.posRing && s.posRonda) {
    const hp = s.posRonda.hp;
    const rc = hp >= 3 ? 0x52e046 : hp === 2 ? 0xffc933 : 0xff3b4a;
    world.posRing.material.color.setHex(rc);
    world.posRing.material.emissive.setHex(rc);
    const pulse = s.posRonda.invul > 0 ? 1 + Math.abs(Math.sin(t * 24)) * 0.14 : 1 + Math.sin(t * 3) * 0.03;
    world.posRing.scale.set(pulse, pulse, 1);
  }
  if (world && world.geyserMeshes && s.geysers) {
    for (const gz of s.geysers) {
      const gm = world.geyserMeshes.get(gz.x + ',' + gz.y);
      if (!gm) continue;
      const warn = gz.t <= CFG.geyserWarn && gz.t > 0;
      const erupt = gz.t > 4.8;
      gm.warnR.material.opacity = warn ? 0.55 + Math.abs(Math.sin(t * 22)) * 0.45 : erupt ? 0.95 : 0.22;
      gm.warnR.material.color.setHex(warn ? 0xffc933 : erupt ? 0x62f2ff : 0x00a8ff);
      gm.warnR.scale.setScalar(warn ? 1.0 + Math.sin(t * 22) * 0.14 : 1);
      gm.jet.visible = erupt;
      if (erupt) gm.jet.scale.set(1 + Math.sin(t * 30) * 0.15, 0.9 + Math.sin(t * 26) * 0.25, 1 + Math.sin(t * 30) * 0.15);
    }
  }
  if (s.coopGame === 'angkut') {
    keep(v.cargo, s.cargo.filter(c => !c.saved), c => { const o = makeCargo(c.type); G.group.add(o); return o; }, (o, c) => {
      o.position.x = wx(c.x);
      o.position.z = wz(c.y);
      const lift = c.carriers.length >= 2 ? 0.36 + Math.sin(t * 14) * 0.03 : c.carriers.length === 1 ? 0.22 + Math.sin(t * 10) * 0.025 : c.tossT > 0 ? 0.28 : 0;
      o.position.y += (lift - o.position.y) * Math.min(1, dt * 16);
      o.userData.body.rotation.y = c.rot;
      o.userData.ring.material.color.setHex(c.carriers.length >= 2 ? 0x6dff9a : c.weight >= 2 ? 0xffc933 : 0x6fd0ff);
      o.userData.ring.material.opacity = c.carriers.length > 0 ? 0.95 : 0.65 + Math.sin(t * 5) * 0.15;
      if (o.userData.badge) o.userData.badge.visible = c.carriers.length < 2;
    });
  }
  keep(v.balls, s.balls, () => { const o = makeBall(); G.group.add(o); return o; }, (o, b) => {
    o.position.set(wx(b.x), 0, wz(b.y));
    if (b.dx || b.dy) { o.userData.spin.rotation.x += b.dy * dt * 22; o.userData.spin.rotation.z -= b.dx * dt * 22; }
  });
  /* galon */
  if (s.gallon && G.galon) {
    G.galon.position.x = wx(s.gallon.x);
    if (s.gallon.warn <= 0) { G.galon.rotation.z = Math.PI / 2; G.galon.position.y = 0.25; G.galon.rotation.x += dt * 14; }
    G.galonLane.material.opacity = 0.2 + Math.abs(Math.sin(t * 12)) * 0.3;
  } else if (G.galon) {
    G.galon.removeFromParent(); G.galon = null;
    fxRoot.remove(G.galonLane); G.galonLane.material.dispose(); G.galonLane = null;
  }
  /* anak-anak */
  s.players.forEach((p, i) => {
    let pv = v.players[i];
    if (!pv) {
      const enObj = makeKid(p.kid, i);
      enObj.userData.isEnemy = true;
      G.group.add(enObj);
      pv = { obj: enObj, px: p.x, py: p.y, ang: 0 };
      v.players[i] = pv;
    }
    const o = pv.obj;
    const x = pv.px + (p.x - pv.px) * alpha, y = pv.py + (p.y - pv.py) * alpha;
    const isGhost = !!p.ghost && !p.alive;
    setKidGhost(o, isGhost);
    const ghostY = isGhost ? (0.34 + Math.sin(t * 4.5 + i * 1.4) * 0.14 + (p.ghostCast > 0 ? Math.sin(p.ghostCast * Math.PI) * 0.35 : 0)) : 0;
    o.position.set(wx(x), p.deathCause === 'laut' && !p.alive ? -0.85 + Math.sin(t * 3 + i) * 0.08 : isGhost ? ghostY : (s.flooded.has(Math.round(x) + ',' + Math.round(y)) ? 0.04 : 0), wz(y));
    const winner = s.over && s.over.winner === i;
    let face = Math.atan2(p.face[0], p.face[1]);
    if (winner || (!p.alive && !isGhost)) face = 0;
    let d = face - pv.ang; d = Math.atan2(Math.sin(d), Math.cos(d));
    pv.ang += d * Math.min(1, dt * 18);
    let look = null, bd = 99;
    for (const b of s.bags) { const q = Math.hypot(b.x - p.x, b.y - p.y); if (q < bd) { bd = q; look = { x: Math.sign(b.x - p.x), y: -Math.sign(b.y - p.y) * 0.5 }; } }
    o.userData.shield = p.shield; o.userData.slip = p.slide ? 1 : 0;
    o.visible = !(p.enemy && !p.alive) && !(p.invul > 0 && Math.floor(t * 14) % 2);
    if (p.dashT > 0 && dt > 0) drops.spawn(o.position.x, 0.25 + Math.random() * 0.5, o.position.z, 0, 0.2, 0, 0.3, 0.07, KIDS[p.kid].color);
    const state = !p.alive ? 'wet' : winner ? 'win' : p.moving && G.intro <= 0 ? 'run' : 'idle';
    animateKid(o, state, t, dt, look);
    o.userData.body.rotation.y = pv.ang;
    if (state === 'idle' || state === 'run') o.userData.head.rotation.x -= 0.22;
    if (!p.alive && isGhost && Math.random() < dt * 6) drops.spawn(o.position.x + (Math.random() - 0.5) * 0.45, o.position.y + 0.35, o.position.z + (Math.random() - 0.5) * 0.25, 0, 0.38, 0, 0.55, 0.045, 0x9beeff);
    else if (!p.alive && !isGhost && Math.random() < dt * 8) drops.spawn(o.position.x + (Math.random() - 0.5) * 0.4, 0.75, o.position.z + 0.1, 0, 0, 0, 0.5, 0.025, 0x8fdcff);
    if (s.blackout > 0 && !pv.torch) {
      pv.torch = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.72, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xfff1b8, transparent: true, opacity: 0.8 }));
      o.add(pv.torch); pv.torch.position.y = 0.03;
    }
    if (pv.torch) pv.torch.visible = s.blackout > 0;
    if (p.frozen > 0 && !pv.ice) {
      pv.ice = mesh(box(0.72, 1.15, 0.72, 0.06), mat(0x7af2ff, { transparent: true, opacity: 0.52, roughness: 0.06 }), o, 0, 0.58, 0);
      pv.ice.castShadow = false;
    }
    if (pv.ice) pv.ice.visible = p.frozen > 0;
    if (p.panci && !pv.panciRing) {
      pv.panciRing = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.56, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.85 }));
      pv.panciRing.position.y = 0.05; o.add(pv.panciRing);
    }
    if (pv.panciRing) pv.panciRing.visible = !!p.panci;
    if (p.boss && !pv.bossRing) {
      pv.bossRing = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.66, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffd426, transparent: true, opacity: 0.9 }));
      pv.bossRing.position.y = 0.04; o.add(pv.bossRing);
    }
    if (pv.bossRing) { pv.bossRing.visible = !!(p.boss && p.alive); pv.bossRing.scale.setScalar(1 + Math.sin(t * 8) * 0.08); }
  });
  /* yang sedang menghilang */
  for (let i = v.dying.length - 1; i >= 0; i--) {
    const d = v.dying[i];
    d.t -= dt;
    const k = Math.max(0, d.t / d.max);
    if (d.kind === 'crate') { d.o.scale.set(1 + (1 - k) * 0.35, k, 1 + (1 - k) * 0.35); d.o.rotation.z = (1 - k) * 0.25; }
    else d.o.material.opacity = 0.34 * k;
    if (d.t <= 0) { d.o.removeFromParent(); if (d.kind === 'stain') d.o.material.dispose(); v.dying.splice(i, 1); }
  }
  for (const f of v.flood) f.material.opacity = 0.74 + Math.sin(t * 3 + f.position.x * 2 + f.position.z) * 0.1;
  if (v.kentong) v.kentong.rotation.z = s.gallon ? Math.sin(t * 30) * 0.25 : 0;
  if (v.arrow) {
    const goals = [s.goal, { x: 3, y: 0 }, null, { x: 3, y: 0 }, s.bucket];
    const g = goals[s.step];
    v.arrow.visible = !!g;
    if (g) v.arrow.position.set(wx(g.x), 1.45 + Math.sin(t * 5) * 0.14, wz(g.y));
  }
}

/* ---------- kejadian latar menurut waktu ---------- */
function levelEvents() {
  const s = G.sim, once = (k, f) => { if (!G.flags[k]) { G.flags[k] = 1; f(); } };
  if (s.tutorial) return;
  if (s.time <= 30) once('fast', () => { Snd.music(true, 140); banner('30 detik lagi!'); });
  if (world.level === 1) {
    if (s.time <= 90) once('bakso', () => { banner('Tukang bakso lewat. Ting! Ting!'); G.vendor = 0.001; });
    if (s.time <= 45) once('lamp', () => { banner('Lampu teras menyala satu per satu'); G.lamp = 0.001; });
  }
  if (world.level === 2) {
    if (s.time <= 60) once('wind', () => { banner('Angin kencang! Daun beterbangan'); G.wind = 6; });
    if (s.time <= 30) once('thunder', () => Snd.thunder());
  }
}
function ambient(dt, t) {
  for (const l of world.live) l.f(t);
  const s = G && G.sim;
  const dark = s && s.blackout > 0 ? 1 : 0;
  const forceTense = !!(s && screen === 'game' && !s.tutorial && (s.time <= 30 || s.rain || s.blackout > 0 || s.lowPressure > 0));
  Snd.updateMusic(dt, forceTense);
  const th = world.theme;
  hemi.intensity += (th.hemi[2] * (th.fill || 1.7) * (dark ? 0.2 : 1) - hemi.intensity) * Math.min(1, dt * 8);
  sun.intensity += (th.sunI * (th.key || 1.35) * (dark ? 0.15 : s && s.rain ? 0.45 : 1) - sun.intensity) * Math.min(1, dt * 3);
  world.bulbs.forEach((b, i) => { b.visible = !dark || (i % 17 === 0 && Math.random() < 0.3); });
  if (G && G.vendor && world.vendor) {
    G.vendor += dt;
    world.vendor.position.x = -11 + G.vendor * 1.5;
    if (Math.floor(G.vendor / 1.6) !== Math.floor((G.vendor - dt) / 1.6)) Snd.play('pickup', 0.45, 1.45);
    if (world.vendor.position.x > 13) { G.vendor = 0; world.vendor.position.x = -20; }
  }
  if (G && G.lamp) { G.lamp += dt; sun.intensity = Math.min(sun.intensity, th.sunI * (th.key || 1.35) * (1 - Math.min(0.45, G.lamp * 0.08))); }
  if (G && G.wind > 0) {
    G.wind -= dt;
    if (Math.random() < dt * 26) chips.spawn(-8, 1 + Math.random() * 2, Math.random() * 12 - 6, 5 + Math.random() * 3, 3, Math.random() - 0.5, 2.6, 0.1, Math.random() < 0.5 ? 0xb8a23a : 0x6f9a3f);
  }
  if (rainLines.visible) {
    const a = rainLines.geometry.attributes.position, d = rainLines.userData.d;
    d.forEach((r, i) => {
      r[1] -= dt * 13; if (r[1] < 0) r[1] += 9;
      a.setXYZ(i * 2, r[0], r[1], r[2]); a.setXYZ(i * 2 + 1, r[0] + 0.05, r[1] + 0.42, r[2]);
    });
    a.needsUpdate = true;
  }
}

/* ==================== INPUT ==================== */
const KEYS = [
  { KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] },
  { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }
];
const held = [[], []];
let touchDir = null;
function pressPlace(slot) {
  if (screen !== 'game' || !G || G.intro > 0 || paused) return;
  const p = G.sim.players.filter(q => q.human)[slot];
  if (p) p.want = CFG.buffer;
}
function pressDash(slot) {
  if (screen !== 'game' || !G || G.intro > 0 || paused) return;
  const p = G.sim.players.filter(q => q.human)[slot];
  if (p) G.sim.dash(p);
}
function readInput() {
  const humans = G.sim.players.filter(p => p.human);
  humans.forEach((p, slot) => {
    let list = (held[slot] || []).map(c => KEYS[0][c] || KEYS[1][c]);
    if (humans.length === 1) list = (held[0] || []).concat(held[1] || []).map(c => KEYS[0][c] || KEYS[1][c]);
    if (slot === 0 && touchDir) list = list.concat([touchDir]);
    const rp = window.QR_PADS && window.QR_PADS[slot];
    if (rp && (rp.dx || rp.dy)) list = list.concat([[rp.dx, rp.dy]]);
    let choice = [0, 0];
    if (G.sim.coopGame === 'angkut' || G.sim.coopGame === 'pilah') {
      /* Mode bebas: dukung gerak diagonal super mulus! */
      let sx = 0, sy = 0;
      for (const [dx, dy] of list) { sx += dx; sy += dy; }
      if (sx || sy) {
        const len = Math.hypot(sx, sy);
        choice = [Math.max(-1, Math.min(1, sx / len * Math.SQRT2)), Math.max(-1, Math.min(1, sy / len * Math.SQRT2))];
      }
    } else {
      /* arah terbaru dulu; kalau mentok, pakai arah lain yang masih ditekan */
      for (let i = list.length - 1; i >= 0; i--) {
        const [dx, dy] = list[i];
        const probe = { x: p.x, y: p.y };
        if (i === list.length - 1) choice = list[i];
        if (G.sim.move(probe, dx, dy, 0.05, true)) { choice = list[i]; break; }
      }
    }
    p.input = choice;
  });
}
addEventListener('keydown', e => { if (G && G.storyActive && ['Space','Enter','Escape'].includes(e.code)) { e.preventDefault(); stopStoryCutscene(); return; }
  const set = e.code in KEYS[0] ? 0 : e.code in KEYS[1] ? 1 : -1;
  if (screen === 'game' && (e.code === 'Escape' || e.code === 'KeyP')) togglePause();
  else if (screen === 'game' && !paused && G && !G.shown) {
    if (set >= 0) { e.preventDefault(); if (!e.repeat) { held[set] = held[set].filter(c => c !== e.code); held[set].push(e.code); } }
    else if (['ShiftLeft', 'KeyE', 'ShiftRight', 'Slash', 'Numpad0'].includes(e.code)) {
      e.preventDefault();
      const two = G.sim.players.filter(q => q.human).length > 1;
      if (!e.repeat) pressDash(two && !['ShiftLeft', 'KeyE'].includes(e.code) ? 1 : 0);
    } else if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      const two = G && G.sim.players.filter(q => q.human).length > 1;
      if (!e.repeat) pressPlace(e.code === 'Enter' && two ? 1 : 0);
      if (G && G.finale > 0) G.finale = 0.01;
    }
  } else if (screen === 'splash') { if (e.code === 'Escape' || e.code === 'Space') endSplash(); }
  else if (e.code.startsWith('Arrow')) {
    /* menu bisa dipakai dengan keyboard */
    const b = [...document.querySelectorAll('.screen.on button')];
    if (!b.length) return;
    e.preventDefault();
    const i = b.indexOf(document.activeElement), d = e.code === 'ArrowUp' || e.code === 'ArrowLeft' ? -1 : 1;
    b[(i + d + b.length) % b.length].focus();
  }
});
addEventListener('keyup', e => { for (const s of [0, 1]) held[s] = held[s].filter(c => c !== e.code); });
addEventListener('blur', () => { held[0] = []; held[1] = []; touchDir = null; });
document.addEventListener('visibilitychange', () => { if (document.hidden && screen === 'game' && !paused) togglePause(); });

(function touch() {
  /* joystick geser: muncul di titik jempol mendarat, ikut terseret kalau jempol kejauhan */
  const zone = $('#zone'), base = $('#dpad'), knob = $('#knob'), R = 46;
  let id = null, ox = 0, oy = 0;
  const show = () => { base.style.left = ox + 'px'; base.style.top = oy + 'px'; };
  const end = e => { if (e && e.pointerId !== id) return; id = null; touchDir = null; knob.style.transform = ''; base.classList.remove('on'); base.style.left = base.style.top = ''; };
  zone.addEventListener('pointerdown', e => { e.preventDefault(); if (id !== null) return; id = e.pointerId; try { zone.setPointerCapture(id); } catch (_) {} ox = e.clientX; oy = e.clientY; base.classList.add('on'); show(); });
  zone.addEventListener('pointermove', e => {
    if (e.pointerId !== id) return;
    let x = e.clientX - ox, y = e.clientY - oy; const d = Math.hypot(x, y);
    if (d > R) { ox += x * (d - R) / d; oy += y * (d - R) / d; x *= R / d; y *= R / d; show(); }
    knob.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    if (d < 10) { touchDir = null; return; }
    /* sedikit histeresis agar arah tidak berkedip di diagonal */
    const h = touchDir && touchDir[0] ? Math.abs(x) * 1.25 > Math.abs(y) : Math.abs(x) > Math.abs(y) * 1.25;
    touchDir = h ? [Math.sign(x), 0] : [0, Math.sign(y)];
  });
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  addEventListener('blur', () => end());
  for (const [sel, fn] of [['#dash', pressDash], ['#go', pressPlace]])
    $(sel).addEventListener('pointerdown', e => { e.preventDefault(); if (navigator.vibrate) navigator.vibrate(12); fn(0); });
  addEventListener('contextmenu', e => { if (screen === 'game') e.preventDefault(); });
  if (TOUCH) CFG.assist = Math.max(CFG.assist, 0.48);
})();

/* detail kecil: rumput, bunga, kerikil, daun gugur, kupu-kupu */
const buildLevelPolos = buildLevel;
buildLevel = function (id) {
  const w = buildLevelPolos(id), root = w.root || w.group;
  if (!root) return w;
  const hw = w.W / 2, hh = w.H / 2, m = new THREE.Object3D(), c = new THREE.Color();
  const sebar = (geo, n, colors, y, luar, sc) => {
    const im = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.85, side: THREE.DoubleSide }), n);
    for (let i = 0; i < n; i++) {
      let x, z;
      do { x = (Math.random() * 2 - 1) * (hw + (luar ? 4.5 : 0)); z = (Math.random() * 2 - 1) * (hh + (luar ? 3.5 : 0)); } while (luar && Math.abs(x) < hw + 0.7 && Math.abs(z) < hh + 0.7);
      m.position.set(x, y, z); m.rotation.set(0, Math.random() * 6.3, 0); m.scale.setScalar(sc * (0.6 + Math.random() * 0.8)); m.updateMatrix();
      im.setMatrixAt(i, m.matrix); im.setColorAt(i, c.set(colors[i % colors.length]));
    }
    im.receiveShadow = true; root.add(im);
  };
  const rumput = tuftGeo().clone(); rumput.scale(0.16, 0.2, 0.16);
  const daun = new THREE.CircleGeometry(0.07, 6); daun.rotateX(-Math.PI / 2); daun.scale(1, 1, 0.55);
  const alami = ![3, 6, 16, 17].includes(id);
  if (alami) sebar(rumput, high ? 900 : 350, [0x5f9e3a, 0x7bb84a, 0x4e8a34], 0, true, 1);
  if (alami) sebar(new THREE.IcosahedronGeometry(0.06, 0), high ? 160 : 70, [0xffffff, 0xffd23f, 0xff6f91], 0.16, true, 1);
  if (alami) sebar(new THREE.DodecahedronGeometry(0.07, 0), 120, [0x9a9488, 0xb9b2a4], 0.03, true, 1);
  sebar(new THREE.DodecahedronGeometry(0.025, 0), 130, [0xa8a294, 0xcfc8b8], 0.015, false, 1);
  sebar(daun, 60, [0xc98a2b, 0x8fae3c, 0xb4622a], 0.025, false, 1);
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Group(), mat = new THREE.MeshBasicMaterial({ color: [0xffd23f, 0xff8fb1, 0x8fd8ff][i % 3], side: THREE.DoubleSide });
    const wing = [-1, 1].map(s => { const p = new THREE.Group(), q = new THREE.Mesh(daun, mat); q.position.x = s * 0.07; q.frustumCulled = false; p.add(q); b.add(p); return p; });
    wing[0].children[0].onBeforeRender = () => {
      const t = performance.now() / 1000 + i * 7;
      b.position.set(Math.sin(t * 0.23 + i) * (hw + 1.5), 1.1 + Math.sin(t * 1.7) * 0.25, Math.cos(t * 0.31 + i * 2) * (hh + 1));
      wing[0].rotation.z = Math.sin(t * 16) * 0.9; wing[1].rotation.z = -wing[0].rotation.z;
    };
    root.add(b);
  }
  return w;
};

/* ==================== LAYAR ==================== */
let paused = false;
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  if (id) { const f = $('#' + id + ' [autofocus]') || $('#' + id + ' button'); if (f) f.focus({ preventScroll: true }); }
}
function togglePause() {
  if (screen !== 'game' || !G || G.shown) return;
  paused = !paused;
  showScreen(paused ? 'pause' : null);
  Snd.music(!paused, G.sim.time <= 30 ? 140 : 120);
  if (paused) Snd.rain(false); else if (G.sim.rain) Snd.rain(true);
}

const menuKids = new THREE.Group();
function stopAllVoice() {
  stopMiniVoice(); Snd.playStory(false);
  for (const k of ['ttsEl', 'curCountAudio']) if (Snd[k]) { Snd[k].pause(); Snd[k] = null; }
  if (Snd.curCountSrc) { try { Snd.curCountSrc.stop(); } catch (e) {} Snd.curCountSrc = null; }
  if (window.speechSynthesis) speechSynthesis.cancel();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopAllVoice(); });

function toMenu(id = 'menu') {
  stopAllVoice();
  paused = false;
  clearRound();
  match = null;
  screen = 'menu';
  if (!world || world.level !== 5) loadWorld(5); else setTheme(world.theme);
  menuKids.children.forEach(o => o.userData.rig && o.userData.rig.dispose());
  menuKids.clear();
  world.root.add(menuKids);
  KIDS.forEach((k, i) => {
    const o = makeKid(i, i + 1);
    o.userData.tag.visible = false; o.userData.ring.visible = false;
    o.children.forEach(c => { if (c.geometry && c.geometry.type === 'RingGeometry') c.visible = false; });
    o.position.set(-2.4 + i * 1.2, 0, 5 + Math.abs(i - 2) * -0.2);
    o.scale.setScalar(1.3);
    menuKids.add(o);
  });
  const demo = new THREE.Group(); menuKids.add(demo);
  for (let y = 0; y < world.H; y++) for (let x = 0; x < world.W; x++) {
    if (LEVELS[5].map[y][x] !== 'K' || (y >= 5 && x >= 2 && x <= 10)) continue;
    const c = bake(crateMesh(5, x, y)); c.position.set(wx(x), 0, wz(y)); demo.add(c);
  }
  stopStoryCutscene(); $('#dash').hidden = false; $('#hud').hidden = true; $('#pad').hidden = true; $('#tut').hidden = true; $('#coop-prog').hidden = true; $('#toren-hud').hidden = true; $('#goal-pill').hidden = true; { const hpb = $('#hp-badge'); if (hpb) hpb.hidden = true; }
  $('#card').classList.remove('on'); $('#banner').classList.remove('on'); $('#count').textContent = '';
  camera.clearViewOffset();
  resize();
  showScreen(id);
  Snd.music(true, 108);
}

/* pilihan pertandingan */
const setup = { humans: 1, bots: 3, diff: 2, lives: 1, level: 1, star: 1, picks: [0, 1, 2, 3], picking: 0, randomLayout: true };
const LD_TIPS = [
  'Tip: Tendang kantong air ke arah lawan biar mereka kaget!',
  'Tip: Di Level Bintang 4–5, Babak Genting datang jauh lebih cepat!',
  'Tip: Scan QR biar bisa main 1–4 HP bareng secara online!',
  'Tip: Gotong royong berdua di Co-op bikin barang berat melesat!',
  'Tip: Hati-hati genangan air licin ekstra di Level Bintang 2 ke atas!',
  'Tip: Lempar kantong Es untuk membekukan lawan sebentar!'
];
let ldTimer = null;
function showLoader(title, ms = 900, done) {
  const el = $('#loader'), fill = $('#ld-fill'), tEl = $('#ld-title'), tipEl = $('#ld-tip');
  if (!el) { if (done) done(); return; }
  if (ldTimer) clearInterval(ldTimer);
  tEl.textContent = title || 'Menyiapkan Arena...';
  tipEl.textContent = LD_TIPS[Math.floor(Math.random() * LD_TIPS.length)];
  fill.style.width = '0%';
  el.style.opacity = '1';
  el.hidden = false;
  const start = performance.now();
  ldTimer = setInterval(() => {
    const p = Math.min(1, (performance.now() - start) / ms);
    fill.style.width = Math.round(p * 100) + '%';
    if (p >= 1) {
      clearInterval(ldTimer); ldTimer = null;
      el.style.opacity = '0';
      setTimeout(() => { el.hidden = true; if (done) done(); }, 220);
    }
  }, 45);
}
const VS_ARENAS = [1, 2, 3, 5, 6, 11, 12, 15, 16, 17];
const PROG_KEY = 'byur_prog_v16';
function loadProg() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROG_KEY) || '{}');
    return { cleared: raw.cleared || {}, partyAll: !!raw.partyAll };
  } catch (e) { return { cleared: {}, partyAll: false }; }
}
function saveProg(p) { try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (e) {} }
let PROG = loadProg();
function maxStarCleared(lvlId) { return PROG.cleared[lvlId] || 0; }
function isArenaUnlocked(lvlId) {
  if (PROG.partyAll) return true;
  const idx = VS_ARENAS.indexOf(lvlId);
  if (idx <= 0) return true;
  return maxStarCleared(VS_ARENAS[idx - 1]) >= 1;
}
function isStarUnlocked(lvlId, star) {
  if (PROG.partyAll) return true;
  if (!isArenaUnlocked(lvlId)) return false;
  return star <= 1 || maxStarCleared(lvlId) >= star - 1;
}
function markStarCleared(lvlId, star) {
  const prev = maxStarCleared(lvlId);
  if (star > prev) { PROG.cleared[lvlId] = star; saveProg(PROG); }
}

function renderStars(lvlId) {
  const l = LEVELS[lvlId] || LEVELS[1];
  $('#star-title').textContent = l.name + ' — Level 1–6';
  const tiers = [
    { s: 1, name: 'Pemanasan', tag: 'Genting 30 dtk', desc: 'Rintangan ringan, ruang gerak lega, bot santai.' },
    { s: 2, name: 'Mulai Ramai', tag: 'Acak + Licin', desc: 'Kardus acak lebih rapat + 1 genangan licin ekstra.' },
    { s: 3, name: 'Rintangan Padat', tag: 'Genting 50 dtk', desc: 'Pola padat, 2 genangan, bot mulai agresif.' },
    { s: 4, name: 'Tantangan Kampung', tag: 'Genting 62 dtk', desc: 'Sangat rapat + 3 genangan & hujan balon deras.' },
    { s: 5, name: 'Badai Komplek', tag: 'Genting 78 dtk', desc: 'Ekstrem, 4 genangan, bot Jago & badai cepat!' },
    { s: 6, name: 'Legenda BYUR!', tag: 'MAX · 92 dtk', desc: 'Rintangan brutal, 5 genangan, hujan super cepat!' }
  ];
  const cleared = maxStarCleared(lvlId);
  $('#stars').innerHTML = tiers.map(t => {
    const unlocked = isStarUnlocked(lvlId, t.s);
    const done = cleared >= t.s;
    const badge = !unlocked ? '<span class="lock-badge">' + inlineIco('lock', 'tag-ico') + 'Terkunci</span>' : done ? '<span class="clear-badge">' + inlineIco('check', 'tag-ico') + 'Lulus</span>' : '<span class="sc-tag">' + t.tag + '</span>';
    return '<button class="star-card s' + t.s + (unlocked ? '' : ' locked') + '" data-star="' + t.s + '" data-locked="' + (unlocked ? '0' : '1') + '">' +
      '<div class="sc-stars">' + inlineIco('star', 'sc-star').repeat(t.s) + inlineIco('star_off', 'sc-star').repeat(6 - t.s) + '</div>' +
      '<b>' + t.name + '</b>' +
      '<small>' + (unlocked ? t.desc : ('Selesaikan Bintang ' + (t.s - 1) + ' dulu untuk membuka level ini.')) + '</small>' +
      badge + '</button>';
  }).join('');
}
function renderSetup() {
  const opt = (key, list) => list.map(([v, l]) => '<button class="chip' + (setup[key] === v ? ' sel' : '') + '" data-set="' + key + ':' + v + '">' + l + '</button>').join('');
  const minBots = setup.humans === 1 ? 1 : 0, maxBots = Math.max(0, 4 - setup.humans);
  setup.bots = Math.max(minBots, Math.min(maxBots, setup.bots));
  const bots = [];
  for (let i = minBots; i <= maxBots; i++) bots.push([i, i + ' bot']);
  $('#opt-humans').innerHTML = opt('humans', [[1, '1P + Bot'], [2, '2P (KB/HP)'], [3, '3P (HP)'], [4, '4P (HP)']]);
  $('#opt-bots').innerHTML = opt('bots', bots);
  $('#opt-diff').innerHTML = opt('diff', [[1, 'Santai'], [2, 'Seru'], [3, 'Jago']]);
  const lvEl = $('#opt-lives'); if (lvEl) lvEl.innerHTML = opt('lives', [[1, '1 Nyawa (Klasik)'], [3, '3 Nyawa (Santai)']]);
  const rndEl = $('#opt-rnd'); if (rndEl) rndEl.innerHTML = opt('randomLayout', [[true, 'Rintangan Acak: ON'], [false, 'Pola Tetap']]);
}
function renderKids() {
  $('#kidtitle').textContent = setup.humans > 1 ? 'Pemain ' + (setup.picking + 1) + ', pilih jagoanmu' : 'Pilih jagoanmu';
  $('#kids').innerHTML = KIDS.map((k, i) => {
    const taken = setup.picks.slice(0, setup.picking).includes(i);
    return '<button class="kid" data-kid="' + i + '" style="--c:' + k.css + '"' + (taken ? ' disabled' : '') + '><img src="' + PORTRAITS[i] + '" alt=""><b>' + k.name + '</b><small>' + k.bio + '</small></button>';
  }).join('');
}
function renderLevels() {
  const pu = $('#btn-party-unlock');
  if (pu) pu.textContent = PROG.partyAll ? 'Mode Pesta: ON (Semua Terbuka)' : 'Mode Pesta: Buka Semua';
  $('#levels').innerHTML = VS_ARENAS.map((i, idx) => {
    const l = LEVELS[i];
    const unlocked = isArenaUnlocked(i);
    const clr = maxStarCleared(i);
    const cells = l.map.join('').split('').map(c => '<i class="' + ({ '#': 'w', 'K': 'k', 'S': 's', '~': 'g', 'B': 'bm', 'G': 'gy', '>': 'cv', '<': 'cv', '^': 'cv', 'v': 'cv' }[c] || '') + '"></i>').join('');
    const tag = !unlocked
      ? '<span class="lock-badge">' + inlineIco('lock', 'tag-ico') + 'Lulus Arena ' + idx + '</span>'
      : (clr > 0 ? '<span class="clear-badge">' + inlineIco('star', 'tag-ico') + clr + '/6</span>' : (l.gimmick ? '<span class="g-tag">' + l.gimmick + '</span>' : ''));
    return '<button class="level' + (unlocked ? '' : ' locked') + '" data-level="' + i + '" data-locked="' + (unlocked ? '0' : '1') + '"><div class="mini">' + cells + '</div><b>' + (idx + 1) + '. ' + l.name + '</b>' + tag + '<small>' + l.time + ' · ' + l.lesson + '</small></button>';
  }).join('');
}
/* buat model 3D untuk pemain yang muncul di tengah ronde (bocil Jaga Pos) */
function ensureActors() {
  const list = G.vis.players;
  for (let i = list.length; i < G.sim.players.length; i++) {
    const p = G.sim.players[i];
    const obj = makeKid(p.kid, i + 1);
    obj.position.set(wx(p.x), 0, wz(p.y));
    obj.scale.setScalar(p.boss ? 1.32 : 1.04);
    G.group.add(obj);
    list.push({ obj, px: p.x, py: p.y, ang: 0, said: -9 });
  }
}

function startMatch(level, coopHumans = 0) {
  const used = [];
  const players = [];
  if (level === 0) players.push({ kid: setup.picks[0], human: true });
  else if (LEVELS[level] && LEVELS[level].coop) {
    const h = Math.max(1, Math.min(4, coopHumans || 1));
    for (let i = 0; i < h; i++) players.push({ kid: i % KIDS.length, human: true });
    if (h === 1) players.push({ kid: 3, human: false, level: 2 });
  } else {
    for (let i = 0; i < setup.humans; i++) { players.push({ kid: setup.picks[i], human: true }); used.push(setup.picks[i]); }
    const free = KIDS.map((_, i) => i).filter(i => !used.includes(i));
    for (let i = 0; i < setup.bots; i++) players.push({ kid: free[i], human: false, level: setup.diff });
  }
  match = { level, star: setup.star || 1, players, wins: players.map(() => 0), round: 1, stats: players.map(() => ({ own: 0, hit: 0, near: 0 })) };
  menuKids.clear(); menuKids.removeFromParent();
  Snd.nextTrack();
  startRound();
}

function endRound() {
  G.shown = true;
  const s = G.sim, w = s.over.winner;
  Snd.rain(false);
  $('#result').classList.remove('juara');
  if (s.tutorial) {
    $('#res-title').textContent = 'Latihan selesai!';
    $('#res-body').innerHTML = '<p>Ember penuh, teman-teman bersorak. Saatnya perang sungguhan.</p>';
    $('#res-next').textContent = 'Ke menu'; $('#res-again').hidden = true;
    showScreen('result'); G.auto = 0; return;
  }
  if (s.coop) {
    const stars = Array.from({ length: 3 }, (_, idx) => idx < (s.over.stars || 0) ? ICONS.star : ICONS.star_off).join('');
    if (s.coopGame === 'jaga') {
      $('#res-title').textContent = s.over.win ? 'Pos Ronda aman!' : 'Pos Ronda basah kuyup!';
      $('#res-body').innerHTML = '<div class="stars">' + stars + '</div><p>Gelombang selesai: <b>' + s.over.wave + ' / ' + s.over.maxWaves + '</b> · Sisa HP Pos: <b>' + s.over.hp + ' / ' + (s.posRonda ? s.posRonda.maxHp : 4) + '</b></p>';
    } else if (s.coopGame === 'pilah') {
      $('#res-title').textContent = s.over.win ? 'Halaman bersih kinclong!' : 'Waktu habis!';
      $('#res-body').innerHTML = '<div class="stars">' + stars + '</div><p>Sampah terpilah: <b>' + s.over.saved + ' / ' + s.over.total + '</b> · Sisa waktu: <b>' + s.over.timeLeft + ' dtk</b></p>';
    } else {
      $('#res-title').textContent = s.over.win ? 'Semua barang aman!' : 'Hujan keburu turun!';
      $('#res-body').innerHTML = '<div class="stars">' + stars + '</div><p>Barang diselamatkan: <b>' + s.over.saved + ' / ' + s.over.total + '</b> · Sisa waktu: <b>' + s.over.timeLeft + ' dtk</b></p><p style="font-size:13px;opacity:.8">Gotong royong berdua: ' + s.coopStats.pairGrabs + 'x · Lempar: ' + s.coopStats.tosses + 'x</p>';
    }
    const COOP_ORDER = [4, 7, 8, 9, 10, 13, 14];
    const ci = COOP_ORDER.indexOf(match.level);
    const hasNext = s.over.win && ci >= 0 && ci < COOP_ORDER.length - 1;
    const isGrandCoop = s.over.win && ci === COOP_ORDER.length - 1;
    const arenaBtn = $('#res-arena');
    if (isGrandCoop) {
      $('#res-title').textContent = 'TAMAT! Pahlawan Komplek Sejati!';
      $('#res-body').innerHTML = '<div class="stars">' + stars + '</div><p class="res-sub">Semua 7 misi gotong royong selesai! Kampung aman dari banjir & sampah!</p>';
      if (arenaBtn) arenaBtn.hidden = true;
    } else if (arenaBtn) {
      arenaBtn.hidden = !hasNext;
      if (hasNext) arenaBtn.textContent = 'Misi Berikutnya: ' + LEVELS[COOP_ORDER[ci + 1]].name;
    }
    $('#res-next').textContent = 'Main lagi'; $('#res-again').hidden = false; $('#res-again').textContent = 'Co-op Hub';
    G.champ = 0; G.auto = 0;
    showScreen('result'); return;
  }
  if (w != null) match.wins[w]++;
  s.players.forEach((p, i) => {
    const st = match.stats[i];
    if (!st) return;
    st.placed = (st.placed || 0) + (p.placed || 0); st.crates = (st.crates || 0) + (p.crates || 0);
    st.sial = (st.sial || 0) + (['geyser', 'sky', 'sprinkler', 'gallon', 'rain', 'barrel', 'sayur'].includes(p.deathCause) ? 1 : 0);
    st.tipis = Math.min(st.tipis ?? 9, p.tipis ?? 9);
  });
  const champ = match.wins.findIndex(n => n >= CFG.winRounds);
  const lesson = p => ({ own: 'Kena kantong sendiri', other: 'Terjebak cipratan lawan', gallon: 'Ditabrak galon', rain: 'Kalah cepat dari hujan', geyser: 'Disembur geyser', sky: 'Kejatuhan balon air', sprinkler: 'Kena sprinkler', barrel: 'Diseruduk tong air', sayur: 'Kesenggol gerobak sayur' }[p.deathCause] || (p.alive ? 'Tetap kering!' : 'Basah kuyup'));
  const name = i => KIDS[s.players[i].kid].name;
  const rows = s.players.map((p, i) => '<li style="--c:' + KIDS[p.kid].css + '"><img src="' + PORTRAITS[p.kid] + '" alt=""><b>' + name(i) + '</b><span>' + (i === w ? 'Kering sendirian!' : lesson(p)) + '</span><em>' + match.wins[i] + '</em></li>').join('');
  let title = w == null ? 'Seri! Semua basah.' : name(w) + ' menang ronde!';
  let extra = '';
  const vi = VS_ARENAS.indexOf(match.level);
  const nextVs = VS_ARENAS[(vi + 1) % VS_ARENAS.length];
  const arenaBtn = $('#res-arena');
  const starBtn = $('#res-star');
  const curStar = match.star || setup.star || 1;
  let bodyHtml = '<ul>' + rows + '</ul>';
  if (champ >= 0) {
    Snd.tts('tts_menang', 5);
    markStarCleared(match.level, curStar);
    title = curStar >= 6 ? ('TAMAT Bintang 6! ' + name(champ) + ' Legenda BYUR!') : (name(champ) + ' menang Bintang ' + curStar + '!');
    if (starBtn) {
      if (curStar < 6) { starBtn.hidden = false; starBtn.textContent = 'Buka & Main Bintang ' + (curStar + 1) + '!'; }
      else starBtn.hidden = true;
    }
    const ranked = s.players.map((p, i) => ({ i, kid: p.kid, wins: match.wins[i], hit: (match.stats[i] && match.stats[i].hit) || 0 })).sort((a, b) => b.wins - a.wins || b.hit - a.hit);
    const posisi = ranked.length >= 3 ? [1, 0, 2, 3].filter(k => k < ranked.length) : ranked.map((_, k) => k);
    const jeda = [1.05, .7, .35, 0];
    const podiumHtml = '<div class="juara-row">' + posisi.map(k => {
      const r = ranked[k];
      return '<div class="jpod p' + (k + 1) + '" style="--c:' + KIDS[r.kid].css + ';--d:' + jeda[k] + 's"><div class="av">' + (k === 0 ? '<span class="crown">' + ICONS.crown + '</span>' : '') + '<img src="' + PORTRAITS[r.kid] + '" alt=""><b>' + name(r.i) + '</b></div><div class="anak-tangga"><strong>' + (k + 1) + '</strong><em>' + r.wins + ' ronde</em></div></div>';
    }).join('') + '</div>';
    const top = (k, label) => {
      let best = -1, at = -1;
      match.stats.forEach((st, i) => { if (st[k] > best) { best = st[k]; at = i; } });
      return best > 0 ? '<span class="badge"><b>' + label + '</b> ' + name(at) + '</span>' : '';
    };
    const tipis = match.stats.reduce((m, st, i) => st.tipis < m.v ? { v: st.tipis, i } : m, { v: 9, i: -1 });
    extra = '<div class="badges">' + top('hit', 'Tukang Jebak') + top('near', 'Paling Licin') + top('own', 'Kena Sendiri') + top('placed', 'Raja Byur') + top('crates', 'Perusak Kardus') + top('sial', 'Paling Apes') +
      (tipis.i >= 0 ? '<span class="badge"><b>Lolos Tertipis</b> ' + name(tipis.i) + ' (' + tipis.v.toFixed(2) + ' dtk)</span>' : '') + '</div>';
    bodyHtml = podiumHtml + '<div class="res-side"><p class="res-sub">Penghargaan pertandingan</p>' + extra + '</div>';
    if (arenaBtn) { arenaBtn.hidden = false; arenaBtn.textContent = 'Arena Berikutnya: ' + LEVELS[nextVs].name; }
    Snd.win();
  } else {
    if (arenaBtn) arenaBtn.hidden = true;
    if (starBtn) starBtn.hidden = true;
  }
  $('#res-title').textContent = title;
  $('#result').classList.toggle('juara', champ >= 0);
  $('#res-body').innerHTML = bodyHtml;
  $('#res-next').textContent = champ >= 0 ? 'Main lagi' : 'Ronde berikutnya';
  $('#res-again').hidden = false; $('#res-again').textContent = 'Menu';
  G.champ = champ;
  $('#res-lempar').hidden = !(champ >= 0);
  G.auto = champ >= 0 ? 0 : 6;
  showScreen('result');
}
function nextRound() {
  if (!G) return;
  if (G.sim.tutorial) return toMenu();
  if (G.champ >= 0) { match.wins = match.wins.map(() => 0); match.round = 1; match.stats = match.wins.map(() => ({ own: 0, hit: 0, near: 0 })); }
  else match.round++;
  startRound();
}

function syncSettings() {
  $('#s-vol').value = SET.vol;
  for (const k of ['music', 'vibrate', 'subs', 'shake', 'cards']) $('#s-' + k).checked = SET[k];
  $('#s-quality').value = SET.quality;
}
$('#settings').addEventListener('input', e => {
  const k = e.target.id.slice(2);
  SET[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'range' ? +e.target.value : e.target.value;
  Snd.setVol(SET.vol);
  if (k === 'quality') { slowFor = 0; applyQuality(SET.quality); }
  if (k === 'music') Snd.music(SET.music && screen !== 'boot' && !paused, G && G.sim.time <= 30 ? 140 : 120);
  saveSet();
});

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  Snd.init(); Snd.click();
  const d = b.dataset;
  if (d.go === 'setup') { openLobby(); }
  else if (d.go === 'coop') { showScreen('coopsel'); }
  else if (d.coopH) {
    window.__coopH = +d.coopH;
    document.querySelectorAll('#coop-players button').forEach(btn => btn.classList.toggle('active', +btn.dataset.coopH === window.__coopH));
  } else if (d.coopDiff) {
    window.__coopDiff = +d.coopDiff;
    document.querySelectorAll('#coop-diff button').forEach(btn => btn.classList.toggle('active', +btn.dataset.coopDiff === window.__coopDiff));
  } else if (d.coopLvl) { startMatch(+d.coopLvl, window.__coopH || 1); }
  else if (b.id === 'story-skip') { stopStoryCutscene(); }
  else if (d.coop) { startMatch(4, +d.coop); }
  else if (d.go === 'kids') { setup.picking = 0; renderKids(); showScreen('kidsel'); }
  else if (d.go === 'tutorial') startMatch(0);
  else if (d.go === 'settings') { syncSettings(); showScreen('settings'); }
  else if (d.go) showScreen(d.go);
  else if (d.set) { const [k, v] = d.set.split(':'); setup[k] = v === 'true' ? true : v === 'false' ? false : +v; renderSetup(); $('[data-set="' + d.set + '"]').focus(); }
  else if (d.kid !== undefined) {
    setup.picks[setup.picking] = +d.kid;
    if (setup.picking + 1 < setup.humans) { setup.picking++; renderKids(); showScreen('kidsel'); }
    else { renderLevels(); showScreen('levelsel'); }
  } else if (b.id === 'btn-party-unlock') {
    PROG.partyAll = !PROG.partyAll; saveProg(PROG);
    renderLevels();
    banner(PROG.partyAll ? 'Mode Pesta aktif! Semua arena & bintang terbuka!' : 'Mode Progresi aktif kembali.', 2000);
  } else if (d.level) {
    if (d.locked === '1') { Snd.wrong(); banner('Selesaikan Bintang 1 di arena sebelumnya dulu (atau aktifkan Mode Pesta)!', 2200); return; }
    setup.level = +d.level;
    renderStars(setup.level);
    showScreen('starsel');
  } else if (d.star) {
    if (d.locked === '1') { Snd.wrong(); banner('Kalahkan Bintang ' + (+d.star - 1) + ' dulu untuk membuka level ini!', 2000); return; }
    setup.star = +d.star;
    const lv = LEVELS[setup.level];
    showLoader((lv ? lv.name : 'Arena') + ' · Bintang ' + setup.star, 680, () => startMatch(setup.level));
  } else if (b.id === 'res-star') {
    const nextS = Math.min(6, (match.star || setup.star || 1) + 1);
    setup.star = nextS; match.star = nextS;
    match.wins = match.wins.map(() => 0); match.round = 1;
    match.stats = match.wins.map(() => ({ own: 0, hit: 0, near: 0 }));
    showLoader(LEVELS[match.level].name + ' · Bintang ' + nextS, 680, () => startRound());
  }
  else if (b.id === 'btn-pause') togglePause();
  else if (b.id === 'resume') togglePause();
  else if (b.id === 'restart') { paused = false; startRound(); }
  else if (b.id === 'quit') toMenu();
  else if (b.id === 'res-next') nextRound();
  else if (b.id === 'res-arena') {
    if (G && G.sim && G.sim.coop) {
      const COOP_ORDER = [4, 7, 8, 9, 10, 13, 14];
      const ci = COOP_ORDER.indexOf(match.level);
      const next = COOP_ORDER[Math.min(COOP_ORDER.length - 1, ci + 1)];
      startMatch(next, match.players.filter(p => p.human).length || 1);
    } else {
      const VS_ORDER = [1, 2, 3, 5, 6, 11, 12, 15, 16, 17];
      const vi = VS_ORDER.indexOf(match.level);
      match.level = VS_ORDER[(vi + 1) % VS_ORDER.length];
      match.wins = match.wins.map(() => 0); match.round = 1;
      match.stats = match.wins.map(() => ({ own: 0, hit: 0, near: 0 }));
      startRound();
    }
  }
  else if (b.id === 'res-again') { if (G && G.sim && G.sim.coop) { toMenu(); showScreen('coopsel'); } else toMenu(); }
  else if (b.id === 'start') showLoader('Membuka Perang Komplek...', 1250, () => startSplash());
  else if (b.id === 'skip') endSplash();
});

/* ---------- splash: keran, plastik es, karet, BYUR ---------- */
let splashTimers = [], splash3D = null, splashT = 0, splashBurstDone = false;
function startSplash() {
  screen = 'splash';
  showScreen('splash');
  $('#skip').hidden = !SET.seen;
  $('#splash-logo').classList.remove('on');
  splashT = 0; splashBurstDone = false;
  if (world) { scene.remove(world.root); }
  if (splash3D) scene.remove(splash3D);
  splash3D = makeSplash3D();
  scene.add(splash3D);
  setTheme({ sky: ['#27a7ff', '#c9f3ff'], sun: 0xfff5d6, sunI: 2.3, dir: [-5, 10, 7], hemi: [0xe6f7ff, 0x8cc8ff, 1.25], fog: 0xaee6ff, ground: 0x6fd0ff });
  camera.clearViewOffset();
  camera.position.set(0, 0.35, 8.6);
  camera.lookAt(0, -0.1, 0);
  const at = (ms, f) => splashTimers.push(setTimeout(f, ms));
  at(450, () => Snd.drip());
  at(1150, () => Snd.drip());
  at(1550, () => Snd.play('place', 0.48, 0.8));
  at(3100, () => Snd.play('pickup', 0.65, 1.3));
  at(3800, () => {
    Snd.byur(0);
    $('#splash-logo').classList.add('on');
  });
  at(5600, endSplash);
}
function endSplash() {
  if (screen !== 'splash') return;
  splashTimers.forEach(clearTimeout); splashTimers = [];
  if (splash3D) { scene.remove(splash3D); splash3D = null; }
  if (world) scene.add(world.root);
  $('#splash-logo').classList.remove('on');
  SET.seen = true; saveSet();
  toMenu();
}

/* ==================== LOOP ==================== */
let last = performance.now(), slowFor = 0, T = 0;
function frame(now) {
  const raw = Math.min((now - last) / 1000, 0.1);
  last = now;
  const dt = paused ? 0 : raw;
  T += dt;
  /* turunkan kualitas otomatis bila FPS rendah selama 3 detik */
  if (SET.quality === 'auto' && high && screen === 'game' && !paused) {
    slowFor = raw > 1 / 45 ? slowFor + raw : 0;
    if (slowFor > 3) applyQuality('low');
  }
  let simDt = dt;
  if (G && G.slow > 0) { G.slow -= dt; simDt *= 0.35; }
  if (G && screen === 'game') {
    const s = G.sim;
    G.clock += dt;
    if (G.storyActive) {
      G.storyT = (G.storyT || 0) + dt;
      simDt = 0;
    } else if (G.miniIntroActive) {
      G.miniIntroT = (G.miniIntroT || 0) + dt;
      if ($('#card').classList.contains('on')) $('#card').classList.remove('on');
      const prop = G.vis && G.vis.showcaseProp;
      if (prop) {
        prop.rotation.y += dt * 1.15;
        prop.position.y = 1.72 + Math.sin(T * 3.6) * 0.16;
      }
      if (G.vis && G.vis.players) {
        G.vis.players.forEach((pv, idx) => animateKid(pv.obj, 'win', T * 1.1 + idx * 0.5, dt, { x: 0, y: 0 }));
      }
      const ang = G.miniIntroT * 0.42;
      camera.position.set(Math.sin(ang) * 8.4, 4.6, Math.cos(ang) * 8.4);
      camera.lookAt(0, 1.25, 0);
      simDt = 0;
    } else if (G.miniPractice) {
      if ($('#card').classList.contains('on')) $('#card').classList.remove('on');
      readInput();
      G.sim.event = null; G.sim.eventCool = 999; G.sim.time = 99;
      G.acc += simDt;
      while (G.acc >= CFG.tick) {
        G.sim.players.forEach((p, i) => { G.vis.players[i].px = p.x; G.vis.players[i].py = p.y; });
        G.sim.tick(CFG.tick);
        G.acc -= CFG.tick;
        handleEvents();
      }
      simDt = 0;
      syncVisuals(dt, G.acc / CFG.tick);
    } else if (G.intro > 0) {
      G.intro -= dt;
      const c = Math.ceil(G.intro / 1.22);
      if (c <= 3 && c >= 1 && c < G.count) { G.count = c; Snd.countVoice(c); }
      $('#count').textContent = c <= 3 && G.intro > 0 ? c : '';
      if (G.intro < 2.2) $('#card').classList.remove('on');
      if (G.intro <= 0) { Snd.countVoice(0); $('#count').textContent = s.coopGame === 'angkut' ? 'ANGKUT!' : s.coopGame === 'jaga' ? 'JAGA POS!' : s.coopGame === 'pilah' ? 'PILAH!' : 'BYUR!'; if (!s.coop && !s.tutorial) banner(LEVELS[match.level].name + ' · Bintang ' + (s.star || 1) + (s.layoutRandomized ? ' · Rintangan Acak!' : ''), 2200); setTimeout(() => { if (G && G.intro <= 0) $('#count').textContent = ''; }, 950); }
      simDt = 0;
    }
    if (G.hitStop > 0) { G.hitStop -= dt; simDt = 0; }
    else if (G.finale > 0) { G.finale -= dt; simDt *= 0.3; }
    else if (G.slow > 0) { G.slow -= dt; simDt *= 0.5; }
    else if (s.tutorial && s.step === 1 && s.bags.length) simDt *= 0.6;
    G.comboT -= simDt;
    if (simDt > 0) {
      readInput();
      G.acc += simDt;
      while (G.acc >= CFG.tick) {
        s.players.forEach((p, i) => { G.vis.players[i].px = p.x; G.vis.players[i].py = p.y; });
        s.tick(CFG.tick);
        ensureActors();
        G.acc -= CFG.tick;
        handleEvents();
      }
    }
    if (!G.storyActive && !G.miniIntroActive && !G.miniPractice) syncVisuals(G.hitStop > 0 ? 0 : G.intro > 0 ? dt : simDt, G.acc / CFG.tick);
    levelEvents();
    updateHud();
    if (G.done > 0) { G.done -= dt; if (G.done <= 0) endRound(); }
    if (G.shown && G.auto > 0) {
      G.auto -= dt;
      $('#res-next').textContent = 'Ronde berikutnya (' + Math.ceil(G.auto) + ')';
      if (G.auto <= 0) nextRound();
    }
  }
  if (world) {
    ambient(dt, T);
    drops.update(G ? simDt : dt); chips.update(G ? simDt : dt);
    if (screen === 'game' && G && G.storyActive && story3D) {
      const u = story3D.userData;
      const baraTalk = G.storySpeaker === 'Pak Bara';
      const ninoTalk = G.storySpeaker === 'Nino';
      animateKid(u.bara, baraTalk ? 'win' : 'idle', T * 1.15, dt, { x: baraTalk ? 0.35 : 0.65, y: 0.1 });
      animateKid(u.nino, ninoTalk ? 'win' : 'idle', T * 1.2, dt, { x: ninoTalk ? -0.35 : -0.65, y: 0.1 });
      u.bara.position.y = baraTalk ? Math.abs(Math.sin(T * 7.5)) * 0.16 : 0;
      u.nino.position.y = ninoTalk ? Math.abs(Math.sin(T * 8.2)) * 0.18 : 0;
      u.bara.rotation.y = 0.55 + Math.sin(T * 1.4) * (baraTalk ? 0.14 : 0.04);
      u.nino.rotation.y = -0.55 + Math.sin(T * 1.6) * (ninoTalk ? 0.14 : 0.04);
      const targetX = baraTalk ? -0.45 : 0.45;
      camera.position.x += (targetX + Math.sin(T * 0.45) * 0.18 - camera.position.x) * Math.min(1, dt * 3.0);
      camera.position.y += (1.9 - camera.position.y) * Math.min(1, dt * 3.5);
      camera.position.z += (4.7 - camera.position.z) * Math.min(1, dt * 3.5);
      camera.clearViewOffset();
      camera.lookAt(targetX * 0.45, 1.05, 0.3);
    } else if (screen === 'game' && G) {
      /* kamera: 55 derajat, seluruh arena, tidak berputar */
      let dist = camState.dist, tx = 0, ty = 0, tz = 0, pitch = PITCH;
      const intro = Math.max(0, (G.intro - 1.2) / 2.4);
      if (intro > 0) { const k = intro * intro; dist *= 1 - k * 0.55; pitch -= k * 0.55; tz -= k * 2; }
      if (G.finale > 0 && G.focus) {
        const k = Math.sin(Math.min(1, (1.2 - G.finale) / 1.2) * Math.PI);
        dist *= 1 - k * 0.5; tx = G.focus.x * k; tz = G.focus.z * k; ty = 0.5 * k;
      }
      placeCamera(dist, tx, ty, tz, pitch);
      camera.setViewOffset(innerWidth, innerHeight, camState.viewX || 0, camState.viewY || 0, innerWidth, innerHeight);
    } else if (screen === 'splash' && splash3D) {
      splashT += dt;
      const u = splash3D.userData;
      const valveSpin = splashT > 0.7 && splashT < 1.9 ? Math.sin((splashT - 0.7) * 8) * 0.6 + (splashT - 0.7) * 4.5 : 0;
      if (splashT > 0.7 && splashT < 1.9) u.valve.rotation.y = valveSpin;
      const pouring = splashT > 1.3 && splashT < 3.0;
      u.stream.visible = pouring;
      if (pouring) {
        const w = 1 + Math.sin(splashT * 28) * 0.12;
        u.stream.scale.set(w, 1, w);
        if (Math.random() < dt * 28) drops.spawn((Math.random() - 0.5) * 0.3, -0.5, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 2, 1.5, (Math.random() - 0.5) * 2, 0.4, 0.08, 0x6fd0ff);
      }
      const fill = Math.max(0.18, Math.min(1.0, (splashT - 1.1) / 1.8));
      const wob = Math.sin(splashT * 12) * 0.05 * fill;
      u.bagG.visible = splashT < 3.8;
      if (splashT < 3.8) {
        const fall = splashT > 3.25 ? Math.min(1, (splashT - 3.25) / 0.55) : 0;
        u.bagG.position.y = -1.45 + Math.sin(fall * Math.PI) * 1.1;
        u.bagG.scale.set(fill + wob + fall * 0.25, fill - wob * 0.6 + fall * 0.1, fill + wob + fall * 0.25);
        u.band.visible = splashT > 3.05;
      }
      if (splashT >= 3.8 && !splashBurstDone) {
        splashBurstDone = true;
        burst(0, 0.2, 95, 2.3);
        camState.shake = 0.32;
        $('#flash').classList.remove('on'); void $('#flash').offsetWidth; $('#flash').classList.add('on');
      }
      if (u.ripple1 && u.ripple2) {
        const r1 = (splashT * 1.15) % 1;
        const r2 = (splashT * 1.15 + 0.5) % 1;
        u.ripple1.visible = pouring || splashT > 3.75;
        u.ripple2.visible = pouring || splashT > 3.75;
        u.ripple1.scale.setScalar(0.55 + r1 * 1.4);
        u.ripple1.material.opacity = (1 - r1) * 0.65;
        u.ripple2.scale.setScalar(0.55 + r2 * 1.55);
        u.ripple2.material.opacity = (1 - r2) * 0.55;
      }
      if (u.balloons) u.balloons.forEach((b, i) => {
        b.position.y += Math.sin(splashT * 2.1 + i * 1.6) * dt * 0.35;
        b.rotation.z = Math.sin(splashT * 1.5 + i) * 0.14;
      });
      u.clouds.forEach((c, i) => { c.position.x += Math.sin(splashT * 0.4 + i) * dt * 0.25; });
      const spNarrow = camera.aspect < 1;
      const baseZ = spNarrow ? 10.6 : 6.9;
      camera.position.set(Math.sin(splashT * 0.38) * 0.55, spNarrow ? 0.55 : 0.42, baseZ - Math.min(1, splashT / 4) * 0.9);
      camera.lookAt(0, -0.15, -0.2);
    } else if (screen !== 'boot') {
      menuKids.children.forEach(o => { if (o.userData.legs) animateKid(o, 'idle', T, dt, { x: Math.sin(T * 0.7), y: 0 }); });
      const narrow = camera.aspect < 1;
      camera.clearViewOffset();
      const a = Math.sin(T * 0.12) * 0.12;
      const d = narrow ? 16 : 9.2;
      camera.position.set(Math.sin(a) * d, narrow ? 6 : 3, 4.6 + Math.cos(a) * d);
      camera.lookAt(0, narrow ? -0.6 : 1.45, 3.6);
    }
    camState.shake = Math.max(0, camState.shake - raw * 0.7);
    if (SET.shake && camState.shake > 0 && !paused) { camera.position.x += (Math.random() - 0.5) * camState.shake; camera.position.y += (Math.random() - 0.5) * camState.shake; }
    if (high) composer.render(); else renderer.render(scene, camera);
    updateFloats(dt);
  }
}

async function boot() {
  const prog = (pct, msg) => {
    const f = $('#load-fill'); if (f) f.style.width = pct + '%';
    const l = $('#loading'); if (l && msg) l.textContent = msg;
  };
  prog(25, 'Memuat huruf & tekstur...');
  try { await Promise.race([Promise.all([document.fonts.load('40px "Lilita One"'), document.fonts.load('16px Nunito')]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  makeTextures();
  prog(55, 'Menyiapkan efek air & karakter...');
  initEffects();
  makePortraits();
  prog(82, 'Membangun arena Tepi Sawah...');
  applyQuality(SET.quality);
  loadWorld(5);
  prog(100, 'Siap!');
  screen = 'start';
  showScreen('boot');
  const lw = $('#load-wrap'); if (lw) lw.hidden = true;
  $('#start').hidden = false; $('#loading').hidden = true; $('#start').focus();
  camera.position.set(0, 12, 14); camera.lookAt(0, 0, 0);
  renderer.setAnimationLoop(frame);
  window.BYUR = { get G() { return G; }, setup, startMatch, toMenu };
}
boot().catch(err => {
  console.error(err);
  $('#loading').textContent = 'Gagal memuat: ' + err.message;
  $('#retry').hidden = false;
});


/* ==================== QR CODE ASLI & KONTROLER HP ONLINE (PeerJS WebRTC + LAN Fallback) ==================== */
let qrOnline = false, qrMode = 'peer', qrUrl = '', qrPollTimer = null;
let peerHost = null, peerConns = new Map(), peerRoom = String(1000 + Math.floor(Math.random() * 8999)), peerStatus = 'Siap menghubungkan...';
window.QR_PADS = {};
const qrPrevBtn = {};

function makeQRCodeSVG(text) {
  try {
    if (typeof window.__makeQR === 'function') {
      const qr = window.__makeQR(0, 'M');
      qr.addData(text);
      qr.make();
      return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    }
  } catch (e) {}
  return '<div style="padding:18px;font:800 13px Nunito,sans-serif;color:#14243d;text-align:center">Scan / buka link di samping!</div>';
}

function getPadBaseUrl() {
  if (location.protocol.startsWith('http')) {
    const base = location.href.split('?')[0].split('#')[0].replace(/index\.html$/i, '');
    const sep = base.endsWith('/') ? '' : '/';
    return base + sep + 'pad.html';
  }
  return 'https://byur-game.vercel.app/pad';
}

function getActivePadsList() {
  return Object.values(window.QR_PADS || {}).filter(Boolean).sort((a, b) => a.slot - b.slot);
}

function applyPadInput(p) {
  const slot = Math.max(0, Math.min(3, Number(p.slot) || 0));
  window.QR_PADS[slot] = { ...p, slot, ts: Date.now() };
  const prev = qrPrevBtn[slot] || {};
  if (screen === 'game' && G && G.intro <= 0 && !paused) {
    if (p.byur && !prev.byur) pressPlace(slot);
    if (p.dash && !prev.dash) pressDash(slot);
    if (p.emote && p.emote !== prev.emote) {
      const hp = G.sim.players.filter(q => q.human)[slot];
      if (hp && hp.alive) say(hp.i, ['Ayo!', 'Byur!', 'Awas!', 'Mantap!'][p.emote % 4]);
    }
  }
  qrPrevBtn[slot] = { byur: !!p.byur, dash: !!p.dash, emote: Number(p.emote) || 0 };
}

/* ---------- lobby: urutan pemain = urutan join ---------- */
const lobby = new Map(); // id HP -> nomor urut
const PADNAMES = ['Nino', 'Radi', 'Pak Bara', 'Laras', 'Bagas'];
function lobbyJoin(conn, d) {
  let s = lobby.get(d.id);
  if (s === undefined) {
    const used = [...lobby.values()];
    s = [0, 1, 2, 3].find(i => !used.includes(i));
    if (s === undefined) { conn.send({ type: 'full' }); return false; }
    lobby.set(d.id, s); Snd.click();
  }
  const taken = getActivePadsList().filter(p => p.slot !== s).map(p => p.name);
  if (taken.includes(d.name)) d.name = PADNAMES.find(n => !taken.includes(n));
  d.slot = s; conn.devId = d.id;
  if (Date.now() - (conn.last || 0) > 400) { conn.last = Date.now(); conn.send({ type: 'you', slot: s, name: d.name, taken, phase: screen === 'game' ? 'game' : 'lobby' }); }
  return true;
}
function lobbyStart() {
  const pads = getActivePadsList();
  if (!pads.length || !pads.every(p => p.ready)) return false;
  const order = [...lobby].sort((a, b) => a[1] - b[1]);
  order.forEach(([id], i) => lobby.set(id, i));
  window.QR_PADS = {};
  pads.forEach((p, i) => { window.QR_PADS[i] = { ...p, slot: i }; });
  const picks = pads.map(p => Math.max(0, PADNAMES.indexOf(p.name)));
  setup.picks = [...new Set([...picks, 0, 1, 2, 3, 4])].slice(0, 4);
  setup.humans = pads.length;
  setup.bots = pads.length === 1 ? 1 : 0;
  if (pads.length < 4) setup.bots = 4 - pads.length;
  return true;
}
function initPeerHost() {
  if (peerHost || !navigator.onLine) return;
  const startHost = () => {
    if (typeof window.Peer !== 'function' || peerHost) return;
    try {
      const hostId = 'byur-host-' + peerRoom;
      peerHost = new window.Peer(hostId, { debug: 0 });
      peerStatus = 'Membuat ruang online...';
      peerHost.on('open', () => {
        qrOnline = true; qrMode = 'peer';
        peerStatus = 'Ruang ONLINE siap! Kode: ' + peerRoom + ' (Scan QR dari HP mana saja / 4G / Wi-Fi).';
        const m = $('#qrmodal'); if (m && !m.hidden) updateQRModal();
      });
      peerHost.on('connection', conn => {
        conn.on('open', () => {
          peerConns.set(conn.peer, conn);
          conn.send({ type: 'welcome', room: peerRoom });
        });
        conn.on('data', d => {
          if (d && typeof d === 'object' && d.slot !== undefined) {
            if (d.id && !lobbyJoin(conn, d)) return;
            applyPadInput(d);
            const m = $('#qrmodal'); if (m && !m.hidden) updateQRModal();
          }
        });
        conn.on('close', () => {
          peerConns.delete(conn.peer);
          if (screen !== 'game' && lobby.has(conn.devId)) { delete window.QR_PADS[lobby.get(conn.devId)]; lobby.delete(conn.devId); updateQRModal(); }
        });
      });
      peerHost.on('error', () => {
        peerStatus = 'Mode offline / lokal. Gunakan "node server.js" untuk Wi-Fi lokal.';
        const m = $('#qrmodal'); if (m && !m.hidden) updateQRModal();
      });
    } catch (e) { peerStatus = 'PeerJS tidak tersedia.'; }
  };
  if (typeof window.Peer === 'function') startHost();
  else {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
    s.async = true;
    s.onload = startHost;
    s.onerror = () => { peerStatus = 'Offline: jalankan "node server.js" untuk Wi-Fi lokal.'; };
    document.head.appendChild(s);
  }
}

function updateQRModal(data) {
  const box = $('#qr-svg');
  const urlEl = $('#qr-url');
  const roomEl = $('#qr-room');
  const statusEl = $('#qr-status');
  const slotsEl = $('#qr-slots');
  if (!box) return;
  const target = (data && data.padUrl) ? data.padUrl : (getPadBaseUrl() + '?room=' + peerRoom);
  qrUrl = target;
  if (urlEl) urlEl.textContent = target;
  if (roomEl) roomEl.textContent = peerRoom;
  box.innerHTML = makeQRCodeSVG(target);
  if (statusEl) {
    statusEl.textContent = qrOnline
      ? (qrMode === 'lan' ? 'Server LAN aktif! Pastikan HP di Wi-Fi yang sama lalu scan QR.' : peerStatus)
      : 'Membuka ruang online... (atau jalankan "node server.js" untuk Wi-Fi offline).';
  }
  if (slotsEl) {
    const pads = (data && data.pads) || getActivePadsList();
    const cols = ['#20c4ff', '#ff5a2a', '#52e046', '#ffd426'];
    const go = $('#qr-start'), n = pads.filter(p => p.ready).length;
    if (go) { go.disabled = !pads.length || n < pads.length; go.innerHTML = !pads.length ? 'Nunggu pemain…' : n < pads.length ? `Siap ${n}/${pads.length}` : `${inlineIco('fire', 'btn-ico')}GAS! ${n} pemain`; }
    slotsEl.innerHTML = [0, 1, 2, 3].map(i => {
      const p = pads.find(q => q.slot === i);
      const img = p && PORTRAITS[PADNAMES.indexOf(p.name)];
      const st = p ? (p.ready ? inlineIco('check', 'tag-ico') + 'SIAP!' : inlineIco('think', 'tag-ico') + 'Lagi milih…') : 'Scan buat join';
      return `<div class="qr-slot${p ? ' on' : ''}${p && p.ready ? ' ready' : ''}" style="--sc:${cols[i]}"><b>P${i + 1}</b>${img ? `<img src="${img}" alt="">` : '<i>?</i>'}<span>${p ? p.name : 'Kosong'}</span><small>${st}</small></div>`;
    }).join('');
  }
}

async function pollQRLan() {
  if (!location.protocol.startsWith('http')) return;
  try {
    const r = await fetch('/api/state', { cache: 'no-store' });
    if (!r.ok) return;
    const ct = r.headers.get('content-type') || '';
    if (!ct.includes('json')) return;
    const data = await r.json();
    qrOnline = true; qrMode = 'lan';
    (data.pads || []).forEach(p => applyPadInput(p));
    const m = $('#qrmodal');
    if (m && !m.hidden) updateQRModal(data);
  } catch (e) {}
}

/* ---------- lobby ala game ---------- */
const kb = { n: 1, diff: 2 };
let lobbyTimer = null, lobbyHtml = '';
function openLobby() {
  initPeerHost(); pollQRLan(); renderSetup();
  lobbyHtml = ''; showScreen('lobby'); renderLobbyScreen();
  clearInterval(lobbyTimer);
  lobbyTimer = setInterval(() => { if ($('#lobby').classList.contains('on')) renderLobbyScreen(); else clearInterval(lobbyTimer); }, 350);
  const url = getPadBaseUrl() + '?room=' + peerRoom;
  $('#lb-qr').innerHTML = makeQRCodeSVG(url); $('#lb-code').textContent = peerRoom;
  $('#lb-url').value = url;
}
function renderLobbyScreen() {
  const pads = getActivePadsList(), ready = pads.filter(p => p.ready).length;
  const humans = pads.length || kb.n;
  const used = pads.length ? pads.map(p => Math.max(0, PADNAMES.indexOf(p.name))) : setup.picks.slice(0, kb.n);
  const bots = KIDS.map((_, i) => i).filter(i => !used.includes(i));
  const html = [0, 1, 2, 3].map(i => {
    const p = pads.find(q => q.slot === i), human = pads.length ? !!p : i < kb.n;
    const kid = p ? Math.max(0, PADNAMES.indexOf(p.name)) : human ? setup.picks[i] : bots[Math.max(0, i - humans) % bots.length];
    const tag = p ? (p.ready ? inlineIco('check', 'tag-ico') + 'SIAP' : inlineIco('think', 'tag-ico') + 'MILIH…') : human ? inlineIco('kb', 'tag-ico') + 'tap ganti' : inlineIco('bot', 'tag-ico') + 'BOT';
    return `<button type="button" class="lb-card${human ? ' human' : ''}${p && p.ready ? ' ready' : ''}" data-lb="${i}" style="--c:${['#20c4ff', '#ff5a2a', '#52e046', '#ffd426'][i]};--i:${i}"><em>P${i + 1}</em><img src="${PORTRAITS[kid]}" alt=""><b>${KIDS[kid].name}</b><small>${tag}</small></button>`;
  }).join('');
  if (html !== lobbyHtml) { lobbyHtml = html; $('#lb-cards').innerHTML = html; }
  const go = $('#lb-go');
  go.disabled = pads.length > 0 && ready < pads.length;
  go.innerHTML = go.disabled ? `NUNGGU ${ready}/${pads.length} SIAP…` : `${inlineIco('fire', 'btn-ico')}GAS PILIH ARENA`;
  $('#lb-kb').innerHTML = pads.length ? `${inlineIco('phone', 'tag-ico')}${pads.length} HP join` : `${inlineIco('kb', 'tag-ico')}${kb.n} pemain laptop`;
  $('#lb-diff').textContent = 'Bot: ' + ['', 'Santai', 'Sedang', 'Jago'][kb.diff];
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#lobby button');
  if (!b) return;
  const pads = getActivePadsList();
  if (b.dataset.lb !== undefined) {
    const i = +b.dataset.lb;
    if (pads.length || i >= kb.n) return;
    const others = setup.picks.slice(0, kb.n).filter((_, j) => j !== i);
    let k = setup.picks[i];
    do { k = (k + 1) % KIDS.length; } while (others.includes(k));
    setup.picks[i] = k;
    setup.picks = [...new Set([...setup.picks.slice(0, kb.n), 0, 1, 2, 3, 4])].slice(0, 4);
  } else if (b.id === 'lb-copy') {
    salinLink($('#lb-url'), b);
    return;
  } else if (b.id === 'lb-kb') kb.n = 3 - kb.n;
  else if (b.id === 'lb-diff') kb.diff = kb.diff % 3 + 1;
  else if (b.id === 'lb-go') {
    setup.diff = kb.diff;
    if (pads.length) { if (!lobbyStart()) return; }
    else { setup.humans = kb.n; setup.bots = 4 - kb.n; }
    renderLevels(); showScreen('levelsel');
    return;
  }
  renderLobbyScreen();
});
function salinLink(input, btn) {
  const done = ok => { btn.innerHTML = ok ? inlineIco('check', 'tag-ico') + 'Tersalin!' : 'Tekan Ctrl+C'; setTimeout(() => { btn.innerHTML = inlineIco('copy', 'tag-ico') + 'Salin Link'; }, 1800); };
  const lama = () => { input.focus(); input.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} done(ok); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(input.value).then(() => done(true), lama);
  else lama();
}
function openQRModal() {
  const m = $('#qrmodal');
  if (!m) return;
  m.hidden = false;
  initPeerHost();
  updateQRModal(null);
  pollQRLan();
  Snd.click();
}
function closeQRModal() {
  const m = $('#qrmodal');
  if (m) m.hidden = true;
  Snd.click();
}

document.addEventListener('pointerenter', e => {
  if (e.target && e.target.closest && e.target.closest('button')) Snd.hover();
}, true);

document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('#qr-open,#qr-open-setup,#qr-open-coop,#qr-close,#qr-copy,#qr-start');
  if (!b) return;
  if (b.id === 'qr-open' || b.id === 'qr-open-setup' || b.id === 'qr-open-coop') openQRModal();
  else if (b.id === 'qr-close') closeQRModal();
  else if (b.id === 'qr-copy') {
    if (navigator.clipboard && qrUrl) navigator.clipboard.writeText(qrUrl).catch(() => {});
    else { const ta = document.createElement('textarea'); ta.value = qrUrl; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (err) {} ta.remove(); }
    b.textContent = 'Disalin!';
    setTimeout(() => { b.textContent = 'Salin Link'; }, 1200);
    Snd.click();
  } else if (b.id === 'qr-start') {
    if (!lobbyStart()) return;
    closeQRModal();
    renderSetup();
    renderLevels();
    showScreen('levelsel');
    Snd.click();
  }
});

/* Bersihkan input HP yang sudah terputus (>8 detik) */
setInterval(() => {
  const now = Date.now();
  for (const [k, v] of Object.entries(window.QR_PADS || {})) {
    if (v && v.ts && now - v.ts > 8000) delete window.QR_PADS[k];
  }
  if (screen !== 'game') for (const [id, s] of lobby) if (!window.QR_PADS[s]) lobby.delete(id);
  const m = $('#qrmodal'); if (m && !m.hidden) updateQRModal();
}, 2000);

if (location.protocol.startsWith('http') && /^localhost$|^127\.|^192\.168\.|^10\.|^172\./.test(location.hostname)) {
  qrPollTimer = setInterval(pollQRLan, 85);
}


document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-mini-pick]');
  if (b) { Snd.click(); launchMiniWithIntro(b.dataset.miniPick, false); return; }
  if (e.target.closest && e.target.closest('#mi-back')) { Snd.click(); closeMiniIntro(); showScreen('minisel'); return; }
  if (e.target.closest && e.target.closest('#mi-voice')) { if (G && G.sim && G.sim.mini && MINIGAME_INFO[G.sim.mini]) speakMini(G.sim.mini); return; }
  if (e.target.closest && e.target.closest('#mi-practice')) { Snd.click(); startMiniPractice(); return; }
  if (e.target.closest && e.target.closest('#mi-play')) { Snd.click(); startMiniFromShowcase(); return; }
  if (e.target.closest && e.target.closest('#mpb-start')) { Snd.click(); if (G && G.sim && G.sim.mini) { launchMiniWithIntro(G.sim.mini, true); startMiniFromShowcase(); } return; }
});
