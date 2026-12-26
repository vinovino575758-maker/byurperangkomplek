const { Sim, CFG, EVENTS, dangerMap } = require('../sumber/sim.js');
let gagal = 0; const cek = (n, ok) => { console.log((ok ? 'LULUS ' : 'GAGAL ') + n); if (!ok) gagal++; };
const baru = (level = 5, o = {}) => new Sim(Object.assign({ level, seed: 7, players: [0, 1, 2, 3].map(k => ({ kid: k, human: true })) }, o));
const jalan = (s, dtk) => { const ev = []; for (let i = 0; i < Math.round(dtk * 30); i++) { s.tick(CFG.tick); ev.push(...s.events); s.events.length = 0; } return ev; };
const snap = s => s.grid.map(r => r.map(c => c.t).join()).join('|');
for (const id of Object.keys(EVENTS)) {
  const s = baru(); s.eventCool = 999; const awal = snap(s); s.startEvent(id);
  const w = jalan(s, CFG.eventWarn - 0.2);
  cek(id + ': ada peringatan, belum ada efek', s.event && s.event.phase === 'warn' && !w.some(e => e.type === 'splash') && snap(s) === awal);
  jalan(s, EVENTS[id].active + 1);
  cek(id + ': selesai dan arena pulih', !s.event && (id === 'sprinkler' || snap(s) === awal));
}
{ const s = baru(); s.eventCool = 999; const n = () => s.grid.flat().filter(c => c.t === 'puddle').length, a = n(); s.startEvent('licin'); jalan(s, CFG.eventWarn + 1); const tengah = n(); s.time = 0; jalan(s, 0.1); cek('hujan membatalkan acara & membersihkan genangan', tengah > a && !s.event && n() === a); }
{ const s = baru(); s.bags.push({ id: 900, x: 4, y: 0, t: 0, fuse: 2.5, owner: 1, range: 2, kind: 'jumbo' }); cek('bot melihat lebar Jumbo', dangerMap(s, 0, 0).has('5,1') || dangerMap(s, 0, 0).has('3,1')); }
{ const s = baru(17); const g = s.geysers[0]; g.t = 1; cek('bot melihat geyser', dangerMap(s, 0, 0).has(g.x + ',' + g.y)); s.players[0].x = g.x; s.players[0].y = g.y; jalan(s, 1.2); cek('penyebab basah = geyser', s.players[0].deathCause === 'geyser'); }
{ const s = baru(); s.bags.push({ id: 1, x: 0, y: 0, t: 0, fuse: 2.5, owner: 0, range: 2, kind: 'normal' }, { id: 2, x: 2, y: 0, t: 0, fuse: 9, owner: 1, range: 2, kind: 'normal' }); const e = jalan(s, 2.8); cek('ledakan berantai, tepat sekali per kantong', e.filter(x => x.type === 'pop').length === 2 && !s.bags.length); }
{ const s = baru(); const p = s.players[0]; p.shield = true; s.splashCell(Math.round(p.x), Math.round(p.y), 1, 0, 0); jalan(s, 0.1); cek('jas hujan menahan satu cipratan', p.alive && !p.shield); }
console.log(gagal ? gagal + ' GAGAL' : 'SEMUA LULUS'); process.exit(gagal ? 1 : 0);
