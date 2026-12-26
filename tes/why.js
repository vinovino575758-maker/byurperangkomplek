const { Sim, CFG } = require('../sumber/sim.js');
for (const level of [16, 3, 11, 6]) {
  let shown = 0;
  for (let n = 0; n < 8 && shown < 3; n++) {
    const s = new Sim({ level, seed: 31 + n * 53, star: 1, players: [0,1,2,3].map(k => ({ kid: k, human: false, level: 2 })) });
    const last = [], d = [];
    for (let t = 0; t < 6000 && !s.over && shown < 3; t++) {
      s.tick(CFG.tick); s.events.length = 0;
      s.players.forEach((p, i) => {
        if (!p.alive) return; const k = p.x.toFixed(2) + ',' + p.y.toFixed(2);
        d[i] = k === last[i] ? (d[i]||0) + 1 : 0; last[i] = k;
        if (d[i] === 150 && shown < 3) { shown++;
          const x = Math.round(p.x), y = Math.round(p.y);
          const nb = [[1,0],[-1,0],[0,1],[0,-1]].map(([a,b]) => s.inside(x+a,y+b) ? s.grid[y+b][x+a].t + (s.bagAt(x+a,y+b)?'+bag':'') : '-');
          console.log(level, 'pos', k, 't', s.t.toFixed(0), 'path', JSON.stringify(p.ai.path.slice(0,3)), 'in', p.input, 'esc', p.ai.escaping, 'tet', nb.join(','), 'conv', s.conveyors.some(c=>c.x===x&&c.y===y), 'bags', s.bags.length, 'mine', s.bags.filter(b=>b.owner===i).length+'/'+p.maxBags, 'flood', s.flooded.size, 'slide', !!p.slide, 'frozen', p.frozen);
        }
      });
    }
  }
}
