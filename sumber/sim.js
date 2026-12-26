/* ==================== CONFIG: angka keseimbangan (PRD bagian 5, 7, 8) ==================== */
const CFG = {
  tick: 1 / 30,
  speed: 3.5, speedMax: 5, speedStep: 0.3,
  bags: 1, bagsMax: 5,
  range: 2, rangeMax: 6,
  fuse: 2.5, splash: 0.5, chain: 0.06,
  assist: 0.48, buffer: 0.24,
  dashTime: 0.18, dashBoost: 2.4, dashCool: 3,
  roundTime: 150, winRounds: 3,
  itemChance: 0.3, rainStep: 0.4, rainWarn: 1,
  geyserWarn: 1.6, eventFirst: 22, eventWarn: 3, eventCool: 18
};
/* pemilik cipratan yang bukan pemain */
const OWN = { galon: -1, geyser: -2, langit: -3, sprinkler: -4, sayur: -5, barrel: -6 };
const OWN_CAUSE = { '-1': 'gallon', '-2': 'geyser', '-3': 'sky', '-4': 'sprinkler', '-5': 'sayur', '-6': 'barrel' };
const PAKRT_LINES = [
  'Warga harap tenang... PRIKITIW!',
  'Kerja bakti dadakan, lari lebih ngebut!',
  'Awas jemuran tetangga basah kuyup!',
  'Siapa bikin banjir, nanti disuruh ngepel!'
];
const EVENTS = {
  lampu:     { name: 'MATI LAMPU!', hint: 'Siapa belum bayar token?', active: 6 },
  ayam:      { name: 'TANGKAP AYAMNYA!', hint: '3 kali tangkap = menang', active: 15 },
  roda:      { name: 'RODA KACAU', hint: 'Roda berputar...', active: 10 },
  panas:     { name: 'OPER BALONNYA!', hint: 'Tabrak teman sebelum meletus!', active: 7 },
  sandal:    { name: 'IBU-IBU NGAMUK', hint: 'Minggir dari petak merah!', active: 1 },
  hadiah:    { name: 'HUJAN HADIAH', hint: 'Rebut hadiah di petak bertanda!', active: 1.5 },
  tukar:     { name: 'TUKAR TEMPAT', hint: 'Semua akan bertukar posisi!', active: 1 },
  ngacir:    { name: 'NGACIR', hint: 'Semua akan lari lebih kencang!', active: 6 },
  sprinkler: { name: 'SPRINKLER GILA', hint: 'Menjauh dari petak bertanda!', active: 6.2 },
  licin:     { name: 'RONDE LICIN', hint: 'Petak bertanda jadi licin!', active: 9 },
  tarkam:    { name: 'TARKAM CHAOS', hint: 'Bola tarkam masuk arena, tendang!', active: 8.5 },
  pakrt:     { name: 'PENGUMUMAN PAK RT', hint: 'Aturan dadakan dari pos ronda!', active: 5.5 },
  sayur:     { name: 'TUKANG SAYUR LEWAT', hint: 'Minggir dari jalur gerobak!', active: 4.5 }
};

const KIDS = [
  { id: 'abdul',   name: 'Nino',     color: 0x1466be, css: '#1466BE', bio: 'Penasaran & ahli jebakan', skin: 0xb9784e, say: ['Sudah kuduga!', 'Hitung dulu, baru lari!'], bot: 'trap' },
  { id: 'bagas',   name: 'Radi',     color: 0xc7321f, css: '#C7321F', bio: 'Santai tapi lincah pol', skin: 0xa96b42, say: ['Curang, rek!', 'Mantap jiwa!'], bot: 'attack' },
  { id: 'ucup',    name: 'Pak Bara', color: 0xffc933, css: '#FFC933', bio: 'Pak RT yang ikut basah', skin: 0xc4885c, say: ['Kena kowe!', 'Sek, sandalku putus!'], bot: 'odd' },
  { id: 'laras',   name: 'Laras',    color: 0x2f9e90, css: '#2F9E90', bio: 'Teliti & susah dibasahi', skin: 0xf6be98, say: ['Eits, meleset!', 'Ayo kerja bakti!'], bot: 'careful' },
  { id: 'bagas',   name: 'Bagas',    color: 0xf2691e, css: '#F2691E', bio: 'Gas pol paling nekat', skin: 0xe0a274, say: ['Gas, rek!', 'Basah? Seger, euy!'], bot: 'bold' }
];

const LEVELS = [
  { id: 0, name: 'Halaman Pak Bara', time: 'Siang', lesson: 'Belajar gerak, taruh, kabur, item', map: [
    '1..K....K',
    '.#.#.#.#.',
    '...K...K.',
    '.#.#.#.#.',
    'K...K...S'] },
  { id: 1, name: 'Gang Melati', time: '16.30', gimmick: 'Kentongan Galon', lesson: 'Jalur sempit dan jebakan', map: [
    '1.KK.KKK.K..2',
    '.#K#K#.#K#K#.',
    'KK.KKKKKK.KKK',
    'K#K#.#K#.#K#.',
    '.KKKK...KKKKK',
    'K#.#K.#.K#.#K',
    'KKKKK.S.KKKK.',
    '.#K#.#K#.#K#K',
    'KKK.KKKKKK.KK',
    '.#K#K#.#K#K#.',
    '3..K.KKK.KK.4'] },
  { id: 2, name: 'Lapangan Voli', time: '17.00, mendung', gimmick: 'Bola Plastik', lesson: 'Ruang terbuka dan bola plastik', map: [
    '1..KK.K.KK..2',
    '.#K#.....#K#.',
    '.KKK..S..KKK.',
    'K#K.......K#K',
    'KK..K...K..KK',
    '.K.S..#..S.K.',
    'KK..K...K..KK',
    'K#K.......K#K',
    '.KKK.....KKK.',
    '.#K#.....#K#.',
    '3..KK.K.KK..4'] },
  { id: 3, name: 'Pasar Malam', time: '19.00', gimmick: 'Lampu Padam', lesson: 'Genangan licin dan lampu padam', map: [
    '1..KKK#KKK..2',
    '.#K#K#K#K#K#.',
    '.KKK~~K~~KKK.',
    'K#.#K###K#.#K',
    'KK~KK###KK~KK',
    'K#K~.###.~K#K',
    'KK~KK###KK~KK',
    'K#.#K###K#.#K',
    '.KKK~~K~~KKK.',
    '.#K#K#K#K#K#.',
    '3..KKK#KKK..4'] },
  { id: 4, name: 'Halaman Desa', time: 'Mendung', lesson: 'Angkut galon & kasur sebelum hujan!', coop: true, map: [
    '1...........Z',
    '.#..~...#...Z',
    '............Z',
    '2...#...~...Z',
    '3...........Z',
    '.#..~...#...Z',
    '4...........Z'] },
  { id: 5, name: 'Tepi Sawah', time: 'Pagi cerah', gimmick: 'Pematang Licin', lesson: 'Pematang terbuka & jalur cepat', map: [
    '1.K..KKK..K.2',
    '.#.#..K..#.#.',
    'KK.K..S..K.KK',
    '.#K#.#.#.#K#.',
    'KK...~K~...KK',
    '.#K#..#..#K#.',
    'KK...~K~...KK',
    '.#K#.#.#.#K#.',
    'KK.K.....K.KK',
    '.#.#..K..#.#.',
    '3.K..KKK..K.4'] },
  { id: 6, name: 'Dermaga Desa', time: 'Senja tropis', gimmick: 'Duel Dermaga', lesson: 'Dermaga licin & duel cepat', map: [
    '1...KK.KK...2',
    '.#K#..~..#K#.',
    '.KKK.K#K.KKK.',
    'K#..~...~..#K',
    'KK..K#S#K..KK',
    '.#K..~.~..K#.',
    'KK..K#.#K..KK',
    'K#..~...~..#K',
    '.KKK.K#K.KKK.',
    '.#K#..~..#K#.',
    '3...KK.KK...4'] },
  { id: 7, name: 'Teras Pos Ronda', time: 'Mendung', lesson: 'Lorong padat & barang x2 sebelum hujan!', coop: true, coopGame: 'angkut', rainAt: 32, map: [
    '1...#...#...Z',
    '.#..~...~...Z',
    '....#...#...Z',
    '2...~...~...Z',
    '3...#...#...Z',
    '.#..~...~...Z',
    '4...........Z'] },
  { id: 8, name: 'Tepi Sawah', time: 'Gerimis sore', lesson: '8 barang di pematang licin, hujan cepat!', coop: true, coopGame: 'angkut', rainAt: 40, map: [
    '1..~....~...Z',
    '.#..~.#.~...Z',
    '....#...~...Z',
    '2..~..#..~..Z',
    '3...#...~...Z',
    '.#..~.#.~...Z',
    '4..~....~...Z'] },
  { id: 9, name: 'Jaga Pos: Santai', time: 'Sore cerah', lesson: 'Lindungi Pos Ronda! 3 gelombang bocil tengil', coop: true, coopGame: 'jaga', waves: 3, map: [
    '1..K.....K..2',
    '.#...#.#...#.',
    '..K.......K..',
    '.#..K...K..#.',
    'K....3P4....K',
    '.#..K...K..#.',
    '..K.......K..',
    '.#...#.#...#.',
    'K..K.....K..K'] },
  { id: 10, name: 'Jaga Pos: Seru', time: 'Senja mendung', lesson: '5 gelombang cepat! Pakai kantong spesial', coop: true, coopGame: 'jaga', waves: 5, map: [
    '1..K.~.~.K..2',
    '.#...#.#...#.',
    '..K..~.~..K..',
    '.#..K...K..#.',
    'K.~..3P4..~.K',
    '.#..K...K..#.',
    '..K..~.~..K..',
    '.#...#.#...#.',
    'K..K.~.~.K..K'] },
  { id: 11, name: 'Kebun Bambu', time: 'Pagi sejuk', gimmick: 'Labirin Bambu', lesson: 'Labirin bambu rimbun & jebakan tikungan', map: [
    '1.K..K.K..K.2',
    '.#K#.#.#.#K#.',
    'KK...K.K...KK',
    'K#.#K#~#K#.#K',
    'K..K.....K..K',
    '.#K#.#S#.#K#.',
    'K..K.....K..K',
    'K#.#K#~#K#.#K',
    'KK...K.K...KK',
    '.#K#.#.#.#K#.',
    '3.K..K.K..K.4'] },
  { id: 12, name: 'Alun-Alun Desa', time: 'Sore meriah', gimmick: 'Arena Festival', lesson: 'Lapangan luas, pilar tengah & aksi cepat', map: [
    '1..KK...KK..2',
    '.#...#.#...#.',
    'KK.K..S..K.KK',
    '.K..~...~..K.',
    'K..K.#.#.K..K',
    '..S..#.#..S..',
    'K..K.#.#.K..K',
    '.K..~...~..K.',
    'KK.K..S..K.KK',
    '.#...#.#...#.',
    '3..KK...KK..4'] },
  { id: 13, name: 'Pilah Sampah: Mudah', time: 'Pagi bersih', lesson: 'Pilah 6 sampah ke Tong Hijau & Kuning!', coop: true, coopGame: 'pilah', wasteCount: 6, map: [
    '1..3.....4..2',
    '.............',
    '..#.......#..',
    '.............',
    '..#...~...#..',
    '.............',
    '.............'] },
  { id: 14, name: 'Pilah Sampah: Sulit', time: 'Sore mendung', lesson: '10 sampah di halaman licin! Buruan!', coop: true, coopGame: 'pilah', wasteCount: 10, map: [
    '1..~3...4~..2',
    '...#..~..#...',
    '.....#.#.....',
    '..~.......~..',
    '...#..~..#...',
    '..~.......~..',
    '.............'] },
  { id: 15, name: 'Stadion Mini', time: 'Siang terik', gimmick: 'Trampolin Ban', lesson: 'Pental cepat lewat Trampolin Ban di tengah!', map: [
    '1..K.B.B.K..2',
    '.#K#..K..#K#.',
    '.K..K...K..K.',
    'K#.#K.#.K#.#K',
    '.K.B..S..B.K.',
    'B#.#.###.#.#B',
    '.K.B..S..B.K.',
    'K#.#K.#.K#.#K',
    '.K..K...K..K.',
    '.#K#..K..#K#.',
    '3..K.B.B.K..4'] },
  { id: 16, name: 'Teras Rooftop', time: 'Senja emas', gimmick: 'Sabuk Arus', lesson: 'Sabuk arus dorong pemain & kantong air!', map: [
    '1..K.>>>.K..2',
    '.#K#..K..#K#.',
    'v.KK..~..KK.^',
    'v#.#K#.#K#.#^',
    '.K..>>S<<..K.',
    '.#K#.###.#K#.',
    '.K..>>.<<..K.',
    'v#.#K#.#K#.#^',
    'v.KK..~..KK.^',
    '.#K#..K..#K#.',
    '3..K.<<<.K..4'] },
  { id: 17, name: 'Pesta Kolam', time: 'Pagi tropis', gimmick: 'Geyser Air', lesson: 'Awas Geyser meletus berkala & lantai licin!', map: [
    '1..K~...~K..2',
    '.#K#..G..#K#.',
    'KK.K..~..K.KK',
    'K#.#K#.#K#.#K',
    '.~..G.S.G..~.',
    '.#K#..~..#K#.',
    '.~..G...G..~.',
    'K#.#K#.#K#.#K',
    'KK.K..~..K.KK',
    '.#K#..G..#K#.',
    '3..K~...~K..4'] }
];

const CARGO_INFO = {
  galon:  { name: 'Galon Air',    weight: 1, icon: 'galon',  color: 0x3da4e8, r: 0.36 },
  kardus: { name: 'Kardus Mi',    weight: 1, icon: 'box',    color: 0xc49660, r: 0.42 },
  kasur:  { name: 'Kasur Kapuk',  weight: 2, icon: 'kasur',  color: 0xe84d5e, r: 0.62 },
  lemari: { name: 'Meja Kayu',    weight: 2, icon: 'meja',   color: 0x8a5a33, r: 0.56 },
  tabung: { name: 'Galon Jumbo',  weight: 2, icon: 'jumbo_g',color: 0x1466be, r: 0.48 }
};

