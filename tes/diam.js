// Ukur bot yang diam terlalu lama di setiap mode (bot vs bot, tanpa layar).
const { Sim, CFG, LEVELS } = require('../sumber/sim.js');
const N = +process.argv[2] || 8;
for (const L of LEVELS) {
  if (L.id === 0) continue;
  let lama = 0, total = 0, maxD = 0, macet = 0, menang = 0, selesai = 0, err = '';
  for (let n = 0; n < N; n++) {
    try {
      const s = new Sim({ level: L.id, seed: 31 + n * 53, star: 1, players: [0, 1, 2, 3].slice(0, 4).map(k => ({ kid: k, human: false, level: 2 })) });
      const last = [], diam = [];
      for (let t = 0; t < 30 * 200 && !s.over; t++) {
        s.tick(CFG.tick); s.events.length = 0;
        s.players.forEach((p, i) => {
          if (p.enemy || !p.alive) { diam[i] = 0; return; }
          const k = p.x.toFixed(2) + p.y.toFixed(2); total++;
          diam[i] = k === last[i] ? (diam[i] || 0) + 1 : 0; last[i] = k;
          if (diam[i] > 90) lama++;            // diam > 3 detik
          if (diam[i] === 180) macet++;        // diam 6 detik
          maxD = Math.max(maxD, diam[i] / 30);
        });
      }
      if (s.over) { selesai++; if (s.over.win) menang++; }
    } catch (e) { err = e.message + ' ' + e.stack.split('\n')[1]; }
  }
  console.log(String(L.id).padStart(2), (L.coopGame || (L.coop ? 'angkut' : 'versus')).padEnd(7), L.name.padEnd(20), 'diam>3dtk', (100 * lama / total).toFixed(1).padStart(5) + '%', 'maks', maxD.toFixed(0).padStart(3), 'macet', String(macet).padStart(3), 'selesai', selesai + '/' + N, L.coop ? 'menang ' + menang : '', err);
}
