// Uji tahan: pertandingan bot-vs-bot tanpa layar di semua arena & bintang.
const path = process.argv[2] || '../sumber/sim.js';
const { Sim, CFG, LEVELS } = require(require('path').resolve(__dirname, path));
const VS = [1, 2, 3, 5, 6, 11, 12, 15, 16, 17];
const N = +process.argv[3] || 12;
const out = {}; let problems = new Map();
const note = (k) => problems.set(k, (problems.get(k) || 0) + 1);
for (const level of VS) {
  const st = out[level] = { match: 0, detik: 0, own: 0, other: 0, gallon: 0, rain: 0, seri: 0, events: {} };
  for (let n = 0; n < N; n++) {
    const s = new Sim({ level, seed: 1000 + n * 77 + level, star: 1 + n % 6, randomLayout: true, diff: 2,
      players: [0, 1, 2, 3].map(k => ({ kid: k, human: false, level: 1 + (n + k) % 3 })) });
    let ticks = 0;
    try {
      while (!s.over && ticks < 30 * 320) {
        s.tick(CFG.tick); ticks++;
        for (const e of s.events) { st.events[e.type] = (st.events[e.type] || 0) + 1; if (e.type === 'wet') st[e.cause] = (st[e.cause] || 0) + 1; }
        s.events.length = 0;
        for (const p of s.players) if (p.alive) {
          if (!isFinite(p.x) || !isFinite(p.y)) note('posisi NaN');
          else if (!s.inside(Math.round(p.x), Math.round(p.y))) note('pemain keluar arena L' + level);
          else if (['wall', 'crate'].includes(s.grid[Math.round(p.y)][Math.round(p.x)].t)) note('pemain di dalam tembok/kardus L' + level);
        }
        for (const b of s.bags) if (!s.inside(b.x, b.y)) note('kantong keluar arena');
        const keys = s.bags.filter(b => !b.carried).map(b => b.x + ',' + b.y);
        if (new Set(keys).size !== keys.length) note('dua kantong satu petak L' + level);
      }
    } catch (e) { note('CRASH L' + level + ': ' + e.message); }
    if (!s.over) note('pertandingan tak selesai L' + level);
    else if (s.over.winner == null) st.seri++;
    st.match++; st.detik += Math.round(ticks * CFG.tick);
  }
  st.detik = Math.round(st.detik / st.match);
}
console.log('arena match rata2dtk seri | basah: sendiri lawan galon hujan');
for (const l of VS) { const s = out[l]; console.log(String(l).padStart(3), LEVELS[l].name.padEnd(16), s.match, String(s.detik).padStart(4), String(s.seri).padStart(3), '|', s.own, s.other, s.gallon, s.rain); }
console.log('masalah:', Object.fromEntries(problems));