const CARDS = [
  { id: 'embun',    name: 'Embun Pagi',     desc: 'Semua lari lebih cepat (+0,5 petak/dtk)', trivia: 'Air menguap saat panas lalu mengembun saat udara mendingin.' },
  { id: 'kardus',   name: 'Kerja Bakti',    desc: 'Item & sampah pilah muncul 2x lebih sering', trivia: 'Memilah plastik dan organik mencegah selokan tersumbat.' },
  { id: 'cepat',    name: 'Waspada Petir',  desc: 'Kantong pecah lebih cepat (1,8 detik)', trivia: 'Saat hujan berpetir, hindari berteduh di bawah pohon tinggi.' },
  { id: 'melimpah', name: 'Air Melimpah',   desc: 'Semua mulai dengan 2 kantong air', trivia: 'Gunakan air secukupnya agar tekanan toren tetap stabil.' },
  { id: 'sabun',    name: 'Hujan Busa',     desc: 'Semua mulai dengan 1 Kantong Sabun', trivia: 'Busa membuat permukaan licin karena menurunkan gaya gesek.' }
];

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ==================== SIMULASI: tanpa Three.js, bisa diuji sendiri ==================== */
class Sim {
  constructor(opt) {
    const L = LEVELS[opt.level];
    this.level = L;
    this.rand = rng(opt.seed || Date.now());
    this.H = L.map.length;
    this.W = L.map[0].length;
    this.tutorial = opt.level === 0;
    this.diff = opt.diff || 2;
    this.coop = !!opt.coop || !!L.coop;
    this.coopGame = this.coop ? (L.coopGame || 'angkut') : null;
    this.card = opt.card || null;
    this.fuse = this.card === 'cepat' ? 1.8 : CFG.fuse;
    const diffBonus = this.diff === 1 ? 20 : this.diff === 3 ? -15 : 0;
    this.time = this.tutorial ? Infinity : this.coopGame === 'angkut' ? Math.max(55, (L.id === 8 ? 100 : 95) + diffBonus) : this.coopGame === 'pilah' ? Math.max(40, (L.id === 14 ? 65 : 75) + diffBonus) : this.coopGame === 'jaga' ? Infinity : CFG.roundTime;
    this.pilahDone = 0;
    this.pilahTotal = L.wasteCount || 6;
    this.posRonda = null;
    this.wave = 0;
    this.maxWaves = L.waves || 3;
    this.maxLives = (this.tutorial || this.coop) ? 1 : (opt.lives === 3 ? 3 : 1);
    this.waveDelay = 0;
    this.enemies = [];
    this.cargo = [];
    this.zone = null;
    this.coopStats = { pairGrabs: 0, tosses: 0 };
    this.t = 0;
    this.events = [];
    this.bags = [];
    this.splashes = [];
    this.items = [];
    this.balls = [];
    this.foams = [];
    this.bins = [];
    this.geysers = [];
    this.bumpers = [];
    this.conveyors = [];
    this.barrels = [];
    this.gates = [];
    this.switches = [];
    this.delayedWaves = [];
    this.sayurCart = null;
    this.sayurCool = 0;
    this.toren = 100;
    this.event = null; this.lastEvent = null;
    this.mini = !opt.tutorial && !this.coop && opt.mini || null; this.eventCool = this.mini ? 0.45 : CFG.eventFirst;
    this.lowPressure = 0;
    this.coopCombo = 0;
    this.lastSavedAt = -99;
    this.supplyDropT = 22;
    this.gallon = null;
    this.gallonCool = 0;
    this.nextId = 1;
    this.flooded = new Set();
    this.warned = new Map();
    this.rain = null;
    this.over = null;
    this.endAt = null;
    this.round = opt.round || 1;
    this.star = Math.max(1, Math.min(6, opt.star || 1));
    this.randomLayout = (!!opt.randomLayout || this.star >= 2) && !this.tutorial && !this.coop;
    this.suddenAt = this.star >= 6 ? 92 : this.star === 5 ? 78 : this.star === 4 ? 62 : this.star === 3 ? 50 : this.star === 2 ? 40 : 30;
    this.layoutRandomized = false;
    this.suddenDone = false;
    this.suddenT = 0;
    this.blackout = 0;
    this.blackoutDone = false;
    this.grid = [];
    const starts = {};
    for (let y = 0; y < this.H; y++) {
      this.grid[y] = [];
      for (let x = 0; x < this.W; x++) {
        const c = L.map[y][x];
        let t = 'floor';
        if (c === '#') t = 'wall';
        else if (c === 'K') t = 'crate';
        else if (c === '~') t = 'puddle';
        else if (c === 'S') {
          if (opt.level === 2 || opt.level === 15) this.balls.push({ id: this.nextId++, x, y, dx: 0, dy: 0, bag: null });
          else if (opt.level === 1 || opt.level === 16) { t = 'bell'; this.bell = { x, y }; }
          else if (this.tutorial) { t = 'bucket'; this.bucket = { x, y, full: false }; }
          else { t = 'floor'; this.items.push({ id: this.nextId++, x, y, type: ['keran','karet','es','sabun','jumbo','jas'][ (x + y + opt.level) % 6 ], born: 0 }); }
        } else if (c === 'Z') { t = 'zone'; }
        else if (c === 'P') { t = 'pos'; this.posRonda = { x, y, hp: 4, maxHp: 4, invul: 0 }; }
        else if (c === 'B') { t = 'bumper'; this.bumpers.push({ x, y }); }
        else if (c === 'G') { t = 'geyser'; this.geysers.push({ x, y, phase: (x * 3 + y * 5) % 4, t: 3.2 + ((x + y) % 3) * 1.1, warn: 0 }); }
        else if (c === '>' || c === '<' || c === '^' || c === 'v') {
          t = 'conveyor';
          const dv = c === '>' ? [1, 0] : c === '<' ? [-1, 0] : c === '^' ? [0, -1] : [0, 1];
          this.conveyors.push({ x, y, dx: dv[0], dy: dv[1], ch: c });
        }
        else if (c >= '1' && c <= '4') starts[c] = [x, y];
        this.grid[y][x] = { t, item: null };
      }
    }
    /* === V14: POLA RINTANGAN ACAK TIAP RONDE / NAIK LEVEL === */
    if (this.randomLayout) {
      const startCoords = Object.values(starts);
      const isNearStart = (x, y) => startCoords.some(([sx, sy]) => Math.abs(sx - x) + Math.abs(sy - y) <= 1);
      const hasBall = (x, y) => this.balls.some(b => Math.round(b.x) === x && Math.round(b.y) === y);
      const cands = [];
      for (let y = 0; y < this.H; y++) {
        for (let x = 0; x < this.W; x++) {
          const cell = this.grid[y][x];
          if (cell.t === 'crate') cell.t = 'floor';
          if (cell.t === 'floor' && !isNearStart(x, y) && !hasBall(x, y)) {
            cands.push([x, y]);
          }
        }
      }
      /* Acak posisi kardus: kepadatan meningkat sesuai Bintang (★1-★5) & ronde */
      const starBase = [0.26, 0.34, 0.42, 0.50, 0.56, 0.62][this.star - 1] || 0.34;
      const targetFrac = Math.min(0.66, starBase + Math.min(this.round - 1, 3) * 0.025);
      const need = Math.floor(cands.length * targetFrac);
      for (let i = cands.length - 1; i > 0; i--) {
        const j = Math.floor(this.rand() * (i + 1));
        const tmp = cands[i]; cands[i] = cands[j]; cands[j] = tmp;
      }
      for (let i = 0; i < need; i++) {
        const [cx, cy] = cands[i];
        this.grid[cy][cx].t = 'crate';
      }
      /* Tambah genangan licin acak sesuai Bintang (★2-★5) / ronde */
      if (this.star >= 2 || this.round >= 2) {
        const puddleCount = Math.min(6, (this.star - 1) + (this.round >= 2 ? 1 : 0));
        for (let i = need; i < Math.min(cands.length, need + puddleCount); i++) {
          const [px, py] = cands[i];
          if (this.grid[py][px].t === 'floor') this.grid[py][px].t = 'puddle';
        }
      }
      this.layoutRandomized = true;
    }
    /* item disembunyikan di dalam kardus */
    const chance = CFG.itemChance * (this.card === 'kardus' ? 2 : 1);
    for (const row of this.grid) for (const c of row) {
      if (c.t === 'crate' && this.rand() < chance) {
        const r = this.rand();
        if (r < 0.18) c.item = 'keran';
        else if (r < 0.34) c.item = 'karet';
        else if (r < 0.48) c.item = 'sandal';
        else if (r < 0.58) c.item = 'jas';
        else if (r < 0.65) c.item = 'panci';
        else if (r < 0.74) c.item = 'es';
        else if (r < 0.79) c.item = 'sabun';
        else if (r < 0.85) c.item = 'jumbo';
        else if (r < 0.90) c.item = 'pantul';
        else if (r < 0.95) c.item = 'ganda';
        else c.item = 'dorong';
      }
    }
    if (this.coopGame === 'angkut') {
      let x0 = 99, y0 = 99, x1 = -1, y1 = -1;
      for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
        if (this.grid[y][x].t === 'zone') { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
      }
      this.zone = { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
      const layouts = {
        4: [
          { type: 'kasur',  x: 3.2, y: 2.0 },
          { type: 'tabung', x: 6.2, y: 4.0 },
          { type: 'galon',  x: 2.0, y: 0.5 },
          { type: 'kardus', x: 5.5, y: 0.5 },
          { type: 'lemari', x: 3.2, y: 5.8 },
          { type: 'galon',  x: 7.5, y: 2.0 }
        ],
        7: [
          { type: 'kasur',  x: 2.5, y: 1.5 },
          { type: 'lemari', x: 6.2, y: 3.0 },
          { type: 'tabung', x: 2.5, y: 5.2 },
          { type: 'galon',  x: 5.0, y: 0.2 },
          { type: 'kardus', x: 7.2, y: 1.2 },
          { type: 'galon',  x: 6.8, y: 5.8 },
          { type: 'kardus', x: 9.0, y: 3.0 }
        ],
        8: [
          { type: 'kasur',  x: 2.2, y: 2.0 },
          { type: 'lemari', x: 7.0, y: 1.0 },
          { type: 'tabung', x: 2.2, y: 5.0 },
          { type: 'tabung', x: 7.0, y: 5.0 },
          { type: 'galon',  x: 4.2, y: 0.2 },
          { type: 'kardus', x: 9.2, y: 1.0 },
          { type: 'galon',  x: 4.8, y: 6.0 },
          { type: 'kardus', x: 9.0, y: 4.2 }
        ]
      };
      const layout = layouts[L.id] || layouts[4];
      layout.forEach(item => {
        const info = CARGO_INFO[item.type];
        this.cargo.push({
          id: this.nextId++, type: item.type, name: info.name, icon: info.icon,
          weight: info.weight, r: info.r, x: item.x, y: item.y,
          vx: 0, vy: 0, tossT: 0, carriers: [], saved: false, rot: 0
        });
      });
    }
    if ((!this.tutorial && !this.coop) || this.coopGame === 'pilah') {
      this.bins = [
        { kind: 'organik',   x: 0, y: Math.floor(this.H / 2) },
        { kind: 'anorganik', x: this.W - 1, y: Math.floor(this.H / 2) }
      ];
    }
    if (this.coopGame === 'pilah') {
      const spots = [];
      for (let y = 0; y < this.H; y++) for (let x = 2; x < this.W - 2; x++) {
        if (this.grid[y][x].t === 'floor' || this.grid[y][x].t === 'puddle') spots.push([x, y]);
      }
      for (let i = 0; i < this.pilahTotal && spots.length; i++) {
        const idx = Math.floor(this.rand() * spots.length);
        const [wx, wy] = spots.splice(idx, 1)[0];
        this.items.push({ id: this.nextId++, x: wx, y: wy, type: i % 2 === 0 ? 'organik' : 'anorganik', born: 0 });
      }
      for (let b = 0; b < 2 && spots.length; b++) {
        const idx = Math.floor(this.rand() * spots.length);
        const [wx, wy] = spots.splice(idx, 1)[0];
        this.items.push({ id: this.nextId++, x: wx, y: wy, type: 'sandal', born: 0 });
      }
    }
    /* === V27: Dynamic Interactive Objects (Barrels, Sliding Gates & Switches) === */
    if (!this.tutorial && !this.coop) {
      const openFloor = (gx, gy) => this.inside(gx, gy) && this.grid[gy][gx].t === 'floor' && !Object.values(starts).some(p => Math.abs(p[0] - gx) + Math.abs(p[1] - gy) < 2.2) && !this.barrels.some(b => Math.round(b.x) === gx && Math.round(b.y) === gy);
      const findNearFloor = (tx, ty) => {
        let best = null, bd = 1e9;
        for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
          if (!openFloor(x, y)) continue;
          const d = Math.abs(x - tx) + Math.abs(y - ty);
          if (d < bd) { bd = d; best = [x, y]; }
        }
        return best;
      };
      const tryBarrel = (gx, gy) => {
        const spot = openFloor(gx, gy) ? [gx, gy] : findNearFloor(gx, gy);
        if (spot) this.barrels.push({ id: this.nextId++, x: spot[0], y: spot[1], dx: 0, dy: 0, rolling: false, alive: true, lastCell: '', hitOwner: -1 });
      };
      if ([1, 5, 12, 17].includes(opt.level)) {
        const midX = Math.floor(this.W / 2), midY = Math.floor(this.H / 2);
        tryBarrel(midX - 2, midY);
        tryBarrel(midX + 2, midY);
        if (opt.level === 5 || opt.level === 12) {
          tryBarrel(midX, midY - 2);
          tryBarrel(midX, midY + 2);
        }
      }
      /* Sliding Gate + Pressure Switch pair for strategic shortcuts */
      if ([1, 12, 15].includes(opt.level)) {
        const midX = Math.floor(this.W / 2), midY = Math.floor(this.H / 2);
        const gSpot = (this.inside(midX, midY) && this.grid[midY][midX].t === 'floor' && !this.barrelAt(midX, midY)) ? [midX, midY] : findNearFloor(midX, midY);
        if (gSpot) {
          const g1 = { id: this.nextId++, x: gSpot[0], y: gSpot[1], open: true, cycleT: 0, warn: 0, autoCycle: true };
          this.gates.push(g1);
          const swSpots = [[gSpot[0] - 2, gSpot[1] - 2], [gSpot[0] + 2, gSpot[1] + 2]];
          for (const [sx, sy] of swSpots) {
            const sp = openFloor(sx, sy) ? [sx, sy] : findNearFloor(sx, sy);
            if (sp && (sp[0] !== g1.x || sp[1] !== g1.y) && !this.switches.some(w => w.x === sp[0] && w.y === sp[1])) {
              this.switches.push({ id: this.nextId++, x: sp[0], y: sp[1], gateId: g1.id, cd: 0, pressed: false });
            }
          }
        }
      }
    }

    if (this.tutorial) {
      for (const row of this.grid) for (const c of row) c.item = null;
      this.grid[0][3].item = 'keran';
      this.step = 0;
      this.goal = { x: 2, y: 0 };
    }
    this.players = opt.players.map((p, i) => {
      const slotKey = String(this.coopGame === 'jaga' ? ([3, 4, 1, 2][i % 4]) : (p.slot || i + 1));
      const [x, y] = starts[slotKey] || starts['1'] || [1, 1];
      const pl = {
        i, kid: p.kid, human: p.human, ai: p.human ? null : { level: Math.min(3, Math.max(p.level || 1, !this.coop && this.star >= 5 ? 3 : !this.coop && this.star >= 3 ? 2 : 1)), think: 0, path: [], seed: this.rand() },
        x, y, sx: x, sy: y, face: [0, 1], moving: false, alive: true,
        speed: CFG.speed + (this.card === 'embun' || this.card === 'esteh' ? 0.5 : 0),
        maxBags: CFG.bags + (this.card === 'melimpah' ? 1 : 0),
        range: CFG.range, lives: this.maxLives, maxLives: this.maxLives, got: [], shield: false, invul: 0, dashT: 0, dashCd: 0, want: 0, input: [0, 0], slide: null, nyaris: 0, deathCause: null, carrying: null, grabCd: 0, frozen: 0, bounceCd: 0, boostT: 0, ko: 0, specialBag: (this.card === 'sabun' ? 'sabun' : null), panci: false, waste: null, cleanPts: 0
      };
      if (p.bonus) this.give(pl, p.bonus);
      return pl;
    });
    if (this.coopGame === 'jaga') {
      this.players.forEach(pl => { pl.maxBags = Math.max(pl.maxBags, 2); });
      this.waveDelay = 1.0;
    }
    if (this.mini) { for (const row of this.grid) for (const c of row) if (c.t === 'crate') { c.t = 'floor'; delete c.item; } this.barrels = []; }
    if (this.mini === 'licin' || this.mini === 'tarkam') { for (const row of this.grid) for (const c of row) { c.t = 'floor'; delete c.item; } this.items = []; this.balls = []; this.barrels = []; this.gates = []; this.switches = []; this.bumpers = []; this.conveyors = []; }
  }

  inside(x, y) { return x >= 0 && y >= 0 && x < this.W && y < this.H; }
  bagAt(x, y) { return this.bags.find(b => b.x === x && b.y === y && !b.carried); }
  ballAt(x, y) { return this.balls.find(b => Math.round(b.x) === x && Math.round(b.y) === y); }
  gateAt(x, y) { return this.gates.find(g => g.x === x && g.y === y); }
  barrelAt(x, y) { return this.barrels.find(b => b.alive && !b.rolling && Math.round(b.x) === x && Math.round(b.y) === y); }
  solid(x, y) {
    if (!this.inside(x, y)) return true;
    const t = this.grid[y][x].t;
    if (t === 'wall' || t === 'crate' || t === 'bucket' || t === 'pos') return true;
    const g = this.gates.find(gt => gt.x === x && gt.y === y && !gt.open);
    if (g) return true;
    if (this.barrels.some(b => b.alive && !b.rolling && Math.round(b.x) === x && Math.round(b.y) === y)) return true;
    return false;
  }
  blocked(x, y) { return this.solid(x, y) || !!this.bagAt(x, y); }
  slippery(x, y) { return this.grid[y][x].t === 'puddle' || this.foams.some(f => f.x === x && f.y === y); }
  /* kantong yang AKAN ditaruh pemain: jangkauan & jenis sama persis dengan tryPlace */
  bagPreview(p, x, y) {
    const kind = this.event && this.event.rule === 'jumbo' && this.event.phase === 'active' ? 'jumbo' : p.specialBag || 'normal';
    const range = Math.max(1, p.range - (this.lowPressure > 0 ? 1 : 0) - (kind === 'es' ? 1 : 0) + (kind === 'dorong' ? 1 : 0));
    const at = kind === 'jumbo' ? 3.5 : kind === 'pantul' ? 2.2 : kind === 'ganda' ? 2.3 : this.fuse;
    return { x, y, kind, range, at };
  }
  emit(type, data) { this.events.push(Object.assign({ type }, data)); }

  give(p, item) {
    if (item === 'keran') p.range = Math.min(CFG.rangeMax, p.range + 1);
    else if (item === 'karet') p.maxBags = Math.min(CFG.bagsMax, p.maxBags + 1);
    else if (item === 'jas') p.shield = true;
    else if (item === 'panci') p.panci = true;
    else if (['es', 'sabun', 'jumbo', 'pantul', 'ganda', 'dorong'].includes(item)) p.specialBag = item;
    else if (item === 'organik' || item === 'anorganik') { p.waste = item; return; }
    else p.speed = Math.min(CFG.speedMax, p.speed + CFG.speedStep);
    p.got.push(item);
  }

  /* ---------- gerak + bantuan tikungan ---------- */
  move(p, dx, dy, dist, dry) {
    const kb = this.bagAt(Math.round(p.x) + dx, Math.round(p.y) + dy);
    if (kb && !p.ai && kb.kind !== 'jumbo' && !dry && !kb.kx && !kb.ky) { kb.kx = dx; kb.ky = dy; kb.kt = 1; kb.kicker = p.i; this.emit('boot', { p: p.i }); }
    const kbar = this.barrelAt(Math.round(p.x) + dx, Math.round(p.y) + dy);
    if (kbar && !dry && !kbar.rolling) {
      kbar.rolling = true; kbar.dx = dx; kbar.dy = dy; kbar.hitOwner = p.i; kbar.lastCell = '';
      this.emit('barrel_roll', { x: kbar.x, y: kbar.y, dx, dy, p: p.i });
    }
    const horiz = dx !== 0;
    const dir = horiz ? dx : dy;
    const main = horiz ? p.x : p.y;
    const off = horiz ? p.y : p.x;
    const lane = Math.round(off);
    const delta = lane - off;
    if (Math.abs(delta) > 1e-4) {
      /* meleset dari mulut lorong: geser halus ke jalur */
      const next = Math.round(main) + dir;
      const ok = horiz ? !this.blocked(next, lane) : !this.blocked(lane, next);
      if (Math.abs(delta) <= CFG.assist && ok) {
        const s = Math.sign(delta) * Math.min(dist, Math.abs(delta));
        if (horiz) p.y += s; else p.x += s;
        dist -= Math.abs(s);
        if (Math.abs((horiz ? p.y : p.x) - lane) > 1e-4) return true;
      } else return false;
    }
    if (dist <= 0) return true;
    const cur = Math.round(main);
    let nm = main + dir * dist;
    const ahead = cur + dir;
    const blocked = horiz ? this.blocked(ahead, lane) : this.blocked(lane, ahead);
    if (blocked) nm = dir > 0 ? Math.min(nm, Math.max(main, cur)) : Math.max(nm, Math.min(main, cur));
    /* pemain lain menghalangi; kalau sedang Dash, lawan terseruduk mundur satu petak */
    if (!dry && p.carrying == null) for (const q of this.players) {
      if (q === p || !q.alive || q.carrying != null || (p.enemy && q.enemy)) continue;
      const gap = ((horiz ? q.x : q.y) - main) * dir;
      if (gap <= 0 || Math.abs((horiz ? q.y : q.x) - lane) >= 0.6 || (nm - main) * dir <= gap - 0.62) continue;
      if (p.dashT > 0 && !this.coopGame) {
        const tx = Math.round(q.x) + dx, ty = Math.round(q.y) + dy;
        if (!this.blocked(tx, ty) && !this.players.some(o => o !== q && o.alive && Math.round(o.x) === tx && Math.round(o.y) === ty)) {
          q.x = tx; q.y = ty; q.slide = null; p.dashT = 0; if (q.ai) q.ai.path = []; this.emit('seruduk', { p: q.i }); continue;
        }
      }
      nm = main + dir * Math.max(0, gap - 0.62);
      if (p.ai) { p.ai.path = []; p.ai.think = 0; if (this.rand() < 0.08) this.dash(p); }
    }
    if (horiz) { p.x = nm; p.y = lane; } else { p.y = nm; p.x = lane; }
    return Math.abs(nm - main) > 1e-4;
  }

  /* ---------- acara pesta: peringatan -> aktif -> reset -> jeda ---------- */
  openCells() {
    const out = [];
    this.grid.forEach((r, y) => r.forEach((c, x) => { if (c.t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y) && !this.items.some(i => i.x === x && i.y === y)) out.push([x, y]); }));
    return out;
  }
  takeCells(list, n, ok) {
    const out = [];
    while (out.length < n && list.length) {
      const [x, y] = list.splice(Math.floor(this.rand() * list.length), 1)[0];
      if (!ok || ok(x, y, out)) out.push([x, y]);
    }
    return out;
  }
  startEvent(id) {
    const ev = { id, phase: 'warn', t: CFG.eventWarn, cells: [], spots: [], spray: 0, changed: [] };
    const free = this.openCells();
    const jauh = (x, y, min) => this.players.every(p => !p.alive || Math.abs(p.x - x) + Math.abs(p.y - y) >= min);
    if (id === 'hadiah') ev.cells = this.takeCells(free, 6).map(c => c.join());
    else if (id === 'licin') ev.cells = this.takeCells(free, 10, (x, y) => jauh(x, y, 2)).map(c => c.join());
    else if (id === 'sprinkler') {
      ev.spots = this.takeCells(free, 2, (x, y, got) => jauh(x, y, 3) && got.every(([a, b]) => Math.abs(a - x) + Math.abs(b - y) >= 4));
      ev.cells = [...new Set(ev.spots.flatMap(([x, y]) => this.cross(x, y, 1).map(c => c.join())))];
    } else if (id === 'tarkam') {
      ev.spots = this.takeCells(free, 2, (x, y, got) => jauh(x, y, 2) && got.every(([a, b]) => Math.abs(a - x) + Math.abs(b - y) >= 3));
      ev.cells = ev.spots.map(c => c.join());
    } else if (id === 'sayur') {
      const row = 2 + Math.floor(this.rand() * Math.max(1, this.H - 4));
      const even = Math.max(1, Math.min(this.H - 2, row - (row % 2)));
      const dir = this.rand() < 0.5 ? 1 : -1;
      ev.row = even; ev.dir = dir;
      ev.cells = [];
      for (let x = 0; x < this.W; x++) if (this.grid[even][x].t !== 'wall') ev.cells.push(x + ',' + even);
    } else if (id === 'pakrt') {
      ev.line = PAKRT_LINES[Math.floor(this.rand() * PAKRT_LINES.length)];
      ev.cells = this.takeCells(free, 4).map(c => c.join());
    }
    else if (id === 'sandal') {
      ev.spots = this.players.filter(p => p.alive).map(p => [Math.round(p.x), Math.round(p.y)]);
      ev.cells = [...new Set(ev.spots.flatMap(([x, y]) => this.cross(x, y, 1).map(c => c.join())))];
    } else if (id === 'roda') {
      ev.rule = ['jumbo', 'balik', 'ngebut'][Math.floor(this.rand() * 3)];
      ev.line = { jumbo: 'SEMUA JADI JUMBO!', balik: 'KONTROL KEBALIK!', ngebut: 'SEMUA NGEBUT!' }[ev.rule];
    } else if (id === 'panas') {
      const h = this.players.filter(p => p.alive);
      ev.holder = h[Math.floor(this.rand() * h.length)].i; ev.pass = 0;
    }
    if (id === 'ayam') { const [x, y] = this.takeCells(free, 1, (a, b) => jauh(a, b, 3))[0] || free[0]; ev.ch = { x, y, tx: x, ty: y }; }
    this.event = ev; this.lastEvent = id;
    this.emit('event_warn', { id, name: EVENTS[id].name, hint: ev.line || EVENTS[id].hint });
  }
  activateEvent() {
    const ev = this.event, hidup = this.players.filter(p => p.alive);
    ev.phase = 'active'; ev.t = EVENTS[ev.id].active;
    const cells = ev.cells.map(k => k.split(',').map(Number));
    if (ev.id === 'hadiah') cells.forEach(([x, y], i) => {
      if (this.grid[y][x].t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y)) this.items.push({ id: this.nextId++, x, y, type: ['keran', 'karet', 'sandal', 'jas'][i % 4], born: this.t });
    });
    else if (ev.id === 'ngacir') hidup.forEach(p => { p.boostT = EVENTS.ngacir.active; });
    else if (ev.id === 'licin') for (const [x, y] of cells) { if (this.grid[y][x].t === 'floor') { this.grid[y][x].t = 'puddle'; ev.changed.push([x, y]); } }
    else if (ev.id === 'sprinkler') ev.spray = 1;
    else if (ev.id === 'tarkam') {
      ev.spawnedBalls = [];
      for (const [bx, by] of ev.spots) {
        if (this.grid[by][bx].t === 'floor' && !this.ballAt(bx, by)) {
          const b = { id: this.nextId++, x: bx, y: by, dx: 0, dy: 0, bag: null, temp: true };
          this.balls.push(b); ev.spawnedBalls.push(b.id);
        }
      }
    } else if (ev.id === 'pakrt') {
      hidup.forEach(p => { p.boostT = Math.max(p.boostT || 0, 5.5); });
      cells.forEach(([x, y], i) => {
        if (this.grid[y][x].t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y)) {
          const pool = ['pantul', 'ganda', 'dorong', 'jas', 'sandal'];
          this.items.push({ id: this.nextId++, x, y, type: pool[i % pool.length], born: this.t });
        }
      });
      this.emit('pakrt', { line: ev.line || PAKRT_LINES[0] });
    } else if (ev.id === 'sayur') {
      this.sayurCart = { y: ev.row, x: ev.dir > 0 ? -1.1 : this.W + 0.1, dir: ev.dir, last: '', drops: 3 };
      this.emit('sayur_start', { y: ev.row, dir: ev.dir });
    }
    else if (ev.id === 'tukar') {
      const bahaya = dangerMap(this, 0, -99);
      const pos = hidup.map(p => [Math.round(p.x), Math.round(p.y)]);
      /* batalkan kalau ada yang akan dipindah ke tempat berbahaya */
      if (hidup.length > 1 && !this.splashes.length && pos.every(([x, y]) => !bahaya.has(x + ',' + y))) {
        hidup.forEach((p, i) => { [p.x, p.y] = pos[(i + 1) % pos.length]; p.slide = null; p.invul = Math.max(p.invul, 1); if (p.ai) p.ai.path = []; });
      } else { this.emit('event_cancel', { id: ev.id, why: 'Terlalu berbahaya, tukar tempat batal' }); this.endEvent(); return; }
    }
    if (ev.id === 'sandal') for (const [sx, sy] of ev.spots) for (const [x, y] of this.cross(sx, sy, 1)) this.splashCell(x, y, OWN.langit, sx, sy);
    this.emit('event_start', { id: ev.id, name: EVENTS[ev.id].name });
  }
  endEvent() {
    const ev = this.event;
    if (!ev) return;
    for (const [x, y] of ev.changed) if (this.grid[y][x].t === 'puddle') this.grid[y][x].t = 'floor';
    if (ev.spawnedBalls && ev.spawnedBalls.length) {
      this.balls = this.balls.filter(b => !ev.spawnedBalls.includes(b.id));
    }
    if (ev.id === 'sayur') this.sayurCart = null;
    this.event = null; this.eventCool = this.mini === 'sandal' ? 0.55 : this.mini ? 0.8 : CFG.eventCool;
    this.emit('event_end', { id: ev.id });
  }
  eventTick(dt) {
    if (this.over || this.endAt != null || this.time <= 0) { this.endEvent(); return; }
    const ev = this.event;
    if (!ev) {
      this.eventCool -= dt;
      if (this.eventCool <= 0 && this.time > 16) {
        const ids = this.mini ? [this.mini] : Object.keys(EVENTS).filter(id => id !== this.lastEvent && id !== 'ayam');
        this.startEvent(ids[Math.floor(this.rand() * ids.length)]);
      }
      return;
    }
    ev.t -= dt;
    if (ev.phase === 'warn') { if (ev.t <= 0) this.activateEvent(); return; }
    if (ev.id === 'sprinkler') {
      ev.spray -= dt;
      if (ev.spray <= 0) {
        ev.spray += 2;
        this.emit('spray', { spots: ev.spots });
        for (const [sx, sy] of ev.spots) for (const [x, y] of this.cross(sx, sy, 1)) this.splashCell(x, y, OWN.sprinkler, sx, sy);
      }
    }
    if (ev.id === 'ayam') {
      const c = ev.ch, d = Math.hypot(c.tx - c.x, c.ty - c.y), step = 2.1 * dt;
      if (d <= step) {
        c.x = c.tx; c.y = c.ty;
        let top = -1e9;
        for (const [a, b] of DIRS) {
          if (this.solid(c.x + a, c.y + b)) continue;
          const s = Math.min(...this.players.filter(p => p.alive).map(p => Math.hypot(p.x - c.x - a, p.y - c.y - b))) + this.rand() * 1.5;
          if (s > top) { top = s; c.tx = c.x + a; c.ty = c.y + b; }
        }
      } else { c.x += (c.tx - c.x) / d * step; c.y += (c.ty - c.y) / d * step; }
      /* seruduk pemegang angka untuk merebut satu ayam */
      for (const a of this.players) if (a.alive && a.dashT > 0 && !(a.curiCd > this.t)) {
        const v = this.players.find(q => q !== a && q.alive && q.ayam > 0 && Math.hypot(q.x - a.x, q.y - a.y) < 0.9);
        if (v) { v.ayam--; a.ayam = Math.min(2, (a.ayam || 0) + 1); a.curiCd = this.t + 2; this.emit('bentur', { p: v.i }); }
      }
      const got = this.players.find(p => p.alive && Math.hypot(p.x - c.x, p.y - c.y) < 0.6);
      if (got) {
        got.ayam = (got.ayam || 0) + 1; got.boostT = 3;
        ev.got = true;
        this.emit('ayam', { p: got.i, n: got.ayam });
        if (got.ayam >= 3) for (const q of this.players) if (q !== got && q.alive) { q.lives = 1; this.soak(q, 'sky'); }
        this.endEvent();
      } else if (ev.t <= 0) this.endEvent();
      return;
    }
    if (ev.id === 'panas') {
      let h = this.players[ev.holder];
      ev.pass -= dt;
      if (!h || !h.alive) { this.endEvent(); return; }
      const near = ev.pass <= 0 && this.players.find(q => q !== h && q.alive && Math.hypot(q.x - h.x, q.y - h.y) < 0.85);
      if (near) { h.boostT = Math.max(h.boostT || 0, 0.7); ev.holder = near.i; ev.pass = 0.65; h = near; this.emit('dash', { p: h.i }); }
      if (ev.t <= 0 || !h.alive) { if (h.alive) this.soak(h, 'sky'); this.endEvent(); }
      return;
    }
    if (ev.t <= 0) this.endEvent();
  }

  lautTick(dt) {
    const cx = (this.W - 1) / 2, cy = (this.H - 1) / 2, P = this.players;
    if (!this.ring) {
      for (const r of this.grid) for (const c of r) { c.t = 'floor'; delete c.item; }
      this.items = []; this.balls = []; this.bags = []; this.barrels = []; this.gates = []; this.bumpers = []; this.conveyors = []; this.lautT = 0;
      this.ring = { hx: this.W / 2 - 0.3, hz: this.H / 2 - 0.3 };
      P.forEach((p, i) => { const a = i / P.length * Math.PI * 2 + 0.8; p.x = cx + Math.cos(a) * 2.7; p.y = cy + Math.sin(a) * 2.1; p.vx = p.vy = 0; p.hitCd = 0; });
    }
    const R = this.ring; this.lautT += dt;
    if (this.lautT > 9) { R.hx = Math.max(1.45, R.hx - dt * 0.115); R.hz = Math.max(1.25, R.hz - dt * 0.082); }
    for (const p of P) {
      if (!p.alive) { p.moving = false; continue; }
      p.dashCd = Math.max(0, p.dashCd - dt); p.dashT = Math.max(0, (p.dashT || 0) - dt);
      p.hitCd = Math.max(0, (p.hitCd || 0) - dt);
      let dx = p.input[0] || 0, dy = p.input[1] || 0;
      if (p.ai) {
        const foes = P.filter(q => q !== p && q.alive);
        const foe = foes.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))[0];
        const edge = Math.min(R.hx - Math.abs(p.x - cx), R.hz - Math.abs(p.y - cy));
        if (edge < 0.85) {
          dx = cx - p.x; dy = cy - p.y;
          const spdOut = (p.x - cx) * p.vx + (p.y - cy) * p.vy;
          if (spdOut > 2.2 && p.dashCd <= 0 && edge < 0.75) { const l = Math.hypot(dx, dy) || 1; p.face = [dx / l, dy / l]; this.dash(p); }
        } else if (foe) {
          const fd = Math.hypot(foe.x - p.x, foe.y - p.y);
          dx = foe.x - p.x; dy = foe.y - p.y;
          const safeAhead = Math.min(R.hx - Math.abs(foe.x - cx), R.hz - Math.abs(foe.y - cy)) > 0.3;
          if (fd < 1.9 && safeAhead && this.rand() < dt * 1.45) { const l = fd || 1; p.face = [dx / l, dy / l]; this.dash(p); }
        }
      }
      const l = Math.hypot(dx, dy); p.moving = l > 0.1;
      if (p.moving) { p.face = [dx / l, dy / l]; const acc = p.ai ? 8.2 : 11.2; p.vx += dx / l * acc * dt; p.vy += dy / l * acc * dt; }
      const k = Math.exp(-1.5 * dt); p.vx *= k; p.vy *= k;
      const spd = Math.hypot(p.vx, p.vy), maxSpd = p.dashT > 0 ? 9.6 : 6.8;
      if (spd > maxSpd) { p.vx = p.vx / spd * maxSpd; p.vy = p.vy / spd * maxSpd; }
      p.x += p.vx * dt; p.y += p.vy * dt;
    }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j]; if (!a.alive || !b.alive) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01; if (d >= 0.78) continue;
      const nx = dx / d, ny = dy / d, push = (0.78 - d) / 2;
      a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny; if (rel <= 0) continue;
      const da = a.dashT > 0, db = b.dashT > 0, imp = Math.min(4.8, rel * 1.0 + 0.9);
      const ka = imp + (db ? 4.2 : 0), kb = imp + (da ? 4.2 : 0);
      a.vx -= nx * ka; a.vy -= ny * ka; b.vx += nx * kb; b.vy += ny * kb;
      if (a.hitCd <= 0 && b.hitCd <= 0) {
        a.hitCd = b.hitCd = 0.16;
        this.emit('bentur', { p: da ? b.i : a.i });
      }
    }
    for (const p of P) {
      if (!p.alive || (Math.abs(p.x - cx) <= R.hx + 0.18 && Math.abs(p.y - cy) <= R.hz + 0.18)) continue;
      if (this.practice) { p.x = cx; p.y = cy; p.vx = p.vy = 0; continue; }
      p.alive = false; p.lives = 0; p.deathCause = 'laut';
      this.emit('wet', { p: p.i, x: p.x, y: p.y, cause: 'laut', by: -1 });
    }
    let left = P.filter(p => p.alive);
    if (this.time <= 0 && left.length > 1) {
      left.sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy));
      left.slice(1).forEach(p => { p.alive = false; p.deathCause = 'laut'; }); left = left.slice(0, 1);
    }
    if (!this.over && left.length <= 1 && !this.practice) {
      if (this.endAt == null) this.endAt = this.t + 0.9;
      if (this.t >= this.endAt) { this.over = { winner: left.length ? left[0].i : null }; this.emit('over', this.over); }
    }
  }

  golTick(dt) {
    const cx = (this.W - 1) / 2, cy = (this.H - 1) / 2, hx = this.W / 2 - 0.4, hz = this.H / 2 - 0.4, P = this.players, G2 = 1.7;
    const pos = [[-hx + 1, 0], [hx - 1, 0], [0, -hz + 1], [0, hz - 1]];
    if (!this.gol) {
      for (const r of this.grid) for (const c of r) { c.t = 'floor'; delete c.item; }
      this.items = []; this.balls = []; this.bags = []; this.barrels = []; this.gates = []; this.bumpers = []; this.conveyors = [];
      P.forEach((p, i) => { p.x = cx + pos[i][0]; p.y = cy + pos[i][1]; p.vx = p.vy = 0; p.lives = p.maxLives = 3; p.hitCd = 0; });
      this.gol = { hx, hz, w: G2, balls: [], t: 0, spawnCd: 0.35 };
    }
    const g = this.gol; g.t += dt;
    g.spawnCd = Math.max(0, (g.spawnCd || 0) - dt);
    const wantBalls = g.t > 38 ? 3 : g.t > 14 ? 2 : 1;
    if (g.balls.length < wantBalls && g.spawnCd <= 0) {
      const quad = Math.floor(this.rand() * 4);
      const a = quad * (Math.PI / 2) + 0.32 + this.rand() * (Math.PI / 2 - 0.64);
      const spd = g.t > 30 ? 4.4 : 3.9;
      g.balls.push({ x: 0, y: 0, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd });
      g.spawnCd = 0.65;
    }
    for (const p of P) {
      if (!p.alive) { p.moving = false; continue; }
      p.dashCd = Math.max(0, p.dashCd - dt); p.dashT = Math.max(0, (p.dashT || 0) - dt);
      p.hitCd = Math.max(0, (p.hitCd || 0) - dt);
      let dx = p.input[0] || 0, dy = p.input[1] || 0;
      if (p.ai && g.balls.length) {
        const side = p.i, horiz = side > 1, gx = pos[side][0], gy = pos[side][1];
        const b = g.balls.slice().sort((a, c) => Math.hypot(a.x - gx, a.y - gy) - Math.hypot(c.x - gx, c.y - gy))[0];
        let tx = gx, ty = gy;
        if (horiz) tx = Math.max(-G2 * 0.92, Math.min(G2 * 0.92, b.x));
        else ty = Math.max(-G2 * 0.92, Math.min(G2 * 0.92, b.y));
        const bd = Math.hypot(b.x - (p.x - cx), b.y - (p.y - cy));
        if (bd < 2.2) { tx = b.x; ty = b.y; if (bd < 1.35 && p.dashCd <= 0 && this.rand() < dt * 4) this.dash(p); }
        dx = tx - (p.x - cx); dy = ty - (p.y - cy); if (Math.hypot(dx, dy) < 0.16) dx = dy = 0;
      }
      const l = Math.hypot(dx, dy); p.moving = l > 0.1;
      if (p.moving) { p.face = [dx / l, dy / l]; const v = (p.ai ? 3.5 : 4.8) * (p.dashT > 0 ? 1.9 : 1); p.x += dx / l * v * dt; p.y += dy / l * v * dt; }
      p.x = Math.max(cx - hx + 0.35, Math.min(cx + hx - 0.35, p.x)); p.y = Math.max(cy - hz + 0.35, Math.min(cy + hz - 0.35, p.y));
    }
    // Soft player-to-player separation
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j]; if (!a.alive || !b.alive) continue;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
      if (d < 0.72) {
        const push = (0.72 - d) / 2, nx = dx / d, ny = dy / d;
        a.x -= nx * push; a.y -= ny * push; b.x += nx * push; b.y += ny * push;
      }
    }
    for (let n = g.balls.length - 1; n >= 0; n--) {
      const b = g.balls[n]; b.x += b.vx * dt; b.y += b.vy * dt;
      for (const p of P) {
        if (!p.alive) continue;
        const dx = b.x - (p.x - cx), dy = b.y - (p.y - cy), d = Math.hypot(dx, dy) || 0.01;
        if (d >= 0.76) continue;
        const sp = Math.max(3.6, Math.min(9.2, p.dashT > 0 ? 8.6 : Math.hypot(b.vx, b.vy) + 0.45));
        b.vx = dx / d * sp; b.vy = dy / d * sp; b.x = p.x - cx + dx / d * 0.78; b.y = p.y - cy + dy / d * 0.78;
        if (p.hitCd <= 0) { p.hitCd = 0.14; this.emit('bentur', { p: p.i }); }
      }
      // Keep balls from bouncing infinitely on exact axis
      if (Math.abs(b.vx) < 0.55) b.vx = (b.vx < 0 ? -1 : 1) * 0.75;
      if (Math.abs(b.vy) < 0.55) b.vy = (b.vy < 0 ? -1 : 1) * 0.75;
      let side = -1;
      if (Math.abs(b.x) > hx - 0.3) { side = b.x < 0 ? 0 : 1; if (Math.abs(b.y) > G2 || !P[side] || !P[side].alive) { b.vx = -b.vx; b.x = Math.sign(b.x) * (hx - 0.3); side = -1; } }
      else if (Math.abs(b.y) > hz - 0.3) { side = b.y < 0 ? 2 : 3; if (Math.abs(b.x) > G2 || !P[side] || !P[side].alive) { b.vy = -b.vy; b.y = Math.sign(b.y) * (hz - 0.3); side = -1; } }
      if (side >= 0) {
        const p = P[side]; p.lives--; g.balls.splice(n, 1); g.spawnCd = Math.max(g.spawnCd || 0, 0.55);
        if (p.lives <= 0) { p.alive = false; p.deathCause = 'gol'; }
        this.emit('gol', { p: side });
      }
    }
    let left = P.filter(p => p.alive);
    if (this.time <= 0 && left.length > 1) { left.sort((a, b) => b.lives - a.lives); left.slice(1).forEach(p => { p.alive = false; }); left = left.slice(0, 1); }
    if (this.practice) { P.forEach(p => { p.alive = true; p.lives = 3; }); return; }
    if (!this.over && left.length <= 1) {
      if (this.endAt == null) this.endAt = this.t + 0.9;
      if (this.t >= this.endAt) { this.over = { winner: left.length ? left[0].i : null }; this.emit('over', this.over); }
    }
  }

  dash(p) {
    if (this.mini === 'tarkam') {
      if (!p.alive || p.dashCd > 0) return false;
      p.dashT = 0.25; p.dashCd = 0.9; this.emit('dash', { p: p.i }); return true;
    }
    if (this.mini === 'licin') {
      if (!p.alive || p.dashCd > 0 || !this.ring) return false;
      const f = p.face || [0, 1]; p.vx += f[0] * 4.4; p.vy += f[1] * 4.4; p.dashT = 0.28; p.dashCd = 1.35;
      this.emit('dash', { p: p.i }); return true;
    }
    if (this.coopGame === 'angkut') {
      if (p.carrying != null) return this.tryToss(p);
      if (!p.alive || p.dashCd > 0) return false;
      p.dashT = 0.2; p.dashCd = 2.0;
      this.emit('dash', { p: p.i });
      return true;
    }
    if (!p.alive || p.dashCd > 0 || p.slide) return false;
    p.dashT = CFG.dashTime; p.dashCd = (this.coopGame === 'pilah' || this.coopGame === 'jaga') ? 1.7 : CFG.dashCool;
    this.emit('dash', { p: p.i });
    return true;
  }

  /* ---------- kantong ---------- */
  tryPlace(p) {
    if (this.coopGame === 'angkut') return this.tryGrabOrDrop(p);
    if (this.coopGame === 'pilah' || this.mini) return this.dash(p);
    const x = Math.round(p.x), y = Math.round(p.y);
    const mine = this.bags.filter(b => b.owner === p.i).length;
    if (mine >= p.maxBags || this.bagAt(x, y) || this.flooded.has(x + ',' + y)) return false;
    const kind = p.specialBag || 'normal';
    p.specialBag = null;
    const baseRange = Math.max(1, p.range - (this.lowPressure > 0 ? 1 : 0) - (kind === 'es' ? 1 : 0) + (kind === 'dorong' ? 1 : 0));
    const fuse = kind === 'jumbo' ? 3.5 : kind === 'pantul' ? 2.2 : kind === 'ganda' ? 2.3 : this.fuse;
    const bagObj = { id: this.nextId++, x, y, t: 0, fuse, owner: p.i, range: baseRange, kind, carried: false, danger: null, bounces: kind === 'pantul' ? 3 : 0 };
    if (kind === 'pantul' && p.face && (p.face[0] || p.face[1])) {
      if (Math.abs(p.face[0]) >= Math.abs(p.face[1])) { bagObj.kx = Math.sign(p.face[0]); bagObj.ky = 0; }
      else { bagObj.kx = 0; bagObj.ky = Math.sign(p.face[1]); }
      bagObj.kt = 0.05; bagObj.kicker = p.i;
    }
    this.bags.push(bagObj);
    p.placed = (p.placed || 0) + 1;
    this.emit('place', { x, y, p: p.i, kind });
    return true;
  }

  cross(x, y, range, kind = 'normal') {
    const seen = new Set([x + ',' + y]);
    const cells = [[x, y]];
    const add = (cx, cy) => { const k = cx + ',' + cy; if (!seen.has(k) && this.inside(cx, cy) && this.grid[cy][cx].t !== 'wall') { seen.add(k); cells.push([cx, cy]); } };
    for (const [dx, dy] of DIRS) {
      let pierced = 0;
      for (let i = 1; i <= range; i++) {
        const cx = x + dx * i, cy = y + dy * i;
        if (!this.inside(cx, cy) || this.grid[cy][cx].t === 'wall') break;
        add(cx, cy);
        if (kind === 'jumbo') {
          add(cx + dy, cy + dx);
          add(cx - dy, cy - dx);
        }
        const t = this.grid[cy][cx].t;
        if (t === 'bucket') break;
        if (t === 'crate') {
          if (kind === 'jumbo' && pierced < 1) { pierced++; continue; }
          break;
        }
      }
    }
    return cells;
  }

  pop(b) {
    const i = this.bags.indexOf(b);
    if (i < 0) return;
    this.bags.splice(i, 1);
    for (const ball of this.balls) if (ball.bag === b) ball.bag = null;
    const cells = this.cross(b.x, b.y, b.range, b.kind);
    let useful = false;
    this.emit('pop', { x: b.x, y: b.y, cells, kind: b.kind || 'normal' });
    for (const [x, y] of cells) {
      if (this.splashCell(x, y, b.owner, b.x, b.y, b.kind || 'normal')) useful = true;
    }
    /* Kantong Ganda: 1 gelombang susulan dengan peringatan 0.78 dtk (tanpa infinite loop!) */
    if (b.kind === 'ganda' && !b.second) {
      this.delayedWaves.push({ id: this.nextId++, x: b.x, y: b.y, range: b.range, owner: b.owner, cells, t: 0.78, kind: 'ganda' });
      this.emit('wave2_warn', { x: b.x, y: b.y, cells });
    }
    if (!this.tutorial && !this.coop && !useful) {
      this.toren = Math.max(0, this.toren - 11);
      if (this.toren < 20 && this.lowPressure <= 0) {
        this.lowPressure = 10;
        this.emit('toren_low', {});
      }
    }
  }

  splashCell(x, y, owner, fx, fy, kind = 'normal') {
    let useful = false;
    const c = this.grid[y][x];
    let s = this.splashes.find(s => s.x === x && s.y === y);
    if (s) { s.t = 0; s.owner = owner; }
    else this.splashes.push(s = { id: this.nextId++, x, y, t: 0, owner, kind });
    s.kind = kind;
    if (kind === 'sabun') {
      const ex = this.foams.find(f => f.x === x && f.y === y);
      if (ex) ex.t = 0; else this.foams.push({ id: this.nextId++, x, y, t: 0 });
    }
    this.emit('splash', { x, y });
    const it = this.items.find(k => k.x === x && k.y === y);
    if (it && this.t - it.born > CFG.splash + 0.1) {
      this.items.splice(this.items.indexOf(it), 1);
      this.emit('washed', { x, y });
    }
    if (c.t === 'crate') {
      c.t = 'floor';
      useful = true;
      this.emit('crate', { x, y });
      if (owner >= 0 && this.players[owner]) this.players[owner].crates = (this.players[owner].crates || 0) + 1;
      if (c.item) { this.items.push({ id: this.nextId++, x, y, type: c.item, born: this.t }); c.item = null; }
    }
    if (c.t === 'bucket' && !this.bucket.full) { this.bucket.full = true; this.emit('bucket', { x, y }); }
    if (c.t === 'bell' && this.gallonCool <= 0 && !this.gallon) {
      this.gallonCool = 30;
      const row = 2 + Math.floor(this.rand() * (this.H - 4)), even = row - (row % 2);
      const dir = this.rand() < 0.5 ? 1 : -1;
      this.gallon = { y: even, x: dir > 0 ? -1.2 : this.W + 0.2, dir, warn: 1, last: null };
      this.emit('bell', { y: even, dir });
    }
    for (const bag of this.bags) {
      if (bag.x === x && bag.y === y && bag.fuse - bag.t > CFG.chain) {
        bag.t = bag.fuse - CFG.chain;
        this.emit('chain', { x, y });
      }
    }
    for (const ball of this.balls) {
      if (Math.round(ball.x) === x && Math.round(ball.y) === y && !ball.dx && !ball.dy) {
        useful = true;
        let dx = Math.sign(x - fx), dy = Math.sign(y - fy);
        if (!dx && !dy) [dx, dy] = DIRS[Math.floor(this.rand() * 4)];
        ball.dx = dx; ball.dy = dy;
        this.emit('kick', { x, y });
      }
    }
    /* Tong Air Terguling saat terkena cipratan */
    for (const bar of this.barrels) {
      if (bar.alive && !bar.rolling && Math.round(bar.x) === x && Math.round(bar.y) === y) {
        let bdx = Math.sign(x - fx), bdy = Math.sign(y - fy);
        if (!bdx && !bdy) [bdx, bdy] = DIRS[Math.floor(this.rand() * 4)];
        bar.rolling = true; bar.dx = bdx; bar.dy = bdy; bar.hitOwner = owner; bar.lastCell = '';
        useful = true;
        this.emit('barrel_roll', { x: bar.x, y: bar.y, dx: bdx, dy: bdy, p: owner });
      }
    }
    /* Kantong Dorong: semburan mendorong pemain & tong menjauh */
    if (kind === 'dorong') {
      const kdx = Math.sign(x - fx), kdy = Math.sign(y - fy);
      if (kdx || kdy) {
        for (const pl of this.players) {
          if (pl.alive && Math.round(pl.x) === x && Math.round(pl.y) === y) {
            const tx = Math.round(pl.x) + kdx, ty = Math.round(pl.y) + kdy;
            if (!this.blocked(tx, ty)) {
              pl.x = tx; pl.y = ty; pl.slide = null; pl.invul = Math.max(pl.invul, 0.35);
              if (pl.ai) { pl.ai.path = []; pl.ai.think = 0; }
              this.emit('rush_push', { p: pl.i, x: tx, y: ty });
            }
          }
        }
      }
    }
    if (this.players.some(p => p.alive && Math.round(p.x) === x && Math.round(p.y) === y)) useful = true;
    return useful;
  }

  soak(p, cause, by = -1) {
    if (!this.tutorial && !p.enemy && p.lives > 1) {
      p.lives -= 1;
      p.invul = 2.0;
      p.slide = null;
      p.frozen = 0;
      if (p.ai) { p.ai.path = []; p.ai.think = 0; }
      this.emit('life_lost', { p: p.i, lives: p.lives, maxLives: p.maxLives, x: p.x, y: p.y, cause, by });
      return;
    }
    p.lives = 0;
    p.alive = false;
    p.deathCause = cause;
    if (by >= 0 && by !== p.i && this.players[by]) this.players[by].ko = (this.players[by].ko || 0) + 1;
    this.emit('wet', { p: p.i, x: p.x, y: p.y, cause, by });
    if (this.tutorial) return;
    /* separuh item jatuh di petak kosong acak */
    const items = p.got.filter(t => t !== 'jas');
    const drop = items.slice(0, Math.ceil(items.length / 2));
    for (const type of drop) {
      for (let n = 0; n < 40; n++) {
        const x = Math.floor(this.rand() * this.W), y = Math.floor(this.rand() * this.H);
        if (this.grid[y][x].t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y) && !this.items.some(k => k.x === x && k.y === y)) {
          this.items.push({ id: this.nextId++, x, y, type, born: this.t });
          break;
        }
      }
    }
  }

  spiral() {
    const out = [];
    let x0 = 0, y0 = 0, x1 = this.W - 1, y1 = this.H - 1;
    while (x0 <= x1 && y0 <= y1) {
      for (let x = x0; x <= x1; x++) out.push([x, y0]);
      for (let y = y0 + 1; y <= y1; y++) out.push([x1, y]);
      if (y1 > y0) for (let x = x1 - 1; x >= x0; x--) out.push([x, y1]);
      if (x1 > x0) for (let y = y1 - 1; y > y0; y--) out.push([x0, y]);
      x0++; y0++; x1--; y1--;
    }
    return out.filter(([x, y]) => this.grid[y][x].t !== 'wall');
  }

  /* ---------- mode kerja sama (Moving Out): angkut barang sebelum hujan ---------- */
  cargoById(id) { return this.cargo.find(c => c.id === id); }
  inZone(x, y) {
    if (!this.zone) return false;
    return x >= this.zone.x0 - 0.55 && x <= this.zone.x1 + 0.55 && y >= this.zone.y0 - 0.5 && y <= this.zone.y1 + 0.5;
  }
  tryGrabOrDrop(p) {
    if (!p.alive || p.grabCd > 0) return false;
    p.grabCd = 0.22;
    if (p.carrying != null) {
      const c = this.cargoById(p.carrying);
      if (c) c.carriers = c.carriers.filter(id => id !== p.i);
      p.carrying = null;
      this.emit('drop', { p: p.i });
      return true;
    }
    let best = null, bd = 1.45;
    for (const c of this.cargo) {
      if (c.saved || c.carriers.length >= 2) continue;
      const d = Math.hypot(c.x - p.x, c.y - p.y);
      if (d < bd) { bd = d; best = c; }
    }
    if (!best) return false;
    best.carriers.push(p.i);
    best.vx = best.vy = best.tossT = 0;
    p.carrying = best.id;
    if (best.carriers.length === 2) {
      this.coopStats.pairGrabs++;
      this.emit('coop_pair', { p: p.i, x: best.x, y: best.y, item: best.type });
    } else if (best.weight >= 2) {
      this.emit('heavy', { p: p.i, x: best.x, y: best.y, item: best.type });
    } else {
      this.emit('grab', { p: p.i, x: best.x, y: best.y, item: best.type });
    }
    return true;
  }
  tryToss(p) {
    if (!p.alive || p.carrying == null) return false;
    const c = this.cargoById(p.carrying);
    if (!c) { p.carrying = null; return false; }
    const power = c.carriers.length >= 2 ? 7.2 : c.weight >= 2 ? 3.0 : 5.8;
    const [dx, dy] = p.face[0] || p.face[1] ? p.face : [1, 0];
    c.vx = dx * power;
    c.vy = dy * power;
    c.tossT = 0.55;
    for (const id of c.carriers) {
      const q = this.players[id];
      if (q) { q.carrying = null; q.grabCd = 0.25; }
    }
    c.carriers = [];
    this.coopStats.tosses++;
    this.emit('toss', { p: p.i, x: c.x, y: c.y });
    return true;
  }
  coopSlidePos(x, y, nx, ny, r = 0.28) {
    const can = (tx, ty) => {
      if (tx < -0.15 || ty < -0.15 || tx > this.W - 0.85 || ty > this.H - 0.85) return false;
      const gx = Math.round(tx), gy = Math.round(ty);
      for (let yy = Math.max(0, gy - 1); yy <= Math.min(this.H - 1, gy + 1); yy++) {
        for (let xx = Math.max(0, gx - 1); xx <= Math.min(this.W - 1, gx + 1); xx++) {
          if (this.grid[yy][xx].t === 'wall') {
            if (Math.abs(tx - xx) < 0.42 + r * 0.4 && Math.abs(ty - yy) < 0.42 + r * 0.4) return false;
          }
        }
      }
      return true;
    };
    let rx = x, ry = y;
    if (can(nx, ry)) rx = nx;
    if (can(rx, ny)) ry = ny;
    return [rx, ry];
  }
  pilahTick(dt) {
    this.t += dt;
    if (this.time > 0) this.time = Math.max(0, this.time - dt);
    if (this.time <= 20 && !this.rain) { this.rain = { drizzle: true }; this.emit('drizzle', {}); }
    if (this.time <= 0 && !this.over) {
      this.over = { winner: null, coop: true, coopGame: 'pilah', win: false, stars: 0, saved: this.pilahDone, total: this.pilahTotal, timeLeft: 0 };
      this.emit('over', this.over);
      return;
    }
    for (const p of this.players) {
      p.dashCd = Math.max(0, p.dashCd - dt);
      if (p.dashT > 0) p.dashT = Math.max(0, p.dashT - dt);
      if (p.boostT > 0) p.boostT = Math.max(0, p.boostT - dt);
      if (p.ai) pilahBotThink(this, p, dt);
      let [dx, dy] = p.input;
      p.moving = false;
      if (dx || dy) {
        const len = Math.hypot(dx, dy); dx /= len; dy /= len;
        p.face = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
        const gx = Math.max(0, Math.min(this.W - 1, Math.round(p.x)));
        const gy = Math.max(0, Math.min(this.H - 1, Math.round(p.y)));
        let spd = 4.85 * (this.grid[gy][gx].t === 'puddle' ? 0.78 : 1.0) * (p.speed > CFG.speed ? 1.18 : 1.0) * (p.boostT > 0 ? 1.28 : 1.0);
        if (p.dashT > 0) spd *= 2.05;
        const [nx, ny] = this.coopSlidePos(p.x, p.y, p.x + dx * spd * dt, p.y + dy * spd * dt, 0.28);
        p.moving = Math.hypot(nx - p.x, ny - p.y) > 1e-4;
        p.x = nx; p.y = ny;
      }
      const rx = Math.round(p.x), ry = Math.round(p.y);
      if (!p.waste) {
        const sp = this.items.find(i => i.type === 'sandal' && Math.hypot(i.x - p.x, i.y - p.y) < 0.85);
        if (sp) { this.items.splice(this.items.indexOf(sp), 1); this.give(p, 'sandal'); this.emit('pickup', { p: p.i, item: 'sandal', x: sp.x, y: sp.y }); }
        const it = this.items.find(i => i.type !== 'sandal' && Math.hypot(i.x - p.x, i.y - p.y) < 0.88);
        if (it) {
          this.items.splice(this.items.indexOf(it), 1);
          p.waste = it.type;
          this.emit('pickup', { p: p.i, item: it.type, x: it.x, y: it.y });
        }
      } else {
        const bin = this.bins.find(b => Math.hypot(b.x - p.x, b.y - p.y) <= 1.42);
        if (bin) {
          if (bin.kind === p.waste) {
            p.waste = null; p.cleanPts += 100;
            this.pilahDone++;
            this.coopCombo = (this.t - this.lastSavedAt <= 8) ? this.coopCombo + 1 : 1;
            this.lastSavedAt = this.t;
            if (this.coopCombo >= 2) p.boostT = 2.4;
            this.emit('saved', { item: bin.kind, name: bin.kind === 'organik' ? 'Organik' : 'Plastik', x: bin.x, y: bin.y, saved: this.pilahDone, total: this.pilahTotal, combo: this.coopCombo, p: p.i });
            if (this.pilahDone >= this.pilahTotal && !this.over) {
              const stars = this.time >= 30 ? 3 : this.time >= 15 ? 2 : 1;
              this.over = { winner: 0, coop: true, coopGame: 'pilah', win: true, stars, saved: this.pilahDone, total: this.pilahTotal, timeLeft: Math.ceil(this.time) };
              this.emit('over', this.over);
            }
          } else if (this.t - (p.wrongBinAt || -9) > 1.8) {
            p.wrongBinAt = this.t;
            this.emit('sort_bad', { p: p.i, want: p.waste, x: bin.x, y: bin.y });
          }
        }
      }
    }
  }
  spawnWave() {
    this.wave++;
    const corners = [[0, 0], [this.W - 1, 0], [0, this.H - 1], [this.W - 1, this.H - 1]];
    const count = 2 + this.wave + (this.level.id === 10 ? 1 : 0);
    const spdBase = this.level.id === 10 ? 1.85 : 1.45;
    for (let k = 0; k < count; k++) {
      const [cx, cy] = corners[k % corners.length];
      const kidIdx = (k + this.wave) % KIDS.length;
      const idx = this.players.length;
      const isBoss = (this.wave >= 2 && k === 0);
      const en = {
        i: idx, kid: kidIdx, human: false, enemy: true, boss: isBoss,
        ai: { level: this.level.id === 10 ? 2 : 1, think: 0, path: [], seed: this.rand() },
        x: cx, y: cy, sx: cx, sy: cy, face: [0, 1], moving: false, alive: true,
        speed: spdBase + Math.min(0.9, this.wave * 0.14) + (isBoss ? 0.35 : 0),
        maxBags: 1, range: 1, got: [], shield: isBoss, invul: 0.8,
        dashT: 0, dashCd: 0, want: 0, input: [0, 0], slide: null, nyaris: 0,
        deathCause: null, carrying: null, grabCd: 0, frozen: 0, bounceCd: 0, boostT: 0, ko: 0, specialBag: null, panci: false, waste: null, cleanPts: 0
      };
      if (this.grid[cy][cx].t === 'crate') { this.grid[cy][cx].t = 'floor'; this.emit('crate', { x: cx, y: cy }); }
      this.players.push(en);
    }
    /* spawn hadiah power-up di sekitar Pos Ronda setiap gelombang */
    if (this.posRonda) {
      const bonusTypes = ['keran', 'karet', 'sandal', 'es', 'jumbo', 'jas'];
      for (let b = 0; b < 2; b++) {
        for (let n = 0; n < 20; n++) {
          const rx = Math.max(1, Math.min(this.W - 2, this.posRonda.x + Math.floor(this.rand() * 5) - 2));
          const ry = Math.max(1, Math.min(this.H - 2, this.posRonda.y + Math.floor(this.rand() * 5) - 2));
          if (this.grid[ry][rx].t === 'floor' && !this.items.some(it => it.x === rx && it.y === ry)) {
            this.items.push({ id: this.nextId++, x: rx, y: ry, type: bonusTypes[Math.floor(this.rand() * bonusTypes.length)], born: this.t });
            break;
          }
        }
      }
    }
    this.emit('wave_start', { wave: this.wave, maxWaves: this.maxWaves, count });
  }
  jagaTick(dt) {
    if (!this.posRonda) return;
    if (this.posRonda.invul > 0) this.posRonda.invul = Math.max(0, this.posRonda.invul - dt);
    /* respawn rekan tim manusia/bot jika basah */
    for (const p of this.players) {
      if (p.enemy || p.alive) continue;
      p.respawnAt = (p.respawnAt || 0) + dt;
      if (p.respawnAt >= 2.8) {
        p.respawnAt = 0; p.alive = true; p.x = p.sx; p.y = p.sy; p.invul = 2.0;
        this.emit('respawn', { p: p.i });
      }
    }
    /* cek serangan musuh ke Pos Ronda */
    const px = this.posRonda.x, py = this.posRonda.y;
    for (const e of this.players) {
      if (!e.enemy || !e.alive) continue;
      /* dorong musuh menjauh sedikit saat pemain dash menabrak musuh */
      for (const h of this.players) {
        if (h.enemy || !h.alive || h.dashT <= 0) continue;
        const hd = Math.hypot(e.x - h.x, e.y - h.y);
        if (hd < 0.9) {
          const nx = (e.x - h.x) / (hd || 0.01), ny = (e.y - h.y) / (hd || 0.01);
          const [bx, by] = this.coopSlidePos(e.x, e.y, e.x + nx * 0.95, e.y + ny * 0.95, 0.28);
          if (!this.solid(Math.round(bx), Math.round(by))) { e.x = bx; e.y = by; }
          if (h.bounceCd <= 0) { h.bounceCd = 0.35; this.emit('bounce', { p: h.i, x: e.x, y: e.y, text: 'BRAK!' }); }
        }
      }
      if (Math.hypot(e.x - px, e.y - py) <= 1.28) {
        if (this.posRonda.invul <= 0) {
          this.posRonda.hp = Math.max(0, this.posRonda.hp - 1);
          this.posRonda.invul = 2.0;
          this.emit('pos_hit', { hp: this.posRonda.hp, maxHp: this.posRonda.maxHp, x: px, y: py });
        }
        e.alive = false; e.deathCause = 'pos';
        this.emit('wet', { p: e.i, x: e.x, y: e.y, cause: 'pos' });
      }
    }
    /* cek kekalahan */
    if (this.posRonda.hp <= 0 && !this.over) {
      this.over = { winner: null, coop: true, coopGame: 'jaga', win: false, stars: 0, wave: this.wave, maxWaves: this.maxWaves, hp: 0 };
      this.emit('over', this.over);
      return;
    }
    /* cek gelombang bersih */
    const aliveEn = this.players.filter(p => p.enemy && p.alive).length;
    if (aliveEn === 0 && !this.over) {
      if (this.wave >= this.maxWaves) {
        const stars = this.posRonda.hp >= 4 ? 3 : this.posRonda.hp >= 2 ? 2 : 1;
        this.over = { winner: 0, coop: true, coopGame: 'jaga', win: true, stars, wave: this.wave, maxWaves: this.maxWaves, hp: this.posRonda.hp };
        this.emit('over', this.over);
      } else if (this.waveDelay > 0) {
        this.waveDelay = Math.max(0, this.waveDelay - dt);
        if (this.waveDelay <= 0) this.spawnWave();
      } else {
        this.waveDelay = 2.2;
        this.emit('wave_clear', { wave: this.wave, nextWave: this.wave + 1 });
      }
    }
  }
  coopTick(dt) {
    this.t += dt;
    if (this.time > 0) this.time = Math.max(0, this.time - dt);
    if (this.time <= (this.level.rainAt || 30) && !this.rain) {
      this.rain = { drizzle: true };
      this.emit('drizzle', {});
      /* Hadiah sandal jepit cepat saat gerimis turun agar makin seru */
      let spawned = 0;
      for (let n = 0; n < 24 && spawned < 2; n++) {
        const rx = 1 + Math.floor(this.rand() * Math.max(1, this.W - 3));
        const ry = Math.floor(this.rand() * this.H);
        if (this.grid[ry][rx].t === 'floor' && !this.items.some(it => it.x === rx && it.y === ry)) {
          this.items.push({ id: this.nextId++, x: rx, y: ry, type: 'sandal', born: this.t });
          spawned++;
        }
      }
    }
    if (this.time <= 0 && !this.over) {
      const saved = this.cargo.filter(c => c.saved).length;
      this.over = { winner: null, coop: true, win: false, stars: 0, saved, total: this.cargo.length, timeLeft: 0 };
      this.emit('over', this.over);
      return;
    }

    for (const p of this.players) {
      p.grabCd = Math.max(0, p.grabCd - dt);
      p.dashCd = Math.max(0, p.dashCd - dt);
      if (p.dashT > 0) p.dashT = Math.max(0, p.dashT - dt);
      if (p.boostT > 0) p.boostT = Math.max(0, p.boostT - dt);
      const spIt = this.items.find(i => i.type === 'sandal' && Math.hypot(i.x - p.x, i.y - p.y) < 0.85);
      if (spIt) { this.items.splice(this.items.indexOf(spIt), 1); p.boostT = 7.0; this.emit('pickup', { p: p.i, item: 'sandal', x: spIt.x, y: spIt.y }); }
      if (p.ai) coopBotThink(this, p, dt);
      if (p.want > 0) { p.want -= dt; if (this.tryGrabOrDrop(p)) p.want = 0; }
      if (p.carrying != null) continue;
      let [dx, dy] = p.input;
      p.moving = false;
      if (dx || dy) {
        const len = Math.hypot(dx, dy);
        dx /= len; dy /= len;
        p.face = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
        const gx = Math.max(0, Math.min(this.W - 1, Math.round(p.x)));
        const gy = Math.max(0, Math.min(this.H - 1, Math.round(p.y)));
        const onPuddle = this.grid[gy][gx].t === 'puddle';
        let spd = 4.45 * (onPuddle ? 0.74 : 1.0) * (p.boostT > 0 ? 1.28 : 1.0);
        if (p.dashT > 0) { spd *= 2.0; }
        const [nx, ny] = this.coopSlidePos(p.x, p.y, p.x + dx * spd * dt, p.y + dy * spd * dt, 0.28);
        p.moving = Math.hypot(nx - p.x, ny - p.y) > 1e-4;
        p.x = nx; p.y = ny;
      }
    }

    /* gerak barang yang sedang diangkat / dilempar */
    for (const c of this.cargo) {
      if (c.saved) continue;
      if (c.carriers.length > 0) {
        let sx = 0, sy = 0;
        for (const id of c.carriers) {
          const q = this.players[id];
          if (!q) continue;
          sx += q.input[0]; sy += q.input[1];
        }
        const len = Math.hypot(sx, sy);
        let mult = 1.0;
        if (c.weight === 1) mult = c.carriers.length >= 2 ? 1.28 : 0.96;
        else mult = c.carriers.length >= 2 ? 1.15 : 0.36;
        const gx = Math.max(0, Math.min(this.W - 1, Math.round(c.x)));
        const gy = Math.max(0, Math.min(this.H - 1, Math.round(c.y)));
        const onPuddle = this.grid[gy][gx].t === 'puddle';
        const spd = 3.9 * mult * (onPuddle ? 0.78 : 1.0);
        let moved = false;
        if (len > 0.05) {
          const dx = sx / Math.max(1, len), dy = sy / Math.max(1, len);
          const [nx, ny] = this.coopSlidePos(c.x, c.y, c.x + dx * spd * dt, c.y + dy * spd * dt, c.r * 0.65);
          moved = Math.hypot(nx - c.x, ny - c.y) > 1e-4;
          c.x = nx; c.y = ny;
          c.rot = Math.atan2(dx, dy);
        }
        /* posisikan pemain mengapit barang (dengan clamp dinding agar tidak tembus!) */
        const off = c.r * 0.9;
        if (c.carriers.length === 1) {
          const q = this.players[c.carriers[0]];
          if (q) {
            const tx = c.x - Math.sin(c.rot) * off, ty = c.y - Math.cos(c.rot) * off;
            [q.x, q.y] = this.coopSlidePos(c.x, c.y, tx, ty, 0.22);
            q.moving = moved;
            if (len > 0.05) q.face = [Math.abs(sx) >= Math.abs(sy) ? Math.sign(sx) : 0, Math.abs(sy) > Math.abs(sx) ? Math.sign(sy) : 0];
          }
        } else {
          const sideA = c.rot + Math.PI / 2;
          c.carriers.forEach((id, idx) => {
            const q = this.players[id];
            if (!q) return;
            const s = idx === 0 ? -1 : 1;
            const tx = c.x + Math.sin(sideA) * off * s, ty = c.y + Math.cos(sideA) * off * s;
            [q.x, q.y] = this.coopSlidePos(c.x, c.y, tx, ty, 0.22);
            q.moving = moved;
            if (len > 0.05) q.face = [Math.abs(sx) >= Math.abs(sy) ? Math.sign(sx) : 0, Math.abs(sy) > Math.abs(sx) ? Math.sign(sy) : 0];
          });
        }
      } else if (c.tossT > 0) {
        c.tossT = Math.max(0, c.tossT - dt);
        const [nx, ny] = this.coopSlidePos(c.x, c.y, c.x + c.vx * dt, c.y + c.vy * dt, c.r * 0.65);
        if (Math.abs(nx - (c.x + c.vx * dt)) > 1e-3) { c.vx *= -0.42; this.emit('bounce', { x: c.x, y: c.y }); }
        if (Math.abs(ny - (c.y + c.vy * dt)) > 1e-3) { c.vy *= -0.42; this.emit('bounce', { x: c.x, y: c.y }); }
        c.x = nx; c.y = ny;
        c.vx *= 0.91; c.vy *= 0.91;
      }

      /* cek masuk Zona Aman (Teras Teduh) */
      if (this.inZone(c.x, c.y)) {
        const wasTossed = c.tossT > 0 && c.carriers.length === 0;
        c.saved = true;
        for (const id of c.carriers) {
          const q = this.players[id];
          if (q) { q.carrying = null; q.grabCd = 0.2; }
        }
        c.carriers = [];
        this.coopCombo = (this.t - this.lastSavedAt <= 10) ? this.coopCombo + 1 : 1;
        this.lastSavedAt = this.t;
        const saved = this.cargo.filter(k => k.saved).length;
        this.emit('saved', { item: c.type, name: c.name, x: c.x, y: c.y, saved, total: this.cargo.length, combo: this.coopCombo, swish: wasTossed });
        if (saved >= this.cargo.length && !this.over) {
          const stars = this.time >= 45 ? 3 : this.time >= 20 ? 2 : 1;
          this.over = { winner: 0, coop: true, win: true, stars, saved, total: this.cargo.length, timeLeft: Math.ceil(this.time) };
          this.emit('over', this.over);
        }
      }
    }

    /* Fisika tabrakan antar barang (tolak elastis + transfer momentum lemparan!) */
    for (let i = 0; i < this.cargo.length; i++) {
      const a = this.cargo[i]; if (a.saved) continue;
      for (let j = i + 1; j < this.cargo.length; j++) {
        const b = this.cargo[j]; if (b.saved) continue;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const minD = (a.r + b.r) * 0.88;
        if (dist < minD) {
          const nx = dx / dist, ny = dy / dist;
          const push = (minD - dist) * 0.5;
          if (!a.carriers.length) [a.x, a.y] = this.coopSlidePos(a.x, a.y, a.x - nx * push, a.y - ny * push, a.r * 0.6);
          if (!b.carriers.length) [b.x, b.y] = this.coopSlidePos(b.x, b.y, b.x + nx * push, b.y + ny * push, b.r * 0.6);
          if (a.tossT > 0 && !b.carriers.length) {
            b.vx += a.vx * 0.55; b.vy += a.vy * 0.55; b.tossT = Math.max(b.tossT, 0.25);
            a.vx *= -0.25; a.vy *= -0.25;
            this.emit('bounce', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
          } else if (b.tossT > 0 && !a.carriers.length) {
            a.vx += b.vx * 0.55; a.vy += b.vy * 0.55; a.tossT = Math.max(a.tossT, 0.25);
            b.vx *= -0.25; b.vy *= -0.25;
            this.emit('bounce', { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
          }
        }
      }
    }
  }

  /* ---------- satu tick: input, gerak, pemicu, pecah, kena, item, akhir ---------- */
  tick(dt) {
    if (this.coopGame === 'angkut') { this.coopTick(dt); return; }
    if (this.coopGame === 'pilah') { this.pilahTick(dt); return; }
    this.t += dt;
    if (!this.tutorial && this.time > 0) this.time = Math.max(0, this.time - dt);
    this.gallonCool -= dt;
    if (this.mini === 'licin') { this.lautTick(dt); return; }
    if (this.mini === 'tarkam') { this.golTick(dt); return; }
    if (this.mini === 'panas' && !this.miniSet) { this.miniSet = true; this.players.forEach(p => { p.lives = 1; }); }
    if (this.mini === 'sandal' && !this.miniSet) { this.miniSet = true; this.players.forEach(p => { p.lives = p.maxLives = 3; }); }
    if (this.mini === 'sandal' && this.event && this.event.phase === 'warn' && !this.event.lama) { this.event.lama = true; this.event.t = Math.max(1.75, 2.75 - Math.max(0, 150 - this.time) * 0.015); }
    if (this.mini === 'sandal' && this.event && this.event.phase === 'warn' && !this.event.extra) {
      const ev = this.event; ev.extra = true;
      const n = Math.min(5, Math.floor((150 - this.time) / 14));
      ev.spots.push(...this.takeCells(this.openCells(), n));
      ev.cells = [...new Set(ev.spots.flatMap(([x, y]) => this.cross(x, y, 1).map(c => c.join())))];
    }
    if (!this.tutorial && !this.coop && (this.mini || this.level.id > 3)) this.eventTick(dt);
    if (!this.tutorial) {
      this.toren = Math.min(100, this.toren + dt * (this.lowPressure > 0 ? 4.2 : 1.5));
      if (this.lowPressure > 0) {
        this.lowPressure = Math.max(0, this.lowPressure - dt);
        if (this.lowPressure <= 0) this.emit('toren_ok', {});
      }
    }
    for (const f of this.foams) f.t += dt;
    this.foams = this.foams.filter(f => f.t < 6);

    for (const p of this.players) {
      if (!p.alive) {
        /* arwah jahil: yang sudah basah melayang transparan & lempar balon tiap 5 detik */
        if (this.coop || this.tutorial || this.mini || this.over || this.endAt != null) { p.ghost = false; continue; }
        p.ghost = true;
        if (p.ghostCast > 0) p.ghostCast = Math.max(0, p.ghostCast - dt);
        p.ghostCd = (p.ghostCd == null ? 3.5 : p.ghostCd) - dt;
        const targets = this.players.filter(q => q.alive);
        if (!targets.length) continue;
        if (p.human) {
          const inp = Array.isArray(p.input) ? p.input : [0, 0];
          const gx = inp[0] || 0, gy = inp[1] || 0;
          if (Math.abs(gx) > 0.1 || Math.abs(gy) > 0.1) {
            const gl = Math.hypot(gx, gy) || 1;
            p.x = Math.max(0, Math.min((this.grid[0].length - 1), p.x + (gx / gl) * 3.8 * dt));
            p.y = Math.max(0, Math.min((this.grid.length - 1), p.y + (gy / gl) * 3.8 * dt));
            p.face = [gx / gl, gy / gl];
            p.moving = true;
          } else {
            p.moving = false;
          }
        } else {
          // Bot arwah melayang mendekati lawan hidup terdekat
          let near = targets[0], bd = 999;
          for (const q of targets) { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; near = q; } }
          const dx = near.x - p.x, dy = near.y - p.y, dl = Math.hypot(dx, dy);
          if (dl > 1.1) {
            p.x = Math.max(0, Math.min((this.grid[0].length - 1), p.x + (dx / dl) * 2.2 * dt));
            p.y = Math.max(0, Math.min((this.grid.length - 1), p.y + (dy / dl) * 2.2 * dt));
            p.face = [dx / dl, dy / dl];
            p.moving = true;
          } else {
            p.moving = false;
          }
        }
        if (p.ghostCd > 0 || (p.human && !(p.want > 0))) continue;
        const v = targets[Math.floor(this.rand() * targets.length)];
        const keep = [p.x, p.y, p.maxBags];
        const rx = Math.round(p.x), ry = Math.round(p.y);
        const canHere = p.human && !this.blocked(rx, ry);
        p.x = canHere ? rx : v.x; p.y = canHere ? ry : v.y; p.maxBags = 99;
        if (this.tryPlace(p)) {
          p.ghostCd = 5; p.want = 0; p.ghostCast = 0.55;
          this.emit('ghost', { p: p.i, x: p.x, y: p.y });
        }
        [p.x, p.y, p.maxBags] = keep;
        continue;
      }
      p.ghost = false;
      if (p.frozen > 0) { p.frozen = Math.max(0, p.frozen - dt); p.moving = false; continue; }
      if (p.ai) botThink(this, p, dt);
      if (p.ai && this.mini) {
        const e = this.event, hot = e && e.holder != null;
        const cx = Math.round(p.x), cy = Math.round(p.y);
        let goal = null, away = false, way = null;
        if (e && e.ch) {
          const tx = Math.round(e.ch.x), ty = Math.round(e.ch.y);
          goal = { x: tx, y: ty };
          way = coopBfsStep(this, cx, cy, tx, ty, true);
        } else if (hot && e.holder === p.i) {
          const targets = this.players.filter(q => q.alive && q !== p);
          if (targets.length) {
            targets.sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y));
            goal = targets[0];
            way = coopBfsStep(this, cx, cy, Math.round(goal.x), Math.round(goal.y), true);
            if (Math.hypot(goal.x - p.x, goal.y - p.y) < 1.8 && p.dashCd <= 0) this.dash(p);
          }
        } else if (hot) {
          goal = this.players[e.holder];
          away = true;
          if (goal && Math.hypot(goal.x - p.x, goal.y - p.y) < 1.7 && p.dashCd <= 0) this.dash(p);
        } else if (e && e.cells && e.cells.length && e.id === 'sandal') {
          const dangerSet = new Set(e.cells);
          const isDanger = (x, y) => dangerSet.has(x + ',' + y);
          if (e.phase === 'warn' && e.t > (0.36 + ((p.i * 3) % 4) * 0.065)) { p.input = [0, 0]; goal = null; }
          else if (isDanger(cx, cy)) {
            let safeTarget = null, bestD = 1e9;
            for (let gy = 0; gy < this.H; gy++) for (let gx = 0; gx < this.W; gx++) {
              if (this.solid(gx, gy) || isDanger(gx, gy)) continue;
              const dd = Math.hypot(gx - cx, gy - cy);
              if (dd < bestD) { bestD = dd; safeTarget = [gx, gy]; }
            }
            if (safeTarget) way = coopBfsStep(this, cx, cy, safeTarget[0], safeTarget[1], true);
            if (!way) {
              let best = [0, 0], top = -1e9;
              for (const [a, b] of DIRS) {
                const nx = cx + a, ny = cy + b;
                if (this.solid(nx, ny)) continue;
                const sc = (isDanger(nx, ny) ? -10 : 10) + Math.min(...e.spots.map(([sx, sy]) => Math.hypot(nx - sx, ny - sy)));
                if (sc > top) { top = sc; best = [a, b]; }
              }
              p.input = best;
            }
            if (p.dashCd <= 0 && this.rand() < dt * 1.1) this.dash(p);
            goal = null;
          } else {
            p.input = [0, 0];
            goal = null;
          }
        }
        if (way) {
          const h = Math.abs(way[0]) > Math.abs(way[1]);
          p.input = h ? (Math.abs(p.y - cy) > 0.12 ? [0, Math.sign(cy - p.y)] : [Math.sign(way[0]), 0])
                      : (Math.abs(p.x - cx) > 0.12 ? [Math.sign(cx - p.x), 0] : [0, Math.sign(way[1])]);
        } else if (goal) {
          let best = [0, 0], top = -1e9;
          for (const [a, b] of DIRS) {
            const nx = cx + a, ny = cy + b;
            if (this.solid(nx, ny)) continue;
            const exits = DIRS.filter(([da, db]) => !this.solid(nx + da, ny + db)).length;
            const s = Math.hypot(nx - goal.x, ny - goal.y) * (away ? 1 : -1) + (away ? exits * 0.45 : 0);
            if (s > top) { top = s; best = [a, b]; }
          }
          p.input = best;
        }
      }
      if (p.want > 0) { p.want -= dt; if (this.tryPlace(p)) p.want = 0; }
      let [dx, dy] = p.input;
      const rule = this.event && this.event.phase === 'active' ? this.event.rule : null;
      if (rule === 'balik' && p.human) dx = -dx;
      const cx = Math.round(p.x), cy = Math.round(p.y);
      const near = Math.abs(p.x - cx) < 0.12 && Math.abs(p.y - cy) < 0.12;
      p.dashCd = Math.max(0, p.dashCd - dt);
      p.invul = Math.max(0, p.invul - dt);
      if (p.boostT > 0) p.boostT = Math.max(0, p.boostT - dt);
      let dist = p.speed * (p.boostT > 0 ? 1.22 : 1.0) * (rule === 'ngebut' ? 1.45 : 1) * dt;
      if (p.dashT > 0) {
        p.dashT -= dt; dist *= CFG.dashBoost;
        if (!dx && !dy && !p.ai) [dx, dy] = p.face;
      }
      if (p.slide) {
        /* genangan: meluncur satu petak */
        [dx, dy] = p.slide.d;
        const before = dx ? p.x : p.y;
        const left = Math.abs(p.slide.to - before);
        const moved = this.move(p, dx, dy, Math.min(left, 4.5 * dt));
        if (!moved || Math.abs(p.slide.to - (dx ? p.x : p.y)) < 0.02) p.slide = null;
        p.moving = true;
        continue;
      }
      p.moving = false;
      if (dx || dy) {
        p.face = [dx, dy];
        const step = p.stepLimit != null ? Math.min(dist, p.stepLimit) : dist;
        p.moving = this.move(p, dx, dy, step);
      }
      const nx = Math.round(p.x), ny = Math.round(p.y);
      const onFoam = this.foams.some(f => f.x === nx && f.y === ny);
      if (p.moving && (nx !== cx || ny !== cy || !near) && (this.grid[ny][nx].t === 'puddle' || onFoam) && p.puddle !== nx + ',' + ny) {
        p.puddle = nx + ',' + ny;
        if (!this.blocked(nx + dx, ny + dy)) { p.slide = { d: [dx, dy], to: dx ? nx + dx : ny + dy }; this.emit('slip', { p: p.i }); }
      }
      if (this.grid[ny][nx].t !== 'puddle' && !onFoam) p.puddle = null;
      /* Trampolin Ban (B): memantulkan pemain maju 1 petak */
      if (this.grid[ny][nx].t === 'bumper' && p.bounceCd <= 0) {
        const bdx = p.face[0] || 0, bdy = p.face[1] || 1;
        if (!this.blocked(nx + bdx, ny + bdy)) {
          p.slide = { d: [bdx, bdy], to: bdx ? nx + bdx : ny + bdy };
          p.bounceCd = 0.65;
          this.emit('bounce', { p: p.i, x: nx, y: ny });
        }
      }
      p.bounceCd = Math.max(0, (p.bounceCd || 0) - dt);
      /* Sabuk Arus (>, <, ^, v): mendorong pemain halus searah panah */
      const conv = this.conveyors.find(cv => cv.x === nx && cv.y === ny);
      if (conv && !p.slide) {
        this.move(p, conv.dx, conv.dy, 1.85 * dt, true);
      }
    }

    /* Geyser Air berkala */
    for (const gz of this.geysers) {
      gz.t -= dt;
      if (gz.t <= CFG.geyserWarn && gz.t > 0 && !gz.warn) {
        gz.warn = 1;
        this.emit('geyser_warn', { x: gz.x, y: gz.y });
      }
      if (gz.t <= 0) {
        gz.t = 5.4; gz.warn = 0;
        const cells = this.cross(gz.x, gz.y, 1, 'normal');
        this.emit('geyser_pop', { x: gz.x, y: gz.y, cells });
        for (const [cx, cy] of cells) this.splashCell(cx, cy, OWN.geyser, gz.x, gz.y, 'normal');
      }
    }

    /* bola plastik membawa kantong pertama yang disentuh */
    for (const b of this.balls) {
      if (!b.dx && !b.dy) continue;
      const cx = Math.round(b.x), cy = Math.round(b.y);
      let nx = cx + b.dx, ny = cy + b.dy;
      const other = this.inside(nx, ny) && this.bagAt(nx, ny);
      if (other && !b.bag) { b.bag = other; other.carried = true; }
      const wall = this.solid(nx, ny) || (this.inside(nx, ny) && this.bagAt(nx, ny));
      const step = 7 * dt;
      const past = (b.x - cx) * b.dx + (b.y - cy) * b.dy;
      if (wall && past + step >= 0) {
        b.x = cx; b.y = cy; b.dx = b.dy = 0;
        if (b.bag) {
          /* letakkan kantong di petak di depan bola, atau di bawah bola */
          b.bag.x = cx; b.bag.y = cy; b.bag.carried = false; b.bag = null;
        }
      } else {
        b.x += b.dx * step; b.y += b.dy * step;
        if (b.bag) { b.bag.x = Math.round(b.x); b.bag.y = Math.round(b.y); }
      }
    }

    /* galon dari kentongan */
    const g = this.gallon;
    if (g) {
      if (g.warn > 0) g.warn -= dt;
      else {
        g.x += g.dir * 6 * dt;
        const x = Math.round(g.x), k = x + ',' + g.y;
        if (this.inside(x, g.y) && g.last !== k) {
          g.last = k;
          if (this.grid[g.y][x].t !== 'wall') this.splashCell(x, g.y, -1, x - g.dir, g.y);
        }
        if (g.x < -2 || g.x > this.W + 1) this.gallon = null;
      }
    }

    for (const b of this.bags) b.t += dt;
    for (const b of this.bags) if (b.kx || b.ky) { b.kt = (b.kt || 0) + dt; if (b.kt < 0.11) continue; b.kt = 0;
      const x = Math.round(b.x + Math.sign(b.kx)), y = Math.round(b.y + Math.sign(b.ky));
      const hitPl = this.players.find(q => q.alive && Math.round(q.x) === x && Math.round(q.y) === y);
      if (hitPl && hitPl.panci && b.kicker !== hitPl.i) {
        b.kx = -b.kx; b.ky = -b.ky; b.kicker = hitPl.i; hitPl.panci = false;
        this.emit('reflect', { p: hitPl.i, x, y });
      } else if (!this.inside(x, y) || this.blocked(x, y) || hitPl) {
        if (b.kind === 'pantul' && (b.bounces || 0) > 0) {
          b.bounces--; b.kx = -b.kx; b.ky = -b.ky;
          this.emit('bounce', { x: b.x, y: b.y, text: 'BOING!' });
        } else { b.kx = b.ky = 0; }
      }
      else {
        b.x = x; b.y = y;
        if (this.inside(x, y) && this.grid[y] && this.grid[y][x] && this.grid[y][x].t === 'bumper') { b.kx = -b.kx; b.ky = -b.ky; this.emit('bounce', { x, y }); }
        const cv = this.conveyors.find(c => c.x === x && c.y === y);
        if (cv) { b.kx = cv.dx; b.ky = cv.dy; }
        if (this.splashes.some(s => s.x === x && s.y === y)) b.t = Math.max(b.t, b.fuse - CFG.chain);
      } }
    for (const b of [...this.bags]) if (b.t >= b.fuse - 1e-6) this.pop(b);
    /* Gelombang susulan Kantong Ganda */
    for (const dw of [...this.delayedWaves]) {
      dw.t -= dt;
      if (dw.t <= 0) {
        this.delayedWaves.splice(this.delayedWaves.indexOf(dw), 1);
        this.emit('pop', { x: dw.x, y: dw.y, cells: dw.cells, kind: 'ganda' });
        for (const [cx, cy] of dw.cells) this.splashCell(cx, cy, dw.owner, dw.x, dw.y, 'normal');
      }
    }
    /* Sakelar Komplek -> buka/tutup pintu terkait */
    for (const sw of this.switches) {
      sw.cd = Math.max(0, sw.cd - dt);
      const onIt = this.players.some(pl => pl.alive && Math.hypot(pl.x - sw.x, pl.y - sw.y) < 0.45);
      if (onIt && !sw.pressed && sw.cd <= 0) {
        sw.pressed = true; sw.cd = 1.6;
        const g = this.gates.find(gt => gt.id === sw.gateId);
        if (g) {
          g.open = !g.open; g.cycleT = 0; g.warn = 0;
          if (!g.open) {
            for (const pl of this.players) {
              if (pl.alive && Math.round(pl.x) === g.x && Math.round(pl.y) === g.y) {
                for (const [dx, dy] of DIRS) if (!this.solid(g.x + dx, g.y + dy)) { pl.x = g.x + dx; pl.y = g.y + dy; break; }
              }
            }
          }
          this.emit('gate_toggle', { x: g.x, y: g.y, open: g.open, sx: sw.x, sy: sw.y });
        }
      } else if (!onIt) sw.pressed = false;
    }
    /* Pintu Otomatis (autoCycle + anti-crush pushout) */
    for (const g of this.gates) {
      if (!g.autoCycle) continue;
      g.cycleT += dt;
      if (g.open && g.cycleT >= 6.8 && g.cycleT < 8.0) g.warn = 1;
      else g.warn = 0;
      if (g.cycleT >= 8.0) {
        g.cycleT = 0; g.open = !g.open; g.warn = 0;
        if (!g.open) {
          for (const pl of this.players) {
            if (pl.alive && Math.round(pl.x) === g.x && Math.round(pl.y) === g.y) {
              for (const [dx, dy] of DIRS) if (!this.solid(g.x + dx, g.y + dy)) { pl.x = g.x + dx; pl.y = g.y + dy; break; }
            }
          }
        }
        this.emit('gate_toggle', { x: g.x, y: g.y, open: g.open });
      }
    }
    /* Tong Air Terguling */
    for (const bar of this.barrels) {
      if (!bar.alive || !bar.rolling) continue;
      const step = 5.4 * dt;
      bar.x += bar.dx * step; bar.y += bar.dy * step;
      const bx = Math.round(bar.x), by = Math.round(bar.y), bk = bx + ',' + by;
      if (bar.lastCell !== bk && this.inside(bx, by)) {
        bar.lastCell = bk;
        if (this.grid[by][bx].t === 'floor') {
          if (!this.foams.some(f => f.x === bx && f.y === by)) this.foams.push({ id: this.nextId++, x: bx, y: by, t: 2.5 });
        }
        for (const pl of this.players) {
          if (pl.alive && Math.hypot(pl.x - bar.x, pl.y - bar.y) < 0.72) {
            if (pl.invul <= 0) {
              if (pl.shield) { pl.shield = false; pl.invul = 1.0; this.emit('shield', { p: pl.i }); }
              else { this.soak(pl, 'barrel', bar.hitOwner); }
            }
          }
        }
      }
      const nx = Math.round(bar.x + bar.dx * 0.48), ny = Math.round(bar.y + bar.dy * 0.48);
      if (!this.inside(nx, ny) || (this.grid[ny][nx].t === 'wall' || this.grid[ny][nx].t === 'crate' || this.grid[ny][nx].t === 'pos')) {
        bar.alive = false; bar.rolling = false;
        const fx = Math.max(0, Math.min(this.W - 1, Math.round(bar.x - bar.dx * 0.35)));
        const fy = Math.max(0, Math.min(this.H - 1, Math.round(bar.y - bar.dy * 0.35)));
        const cells = this.cross(fx, fy, 1, 'normal');
        this.emit('barrel_pop', { x: fx, y: fy, cells });
        for (const [cx, cy] of cells) this.splashCell(cx, cy, OWN.barrel, fx, fy, 'normal');
      }
    }
    this.barrels = this.barrels.filter(b => b.alive);
    /* Gerobak Tukang Sayur */
    const sc = this.sayurCart;
    if (sc) {
      sc.x += sc.dir * 4.4 * dt;
      const sx = Math.round(sc.x), sk = sx + ',' + sc.y;
      if (this.inside(sx, sc.y) && sc.last !== sk) {
        sc.last = sk;
        if (sc.drops > 0 && this.grid[sc.y][sx].t === 'floor' && !this.items.some(i => i.x === sx && i.y === sc.y) && this.rand() < 0.35) {
          sc.drops--;
          const pool = ['sandal', 'pantul', 'ganda', 'dorong', 'keran'];
          const tp = pool[Math.floor(this.rand() * pool.length)];
          this.items.push({ id: this.nextId++, x: sx, y: sc.y, type: tp, born: this.t });
          this.emit('pickup', { p: -1, item: tp, x: sx, y: sc.y });
        }
        for (const pl of this.players) {
          if (pl.alive && Math.abs(pl.y - sc.y) < 0.58 && Math.abs(pl.x - sc.x) < 0.68) {
            const py = sc.y + (pl.y >= sc.y ? 1 : -1);
            if (!this.solid(Math.round(pl.x), py)) { pl.y = py; pl.slide = null; this.emit('bounce', { p: pl.i, x: pl.x, y: pl.y, text: 'MINGGIR!' }); }
          }
        }
      }
      if (sc.x < -2 || sc.x > this.W + 1) this.sayurCart = null;
    }
    for (const s of this.splashes) s.t += dt;
    this.splashes = this.splashes.filter(s => s.t < CFG.splash);

    /* === V18: PAKET KOMPLEK (Drop item berkala biar tempo VS selalu seru!) === */
    if (!this.tutorial && !this.coop && !this.over && this.time > 10) {
      this.supplyDropT -= dt;
      if (this.supplyDropT <= 0) {
        this.supplyDropT = 20 + this.rand() * 8;
        if (this.items.length < 5) {
          const open = [];
          for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
            if (this.grid[y][x].t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y) && !this.items.some(i => i.x === x && i.y === y)) open.push([x, y]);
          }
          if (open.length) {
            const [rx, ry] = open[Math.floor(this.rand() * open.length)];
            const pool = ['keran', 'karet', 'sandal', 'jas', 'panci', 'es', 'sabun', 'jumbo', 'pantul', 'ganda', 'dorong'];
            const type = pool[Math.floor(this.rand() * pool.length)];
            this.items.push({ id: this.nextId++, x: rx, y: ry, type, born: this.t });
            this.emit('pickup', { p: -1, item: type, x: rx, y: ry });
          }
        }
      }
    }
    /* === V14/V15: BABAK GENTING (SUDDEN DEATH) MENYESUAIKAN BINTANG ★1-★5 === */
    if (!this.tutorial && !this.coop && this.time <= this.suddenAt && this.time > 0) {
      if (!this.suddenDone) {
        this.suddenDone = true;
        this.suddenT = 1.4;
        this.emit('sudden_start', { at: Math.round(this.suddenAt), star: this.star });
      }
      this.suddenT -= dt;
      if (this.suddenT <= 0) {
        const starInt = [3.6, 3.0, 2.4, 1.9, 1.5, 1.18][this.star - 1] || 2.6;
        const interval = this.time <= 15 ? Math.max(0.95, starInt * 0.68) : starInt;
        this.suddenT = interval;
        const open = [];
        for (let y = 0; y < this.H; y++) for (let x = 0; x < this.W; x++) {
          if (this.grid[y][x].t === 'floor' && !this.bagAt(x, y) && !this.flooded.has(x + ',' + y)) {
            open.push([x, y]);
          }
        }
        if (open.length) {
          const [rx, ry] = open[Math.floor(this.rand() * open.length)];
          if (this.rand() < 0.25 && this.items.length < 6) {
            const types = ['keran', 'karet', 'sandal', 'jas', 'es', 'sabun', 'jumbo'];
            const type = types[Math.floor(this.rand() * types.length)];
            this.items.push({ id: this.nextId++, x: rx, y: ry, type, born: this.t });
            this.emit('pickup', { p: -1, item: type, x: rx, y: ry });
          } else {
            this.bags.push({ id: this.nextId++, x: rx, y: ry, t: 0, fuse: 1.85, owner: OWN.langit, range: 2, kind: 'normal', carried: false, danger: null });
            this.emit('place', { x: rx, y: ry, p: -1, kind: 'normal' });
          }
        }
      }
    }
    /* hujan deras */
    if (this.time <= 0) {
      if (!this.rain) { this.rain = { order: this.spiral(), i: 0, w: 0, t: 0, ft: 0 }; this.emit('rain', {}); }
      const r = this.rain;
      r.t += dt;
      while (r.w < r.order.length && r.t >= r.w * CFG.rainStep) {
        const [x, y] = r.order[r.w++];
        this.warned.set(x + ',' + y, this.t + CFG.rainWarn);
      }
      for (const [k, at] of this.warned) {
        if (this.t < at) continue;
        this.warned.delete(k);
        this.flooded.add(k);
        const [x, y] = k.split(',').map(Number);
        const c = this.grid[y][x];
        if (c.t === 'crate') { c.t = 'floor'; c.item = null; this.emit('crate', { x, y }); }
        const bag = this.bagAt(x, y);
        if (bag) this.pop(bag);
        this.items = this.items.filter(i => i.x !== x || i.y !== y);
        this.emit('flood', { x, y });
      }
    }

    /* kena hanya jika titik tengah badan ada di petak cipratan */
    for (const p of this.players) {
      if (!p.alive) continue;
      const x = Math.round(p.x), y = Math.round(p.y);
      const s = this.splashes.find(s => s.x === x && s.y === y);
      if (s && p.invul <= 0) {
        if (p.shield) { p.shield = false; p.invul = 1.2; this.emit('shield', { p: p.i }); }
        else if (s.kind === 'es' && p.frozen <= 0) {
          p.frozen = 2.5; p.invul = 0.65;
          this.emit('freeze', { p: p.i, x: p.x, y: p.y });
        } else if (this.coopGame === 'jaga' && !p.enemy && s.owner >= 0 && this.players[s.owner] && !this.players[s.owner].enemy && s.owner !== p.i) {
          /* ramah tim di Jaga Pos Ronda */
        } else {
          this.soak(p, s.owner === p.i ? 'own' : s.owner >= 0 ? 'other' : OWN_CAUSE[s.owner] || 'gallon', s.owner);
          continue;
        }
      }
      if (this.flooded.has(x + ',' + y)) { this.soak(p, 'rain'); continue; }
      /* "Nyaris!" */
      let sisa = 9;
      for (const b of this.bags) if (b.fuse - b.t <= 0.24 && this.cross(b.x, b.y, b.range, b.kind).some(c => c[0] === x && c[1] === y)) sisa = Math.min(sisa, Math.max(0, b.fuse - b.t));
      const hot = sisa < 9;
      if (hot) { p.wasHot = this.t; p.hotLeft = sisa; }
      else if (p.wasHot && this.t - p.wasHot < 0.24) { p.wasHot = 0; p.nyaris = this.t; p.tipis = Math.min(p.tipis ?? 9, p.hotLeft); p.dashCd = Math.max(0, p.dashCd - 1.8); p.boostT = Math.max(p.boostT || 0, 0.9); this.emit('nyaris', { p: p.i }); }
      const item = this.items.find(i => i.x === x && i.y === y);
      if (item) {
        this.items.splice(this.items.indexOf(item), 1);
        this.give(p, item.type);
        this.emit('pickup', { p: p.i, item: item.type, x, y });
      }
      if (p.waste && this.bins.length) {
        const bin = this.bins.find(b => Math.abs(b.x - x) + Math.abs(b.y - y) <= 1);
        if (bin) {
          if (bin.kind === p.waste) {
            p.waste = null; p.shield = true; p.cleanPts += 100;
            this.emit('sort_ok', { p: p.i, kind: bin.kind, x: bin.x, y: bin.y });
          } else if (this.t - (p.wrongBinAt || -9) > 2.2) {
            p.wrongBinAt = this.t;
            this.emit('sort_bad', { p: p.i, want: p.waste, x: bin.x, y: bin.y });
          }
        }
      }
    }

    if (this.level.id === 3 && !this.blackoutDone && this.time <= 75) { this.blackoutDone = true; this.blackout = 6; this.emit('blackout', {}); }
    if (this.blackout > 0) this.blackout -= dt;

    if (this.tutorial) this.tutorialTick();
    else if (this.coopGame === 'jaga') this.jagaTick(dt);
    else if (!this.over) {
      const alive = this.players.filter(p => p.alive);
      if (alive.length <= 1 && this.endAt == null) this.endAt = this.t + 0.1;
      if (this.endAt != null && this.t >= this.endAt) {
        const left = this.players.filter(p => p.alive);
        this.over = { winner: left.length === 1 ? left[0].i : null };
        this.emit('over', this.over);
      }
    }
  }

  tutorialTick() {
    const p = this.players[0];
    if (!p.alive) {
      if (!this.respawnAt) this.respawnAt = this.t + 1.4;
      else if (this.t >= this.respawnAt) { p.alive = true; p.x = p.sx; p.y = p.sy; this.respawnAt = 0; this.emit('respawn', {}); }
      return;
    }
    const s = this.step;
    const next = () => { this.step++; this.emit('tutstep', { step: this.step }); };
    if (s === 0 && Math.round(p.x) === this.goal.x && Math.round(p.y) === this.goal.y) next();
    else if (s === 1 && this.grid[0][3].t !== 'crate') next();
    else if (s === 2 && !this.bags.length && !this.splashes.length) next();
    else if (s === 3) {
      if (p.got.includes('keran')) next();
      else if (!this.items.some(i => i.type === 'keran')) this.items.push({ id: this.nextId++, x: 3, y: 0, type: 'keran', born: this.t });
    } else if (s === 4 && this.bucket.full) { next(); this.over = { winner: 0 }; this.emit('over', this.over); }
  }
}

/* ==================== BOT (PRD bagian 10): peta bahaya, tidak membaca input pemain ==================== */
const BOT = [null,
  { react: 0.65, hunt: false, trap: false, smartEscape: false, dodgeNext: false },
  { react: 0.28, hunt: true,  trap: false, smartEscape: true,  dodgeNext: true },
  { react: 0.08, hunt: true,  trap: true,  smartEscape: true,  dodgeNext: true, pro: true }
];

function dangerMap(sim, react, me, extra) {
  const bags = sim.bags.filter(b => b.owner === me || b.t >= react).map(b => ({ x: b.x, y: b.y, range: b.range, kind: b.kind, at: b.fuse - b.t }));
  if (extra) bags.push(extra);
  for (const b of bags) {
    const orig = sim.bags.find(ob => ob.x === b.x && ob.y === b.y && ob.kind === b.kind);
    if (orig && (orig.kx || orig.ky)) {
      const rem = Math.max(0, b.at);
      const steps = Math.min(4, Math.floor(rem / 0.11));
      let px = b.x, py = b.y, dx = orig.kx, dy = orig.ky;
      for (let s = 0; s < steps; s++) {
        if (!sim.inside(px + dx, py + dy) || sim.blocked(px + dx, py + dy)) {
          if (orig.kind === 'pantul') { dx = -dx; dy = -dy; } else break;
        } else { px += dx; py += dy; }
      }
      b.cells = [...sim.cross(b.x, b.y, b.range, b.kind), ...sim.cross(px, py, b.range, b.kind)];
    } else {
      b.cells = sim.cross(b.x, b.y, b.range, b.kind);
    }
  }
  /* reaksi berantai */
  for (let n = 0; n < bags.length; n++) {
    let changed = false;
    for (const a of bags) for (const b of bags) {
      if (a !== b && b.at > a.at + CFG.chain && a.cells.some(c => c[0] === b.x && c[1] === b.y)) { b.at = a.at + CFG.chain; changed = true; }
    }
    if (!changed) break;
  }
  const d = new Map();
  const put = (k, v) => { if (!d.has(k) || d.get(k) > v) d.set(k, v); };
  for (const b of bags) for (const [x, y] of b.cells) put(x + ',' + y, b.at);
  for (const s of sim.splashes) put(s.x + ',' + s.y, 0);
  for (const k of sim.flooded) put(k, 0);
  for (const [k, at] of sim.warned) put(k, at - sim.t);
  for (const gz of sim.geysers) if (gz.t < 2.6) for (const [x, y] of sim.cross(gz.x, gz.y, 1)) put(x + ',' + y, Math.max(0, gz.t));
  const ev = sim.event;
  if (ev && ev.id === 'sprinkler') { const at = ev.phase === 'warn' ? ev.t + 1 : ev.spray; if (at < 2.6) for (const k of ev.cells) put(k, Math.max(0, at)); }
  for (const dw of sim.delayedWaves) for (const [x, y] of dw.cells) put(x + ',' + y, Math.max(0, dw.t));
  for (const bar of sim.barrels) if (bar.alive && bar.rolling) {
    for (let k = 0; k < 4; k++) {
      const rx = Math.round(bar.x + bar.dx * k), ry = Math.round(bar.y + bar.dy * k);
      if (!sim.inside(rx, ry) || sim.grid[ry][rx].t === 'wall') break;
      put(rx + ',' + ry, k * 0.18);
    }
  }
  const sc = sim.sayurCart;
  if (sc) for (let x = 0; x < sim.W; x++) if ((x - sc.x) * sc.dir > -0.6) put(x + ',' + sc.y, Math.abs(x - sc.x) / 4.4);
  if (ev && ev.id === 'sayur' && ev.phase === 'warn') for (const k of ev.cells) put(k, Math.max(0.2, ev.t));
  const g = sim.gallon;
  if (g) for (let x = 0; x < sim.W; x++) if ((x - g.x) * g.dir > -0.6) put(x + ',' + g.y, Math.max(0, g.warn) + Math.abs(x - g.x) / 6);
  return d;
}

function bfs(sim, p, danger, extraBlock) {
  const sx = Math.round(p.x), sy = Math.round(p.y);
  const start = { x: sx, y: sy, d: 0, prev: null };
  const seen = new Set([sx + ',' + sy]);
  const q = [start];
  for (let h = 0; h < q.length; h++) {
    const n = q[h];
    for (const [dx, dy] of DIRS) {
      const x = n.x + dx, y = n.y + dy, k = x + ',' + y;
      if (seen.has(k) || sim.blocked(x, y) || (extraBlock === k) || sim.flooded.has(k)) continue;
      const at = danger.get(k);
      const arrive = (n.d + 1) / p.speed;
      if (at !== undefined && arrive + 0.3 > at && arrive < at + CFG.splash + 0.2) continue;
      seen.add(k);
      let node = { x, y, d: n.d + 1, prev: n };
      /* petak licin: badan terus meluncur, jadi tujuan sebenarnya petak sesudahnya */
      while (sim.slippery(node.x, node.y)) {
        const nx = node.x + dx, ny = node.y + dy, nk = nx + ',' + ny;
        if (sim.blocked(nx, ny) || nk === extraBlock || sim.flooded.has(nk)) break;
        const a2 = danger.get(nk), t2 = (node.d + 1) / p.speed;
        if (seen.has(nk) || (a2 !== undefined && t2 + 0.3 > a2 && t2 < a2 + CFG.splash + 0.2)) { node = null; break; }
        seen.add(nk);
        node = { x: nx, y: ny, d: node.d + 1, prev: node };
      }
      if (node) q.push(node);
    }
  }
  return q;
}

function pathTo(n) {
  const path = [];
  for (; n && n.prev; n = n.prev) path.unshift([n.x, n.y]);
  return path;
}

function botThink(sim, p, dt) {
  if (sim.coopGame === 'jaga' && p.enemy && sim.posRonda) {
    const px = sim.posRonda.x, py = sim.posRonda.y;
    const sx = Math.round(p.x), sy = Math.round(p.y);
    const seen = new Set([sx + ',' + sy]);
    const q = [{ x: sx, y: sy, first: null }];
    let moveDir = null;
    for (let h = 0; h < q.length; h++) {
      const n = q[h];
      if (Math.abs(n.x - px) + Math.abs(n.y - py) <= 1) { moveDir = n.first; break; }
      for (const [ddx, ddy] of DIRS) {
        const nx = n.x + ddx, ny = n.y + ddy, k = nx + ',' + ny;
        if (!sim.inside(nx, ny) || seen.has(k) || sim.grid[ny][nx].t === 'wall') continue;
        if (sim.grid[ny][nx].t === 'crate' && n.first == null) {
          seen.add(k); q.push({ x: nx, y: ny, first: [ddx, ddy], crate: true });
          continue;
        }
        seen.add(k); q.push({ x: nx, y: ny, first: n.first || [ddx, ddy] });
      }
    }
    p.input = moveDir || [Math.sign(px - p.x), Math.sign(py - p.y)];
    if (p.input[0] && p.input[1]) p.input = Math.abs(px - p.x) >= Math.abs(py - p.y) ? [Math.sign(px - p.x), 0] : [0, Math.sign(py - p.y)];
    const tx = Math.round(p.x + p.input[0]), ty = Math.round(p.y + p.input[1]);
    if (sim.inside(tx, ty) && sim.grid[ty][tx].t === 'crate') {
      sim.tryPlace(p);
    }
    return;
  }
  const ai = p.ai, cfg = BOT[ai.level], kid = KIDS[p.kid];
  ai.think -= dt;
  const hunt = cfg.hunt || (ai.think <= 0 && !sim.grid.some(r => r.some(c => c.t === 'crate')));
  const x = Math.round(p.x), y = Math.round(p.y);
  const arrived = !ai.path.length;
  const curDanger = dangerMap(sim, cfg.react, p.i);
  const curAt = curDanger.get(x + ',' + y);
  /* anti-mematung: tidak berpindah petak > 1,5 dtk -> jalan ke petak aman lain */
  const cell = x + ',' + y;
  if (cell !== ai.cell) { ai.cell = cell; ai.idle = 0; } else ai.idle = (ai.idle || 0) + dt;
  ai.roam = Math.max(0, (ai.roam || 0) - dt);
  if (ai.idle > 1.5 && curAt === undefined && !p.frozen) {
    ai.idle = 0;
    const open = bfs(sim, p, curDanger).filter(n => n.d > 0 && !curDanger.has(n.x + ',' + n.y));
    if (open.length) {
      const foes = sim.players.filter(o => o !== p && o.alive && (sim.coopGame !== 'jaga' || o.enemy));
      const score = n => (foes.length ? -Math.min(...foes.map(o => Math.abs(o.x - n.x) + Math.abs(o.y - n.y))) : 0) + Math.min(n.d, 4) + sim.rand() * 6;
      let best = open[0], bv = -1e9;
      for (const n of open) { const v = score(n); if (v > bv) { bv = v; best = n; } }
      ai.path = pathTo(best); ai.roam = 1.4; ai.escaping = false;
    }
  }
  if (ai.escaping && ai.level >= 2 && curAt !== undefined && curAt < 1.15 && p.dashCd <= 0) sim.dash(p);
  /* Jika terjebak (tidak bergerak) atau langkah berikutnya tidak orthogonal / tertutup, langsung hitung ulang */
  const nextStep = ai.path[0];
  const stepBad = nextStep && (Math.abs(nextStep[0] - x) + Math.abs(nextStep[1] - y) > 1 || sim.blocked(nextStep[0], nextStep[1]) || sim.splashes.some(s => s.x === nextStep[0] && s.y === nextStep[1]));
  if (stepBad) { ai.path = []; ai.think = 0; }
  /* Kunci jalur kabur bila masih aman, belum sampai, dan tidak terblokir */
  const keepEscape = ai.escaping && ai.level >= 2 && ai.path.length > 0 && !stepBad && p.moving !== false && !curDanger.has(ai.path[ai.path.length - 1].join(','));
  const roaming = ai.roam > 0 && ai.path.length > 0 && curAt === undefined && !ai.path.some(c => curDanger.has(c.join(',')));
  if (!keepEscape && !roaming && (ai.think <= 0 || arrived)) {
    ai.think = Math.max(cfg.pro ? 0.09 : 0.14, cfg.react * 0.55);
    const danger = cfg.pro ? dangerMap(sim, 0, p.i) : curDanger;
    const nodes = bfs(sim, p, danger);
    const safe = n => !danger.has(n.x + ',' + n.y);
    ai.escaping = false;
    if (!safe(nodes[0])) {
      /* 1. keluar dari petak berbahaya */
      ai.escaping = true;
      const goal = nodes.find(safe) || nodes.reduce((a, b) => (danger.get(b.x + ',' + b.y) ?? 99) > (danger.get(a.x + ',' + a.y) ?? 99) ? b : a);
      ai.path = pathTo(goal);
    } else {
      const reach = nodes.filter(safe);
      const item = reach.find(n => sim.items.some(i => i.x === n.x && i.y === n.y));
      const foes = sim.coopGame === 'jaga' ? sim.players.filter(o => o.enemy && o.alive) : sim.players.filter(o => o !== p && o.alive);
      const crates = (cx, cy) => sim.cross(cx, cy, p.range).filter(([a, b]) => sim.grid[b][a].t === 'crate').length;
      const hits = (cx, cy) => {
        const cells = sim.cross(cx, cy, p.range);
        return foes.filter(o => cells.some(c => c[0] === Math.round(o.x) && c[1] === Math.round(o.y))).length;
      };
      const mine = sim.bags.filter(b => b.owner === p.i).length;
      let placed = false;
      if (!item && mine < p.maxBags && !sim.bagAt(x, y) && sim.t > 0.8 && (!cfg.pro || Math.hypot(p.x - x, p.y - y) < 0.28)) {
        let want = crates(x, y) > 0 && !(ai.level === 1 && sim.rand() < 0.35);
        if (hunt && hits(x, y)) want = sim.rand() < (cfg.pro ? 0.96 : kid.bot === 'careful' ? 0.65 : 0.85);
        if (cfg.hunt && kid.bot === 'odd' && foes.some(o => Math.abs(o.x - x) + Math.abs(o.y - y) < 5) && sim.rand() < 0.08) want = true;
        if (cfg.trap && sim.bags.some(b => sim.cross(x, y, p.range).some(c => c[0] === b.x && c[1] === b.y)) && foes.some(o => Math.abs(o.x - x) + Math.abs(o.y - y) < 6)) want = true;
        if (want) {
          /* 3. taruh HANYA jika ada jalur kabur dengan waktu ledakan BERANTAI yang sebenarnya! */
          const preview = sim.bagPreview(p, x, y);
          const d2 = dangerMap(sim, cfg.pro ? 0 : cfg.react, p.i, preview);
          const realFuse = d2.get(x + ',' + y) ?? preview.at;
          const offT = Math.hypot(p.x - x, p.y - y) / p.speed;
          const nearOwn = (ai.level >= 2) && sim.bags.some(b => b.owner === p.i && Math.abs(b.x - x) + Math.abs(b.y - y) <= p.range + 1 && (b.fuse - b.t) < (cfg.pro ? 1.6 : 1.2));
          const margin = cfg.pro ? (hits(x, y) > 0 ? 0.88 : 1.12) : ai.level === 2 ? 0.85 : 0.45;
          if (!nearOwn && (ai.level < 2 || (realFuse > 1.35 && preview.kind !== 'pantul'))) {
            const escList = bfs(sim, p, d2, x + ',' + y).filter(n => !d2.has(n.x + ',' + n.y) && (offT + n.d / p.speed) < realFuse - margin);
            const esc = escList[0];
            if (esc && (ai.level < 2 || escList.length >= (cfg.pro ? 2 : 1))) { sim.tryPlace(p); ai.path = pathTo(esc); ai.escaping = true; placed = true; }
          }
        }
      }
      if (!placed) {
        let goal = item;
        if (!goal) {
          let best = -1e9;
          for (const n of reach) {
            let c = crates(n.x, n.y);
            /* kardus hanya menarik kalau dari petak itu masih ada jalan kabur */
            if (c) { const d3 = dangerMap(sim, cfg.react, p.i, sim.bagPreview(p, n.x, n.y));
              if (!bfs(sim, Object.assign({}, p, { x: n.x, y: n.y }), d3, n.x + ',' + n.y).some(m => !d3.has(m.x + ',' + m.y) && m.d / p.speed < sim.fuse - 0.7)) c = 0; }
            let v = -n.d * 0.55 + c * 2.2;
            if (hunt) {
              v += hits(n.x, n.y) * (kid.bot === 'attack' ? 6 : 4);
              if (foes.length) v -= Math.min(...foes.map(o => Math.abs(o.x - n.x) + Math.abs(o.y - n.y))) * (kid.bot === 'careful' ? 0.15 : 0.4);
            }
            v += sim.rand() * (ai.level === 1 ? 3 : 0.8);
            if (v > best) { best = v; goal = n; }
          }
        }
        ai.path = goal ? pathTo(goal) : [];
      }
    }
  }
  /* bot Seru & Jago memakai dash saat kabur */
  if (ai.escaping && ai.level > 1 && ai.path.length > 1 && sim.rand() < ai.level * 0.012) sim.dash(p);
  /* jalankan jalur */
  p.input = [0, 0];
  p.stepLimit = null;
  /* di sabuk berjalan badan selalu terdorong sedikit: longgarkan toleransi supaya tidak jalan di tempat */
  const onBelt = sim.conveyors.some(c => c.x === x && c.y === y), tol = onBelt ? 0.14 : 0.02;
  while (ai.path.length && Math.abs(ai.path[0][0] - p.x) < tol && Math.abs(ai.path[0][1] - p.y) < tol) {
    if (!onBelt) { p.x = ai.path[0][0]; p.y = ai.path[0][1]; }
    ai.path.shift();
  }
  let target = ai.path[0];
  if (!target) {
    if (Math.abs(p.x - x) < 0.02 && Math.abs(p.y - y) < 0.02) return;
    target = [x, y];
  }
  /* jangan melangkah ke petak yang sedang disiram atau hampir meledak */
  if (!ai.escaping && sim.splashes.some(s => s.x === target[0] && s.y === target[1])) return;
  if (!ai.escaping && cfg.dodgeNext) {
    const td = curDanger.get(target[0] + ',' + target[1]);
    if (td !== undefined && td < (cfg.pro ? 0.95 : 0.55)) { ai.path = []; ai.think = 0; return; }
  }
  const dx = target[0] - p.x, dy = target[1] - p.y;
  const ax = Math.abs(dx), ay = Math.abs(dy);
  const useX = ax > tol && (ay <= tol || ax <= ay);
  p.input = useX ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
  p.stepLimit = onBelt ? null : useX ? ax : ay;
  if (sim.blocked(target[0], target[1]) && (target[0] !== x || target[1] !== y)) { ai.path = []; ai.think = 0; }
  if (Math.abs(target[0] - x) + Math.abs(target[1] - y) > 1) { ai.path = []; ai.think = 0; p.input = [0, 0]; return; }
}

function coopBfsStep(sim, sx, sy, tx, ty, blockCrates = false) {
  const gx = Math.max(0, Math.min(sim.W - 1, Math.round(sx)));
  const gy = Math.max(0, Math.min(sim.H - 1, Math.round(sy)));
  const ex = Math.max(0, Math.min(sim.W - 1, Math.round(tx)));
  const ey = Math.max(0, Math.min(sim.H - 1, Math.round(ty)));
  if (gx === ex && gy === ey) return [tx - sx, ty - sy];
  const seen = new Set([gx + ',' + gy]);
  const q = [{ x: gx, y: gy, prev: null }];
  let goal = null;
  for (let h = 0; h < q.length; h++) {
    const n = q[h];
    if (n.x === ex && n.y === ey) { goal = n; break; }
    for (const [ddx, ddy] of DIRS) {
      const nx = n.x + ddx, ny = n.y + ddy, k = nx + ',' + ny;
      if (!sim.inside(nx, ny) || seen.has(k)) continue;
      const t = sim.grid[ny][nx].t;
      if (t === 'wall' || (blockCrates && t === 'crate')) continue;
      seen.add(k);
      q.push({ x: nx, y: ny, prev: n });
    }
  }
  if (!goal) return null;
  while (goal.prev && goal.prev.prev) goal = goal.prev;
  return [goal.x - sx, goal.y - sy];
}

function coopBotThink(sim, p, dt) {
  p.input = [0, 0];
  if (sim.over) return;
  const ai = p.ai;
  ai.think -= dt;
  const zone = sim.zone;
  if (!zone) return;

  if (p.carrying != null) {
    const c = sim.cargoById(p.carrying);
    if (!c || c.saved) { p.carrying = null; return; }
    /* Lempar dramatis ke Teras Teduh kalau sudah dekat & barang ringan */
    const distZone = Math.hypot(zone.x0 - c.x, zone.cy - c.y);
    if (c.weight === 1 && distZone < 2.2 && c.x < zone.x0 && p.grabCd <= 0) {
      p.face = [1, 0];
      sim.tryToss(p);
      return;
    }
    const targetY = Math.max(zone.y0, Math.min(zone.y1, c.y));
    const step = coopBfsStep(sim, c.x, c.y, zone.x0, targetY);
    if (step) {
      const len = Math.hypot(step[0], step[1]);
      if (len > 0.05) p.input = [step[0] / len, step[1] / len];
    } else {
      const dx = zone.cx - c.x, dy = zone.cy - c.y;
      const len = Math.hypot(dx, dy);
      if (len > 0.1) p.input = [dx / len, dy / len];
    }
    return;
  }

  /* Prioritas 1: bantu manusia yang sedang mengangkat barang berat sendirian */
  let target = sim.cargo.find(c => !c.saved && c.weight >= 2 && c.carriers.length === 1 && sim.players[c.carriers[0]] && sim.players[c.carriers[0]].human);
  /* Prioritas 2: bantu bot lain yang mengangkat barang berat sendirian */
  if (!target) {
    target = sim.cargo.find(c => !c.saved && c.weight >= 2 && c.carriers.length === 1);
  }
  /* Prioritas 3: barang terdekat yang belum penuh */
  if (!target) {
    let bd = 1e9;
    for (const c of sim.cargo) {
      if (c.saved || c.carriers.length >= 2) continue;
      const d = Math.hypot(c.x - p.x, c.y - p.y) + (c.weight >= 2 && c.carriers.length === 0 ? 1.2 : 0);
      if (d < bd) { bd = d; target = c; }
    }
  }
  if (!target) return;
  const dx = target.x - p.x, dy = target.y - p.y;
  const d = Math.hypot(dx, dy);
  if (d < 1.18) {
    if (p.grabCd <= 0) sim.tryGrabOrDrop(p);
  } else {
    if (d > 3.2 && p.dashCd <= 0 && sim.rand() < 0.03) sim.dash(p);
    const step = coopBfsStep(sim, p.x, p.y, target.x, target.y);
    if (step) {
      const len = Math.hypot(step[0], step[1]);
      if (len > 0.05) p.input = [step[0] / len, step[1] / len];
    } else {
      p.input = [dx / d, dy / d];
    }
  }
}

function pilahBotThink(sim, p, dt) {
  p.input = [0, 0];
  if (sim.over) return;
  let tx = null, ty = null;
  if (p.waste) {
    const bin = sim.bins.find(b => b.kind === p.waste);
    if (bin) { tx = bin.x; ty = bin.y; }
  } else if (sim.items.length) {
    let best = 1e9;
    const wastes = sim.items.filter(it => it.type === 'organik' || it.type === 'anorganik');
    const pool = wastes.length ? wastes : sim.items;
    for (const it of pool) {
      const d = Math.hypot(it.x - p.x, it.y - p.y);
      if (d < best) { best = d; tx = it.x; ty = it.y; }
    }
  }
  if (tx != null) {
    const dx = tx - p.x, dy = ty - p.y;
    const len = Math.hypot(dx, dy);
    if (len > 2.5 && p.dashCd <= 0 && sim.rand() < 0.045) sim.dash(p);
    const step = coopBfsStep(sim, p.x, p.y, tx, ty);
    if (step) {
      const slen = Math.hypot(step[0], step[1]);
      if (slen > 0.05) p.input = [step[0] / slen, step[1] / slen];
    } else if (len > 0.1) {
      p.input = [dx / len, dy / len];
    }
  }
}

if (typeof module !== 'undefined') module.exports = { EVENTS, Sim, CFG, LEVELS, KIDS, CARGO_INFO, dangerMap };
