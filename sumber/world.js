/* ==================== DUNIA 3D: tekstur, material, komplek, karakter ==================== */
const rnd = rng(20261225);
const R = (a, b) => a + rnd() * (b - a);
const pick = a => a[Math.floor(rnd() * a.length)];

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function speckle(g, w, h, n, colors, r0, r1) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = pick(colors);
    g.beginPath(); g.arc(rnd() * w, rnd() * h, R(r0, r1), 0, 7); g.fill();
  }
}
function crack(g, x, y, len, color) {
  g.strokeStyle = color; g.lineWidth = R(1, 2.5); g.beginPath(); g.moveTo(x, y);
  let a = R(0, 7);
  for (let i = 0; i < len; i++) { a += R(-0.7, 0.7); x += Math.cos(a) * 9; y += Math.sin(a) * 9; g.lineTo(x, y); }
  g.stroke();
}

const TEX = {};
const WORLD_ENV = { map: null };
function makeTextures() {
  TEX.card = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#b98a52'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) { g.fillStyle = 'rgba(90,55,20,.09)'; g.fillRect(0, y, w, 2); }
    speckle(g, w, h, 500, ['rgba(70,40,10,.18)', 'rgba(255,230,190,.15)'], 0.5, 2);
    g.strokeStyle = 'rgba(70,40,10,.55)'; g.lineWidth = 9; g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = 'rgba(176,40,28,.82)'; g.save(); g.translate(128, 158); g.rotate(-0.05);
    g.font = '52px "Lilita One", sans-serif'; g.textAlign = 'center'; g.fillText('MIE ENAK', 0, 0);
    g.font = '24px "Lilita One", sans-serif'; g.fillText('isi 40 bungkus', 0, 34); g.restore();
    g.fillStyle = 'rgba(232,205,150,.85)'; g.fillRect(104, 0, 48, 80);
  });
  TEX.cardTop = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#c49660'; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 500, ['rgba(70,40,10,.18)', 'rgba(255,230,190,.15)'], 0.5, 2);
    g.strokeStyle = 'rgba(70,40,10,.6)'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
    g.beginPath(); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke();
    g.fillStyle = 'rgba(232,205,150,.9)'; g.fillRect(98, 0, 60, 256);
  });
  TEX.wall = base => canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 900, ['rgba(255,255,255,.08)', 'rgba(0,0,0,.07)'], 0.5, 3);
    speckle(g, w, h, 14, ['#b9b0a3', 'rgba(150,130,110,.7)'], 3, 13);
    for (let i = 0; i < 260; i++) { g.fillStyle = 'rgba(64,96,44,' + R(0.1, 0.5) + ')'; g.beginPath(); g.arc(rnd() * w, h - Math.pow(rnd(), 2) * 46, R(2, 8), 0, 7); g.fill(); }
    crack(g, R(20, 200), R(20, 100), 12, 'rgba(60,45,35,.45)');
  });
  TEX.roof = canvasTex(256, 256, (g, w, h) => {
    for (let y = 0; y < h; y += 32) for (let x = -16; x < w; x += 32) {
      g.fillStyle = pick(['#b23d22', '#a2341f', '#c24a27', '#93321f', '#b8452a']);
      const ox = (y / 32) % 2 * 16;
      g.beginPath(); g.moveTo(x + ox, y); g.lineTo(x + ox + 31, y); g.lineTo(x + ox + 31, y + 22); g.quadraticCurveTo(x + ox + 16, y + 36, x + ox, y + 22); g.fill();
    }
  }, [2, 2]);
  TEX.wood = canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#8a5a33'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(' + (rnd() < 0.5 ? '40,20,5' : '230,190,140') + ',.16)'; g.fillRect(0, rnd() * h, w, R(1, 3)); }
  });
  TEX.jersey = canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#c7321f'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff4dc'; g.font = '74px "Lilita One", sans-serif'; g.textAlign = 'center';
    g.fillText('7', 64, 92); g.fillText('7', 192, 92); g.fillRect(0, 0, w, 8);
  });
}

/* lantai arena satu bidang: murah, detail, tiap petak tetap terbaca */
function groundTexture(levelId, map) {
  const W = map[0].length, H = map.length, P = 128;
  return canvasTex(W * P, H * P, (g, w, h) => {
    const base = ['#a98f6d', '#8f8a80', '#8d9192', '#6d5443', '#9d8968', '#b8a06e', '#a97446'][levelId] || '#9d8968';
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = x * P, py = y * P, alt = (x + y) % 2;
      if (levelId === 1) {
        /* paving blok */
        for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) {
          const bx = px + i * 64 + (j % 2) * 32, by = py + j * 32;
          g.save(); g.beginPath(); g.rect(px, py, P, P); g.clip();
          g.fillStyle = pick(alt ? ['#a9998a', '#a49283', '#b0a08f'] : ['#968779', '#9b8a7a', '#8f8175']);
          g.fillRect(bx + 2, by + 2, 60, 28);
          g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(bx + 3, by + 3, 58, 3);
          g.restore();
        }
      } else if (levelId === 0) {
        g.fillStyle = alt ? '#c2a883' : '#b49873'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
      } else if (levelId === 2) {
        g.fillStyle = alt ? '#a4a8a4' : '#979c99'; g.fillRect(px + 1, py + 1, P - 2, P - 2);
      } else if (levelId === 4 || levelId === 7 || levelId === 8) {
        if (map[y][x] === 'Z') {
          g.fillStyle = alt ? '#4e9f5d' : '#438d50'; g.fillRect(px, py, P, P);
          g.strokeStyle = 'rgba(255,244,220,.82)'; g.lineWidth = 6; g.setLineDash([16, 12]);
          g.strokeRect(px + 6, py + 6, P - 12, P - 12); g.setLineDash([]);
        } else {
          g.fillStyle = alt ? '#b89f7c' : '#aa916f'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
        }
      } else if (levelId === 5) {
        g.fillStyle = alt ? '#c9b27c' : '#b89e68'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
        g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(px + 4, py + 4, P - 8, 6);
      } else if (levelId === 11) {
        g.fillStyle = alt ? '#6fa052' : '#619046'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
      } else if (levelId === 12) {
        g.fillStyle = alt ? '#d6ccb8' : '#c7bda8'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
        g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3; g.strokeRect(px + 6, py + 6, P - 12, P - 12);
      } else if (levelId === 15) {
        /* Stadion Mini: rumput hijau bergaris */
        g.fillStyle = (x % 2 === 0) ? (alt ? '#46a84c' : '#3e9944') : (alt ? '#52b858' : '#4aa850');
        g.fillRect(px, py, P, P);
        g.strokeStyle = 'rgba(255,255,255,.16)'; g.lineWidth = 2; g.strokeRect(px + 2, py + 2, P - 4, P - 4);
      } else if (levelId === 16) {
        /* Teras Rooftop: beton modern hangat */
        g.fillStyle = alt ? '#8c929c' : '#7f858f'; g.fillRect(px + 1, py + 1, P - 2, P - 2);
        g.strokeStyle = 'rgba(255,220,160,.16)'; g.lineWidth = 3; g.strokeRect(px + 4, py + 4, P - 8, P - 8);
      } else if (levelId === 17) {
        /* Pesta Kolam: keramik mozaik biru-putih tropis */
        g.fillStyle = alt ? '#6cc4dc' : '#52b2cf'; g.fillRect(px + 1, py + 1, P - 2, P - 2);
        g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.strokeRect(px + 4, py + 4, P - 8, P - 8);
      } else if (levelId === 9 || levelId === 10 || levelId === 13 || levelId === 14) {
        g.fillStyle = alt ? '#c9bfa9' : '#bcb29c'; g.fillRect(px + 2, py + 2, P - 4, P - 4);
        g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 2; g.strokeRect(px + 4, py + 4, P - 8, P - 8);
      } else if (levelId === 6) {
        g.fillStyle = alt ? '#b67f4d' : '#a46f40'; g.fillRect(px, py, P, P);
        for (let j = 0; j < 4; j++) {
          g.fillStyle = 'rgba(60,30,10,.18)'; g.fillRect(px, py + j * 32, P, 3);
          g.fillStyle = 'rgba(255,220,175,.1)'; g.fillRect(px, py + j * 32 + 4, P, 3);
        }
      } else {
        g.fillStyle = alt ? '#7a604b' : '#6c5341'; g.fillRect(px, py, P, P);
        speckle(g, 0, 0, 0, [''], 0, 0);
        for (let i = 0; i < 30; i++) { g.fillStyle = pick(['rgba(50,30,20,.35)', 'rgba(180,150,120,.2)']); g.beginPath(); g.arc(px + rnd() * P, py + rnd() * P, R(2, 9), 0, 7); g.fill(); }
      }
      if (map[y][x] === '~') {
        const gr = g.createRadialGradient(px + 64, py + 64, 6, px + 64, py + 64, 62);
        gr.addColorStop(0, '#3d4f66'); gr.addColorStop(0.75, '#4a5566'); gr.addColorStop(1, 'rgba(70,60,60,0)');
        g.fillStyle = gr; g.beginPath(); g.ellipse(px + 64, py + 64, 62, 52, R(0, 3), 0, 7); g.fill();
        g.strokeStyle = 'rgba(255,230,200,.55)'; g.lineWidth = 3; g.beginPath(); g.ellipse(px + 54, py + 54, 26, 15, -0.4, 3.4, 5.4); g.stroke();
      }
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = x * P, py = y * P;
      g.fillStyle = 'rgba(255,248,225,.16)'; g.fillRect(px + 3, py + 3, P - 6, 4); g.fillRect(px + 3, py + 7, 4, P - 10);
      g.fillStyle = 'rgba(30,20,10,.20)'; g.fillRect(px + 3, py + P - 7, P - 6, 4); g.fillRect(px + P - 7, py + 3, 4, P - 10);
      if (rnd() < 0.22) {
        const cx = px + R(24, P - 24), cy = py + R(24, P - 24), rr = R(14, 34);
        const s = g.createRadialGradient(cx, cy, 2, cx, cy, rr);
        s.addColorStop(0, 'rgba(50,35,20,.14)'); s.addColorStop(1, 'rgba(50,35,20,0)');
        g.fillStyle = s; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      }
      if (rnd() < 0.09 && levelId !== 15 && levelId !== 17) crack(g, px + R(20, 90), py + R(20, 90), 9, 'rgba(50,38,28,.34)');
      if (map[y][x] === '#') {
        const s = g.createRadialGradient(px + 64, py + 70, 40, px + 64, py + 70, 104);
        s.addColorStop(0, 'rgba(20,14,8,.40)'); s.addColorStop(1, 'rgba(20,14,8,0)');
        g.fillStyle = s; g.fillRect(px - 44, py - 36, P + 88, P + 88);
      }
    }
    speckle(g, w, h, W * H * 40, ['rgba(0,0,0,.12)', 'rgba(255,255,255,.1)'], 0.7, 2.5);
    for (let i = 0; i < W * H / 7; i++) crack(g, rnd() * w, rnd() * h, 9, 'rgba(45,35,30,.35)');
    if (![3, 6, 16, 17].includes(levelId)) for (let i = 0; i < W * H / 2; i++) {
      g.fillStyle = 'rgba(70,' + Math.floor(R(100, 140)) + ',50,' + R(0.15, 0.45) + ')';
      const x = Math.round(rnd() * W) * P, y = rnd() * h;
      for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(x + R(-9, 9), y + R(-18, 18), R(2, 5), 0, 7); g.fill(); }
    }
    if (levelId === 2) {
      g.strokeStyle = 'rgba(245,236,214,.6)'; g.lineWidth = 12;
      g.strokeRect(P * 1.5, P * 1.5, w - P * 3, h - P * 3);
      g.beginPath(); g.moveTo(w / 2, P * 1.5); g.lineTo(w / 2, h - P * 1.5); g.stroke();
      speckle(g, w, h, 700, ['#979c99'], 2, 8);
    }
  });
}

/* ---------- pembantu mesh ---------- */
const matCache = new Map();
THREE.MeshStandardMaterial.prototype.onBeforeCompile = S=>{S.vertexShader='varying vec3 vW;\n'+S.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
S.fragmentShader=`varying vec3 vW;
float bh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1,0)),f.x),mix(bh(i+vec2(0,1)),bh(i+1.),f.x),f.y);}
`+S.fragmentShader.replace('#include <lights_physical_fragment>',`
float up=dot(inverseTransformDirection(normal,viewMatrix),vec3(0,1,0));
vec2 q=vW.xz+vW.y*.7;
diffuseColor.rgb*=.86+.18*bn(q*2.3)+.1*bn(q*11.);
diffuseColor.rgb*=mix(mix(.66,1.,smoothstep(0.,.65,vW.y)),1.,step(.7,up));
float wet=smoothstep(.56,.68,bn(vW.xz*.8+7.))*step(.9,up)*(1.-step(.12,vW.y));
diffuseColor.rgb*=1.-.28*wet;
roughnessFactor=mix(roughnessFactor,.06,wet);
#include <lights_physical_fragment>`);};
function mat(color, opt) {
  const key = color + JSON.stringify(opt || {});
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.82, metalness: 0 }, opt)));
  return matCache.get(key);
}
function mesh(geo, material, parent, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, typeof material === 'number' ? mat(material) : material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const geoCache = new Map();
function cached(key, make) { if (!geoCache.has(key)) geoCache.set(key, make()); return geoCache.get(key); }
const box = (w, h, d, r = 0) => cached(['b', w, h, d, r].join(), () => r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d));
const ball = (r, s = 20) => cached(['s', r, s].join(), () => new THREE.SphereGeometry(r, s, Math.round(s * 0.75)));
const cyl = (a, b, h, s = 16) => cached(['c', a, b, h, s].join(), () => new THREE.CylinderGeometry(a, b, h, s));
const cone = (r, h, s = 12) => cached(['k', r, h, s].join(), () => new THREE.ConeGeometry(r, h, s));
const torus = (r, t, a = Math.PI * 2) => cached(['t', r, t, a].join(), () => new THREE.TorusGeometry(r, t, 10, 28, a));
const capsule = (r, l) => cached(['p', r, l].join(), () => new THREE.CapsuleGeometry(r, l, 6, 12));

/* gabungkan benda diam per material supaya draw call rendah */
function bake(group) {
  group.updateMatrixWorld(true);
  const by = new Map();
  const keep = [];
  group.traverse(o => {
    if (!o.isMesh) return;
    if (Array.isArray(o.material) || o.userData.live) { keep.push(o); return; }
    const k = o.material.uuid + (o.castShadow ? 'c' : '');
    if (!by.has(k)) by.set(k, { m: o.material, cast: o.castShadow, g: [] });
    let g = o.geometry.clone();
    if (g.index) g = g.toNonIndexed();
    g.applyMatrix4(o.matrixWorld);
    by.get(k).g.push(g);
  });
  const out = new THREE.Group();
  for (const { m, cast, g } of by.values()) {
    const merged = mergeGeometries(g, false);
    if (!merged) continue;
    const me = new THREE.Mesh(merged, m);
    me.castShadow = cast; me.receiveShadow = true;
    out.add(me);
  }
  for (const o of keep) out.attach(o);
  return out;
}

function signTex(text, bg, fg, w = 512, h = 128) {
  return canvasTex(w, h, g => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 200, ['rgba(0,0,0,.08)', 'rgba(255,255,255,.12)'], 1, 4);
    g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
    let s = h * 0.62;
    do { g.font = s + 'px "Lilita One", sans-serif'; s -= 2; } while (g.measureText(text).width > w * 0.9);
    g.fillText(text, w / 2, h / 2 + 4);
  });
}
function sign(text, bg, fg, w, h, parent, x, y, z) {
  const m = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: signTex(text, bg, fg, 512, Math.round(512 * h / w)), roughness: 0.9 }), parent, x, y, z);
  m.userData.live = true;
  return m;
}

/* ---------- benda komplek ---------- */
function house(parent, x, z, ry, color, w = 2.8, floors = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  const wm = new THREE.MeshStandardMaterial({ map: TEX.wall(color), roughness: 0.95 });
  const h = 1.45 * floors;
  mesh(box(w, h, 1.7, 0.04), wm, g, 0, h / 2, 0);
  const rm = new THREE.MeshStandardMaterial({ map: TEX.roof, roughness: 0.7 });
  for (const s of [1, -1]) {
    const r = mesh(box(w + 0.4, 0.12, 1.25), rm, g, 0, h + 0.33, s * 0.5);
    r.rotation.x = s * 0.62;
  }
  mesh(box(w + 0.4, 0.12, 0.16, 0.05), 0x8f2f1c, g, 0, h + 0.68, 0);
  const gable = new THREE.Shape();
  gable.moveTo(-0.85, 0); gable.lineTo(0.85, 0); gable.lineTo(0, 0.62);
  for (const s of [-1, 1]) { const t = mesh(new THREE.ShapeGeometry(gable), mat(0xe8dcc4, { side: THREE.DoubleSide }), g, s * w / 2, h, 0); t.rotation.y = Math.PI / 2; }
  mesh(box(0.55, 0.92, 0.06, 0.02), new THREE.MeshStandardMaterial({ map: TEX.wood }), g, -w * 0.2, 0.46, 0.86);
  mesh(ball(0.035, 8), 0xffd36a, g, -w * 0.2 + 0.17, 0.47, 0.91);
  for (let f = 0; f < floors; f++) {
    const wx = w * 0.22, wy = 0.82 + f * 1.35;
    mesh(box(0.86, 0.62, 0.05, 0.02), 0x3d2b20, g, wx, wy, 0.85);
    mesh(box(0.72, 0.5, 0.05), mat(0x8fb4c4, { emissive: 0xffc46a, emissiveIntensity: 0.28, roughness: 0.25 }), g, wx, wy, 0.87);
    mesh(box(0.04, 0.52, 0.04), 0x3d2b20, g, wx, wy, 0.9);
  }
  return g;
}

function potPlant(parent, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.set(R(-0.05, 0.05), R(0, 6), R(-0.05, 0.05)); parent.add(g);
  mesh(cyl(0.19, 0.14, 0.28), pick([0xc9603a, 0xb65030, 0xd8c9ae]), g, 0, 0.14, 0);
  mesh(cyl(0.21, 0.21, 0.05), 0x9a4128, g, 0, 0.29, 0);
  for (let i = 0; i < 6; i++) mesh(ball(R(0.08, 0.15), 8), pick([0x2e8b50, 0x3f9d4c, 0x256b45]), g, R(-0.11, 0.11), R(0.36, 0.56), R(-0.11, 0.11));
  if (rnd() < 0.5) for (let i = 0; i < 4; i++) mesh(ball(0.045, 6), pick([0xff6f91, 0xfff4dc, 0xffc933]), g, R(-0.14, 0.14), R(0.5, 0.66), R(-0.14, 0.14));
}

function tree(parent, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
  mesh(cyl(0.11, 0.18, 1.3, 8), 0x6b4a2e, g, 0, 0.65, 0);
  for (let i = 0; i < 11; i++) mesh(cached('ico' + (i % 3), () => new THREE.IcosahedronGeometry(0.42 + (i % 3) * 0.1, 1)), mat(pick([0x3d7d3f, 0x4d9446, 0x2f6b3a]), { flatShading: true }), g, R(-0.6, 0.6), R(1.3, 2.2), R(-0.5, 0.5));
}

function wire(parent, a, b, sag, color = 0x1c1f26, r = 0.012) {
  const mid = a.clone().add(b).multiplyScalar(0.5); mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  const m = mesh(new THREE.TubeGeometry(curve, 24, r, 4), color, parent);
  m.castShadow = false;
  return curve;
}

function clothesline(parent, x, z, len, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  for (const s of [-1, 1]) mesh(cyl(0.035, 0.045, 1.4, 8), 0x7c858c, g, s * len / 2, 0.7, 0);
  wire(g, new THREE.Vector3(-len / 2, 1.35, 0), new THREE.Vector3(len / 2, 1.35, 0), 0.1, 0xddd4c0);
  const n = Math.floor(len / 0.55);
  for (let i = 0; i < n; i++) {
    const cx = -len / 2 + (i + 0.6) * len / (n + 0.2);
    const cloth = mesh(box(R(0.3, 0.42), R(0.32, 0.55), 0.025, 0.01), pick([0x6fc3e8, 0xfff4dc, 0xf2a07b, 0x6b3fa0, 0xc7321f, 0x8fcb6b]), g, cx, 1.04, 0);
    cloth.rotation.z = R(-0.08, 0.08);
  }
}

function fence(parent, x0, x1, z, color = 0x8d5f48) {
  for (let x = x0; x <= x1 + 0.01; x += 0.28) {
    mesh(cyl(0.022, 0.022, 0.62, 6), color, parent, x, 0.31, z);
    mesh(cone(0.045, 0.09, 6), 0xb5793a, parent, x, 0.66, z);
  }
  for (const y of [0.16, 0.5]) mesh(box(x1 - x0, 0.04, 0.04), color, parent, (x0 + x1) / 2, y, z);
}

function galonMesh(parent, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); if (parent) parent.add(g);
  const m = mat(0x3da4e8, { transparent: true, opacity: 0.78, roughness: 0.12 });
  mesh(cyl(0.2, 0.2, 0.42), m, g, 0, 0.21, 0);
  mesh(ball(0.2), m, g, 0, 0.42, 0).scale.y = 0.55;
  mesh(cyl(0.07, 0.07, 0.1), 0x1466be, g, 0, 0.55, 0);
  for (const yy of [0.12, 0.3]) mesh(torus(0.202, 0.012), m, g, 0, yy, 0).rotation.x = Math.PI / 2;
  return g;
}

function posRonda(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  const wood = new THREE.MeshStandardMaterial({ map: TEX.wood });
  mesh(box(2.3, 0.18, 1.4, 0.03), wood, g, 0, 0.34, 0);
  for (const sx of [-1.05, 1.05]) for (const sz of [-0.6, 0.6]) mesh(box(0.13, 1.7, 0.13), wood, g, sx, 0.85, sz);
  const roof = mesh(cone(1.85, 0.72, 4), new THREE.MeshStandardMaterial({ map: TEX.roof }), g, 0, 2.02, 0);
  roof.rotation.y = Math.PI / 4; roof.scale.z = 0.66;
  mesh(box(2.2, 0.5, 0.07), wood, g, 0, 0.7, -0.64);
  sign('POS RONDA RT 03', '#fff4dc', '#14243d', 1.7, 0.3, g, 0, 1.56, 0.68);
  mesh(cyl(0.09, 0.09, 0.62, 10), 0x7a4a24, g, 1.3, 1.05, 0.55);
  mesh(box(0.03, 0.4, 0.03), 0x3a2414, g, 1.3, 1.05, 0.645);
}

function warung(parent, x, z) {
  const g = house(parent, x, z, 0, '#6fc3e8', 2.6);
  sign('WARUNG BU SUM', '#ffc933', '#c7321f', 2.3, 0.4, g, 0, 1.42, 0.97);
  for (let i = 0; i < 9; i++) {
    const aw = mesh(box(0.29, 0.05, 0.6), i % 2 ? 0xfff4dc : 0xc7321f, g, -1.16 + i * 0.29, 1.12, 1.12);
    aw.rotation.x = 0.35;
  }
  for (let i = 0; i < 26; i++) mesh(box(0.1, 0.15, 0.03, 0.01), pick([0xc7321f, 0xffc933, 0x1466be, 0x8fcb6b, 0xf2691e]), g, 0.15 + (i % 9) * 0.11, 0.98 - Math.floor(i / 9) * 0.17, 0.96).rotation.z = R(-0.15, 0.15);
  mesh(box(1.1, 0.52, 0.36, 0.03), new THREE.MeshStandardMaterial({ map: TEX.wood }), g, 0.6, 0.26, 1.12);
}

function _buildPeakGeo(rad, height, segR, segH, seed, themeHex, misty) {
  const geo = new THREE.ConeGeometry(rad, height, segR, segH, false);
  geo.translate(0, height * 0.5, 0);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const baseCol = new THREE.Color(themeHex);
  const colFoot = baseCol.clone().lerp(new THREE.Color(0x36643d), 0.58);
  const colMid = baseCol.clone().lerp(new THREE.Color(0x4b7b5d), 0.42);
  const colRock = new THREE.Color(0x6b7178).lerp(baseCol, 0.22);
  const colPeak = new THREE.Color(misty ? 0xc2d5e0 : 0xdde7eb).lerp(new THREE.Color(0xffe0b5), 0.14);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    let vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
    const t = Math.max(0, Math.min(1, vy / height));
    const ang = Math.atan2(vz, vx);
    // Multi-octave organic ridge displacement
    const r1 = Math.sin(ang * 3 + seed) * 0.22;
    const r2 = Math.sin(ang * 6 - seed * 1.7) * 0.11;
    const r3 = Math.cos(ang * 11 + t * 4.5 + seed * 0.9) * 0.055;
    const flute = Math.abs(Math.sin(ang * 4.5 + seed * 2.1)) * 0.12;
    const spread = (1 - t * 0.65);
    const scaleR = 1 + (r1 + r2 + r3 - flute) * spread;
    vx *= scaleR * 1.18;
    vz *= scaleR * 0.86;
    // Slight volcanic shoulder / concave lower slopes
    const slopeCurve = Math.pow(t, 1.18);
    const hNoise = (Math.sin(vx * 0.35 + seed) * Math.cos(vz * 0.35 - seed) * 0.065) * (1 - Math.abs(t - 0.5) * 1.6);
    vy = (slopeCurve + hNoise) * height;
    // Natural flat-ish ridge crest instead of needle point
    if (t > 0.88) vy = height * (0.88 + (t - 0.88) * 0.58) + Math.sin(ang * 2 + seed) * 0.16;
    pos.setXYZ(i, vx, vy, vz);

    // Vertex color by elevation & ridge orientation
    const rockFactor = Math.max(0, Math.min(1, (t - 0.42) * 1.7 + flute * 1.8));
    if (t < 0.38) {
      tmp.copy(colFoot).lerp(colMid, t / 0.38);
    } else if (t < 0.78) {
      tmp.copy(colMid).lerp(colRock, rockFactor * 0.72);
    } else {
      tmp.copy(colRock).lerp(colPeak, (t - 0.78) / 0.22);
    }
    // Subtle sun-facing warm highlight vs cool shadow side
    const sunSide = Math.max(0, Math.min(1, (-vx / (rad + 0.01)) * 0.35 + 0.5));
    tmp.multiplyScalar(0.84 + sunSide * 0.24);
    if (misty) tmp.lerp(new THREE.Color(0xb8ccd8), 0.34);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function mountain(parent, x, z, r, h, color) {
  const g = new THREE.Group(); g.position.set(x, -0.75, z); parent.add(g);
  const seed = (x * 0.73 + z * 0.41);
  const mtnMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.94, metalness: 0.02, flatShading: true, fog: true
  });
  // Main sculpted volcanic peak
  const main = new THREE.Mesh(_buildPeakGeo(r * 1.05, h * 1.06, 26, 12, seed, color, false), mtnMat);
  main.castShadow = main.receiveShadow = false;
  g.add(main);
  // Secondary shoulder ridge
  const side = new THREE.Mesh(_buildPeakGeo(r * 0.82, h * 0.78, 22, 10, seed + 2.4, color, true), mtnMat);
  side.position.set(r * 0.62, -0.15, -r * 0.18);
  side.rotation.y = 0.7;
  side.castShadow = side.receiveShadow = false;
  g.add(side);
  // Opposite foothill ridge for wider natural silhouette
  const left = new THREE.Mesh(_buildPeakGeo(r * 0.68, h * 0.58, 18, 8, seed - 1.9, color, true), mtnMat);
  left.position.set(-r * 0.68, -0.25, -r * 0.08);
  left.rotation.y = -0.5;
  left.castShadow = left.receiveShadow = false;
  g.add(left);
  // Silhouette foothill trees along base
  const treeMat = mat(new THREE.Color(color).lerp(new THREE.Color(0x285432), 0.7), { roughness: 0.92, fog: true });
  for (let i = -3; i <= 3; i++) {
    const tx = i * (r * 0.28) + Math.sin(seed + i * 3) * 0.6;
    const tz = r * 0.48 + Math.cos(seed + i * 2) * 0.9;
    const th = 0.85 + Math.abs(Math.sin(seed + i * 1.7)) * 0.95;
    const tr = mesh(cone(th * 0.45, th * 1.35, 6), treeMat, g, tx, th * 0.5, tz);
    tr.castShadow = tr.receiveShadow = false;
  }
  // Soft valley mist band at base for atmospheric depth
  const mist = new THREE.Mesh(
    new THREE.PlaneGeometry(r * 2.8, h * 0.36),
    new THREE.MeshBasicMaterial({ color: 0xf4ead8, transparent: true, opacity: 0.14, depthWrite: false, fog: true })
  );
  mist.position.set(0, h * 0.12, r * 0.32);
  g.add(mist);
}

function stringLights(parent, a, b, bulbs) {
  const curve = wire(parent, a, b, 0.5);
  for (let i = 1; i < 14; i++) {
    const p = curve.getPoint(i / 14);
    const c = pick([0xffc96a, 0xffc96a, 0xff5fa8, 0x6dff9a, 0xffd98a]);
    const m = mesh(ball(0.065, 8), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 2.4 }), parent, p.x, p.y - 0.09, p.z);
    m.userData.live = true; m.castShadow = false; bulbs.push(m);
  }
}

/* ---------- penghalang di grid ---------- */
function obstacle(levelId, x, y, W, H) {
  const g = new THREE.Group();
  if (levelId === 1 || levelId === 0 || levelId === 4 || levelId === 7 || levelId === 8 || levelId === 9 || levelId === 10 || levelId === 11 || levelId === 12 || levelId === 13 || levelId === 14) {
    const v = (x * 7 + y * 3) % 6;
    if (v === 0) {
      /* tiang listrik pendek dengan stiker sobek */
      mesh(box(0.6, 0.3, 0.6, 0.06), 0x9a948a, g, 0, 0.15, 0);
      mesh(cyl(0.16, 0.2, 0.95, 10), 0x8b8e90, g, 0, 0.75, 0);
      mesh(box(0.22, 0.2, 0.02), 0xe8dcb8, g, 0.02, 0.72, 0.18).rotation.z = 0.12;
      mesh(box(0.42, 0.07, 0.07), 0x54585c, g, 0, 1.15, 0);
    } else if (v < 4) {
      /* pot drum bekas */
      const c = pick([0x2f7a57, 0x2d6c9e, 0xb8532f, 0x2e9e5b]);
      mesh(cyl(0.36, 0.33, 0.55, 18), c, g, 0, 0.275, 0);
      for (const yy of [0.14, 0.4]) mesh(torus(0.355, 0.022), 0x6e3b27, g, 0, yy, 0).rotation.x = Math.PI / 2;
      mesh(cyl(0.31, 0.31, 0.03), 0x4a3324, g, 0, 0.555, 0);
      for (let i = 0; i < 7; i++) {
        const leaf = mesh(ball(0.13, 8), pick([0x2e8b50, 0x4aa04a, 0x256b45]), g, R(-0.18, 0.18), R(0.6, 0.78), R(-0.18, 0.18));
        leaf.scale.y = R(0.7, 1.3);
      }
    } else {
      /* pondasi pagar */
      mesh(box(0.8, 0.5, 0.8, 0.07), new THREE.MeshStandardMaterial({ map: TEX.wall('#c9bda6'), roughness: 1 }), g, 0, 0.25, 0);
      mesh(box(0.88, 0.09, 0.88, 0.03), 0x8f857a, g, 0, 0.54, 0);
    }
  } else if (levelId === 5) {
    /* tiang bambu & batu sawah */
    mesh(box(0.84, 0.24, 0.84, 0.08), 0xa89f8d, g, 0, 0.12, 0);
    [[-0.13, 0.06, 0.74], [0.14, 0.08, 0.62], [0.01, -0.13, 0.86]].forEach(([bx, bz, bh], k) => {
      mesh(cyl(0.105, 0.115, bh, 12), mat([0x8fae3c, 0x7da138, 0x9cba48][k], { roughness: 0.4 }), g, bx, 0.24 + bh / 2, bz);
      for (const f of [0.35, 0.72]) mesh(torus(0.11, 0.016), 0x5c7a2a, g, bx, 0.24 + bh * f, bz).rotation.x = Math.PI / 2;
      mesh(cyl(0.078, 0.078, 0.02, 12), 0xd9c98a, g, bx, 0.25 + bh, bz);
      mesh(cyl(0.05, 0.05, 0.022, 10), 0x6e5a30, g, bx, 0.252 + bh, bz);
    });
    mesh(torus(0.245, 0.028), 0x8a6a3c, g, 0, 0.52, 0).rotation.x = Math.PI / 2;
    for (let k = 0; k < 3; k++) {
      const d = mesh(ball(0.1, 8), pick([0x4e9640, 0x62ab44]), g, R(-0.28, 0.28), 0.27, R(-0.28, 0.28));
      d.scale.set(1.3, 0.25, 0.6); d.rotation.y = R(0, 6);
    }
    mesh(torus(0.2, 0.025), 0x456b26, g, 0, 0.54, 0).rotation.x = Math.PI / 2;
    mesh(ball(0.24, 10), mat(0x5bb84c, { flatShading: true }), g, 0, 0.94, 0).scale.y = 0.72;
  } else if (levelId === 6) {
    /* bollard dermaga merah-putih */
    mesh(box(0.82, 0.18, 0.82, 0.07), 0x7c502c, g, 0, 0.09, 0);
    mesh(cyl(0.2, 0.24, 0.62, 12), 0xe63946, g, 0, 0.46, 0);
    mesh(cyl(0.21, 0.21, 0.14, 12), 0xfff8eb, g, 0, 0.56, 0);
    mesh(ball(0.2, 12), 0xe63946, g, 0, 0.77, 0).scale.y = 0.45;
  } else if (levelId === 2) {
    if (x === Math.floor(W / 2) && y === Math.floor(H / 2)) {
      mesh(cyl(0.3, 0.36, 0.16), 0x8c8c88, g, 0, 0.08, 0);
      mesh(cyl(0.07, 0.07, 1.7, 10), 0xd8d2c4, g, 0, 0.9, 0);
      mesh(box(0.06, 0.45, 0.9), mat(0xfff4dc, { transparent: true, opacity: 0.6 }), g, 0, 1.45, 0);
    } else {
      mesh(box(0.86, 0.2, 0.62, 0.05), 0xaaa79e, g, 0, 0.42, 0);
      for (const s of [-0.28, 0.28]) mesh(box(0.14, 0.34, 0.54, 0.03), 0x86837c, g, s, 0.17, 0);
    }
  } else {
    const cx = Math.floor(W / 2), cy = Math.floor(H / 2);
    if (Math.abs(x - cx) <= 1 && Math.abs(y - cy) <= 2) {
      mesh(box(1.01, 0.22, 1.01), x === cx ? 0x8c3a5a : 0xb04a68, g, 0, 0.11, 0);
    } else {
      mesh(box(0.34, 0.2, 0.34, 0.04), 0x55504a, g, 0, 0.1, 0);
      for (let i = 0; i < 6; i++) mesh(cyl(0.1, 0.1, 0.17, 10), i % 2 ? 0xfff4dc : 0xc7321f, g, 0, 0.28 + i * 0.17, 0);
      mesh(ball(0.13, 10), 0xffc933, g, 0, 1.36, 0);
    }
  }
  return g;
}

function carousel() {
  const g = new THREE.Group();
  const spin = new THREE.Group(); g.add(spin);
  mesh(cyl(0.13, 0.13, 2.1), 0xd8b25a, spin, 0, 1.1, 0);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const h = new THREE.Group(); h.position.set(Math.cos(a) * 1.05, 0.7, Math.sin(a) * 1.05); h.rotation.y = -a; spin.add(h);
    mesh(cyl(0.022, 0.022, 1.2, 6), 0xd8b25a, h, 0, 0.45, 0);
    const c = [0xfff4dc, 0x6fc3e8, 0xffc933][i % 3];
    mesh(capsule(0.13, 0.26), c, h, 0, 0, 0).rotation.x = Math.PI / 2;
    mesh(ball(0.11, 10), c, h, 0, 0.17, 0.23);
    mesh(cone(0.05, 0.14, 6), c, h, 0, 0.31, 0.23);
  }
  for (let i = 0; i < 12; i++) {
    const seg = mesh(new THREE.ConeGeometry(1.45, 0.62, 3, 1, true, i / 12 * Math.PI * 2, Math.PI / 6), mat(i % 2 ? 0xfff4dc : 0xc7321f, { side: THREE.DoubleSide }), spin, 0, 2.35, 0);
    seg.castShadow = false;
  }
  mesh(ball(0.14), 0xffc933, spin, 0, 2.72, 0);
  g.userData.spin = spin;
  return g;
}


/* ---------- rumpun daun melengkung: satu geometri dipakai bersama ---------- */
let tuftCache = null;
function tuftGeo() {
  if (tuftCache) return tuftCache;
  const pos = [];
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + (i % 2) * 0.4, out = 0.35 + (i % 3) * 0.14, h = 0.75 + (i % 4) * 0.08;
    const dx = Math.cos(a), dz = Math.sin(a), sx = -dz * 0.07, sz = dx * 0.07;
    const mx = dx * out * 0.4, mz = dz * out * 0.4, tx = dx * out, tz = dz * out, my = h * 0.72;
    pos.push(-sx, 0, -sz, sx, 0, sz, mx + sx * 0.7, my, mz + sz * 0.7,
      -sx, 0, -sz, mx + sx * 0.7, my, mz + sz * 0.7, mx - sx * 0.7, my, mz - sz * 0.7,
      mx - sx * 0.7, my, mz - sz * 0.7, mx + sx * 0.7, my, mz + sz * 0.7, tx, h, tz);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const n = []; for (let i = 0; i < pos.length / 3; i++) n.push(0, 1, 0);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
  g.userData.shared = true;
  return (tuftCache = g);
}

/* ---------- properti desa realistis: sawah, bambu, gerobak, ayam ---------- */
function sawahField(parent, root, x, z, w, d, live) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  /* air sawah & pematang tanah */
  const water = mesh(box(w, 0.05, d), mat(0x5f8572, { roughness: 0.18, metalness: 0.12, transparent: true, opacity: 0.9 }), g, 0, -0.02, 0);
  water.castShadow = false;
  for (const s of [-1, 1]) {
    mesh(box(w + 0.35, 0.16, 0.24, 0.04), 0x735b3f, g, 0, 0.02, s * d / 2);
    mesh(box(0.24, 0.16, d + 0.24, 0.04), 0x735b3f, g, s * w / 2, 0.02, 0);
  }
  const sway = new THREE.Group(); sway.position.set(x, 0, z); root.add(sway);
  const cols = Math.max(4, Math.floor(w / 0.52)), rows = Math.max(3, Math.floor(d / 0.52));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const px = -w / 2 + 0.35 + (c / Math.max(1, cols - 1)) * (w - 0.7) + R(-0.08, 0.08);
    const pz = -d / 2 + 0.35 + (r / Math.max(1, rows - 1)) * (d - 0.7) + R(-0.08, 0.08);
    const stalkCol = pick([0x7ab83c, 0x92c444, 0xa8c94c, 0x67a335]);
    const h = R(0.32, 0.48);
    const clump = mesh(tuftGeo(), mat(stalkCol, { roughness: 0.8, side: THREE.DoubleSide }), sway, px, 0, pz);
    clump.castShadow = false;
    clump.scale.set(h * 0.7, h, h * 0.7);
    clump.rotation.y = R(0, 6);
  }
  if (live) live.push({ o: sway, f: t => { sway.rotation.z = Math.sin(t * 1.4 + x * 0.4) * 0.025; } });
}

function bambooGrove(parent, root, x, z, n = 6, live) {
  const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
  const stalks = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Group();
    const ox = R(-0.65, 0.65), oz = R(-0.55, 0.55);
    s.position.set(ox, 0, oz);
    const h = R(2.6, 4.1);
    const leanX = R(-0.1, 0.1), leanZ = R(-0.1, 0.1);
    s.rotation.set(leanX, R(0, 6), leanZ);
    const col = pick([0x5f8f3e, 0x71a146, 0x4f7a35]);
    const bm = mat(col, { roughness: 0.65 });
    mesh(cyl(0.045, 0.062, h, 7), bm, s, 0, h / 2, 0);
    /* ruas-ruas bambu */
    for (let y = 0.45; y < h - 0.3; y += 0.48) {
      mesh(torus(0.058 - (y / h) * 0.012, 0.012), 0x3b5926, s, 0, y, 0).rotation.x = Math.PI / 2;
    }
    /* rimbun daun bambu di atas */
    for (let k = 0; k < 5; k++) {
      const ly = h * (0.68 + k * 0.08);
      const leaf = mesh(cone(0.28 + R(0, 0.12), 0.72, 6), mat(pick([0x3d7d34, 0x4e9640, 0x62ab44]), { flatShading: true }), s, R(-0.18, 0.18), ly, R(-0.18, 0.18));
      leaf.scale.set(1.2, 0.45, 0.55);
      leaf.rotation.set(R(-0.5, 0.5), R(0, 6), R(-0.4, 0.4));
      leaf.castShadow = false;
    }
    g.add(s);
    stalks.push({ s, leanZ, phase: R(0, 6.28) });
  }
  if (live) live.push({ o: g, f: t => {
    for (const k of stalks) k.s.rotation.z = k.leanZ + Math.sin(t * 1.1 + k.phase) * 0.03;
  } });
}

function gerobak(parent, x, z, ry = 0, label = 'G. TANI', loadType = 'karung') {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g);
  const wood = new THREE.MeshStandardMaterial({ map: TEX.wood, roughness: 0.9 });
  /* bak kayu */
  mesh(box(1.55, 0.12, 0.92, 0.02), wood, g, 0, 0.56, 0);
  for (const s of [-1, 1]) {
    mesh(box(1.55, 0.34, 0.07, 0.015), wood, g, 0, 0.76, s * 0.43);
    /* dua gagang dorong */
    mesh(box(0.85, 0.06, 0.06, 0.02), 0x6b4527, g, -1.08, 0.62, s * 0.34);
    /* roda kayu berjari-jari */
    const wx = 0.08, wz = s * 0.53;
    mesh(torus(0.38, 0.045), 0x4b311d, g, wx, 0.41, wz);
    mesh(cyl(0.06, 0.06, 0.1, 8), 0x3a2414, g, wx, 0.41, wz).rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) {
      const sp = mesh(box(0.035, 0.72, 0.035), 0x6b4527, g, wx, 0.41, wz);
      sp.rotation.z = i * Math.PI / 6;
    }
  }
  mesh(box(0.07, 0.34, 0.92, 0.015), wood, g, 0.74, 0.76, 0);
  mesh(box(0.07, 0.24, 0.92, 0.015), wood, g, -0.74, 0.7, 0);
  /* kaki penyangga depan */
  for (const s of [-0.32, 0.32]) mesh(box(0.06, 0.56, 0.06), 0x5c3c22, g, -0.68, 0.28, s);
  /* atap terpal sederhana */
  for (const s of [-0.7, 0.7]) for (const z2 of [-0.4, 0.4]) mesh(cyl(0.025, 0.028, 0.85, 6), 0x735032, g, s, 1.15, z2);
  mesh(box(1.68, 0.05, 1.05, 0.02), loadType === 'galon' ? 0x1e78c8 : 0xc75224, g, 0, 1.56, 0);
  if (label) sign(label, '#fff4dc', '#5c3218', 0.9, 0.2, g, 0, 0.75, 0.48);
  /* muatan */
  if (loadType === 'galon') {
    galonMesh(g, -0.32, 0.62, 0); galonMesh(g, 0.28, 0.62, 0.1);
  } else {
    for (let i = 0; i < 3; i++) {
      const sack = mesh(capsule(0.18, 0.32), pick([0xd6c096, 0xc9b080, 0xe0cea8]), g, -0.35 + i * 0.35, 0.78, R(-0.08, 0.08));
      sack.rotation.z = Math.PI / 2;
      sack.rotation.y = R(-0.2, 0.2);
    }
    mesh(ball(0.16, 8), 0x8fcb4b, g, 0.2, 1.02, -0.15).scale.set(1.2, 0.8, 0.9);
  }
}

function chicken(root, x, z, phase = 0, kind = 'white', live) {
  const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
  const bodyCol = kind === 'rooster' ? 0x8c3a1f : kind === 'brown' ? 0xb8763e : 0xfff6e5;
  const wingCol = kind === 'rooster' ? 0x3b6e4c : kind === 'brown' ? 0x995d2d : 0xf0e2c6;
  const body = new THREE.Group(); g.add(body);
  /* badan oval */
  const torso = mesh(ball(0.15, 10), bodyCol, body, 0, 0.21, 0); torso.scale.set(1.15, 0.85, 0.82);
  /* sayap */
  for (const s of [-1, 1]) {
    const w = mesh(ball(0.08, 8), wingCol, body, 0.02, 0.21, s * 0.11);
    w.scale.set(1.2, 0.7, 0.35);
  }
  /* ekor */
  const tail = mesh(cone(0.08, 0.18, 6), kind === 'rooster' ? 0x264b3a : wingCol, body, -0.18, 0.29, 0);
  tail.rotation.z = 0.75;
  /* kepala + leher yang bisa mematuk */
  const head = new THREE.Group(); head.position.set(0.13, 0.29, 0); body.add(head);
  mesh(ball(0.085, 10), bodyCol, head, 0, 0.06, 0);
  /* jengger merah */
  mesh(box(0.09, 0.055, 0.025, 0.01), 0xd62828, head, 0.01, 0.145, 0);
  /* paruh kuning */
  const beak = mesh(cone(0.032, 0.08, 5), 0xffb703, head, 0.1, 0.055, 0); beak.rotation.z = -Math.PI / 2;
  /* kaki */
  for (const s of [-0.045, 0.045]) mesh(cyl(0.013, 0.013, 0.12, 5), 0xe09f24, g, 0, 0.06, s);
  const baseX = x, baseZ = z;
  if (live) live.push({ o: g, f: t => {
    const a = t * 0.55 + phase;
    const rad = 0.75;
    const nx = baseX + Math.cos(a) * rad, nz = baseZ + Math.sin(a * 0.8) * (rad * 0.55);
    const vx = -Math.sin(a) * rad * 0.55, vz = Math.cos(a * 0.8) * (rad * 0.55) * 0.8;
    g.position.set(nx, Math.abs(Math.sin(t * 7 + phase)) * 0.022, nz);
    g.rotation.y = Math.atan2(-vz, vx);
    const peck = Math.max(0, Math.sin(t * 1.9 + phase * 2) - 0.65) * 2.8;
    head.rotation.z = -peck * 0.85;
    body.rotation.z = -peck * 0.18;
  } });
}

function terasTeduh(parent, x, z, d) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  const wood = new THREE.MeshStandardMaterial({ map: TEX.wood, roughness: 0.9 });
  /* 4 tiang penyangga kayu di pinggir zona aman */
  for (const sx of [-0.52, 0.52]) for (const sz of [-d / 2 + 0.2, d / 2 - 0.2]) {
    mesh(box(0.11, 1.9, 0.11), wood, g, sx, 0.95, sz);
  }
  /* atap seng / terpal hijau teduh transparan sedikit agar barang tetap terlihat */
  const roofMat = mat(0x2e8b57, { transparent: true, opacity: 0.62, roughness: 0.55 });
  const roof = mesh(box(1.5, 0.08, d + 0.3, 0.02), roofMat, g, 0, 1.92, 0);
  roof.rotation.z = 0.08; roof.castShadow = false;
  sign('TERAS TEDUH', '#fff4dc', '#1f5e3b', 1.45, 0.28, g, 0, 2.08, d / 2 - 0.1);
}

function makeCargo(type) {
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  if (type === 'galon') {
    const gm = galonMesh(body, 0, 0, 0); gm.scale.setScalar(1.25);
  } else if (type === 'tabung') {
    /* Galon Jumbo / Kembar */
    const g1 = galonMesh(body, -0.22, 0, 0); g1.scale.setScalar(1.32);
    const g2 = galonMesh(body, 0.22, 0, 0); g2.scale.setScalar(1.32);
    mesh(box(0.76, 0.09, 0.44, 0.02), 0x1466be, body, 0, 0.045, 0);
  } else if (type === 'kasur') {
    /* Kasur kapuk belang merah putih klasik */
    mesh(box(1.35, 0.26, 0.92, 0.09), 0xfff4dc, body, 0, 0.2, 0);
    for (let i = -2; i <= 2; i++) mesh(box(0.14, 0.275, 0.93), 0xd63b49, body, i * 0.24, 0.2, 0);
    mesh(box(0.32, 0.11, 0.62, 0.05), 0xfff8eb, body, -0.44, 0.38, 0);
  } else if (type === 'lemari') {
    const wood = new THREE.MeshStandardMaterial({ map: TEX.wood, roughness: 0.85 });
    mesh(box(1.05, 0.1, 0.68, 0.03), wood, body, 0, 0.56, 0);
    for (const sx of [-0.42, 0.42]) for (const sz of [-0.25, 0.25]) mesh(box(0.08, 0.54, 0.08), 0x5c3c22, body, sx, 0.27, sz);
    mesh(box(0.9, 0.08, 0.54), 0x734b2a, body, 0, 0.25, 0);
  } else {
    /* Kardus mi */
    const side = new THREE.MeshStandardMaterial({ map: TEX.card, roughness: 0.93 });
    const top = new THREE.MeshStandardMaterial({ map: TEX.cardTop, roughness: 0.93 });
    mesh(box(0.68, 0.56, 0.68), [side, side, top, top, side, side], body, 0, 0.28, 0);
  }
  const info = CARGO_INFO[type];
  /* indikator cincin bawah */
  const ring = mesh(new THREE.RingGeometry(info.r * 0.95, info.r * 1.15, 24), new THREE.MeshBasicMaterial({ color: info.weight >= 2 ? 0xffc933 : 0x6fd0ff, transparent: true, opacity: 0.8 }), g, 0, 0.03, 0);
  ring.rotation.x = -Math.PI / 2; ring.castShadow = false;
  /* ikon x2 melayang untuk barang berat yang butuh berdua */
  let badge = null;
  if (info.weight >= 2) {
    badge = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, map: canvasTex(128, 64, ctx => {
      ctx.fillStyle = '#14243d'; ctx.beginPath(); ctx.roundRect(4, 4, 120, 56, 20); ctx.fill();
      ctx.fillStyle = '#ffc933'; ctx.font = 'bold 34px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('x2', 64, 34);
    }) }));
    badge.scale.set(0.55, 0.28, 1); badge.position.set(0, 1.15, 0); badge.renderOrder = 9; g.add(badge);
  }
  g.userData = { body, ring, badge };
  return g;
}


function cloud3D(parent, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
  const cmTop = mat(0xfffaf0, { roughness: 0.9, emissive: 0xffeccf, emissiveIntensity: 0.42, fog: false });
  const cmBot = mat(0xe6dfd8, { roughness: 0.95, emissive: 0xdccbb8, emissiveIntensity: 0.28, fog: false });
  for (const [px, py, pz, r, top] of [
    [0, 0.06, 0, 0.78, 1], [-0.68, -0.08, 0.06, 0.56, 0], [0.72, -0.06, -0.04, 0.62, 0],
    [0.24, 0.36, 0.06, 0.54, 1], [-0.28, 0.3, -0.05, 0.48, 1], [1.18, -0.16, 0.02, 0.38, 0], [-1.14, -0.16, -0.02, 0.36, 0]
  ]) {
    const p = mesh(ball(r, 12), top ? cmTop : cmBot, g, px, py, pz);
    p.scale.set(1.18, 0.76, 0.85);
    p.castShadow = p.receiveShadow = false;
  }
  return g;
}

function perahu(root, x, z, ry, col, phase, live) {
  const g = new THREE.Group(); g.position.set(x, -0.02, z); g.rotation.y = ry; root.add(g);
  const hull = mesh(capsule(0.42, 1.35), mat(col, { roughness: 0.35 }), g, 0, 0.12, 0);
  hull.rotation.z = Math.PI / 2; hull.scale.set(0.55, 1, 1.15);
  mesh(box(1.1, 0.12, 0.58, 0.03), 0x8a5a33, g, 0, 0.26, 0);
  mesh(box(0.28, 0.12, 0.6, 0.02), 0xfff4dc, g, -0.32, 0.36, 0);
  mesh(cyl(0.03, 0.03, 0.9, 6), 0xfff4dc, g, 0.35, 0.72, 0);
  const flag = mesh(box(0.42, 0.22, 0.02), 0xffc933, g, 0.56, 1.05, 0); flag.castShadow = false;
  if (live) live.push({ o: g, f: t => {
    g.position.y = -0.02 + Math.sin(t * 1.9 + phase) * 0.07;
    g.rotation.x = Math.sin(t * 1.4 + phase) * 0.045;
    g.rotation.z = Math.cos(t * 1.2 + phase) * 0.03;
  } });
}

function saung(parent, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  const bm = mat(0x7ba044, { roughness: 0.58 });
  const nodeMat = mat(0x55732c, { roughness: 0.65 });
  const wood = mat(0x9e7140, { roughness: 0.78 });
  const thatch1 = mat(0xb58344, { roughness: 0.92, flatShading: true });
  const thatch2 = mat(0x8f6231, { roughness: 0.95, flatShading: true });
  // Raised wooden plank platform + corner footings
  mesh(box(2.5, 0.18, 1.72, 0.04), wood, g, 0, 0.38, 0);
  for (let i = -2; i <= 2; i++) mesh(box(0.42, 0.04, 1.68, 0.01), mat(i % 2 ? 0xaa7b46 : 0x8e6336, { roughness: 0.8 }), g, i * 0.48, 0.48, 0);
  // Bamboo stilts with dark nodes
  for (const sx of [-1.08, 1.08]) for (const sz of [-0.68, 0.68]) {
    mesh(cyl(0.055, 0.068, 2.02, 8), bm, g, sx, 0.98, sz);
    for (const ny of [0.22, 0.78, 1.38]) mesh(cyl(0.072, 0.072, 0.04, 8), nodeMat, g, sx, ny, sz);
  }
  // Rear & side bamboo railings
  mesh(box(2.24, 0.06, 0.06, 0.02), bm, g, 0, 0.82, -0.68);
  mesh(box(2.24, 0.06, 0.06, 0.02), bm, g, 0, 0.66, -0.68);
  for (const sx of [-1.08, 1.08]) mesh(box(0.06, 0.06, 1.42, 0.02), bm, g, sx, 0.82, 0);
  // Two-tier layered thatch roof with overhang & ridge cap
  const rLow = mesh(cone(2.22, 0.62, 4), thatch2, g, 0, 2.04, 0);
  rLow.rotation.y = Math.PI / 4; rLow.scale.z = 0.78;
  const rTop = mesh(cone(1.48, 0.56, 4), thatch1, g, 0, 2.42, 0);
  rTop.rotation.y = Math.PI / 4; rTop.scale.z = 0.72;
  mesh(box(0.95, 0.09, 0.14, 0.03), mat(0x5c3d22, { roughness: 0.9 }), g, 0, 2.66, 0);
  // Tiny warm lantern hanging under eave
  const ln = mesh(ball(0.08, 8), mat(0xffd782, { emissive: 0xffb347, emissiveIntensity: 1.5 }), g, 0, 1.72, 0.55);
  ln.castShadow = false;
}

/* ---------- Cutscene 3D Ngisi Air (Teras Keran Komplek: Stylized PBR Realis & Se-Style) ---------- */
function makeSplashTileTex() {
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 256;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#dce6ef';
  ctx.fillRect(0, 0, 256, 256);
  const cols = 4, sz = 64;
  for (let y = 0; y < cols; y++) for (let x = 0; x < cols; x++) {
    const alt = (x + y) % 2 === 0;
    ctx.fillStyle = alt ? '#f4f8fc' : '#6cc3e8';
    ctx.fillRect(x * sz + 3, y * sz + 3, sz - 6, sz - 6);
    const g = ctx.createLinearGradient(x * sz, y * sz, x * sz + sz, y * sz + sz);
    g.addColorStop(0, 'rgba(255,255,255,0.38)');
    g.addColorStop(1, 'rgba(10,40,80,0.08)');
    ctx.fillStyle = g;
    ctx.fillRect(x * sz + 3, y * sz + 3, sz - 6, sz - 6);
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.2, 1.4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSplash3D() {
  const g = new THREE.Group();
  const tileTex = makeSplashTileTex();

  /* lantai & tembok teras keran komplek (se-style dengan arena Griya Sumber Asri) */
  const plasterMat = mat(0xf0e4ce, { roughness: 0.9, metalness: 0.02 });
  const concreteMat = mat(0xc7c2b8, { roughness: 0.85, metalness: 0.04 });
  const darkConcMat = mat(0x8e8a82, { roughness: 0.82, metalness: 0.08 });
  const tileMat = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.18, metalness: 0.05 });

  const floor = mesh(box(9.6, 0.36, 5.2, 0.06), concreteMat, g, 0, -1.88, -0.4);
  floor.receiveShadow = true;
  const plinth = mesh(box(4.8, 0.24, 2.7, 0.04), darkConcMat, g, 0, -1.6, -0.15);
  plinth.receiveShadow = true;

  /* dinding belakang komplek + backsplash keramik biru-putih */
  const backWall = mesh(box(9.6, 5.8, 0.45, 0.04), plasterMat, g, 0, 1.15, -1.55);
  backWall.receiveShadow = true;
  const wallCap = mesh(box(9.8, 0.18, 0.56, 0.04), darkConcMat, g, 0, 4.08, -1.55);
  const tileBack = mesh(box(4.5, 2.7, 0.09, 0.02), tileMat, g, 0, 0.35, -1.3);
  tileBack.receiveShadow = true;
  const tileTrim = mesh(box(4.58, 0.1, 0.13, 0.02), mat(0xffffff, { roughness: 0.25 }), g, 0, 1.72, -1.29);

  /* bibir bak keran & saringan besi */
  const basinFloor = mesh(box(2.75, 0.12, 1.65, 0.02), mat(0x5ab7e0, { roughness: 0.12, metalness: 0.08 }), g, 0, -1.46, -0.1);
  basinFloor.receiveShadow = true;
  mesh(box(2.96, 0.34, 0.18, 0.04), darkConcMat, g, 0, -1.34, 0.72);
  mesh(box(2.96, 0.34, 0.18, 0.04), darkConcMat, g, 0, -1.34, -0.92);
  mesh(box(0.18, 0.34, 1.82, 0.04), darkConcMat, g, -1.39, -1.34, -0.1);
  mesh(box(0.18, 0.34, 1.82, 0.04), darkConcMat, g, 1.39, -1.34, -0.1);
  /* kisi drainase stainless */
  const steelMat = mat(0xcad4de, { metalness: 0.78, roughness: 0.24 });
  mesh(cyl(0.24, 0.24, 0.04, 24), steelMat, g, 0, -1.39, -0.1);
  for (let r = -2; r <= 2; r++) mesh(box(0.36, 0.05, 0.03), mat(0x3a4654, { roughness: 0.5 }), g, 0, -1.385, -0.1 + r * 0.075);

  /* genangan riak di sekitar mulut/dasar bak */
  const rippleMat = mat(0xb8f0ff, { transparent: true, opacity: 0.55, roughness: 0.05, emissive: 0x3dbdf5, emissiveIntensity: 0.28 });
  const ripple1 = mesh(torus(0.38, 0.024, 12, 32), rippleMat, g, 0, -1.37, 0); ripple1.rotation.x = Math.PI / 2;
  const ripple2 = mesh(torus(0.68, 0.018, 12, 36), rippleMat.clone(), g, 0, -1.375, 0); ripple2.rotation.x = Math.PI / 2;

  /* pipa & keran kuningan realis-stylized */
  const tap = new THREE.Group(); tap.position.set(0, 1.48, -1.16); g.add(tap);
  const brass = mat(0xdca944, { metalness: 0.82, roughness: 0.22, envMap: WORLD_ENV.map, envMapIntensity: 1.25 });
  const brassDark = mat(0x9e7122, { metalness: 0.78, roughness: 0.3, envMap: WORLD_ENV.map });
  const redVal = mat(0xd93830, { roughness: 0.28, metalness: 0.15, emissive: 0x3a0504, emissiveIntensity: 0.1 });
  /* flens dinding & mur heksagonal */
  mesh(cyl(0.34, 0.38, 0.12, 24), steelMat, tap, 0, 0, -0.06).rotation.x = Math.PI / 2;
  mesh(cyl(0.24, 0.24, 0.18, 6), brassDark, tap, 0, 0, 0.08).rotation.x = Math.PI / 2;
  /* badan pipa lurus ke depan */
  mesh(cyl(0.16, 0.17, 1.05, 24), brass, tap, 0, 0, 0.62).rotation.x = Math.PI / 2;
  /* siku lengkung & moncong keran ke bawah */
  mesh(ball(0.175, 20), brass, tap, 0, 0, 1.14);
  mesh(cyl(0.155, 0.135, 0.48, 22), brass, tap, 0, -0.24, 1.16);
  mesh(cyl(0.15, 0.145, 0.09, 20), steelMat, tap, 0, -0.49, 1.16);
  /* roda/tuas putar merah di atas keran */
  const valve = new THREE.Group(); valve.position.set(0, 0.28, 0.56); tap.add(valve);
  mesh(cyl(0.11, 0.13, 0.16, 6), brassDark, valve, 0, -0.14, 0);
  mesh(cyl(0.055, 0.055, 0.26, 16), steelMat, valve, 0, -0.02, 0);
  mesh(torus(0.28, 0.052, 14, 28), redVal, valve, 0, 0.12, 0).rotation.x = Math.PI / 2;
  mesh(box(0.54, 0.065, 0.075, 0.025), redVal, valve, 0, 0.12, 0);
  mesh(box(0.075, 0.065, 0.54, 0.025), redVal, valve, 0, 0.12, 0);
  mesh(cyl(0.08, 0.09, 0.07, 16), brass, valve, 0, 0.15, 0);

  /* aliran air berlapis (core cerah + kulit transparan berkilau) */
  const stream = new THREE.Group(); stream.position.set(0, 0.06, 0); g.add(stream);
  mesh(cyl(0.065, 0.085, 1.9, 18), mat(0x9eeaff, { emissive: 0x3ec4ff, emissiveIntensity: 0.45, transparent: true, opacity: 0.9, roughness: 0.04 }), stream, 0, 0, 0);
  mesh(cyl(0.11, 0.135, 1.88, 20), new THREE.MeshPhysicalMaterial({ envMap: WORLD_ENV.map, color: 0x45caff, transparent: true, opacity: 0.48, roughness: 0.02, clearcoat: 1, depthWrite: false }), stream, 0, 0, 0);
  stream.visible = false;

  /* kantong plastik air 3D transparan (se-style dengan makeBag di arena) */
  const bagG = new THREE.Group(); bagG.position.set(0, -1.36, 0); g.add(bagG);
  const waterInner = mesh(ball(0.66, 30), new THREE.MeshPhysicalMaterial({
    envMap: WORLD_ENV.map, color: 0x1cb2ff, emissive: 0x0a59a8, emissiveIntensity: 0.34,
    roughness: 0.06, metalness: 0.04, clearcoat: 1, transparent: true, opacity: 0.86
  }), bagG, 0, 0.66, 0);
  const bagSkin = mesh(ball(0.75, 32), new THREE.MeshPhysicalMaterial({
    envMap: WORLD_ENV.map, color: 0xeaf9ff, transparent: true, opacity: 0.36,
    roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.04, depthWrite: false
  }), bagG, 0, 0.72, 0);
  bagSkin.castShadow = false;
  /* kilau basah halus & leher plastik + karet gelang merah */
  mesh(ball(0.11, 14), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.8, transparent: true, opacity: 0.85 }), bagG, -0.32, 1.06, 0.56).castShadow = false;
  mesh(ball(0.055, 10), mat(0xffffff, { emissive: 0xffffff, emissiveIntensity: 0.75, transparent: true, opacity: 0.7 }), bagG, -0.18, 0.9, 0.66).castShadow = false;
  const neck = mesh(cyl(0.1, 0.24, 0.34, 18), new THREE.MeshPhysicalMaterial({
    envMap: WORLD_ENV.map, color: 0xe6f8ff, transparent: true, opacity: 0.62, roughness: 0.05, clearcoat: 1
  }), bagG, 0, 1.48, 0);
  const band = mesh(torus(0.14, 0.044, 12, 24), mat(0xe6392e, { roughness: 0.35 }), bagG, 0, 1.56, 0);
  band.rotation.x = Math.PI / 2; band.visible = false;

  /* properti komplek di kiri & kanan biar hidup dan nyambung dengan arena */
  const bucketG = new THREE.Group(); bucketG.position.set(-2.35, -1.68, -0.35); g.add(bucketG);
  const bkMat = mat(0x1e88e5, { roughness: 0.32, metalness: 0.04 });
  mesh(cyl(0.46, 0.36, 0.72, 22), bkMat, bucketG, 0, 0.36, 0);
  mesh(torus(0.46, 0.045, 10, 24), mat(0x1565c0, { roughness: 0.28 }), bucketG, 0, 0.72, 0).rotation.x = Math.PI / 2;
  mesh(cyl(0.4, 0.4, 0.03, 20), mat(0x52c8ff, { roughness: 0.08, transparent: true, opacity: 0.85 }), bucketG, 0, 0.6, 0);
  /* gayung merah di atas ember */
  const scoop = mesh(cyl(0.16, 0.13, 0.24, 16), mat(0xff6b4a, { roughness: 0.28 }), bucketG, 0.22, 0.84, 0.15);
  scoop.rotation.z = -0.35;
  mesh(box(0.06, 0.045, 0.34, 0.015), mat(0xff6b4a, { roughness: 0.28 }), bucketG, 0.36, 0.9, 0.32).rotation.y = 0.4;

  /* pot terakota & tanaman hijau di kanan */
  const potG = new THREE.Group(); potG.position.set(2.38, -1.68, -0.45); g.add(potG);
  mesh(cyl(0.4, 0.29, 0.66, 20), mat(0xc8643c, { roughness: 0.78 }), potG, 0, 0.33, 0);
  mesh(torus(0.4, 0.055, 10, 22), mat(0xb2522d, { roughness: 0.75 }), potG, 0, 0.65, 0).rotation.x = Math.PI / 2;
  mesh(cyl(0.35, 0.35, 0.06, 16), mat(0x5a3e2b, { roughness: 0.96 }), potG, 0, 0.63, 0);
  const leafMat = mat(0x3ba846, { roughness: 0.62 });
  for (const [lx, ly, lz, ls] of [[0, 0.92, 0, 0.34], [-0.24, 0.86, 0.16, 0.24], [0.25, 0.88, -0.14, 0.25], [0.1, 1.15, 0.1, 0.22], [-0.14, 1.1, -0.15, 0.2]]) {
    mesh(ball(ls, 12), leafMat, potG, lx, ly, lz);
  }

  /* kompatibilitas dengan loop animasi */
  const clouds = [], balloons = [];
  g.userData = { tap, valve, stream, bagG, waterInner, bagSkin, neck, band, ripple1, ripple2, clouds, balloons };
  return g;
}

/* ---------- benda rapuh ---------- */
let crateMats, crateTop;
function crateMesh(levelId, x, y) {
  const g = new THREE.Group();
  const v = (x * 5 + y * 11) % 7;
  if (!crateMats) {
    const side = new THREE.MeshStandardMaterial({ map: TEX.card, roughness: 0.93 });
    crateTop = new THREE.MeshStandardMaterial({ map: TEX.cardTop, roughness: 0.93 });
    crateMats = [side, side, crateTop, crateTop, side, side];
  }
  if (levelId === 2 && v < 3) {
    for (let i = 0; i < 3; i++) mesh(torus(0.27, 0.12), 0x34353a, g, R(-0.03, 0.03), 0.13 + i * 0.22, R(-0.03, 0.03)).rotation.x = Math.PI / 2;
  } else if (levelId === 3 && v < 2) {
    const c = [0xff5fa8, 0x6dd6ff, 0xffd54a, 0x8cf07a];
    for (let i = 0; i < 4; i++) mesh(ball(0.23, 14), mat(c[(i + x) % 4], { roughness: 0.25 }), g, (i % 2 ? 0.19 : -0.19), 0.3 + (i > 1 ? 0.24 : 0), (i > 1 ? 0.12 : -0.1));
    mesh(box(0.7, 0.16, 0.7, 0.03), 0x7a4a24, g, 0, 0.08, 0);
  } else if (v === 3 && levelId !== 0) {
    /* peti botol */
    const c = pick([0x1f7a4a, 0xc7321f, 0x1466be]);
    mesh(box(0.8, 0.34, 0.8, 0.05), c, g, 0, 0.17, 0);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      mesh(cyl(0.085, 0.09, 0.3, 8), mat(0x7fc79a, { roughness: 0.15 }), g, -0.23 + i * 0.23, 0.45, -0.23 + j * 0.23);
      mesh(cyl(0.04, 0.04, 0.08, 8), 0xe8402c, g, -0.23 + i * 0.23, 0.64, -0.23 + j * 0.23);
    }
  } else if (v === 5 && levelId === 1) {
    /* keranjang cucian */
    mesh(cyl(0.4, 0.31, 0.55, 16), 0xe58aa8, g, 0, 0.275, 0);
    mesh(torus(0.4, 0.04), 0xc96688, g, 0, 0.55, 0).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) mesh(ball(0.17, 10), pick([0xfff4dc, 0x6fc3e8, 0x8fcb6b, 0xffc933]), g, R(-0.16, 0.16), R(0.5, 0.62), R(-0.16, 0.16)).scale.y = 0.65;
  } else {
    const m = mesh(box(0.82, 0.68, 0.82), crateMats, g, 0, 0.34, 0);
    m.rotation.y = R(-0.07, 0.07);
    const flap = mesh(box(0.4, 0.025, 0.8), crateTop, g, -0.24, 0.7, 0);
    flap.rotation.z = R(0.02, 0.14); flap.rotation.y = m.rotation.y;
  }
  return g;
}

const PRESET_ID = ['abdul', 'cempluk', 'ucup', 'tika', 'bagas'];
let CHAR_RENDERER = null;
function makeKid(k, number) {
  const kid = KIDS[k];
  const rig = BYURKarakter.rig(PRESET_ID[k], CHAR_RENDERER);
  const root = rig.root, body = new THREE.Group();
  /* cincin & label bawaan model diganti punya game ini */
  rig.ringMesh.visible = false; rig.badgeSprite.visible = false;
  root.add(body); body.add(rig.bodyPivot);
  rig.headPivot.scale.set(.82,.76,.82);rig.headPivot.position.y=2.17;body.scale.set(.96,1.1,.96);
  /* cincin warna + nomor di kaki */
  const ring = mesh(new THREE.RingGeometry(0.34, 0.43, 32), new THREE.MeshBasicMaterial({ color: kid.color, transparent: true, opacity: 0.9 }), root, 0, 0.022, 0);
  ring.rotation.x = -Math.PI / 2; ring.castShadow = false;
  const rim = mesh(new THREE.RingGeometry(0.43, 0.465, 32), new THREE.MeshBasicMaterial({ color: 0xfff4dc }), root, 0, 0.023, 0);
  rim.rotation.x = -Math.PI / 2; rim.castShadow = false;
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, map: canvasTex(128, 128, g => {
    g.fillStyle = '#14243d'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill();
    g.fillStyle = kid.css; g.beginPath(); g.arc(64, 64, 48, 0, 7); g.fill();
    g.fillStyle = k === 2 ? '#14243d' : '#fff'; g.font = '68px "Lilita One", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(number), 64, 69);
  }) }));
  tag.scale.setScalar(0.24); tag.position.set(0, 1.5, 0); tag.renderOrder = 10; root.add(tag);
  root.userData = {
    rig, body, legs: [rig.leftLeg, rig.rightLeg], head: rig.headPivot, ring, tag, k, bounce: 0, wet: false,
    setWet(v) { this.wet = v; }
  };
  return root;
}

function animateKid(kidObj, state, t, dt, look) {
  const u = kidObj.userData;
  u.bounce = Math.max(0, u.bounce - dt * 4);
  u.rig.updateVisuals(dt, t, {
    moving: state === 'run', speedRatio: 1, alive: state !== 'wet', hasShield: !!u.shield,
    placeAnim: u.bounce, kickAnim: 0, throwAnim: 0, slipTimer: u.slip || 0, winPose: state === 'win',
    squash: Math.sin(u.bounce * Math.PI), idleTime: 0, glanceAngle: look ? look.x : 0, slot: u.k
  });
  let R=u.rig,L=[R.leftArm,R.rightArm,R.leftLeg,R.rightLeg,R.headPivot],K=1-Math.exp(-dt*18);u.pv=L.map((o,i)=>{let r=o.rotation,p=u.pv&&u.pv[i]||[r.x,r.y,r.z],v=[r.x,r.y,r.z].map((q,j)=>p[j]+(q-p[j])*K);r.set(v[0],v[1],v[2]);return v});let bnc=Math.sin(u.bounce*Math.PI)*0.12;let w=state==='run'?Math.sin(t*19+u.k)*.048:state==='win'?Math.abs(Math.sin(t*9+u.k))*.08:Math.sin(t*2.6+u.k)*.018;u.body.scale.set(.96-w*.55+bnc*.5,1.09+w-bnc,.96-w*.55+bnc*.5);u.body.rotation.x=state==='run'?0.08:state==='wet'?Math.sin(t*10)*.14:0;u.body.rotation.z=state==='wet'?Math.cos(t*9)*.16:state==='win'?Math.sin(t*7+u.k)*.06:0;
}

/* ---------- kantong byur, item, bola ---------- */
function makeBag(kind = 'normal') {
  const g = new THREE.Group();
  const inner = new THREE.Group(); g.add(inner);
  const wCol = kind === 'es' ? 0x62f2ff : kind === 'sabun' ? 0xf2fbff : kind === 'jumbo' ? 0xe63946 : kind === 'pantul' ? 0x6de65c : kind === 'ganda' ? 0xd946ef : kind === 'dorong' ? 0x00d4ff : 0x2fb8ff;
  const eCol = kind === 'es' ? 0x0088cc : kind === 'sabun' ? 0x6da8c4 : kind === 'jumbo' ? 0x99121e : kind === 'pantul' ? 0x2a8c22 : kind === 'ganda' ? 0x86198f : kind === 'dorong' ? 0x0066aa : 0x0d5fa8;
  const s = kind === 'jumbo' ? 1.24 : 1.0;
  const water = mesh(kind === 'es' ? new THREE.OctahedronGeometry(0.3, 1) : ball(0.27, 24), new THREE.MeshStandardMaterial({ color: wCol, emissive: eCol, emissiveIntensity: 0.6, roughness: kind === 'es' ? 0.08 : 0.15 }), inner, 0, 0.27 * s, 0);
  water.scale.set(s, 0.92 * s, s);
  const skin = mesh(ball(0.34 * s, 20), new THREE.MeshPhysicalMaterial({ envMap: WORLD_ENV.map, color: wCol, transparent: true, opacity: 0.28, roughness: 0.04, clearcoat: 1, depthWrite: false }), inner, 0, 0.31 * s, 0);
  skin.castShadow = false;
  if (kind === 'sabun') {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      mesh(ball(0.085, 8), mat(0xffffff, { emissive: 0xaadfff, emissiveIntensity: 0.3 }), inner, Math.cos(a) * 0.24, 0.36 + (i % 2) * 0.08, Math.sin(a) * 0.24).castShadow = false;
    }
  }
  if (kind === 'pantul') {
    const r = mesh(torus(0.35, 0.04, 8, 20), mat(0xbaff7a, { emissive: 0x3b8f1b, emissiveIntensity: 0.5 }), inner, 0, 0.29, 0);
    r.rotation.x = Math.PI / 2; r.castShadow = false;
  } else if (kind === 'ganda') {
    for (const ry of [0.22, 0.40]) {
      const r = mesh(torus(0.33, 0.032, 8, 20), mat(0xf5d0fe, { emissive: 0xa21caf, emissiveIntensity: 0.55 }), inner, 0, ry, 0);
      r.rotation.x = Math.PI / 2; r.castShadow = false;
    }
  } else if (kind === 'dorong') {
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      const cn = mesh(cone(0.075, 0.16, 8), mat(0xffffff, { emissive: 0x00b4ff, emissiveIntensity: 0.55 }), inner, Math.cos(a) * 0.36, 0.30, Math.sin(a) * 0.36);
      cn.rotation.z = -Math.PI / 2; cn.rotation.y = -a; cn.castShadow = false;
    }
  }
  mesh(cyl(0.04 * s, 0.11 * s, 0.13 * s, 10), mat(0xe8f8ff, { transparent: true, opacity: 0.78, roughness: 0.1 }), inner, 0, 0.66 * s, 0);
  mesh(torus(0.058 * s, 0.026 * s), mat(kind === 'jumbo' ? 0xffc933 : 0xe8402c, { emissive: 0x551808, emissiveIntensity: 0.4 }), inner, 0, 0.71 * s, 0).rotation.x = Math.PI / 2;
  for (const sx of [-1, 1]) mesh(cone(0.07 * s, 0.14 * s, 8), mat(0xe8f8ff, { transparent: true, opacity: 0.8 }), inner, sx * 0.035 * s, 0.79 * s, 0).rotation.z = Math.PI + sx * 0.6;
  g.userData = { inner, water, skin, kind };
  return g;
}

function makeTrashBin(kind) {
  const g = new THREE.Group();
  const col = kind === 'organik' ? 0x2e8b57 : 0xf4b400;
  const dark = kind === 'organik' ? 0x1e5c39 : 0xb58100;
  mesh(cyl(0.28, 0.23, 0.56, 14), mat(col, { roughness: 0.5 }), g, 0, 0.28, 0);
  mesh(cyl(0.3, 0.3, 0.07, 14), mat(dark, { roughness: 0.45 }), g, 0, 0.58, 0);
  mesh(box(0.22, 0.05, 0.06, 0.015), dark, g, 0, 0.64, 0);
  const lbl = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, map: canvasTex(128, 48, ctx => {
    ctx.fillStyle = '#14243d'; ctx.beginPath(); ctx.roundRect(2, 2, 124, 44, 10); ctx.fill();
    ctx.fillStyle = kind === 'organik' ? '#8cff9e' : '#ffe066';
    ctx.font = 'bold 21px Nunito, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(kind === 'organik' ? 'ORGANIK' : 'PLASTIK', 64, 25);
  }) }));
  lbl.scale.set(0.76, 0.29, 1); lbl.position.set(0, 0.94, 0); lbl.renderOrder = 9; g.add(lbl);
  return g;
}

function makeFoam() {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    const m = mesh(ball(0.18 + (i % 2) * 0.06, 8), mat(0xf4fcff, { emissive: 0x99d9ff, emissiveIntensity: 0.2, transparent: true, opacity: 0.85, roughness: 0.2 }), g, Math.cos(a) * 0.2, 0.06, Math.sin(a) * 0.2);
    m.scale.y = 0.42; m.castShadow = false;
  }
  const c = mesh(ball(0.24, 8), mat(0xffffff, { transparent: true, opacity: 0.82, roughness: 0.15 }), g, 0, 0.07, 0);
  c.scale.y = 0.35; c.castShadow = false;
  return g;
}

const ITEM_INFO = {
  keran:     { name: 'Keran Deras',     desc: 'Jangkauan +1',        icon: 'keran',     color: 0xffc933 },
  karet:     { name: 'Karet Gelang',    desc: 'Kantong +1',          icon: 'karet',     color: 0xf2691e },
  sandal:    { name: 'Sandal Jepit',    desc: 'Lari lebih cepat',    icon: 'sandal',    color: 0x8fcb6b },
  jas:       { name: 'Jas Hujan',       desc: 'Perisai 1 cipratan',  icon: 'jas',       color: 0x6fd0ff },
  panci:     { name: 'Panci Emak',      desc: 'Pantul kantong',      icon: 'panci',     color: 0xd0d8e0 },
  es:        { name: 'Kantong Es',      desc: 'Bekukan lawan',       icon: 'es',        color: 0x62f2ff },
  sabun:     { name: 'Kantong Sabun',   desc: 'Busa licin 6 dtk',    icon: 'sabun',     color: 0xe6f8ff },
  jumbo:     { name: 'Kantong Jumbo',   desc: 'Tembus 1 kardus',     icon: 'jumbo',     color: 0xe63946 },
  pantul:    { name: 'Kantong Pantul',  desc: 'Memantul 3x!',        icon: 'pantul',    color: 0x6de65c },
  ganda:     { name: 'Kantong Ganda',   desc: '2 gelombang ciprat',  icon: 'ganda',     color: 0xd946ef },
  dorong:    { name: 'Kantong Dorong',  desc: 'Dorong lawan jauh',   icon: 'dorong',    color: 0x00d4ff },
  organik:   { name: 'Sampah Organik',  desc: 'Ke Tong Hijau!',      icon: 'organik',   color: 0x2e8b57 },
  anorganik: { name: 'Botol Plastik',   desc: 'Ke Tong Kuning!',     icon: 'anorganik', color: 0xf4b400 }
};
function __deco(R,W,H){let k=W*31+H,r=()=>(k=(k*9301+49297)%233280)/233280,P=(g,c,x,y,z,p)=>{let m=mesh(g,mat(c),p||R,x,y,z);m.castShadow=!1;return m};
for(let i=0;i<34;i++){let m=P(ball(.07,8),[0xc98a2b,0x7d9c3a,0xa85d2a][i%3],(r()-.5)*W,.012,(r()-.5)*H);m.scale.set(1.3,.08,.6);m.rotation.y=r()*7}
for(let i=0;i<26;i++){let m=P(ball(.045,6),[0x8f887c,0xb3aa9a][i%2],(r()-.5)*W,.015,(r()-.5)*H);m.scale.y=.45}
for(let i=0;i<44;i++){let s=i%2?1:-1,a=r()-.5,side=i%4<2,x=side?s*(W/2+.12+r()*.2):a*W,z=side?a*H:s*(H/2+.12+r()*.2);
for(let j=0;j<3;j++){let m=P(cone(.028,.19,5),j%2?0x4f8f35:0x6da846,x+(j-1)*.055,.08,z);m.rotation.z=(1-j)*.35}
if(i%5===0)P(ball(.04,8),[0xff5a7a,0xffd23f,0xffffff][i%3],x,.19,z)}
for(let [x,z,c] of [[-W/2-.22,H*.2,0x2f8fd8],[W/2+.22,-H*.25,0x2e9e5b]])for(let j=0;j<2;j++){let g=new THREE.Group();g.position.set(x+j*.17,.03,z+j*.07);g.rotation.y=.3-j*.5;R.add(g);
P(box(.13,.04,.3,.02),0xf2ead8,0,0,0,g);P(box(.135,.02,.305,.01),c,0,.022,0,g);for(let s of [-1,1])P(box(.018,.018,.13,.008),c,s*.03,.045,-.02,g).rotation.y=s*.45}}
function __halo(g,s,c){let a=mesh(torus(.3,.022),mat(c,{emissive:c,emissiveIntensity:1.6}),g,0,.04,0);a.rotation.x=Math.PI/2;a.castShadow=!1;
for(let i=0;i<3;i++){let q=i*2.1,m=mesh(ball(.028,6),mat(0xffffff,{emissive:0xfff2b0,emissiveIntensity:2.2}),s,Math.cos(q)*.27,.08+i*.07,Math.sin(q)*.27);m.castShadow=!1}}
function makeItem(type) {
  const g = new THREE.Group();
  const info = ITEM_INFO[type];
  const spin = new THREE.Group(); spin.position.y = 0.4; g.add(spin);
  __halo(g, spin, info.color);
  if (type === 'keran') {
    const brass = mat(0xe8b63a, { metalness: 0.6, roughness: 0.3 });
    mesh(cyl(0.075, 0.075, 0.34), brass, spin).rotation.z = Math.PI / 2;
    mesh(cyl(0.07, 0.085, 0.16), brass, spin, 0.16, -0.07, 0);
    mesh(cyl(0.035, 0.035, 0.14), brass, spin, -0.03, 0.11, 0);
    mesh(box(0.24, 0.05, 0.07, 0.02), 0xc7321f, spin, -0.03, 0.2, 0);
    mesh(ball(0.05, 8), mat(0x6fd0ff, { emissive: 0x1466be }), spin, 0.16, -0.22, 0).scale.y = 1.4;
  } else if (type === 'karet') {
    for (let i = 0; i < 3; i++) mesh(torus(0.17, 0.028), mat([0xe8402c, 0xffc933, 0x2e9e5b][i], { emissive: 0x331100 }), spin, i * 0.04 - 0.04, i * 0.05 - 0.05, 0).rotation.set(0.5 + i * 0.25, i * 0.4, 0);
  } else if (type === 'jas') {
    const y = mat(0xffd23f, { emissive: 0x553d00, roughness: 0.2 });
    mesh(cone(0.19, 0.34, 16), y, spin, 0, -0.04, 0);
    mesh(ball(0.1, 12), y, spin, 0, 0.17, 0);
  } else if (type === 'panci') {
    const steel = mat(0xcdd6de, { metalness: 0.8, roughness: 0.2 });
    mesh(cyl(0.22, 0.2, 0.16, 16), steel, spin, 0, 0, 0);
    mesh(box(0.26, 0.045, 0.055, 0.02), 0x242830, spin, 0.28, 0.04, 0);
  } else if (type === 'es') {
    mesh(new THREE.OctahedronGeometry(0.22, 0), mat(0x62f2ff, { emissive: 0x0088cc, emissiveIntensity: 0.7, roughness: 0.08 }), spin, 0, 0.04, 0);
  } else if (type === 'sabun') {
    mesh(box(0.28, 0.16, 0.2, 0.05), mat(0xf4fcff, { emissive: 0x8cc9e8, emissiveIntensity: 0.35 }), spin, 0, 0, 0);
    mesh(ball(0.08, 8), mat(0xffffff, { transparent: true, opacity: 0.85 }), spin, 0.14, 0.14, 0.06);
  } else if (type === 'jumbo') {
    mesh(ball(0.24, 16), mat(0xe63946, { emissive: 0x88111c, emissiveIntensity: 0.55 }), spin, 0, 0.02, 0);
    mesh(torus(0.12, 0.025), 0xffc933, spin, 0, 0.23, 0).rotation.x = Math.PI / 2;
  } else if (type === 'organik') {
    mesh(torus(0.14, 0.045, Math.PI * 1.3), mat(0xffc933, { roughness: 0.6 }), spin, 0, 0.02, 0).rotation.z = 0.8;
    mesh(cone(0.09, 0.2, 6), 0x2e8b57, spin, -0.06, 0.12, 0.04);
  } else if (type === 'anorganik') {
    mesh(cyl(0.09, 0.09, 0.32, 10), mat(0x7fd4ff, { transparent: true, opacity: 0.78, roughness: 0.12 }), spin, 0, 0, 0);
    mesh(cyl(0.045, 0.045, 0.09, 8), 0x1466be, spin, 0, 0.2, 0);
  } else {
    for (const s of [-1, 1]) {
      const f = new THREE.Group(); f.position.set(s * 0.11, s * 0.03, 0); f.rotation.x = 0.9; spin.add(f);
      mesh(box(0.17, 0.06, 0.38, 0.03), 0xfff4dc, f);
      mesh(box(0.172, 0.02, 0.382, 0.008), 0x1466be, f, 0, -0.03, 0);
      mesh(torus(0.07, 0.016, Math.PI), 0xc7321f, f, 0, 0.035, 0.06).rotation.x = -0.6;
    }
  }
  const disc = mesh(new THREE.RingGeometry(0.28, 0.4, 28), new THREE.MeshBasicMaterial({ color: info.color, transparent: true, opacity: 0.75 }), g, 0, 0.03, 0);
  disc.rotation.x = -Math.PI / 2; disc.castShadow = false;
  g.userData = { spin };
  return g;
}

function makeBall() {
  const g = new THREE.Group();
  const spin = new THREE.Group(); spin.position.y = 0.3; g.add(spin);
  mesh(ball(0.3, 24), mat(0xfff4dc, { roughness: 0.4 }), spin);
  for (let i = 0; i < 3; i++) mesh(torus(0.301, 0.03), 0xc7321f, spin).rotation.set(i === 0 ? 1.57 : 0, i === 2 ? 1.57 : 0, 0);
  g.userData = { spin };
  return g;
}

/* ---------- latar tiap level ---------- */
const THEMES = [
  { sky: ['#4ea6e8', '#cdeaff'], sun: 0xfff0d0, sunI: 2.1, dir: [-4, 12, 3], hemi: [0xcfe8ff, 0x9a7a55, 1.0], fog: 0xcdeaff, ground: 0x8a9a5a },
  { sky: ['#5a8fd0', '#ffc27a'], sun: 0xffb466, sunI: 2.5, dir: [-10, 7.5, 2], hemi: [0xbfd6ff, 0x8a6a4a, 0.95], fog: 0xf3c592, ground: 0x7d715f },
  { sky: ['#4a5670', '#e8b469'], sun: 0xffc46a, sunI: 2.3, dir: [-9, 7, 1], hemi: [0x9fb0cc, 0x5d6a4a, 1.15], fog: 0x9aa0a8, ground: 0x6f8a48 },
  { sky: ['#0b1030', '#3b2a5c'], sun: 0x9fb4ff, sunI: 1.4, dir: [-5, 11, 4], hemi: [0x929ee0, 0x6a4548, 1.25], fog: 0x241b40, ground: 0x3a2b28 },
  { sky: ['#5a7fa8', '#e5c99f'], sun: 0xffd79a, sunI: 2.0, dir: [-8, 10, 4], hemi: [0xb9cfe6, 0x7b6a48, 1.1], fog: 0xd0c7b4, ground: 0x6f8c4a },
  { sky: ['#38b6ff', '#ffe8a3'], sun: 0xfff3c4, sunI: 2.4, dir: [-6, 12, 4], hemi: [0xd9f2ff, 0x80a850, 1.25], fog: 0xcaeaff, ground: 0x66a346 },
  { sky: ['#ff7a6b', '#ffd166'], sun: 0xffc67d, sunI: 2.5, dir: [-9, 8, 3], hemi: [0xffd0c0, 0x3b8ea5, 1.2], fog: 0xf4c7a1, ground: 0x2299b8 },
  { sky: ['#5f7fa0', '#d8cfa9'], sun: 0xffdca0, sunI: 2.1, dir: [-7, 10, 4], hemi: [0xc2d8ea, 0x7b6a48, 1.1], fog: 0xc9c2b2, ground: 0x6c884a },
  { sky: ['#4a8eb8', '#d7e6f0'], sun: 0xfff0c8, sunI: 2.0, dir: [-6, 11, 3], hemi: [0xcbe4f5, 0x74964c, 1.15], fog: 0xc6d8e0, ground: 0x609644 },
  { sky: ['#38b6ff', '#ffe29c'], sun: 0xfff2c2, sunI: 2.3, dir: [-7, 12, 4], hemi: [0xd4ecff, 0x8a7048, 1.15], fog: 0xcce8fa, ground: 0x6f8e4d },
  { sky: ['#ff7b5e', '#ffd27a'], sun: 0xffb866, sunI: 2.3, dir: [-9, 8.5, 3], hemi: [0xffd2b8, 0x6b5a42, 1.1], fog: 0xedb892, ground: 0x5c7542 },
  { sky: ['#4dc4e8', '#d9f5d0'], sun: 0xfff5cc, sunI: 2.3, dir: [-6, 12, 4], hemi: [0xdcf7e4, 0x5e8c45, 1.2], fog: 0xcbeed6, ground: 0x4f843a },
  { sky: ['#489bf5', '#ffdf9e'], sun: 0xffe49e, sunI: 2.4, dir: [-8, 10, 4], hemi: [0xdbeeff, 0x8a7554, 1.15], fog: 0xdce6f2, ground: 0x7b9855 },
  { sky: ['#38c0f0', '#e3f9ff'], sun: 0xfff8dc, sunI: 2.4, dir: [-6, 12, 3], hemi: [0xdcf5ff, 0x6d9950, 1.2], fog: 0xd0eefc, ground: 0x659948 },
  { sky: ['#6882a6', '#e0cfa6'], sun: 0xffd596, sunI: 2.0, dir: [-8, 10, 4], hemi: [0xc4d6e8, 0x6d6a4c, 1.1], fog: 0xcac6ba, ground: 0x5c7c46 },
  { sky: ['#1f9eff', '#d4f3ff'], sun: 0xfff8dc, sunI: 2.6, dir: [-7, 13, 5], hemi: [0xe0f5ff, 0x4ca64f, 1.3], fog: 0xcbeeff, ground: 0x3b8f3f },
  { sky: ['#ff7e5f', '#feb47b'], sun: 0xffd194, sunI: 2.65, dir: [-11, 8.5, 4], hemi: [0xffd8be, 0x525a6e, 1.2], fog: 0xf7bfa0, ground: 0x3b4252 },
  { sky: ['#18c4f5', '#e0faff'], sun: 0xfffbe6, sunI: 2.55, dir: [-6, 13, 4], hemi: [0xe6fbff, 0x26a8cc, 1.32], fog: 0xc8f4ff, ground: 0x16a8cc, fill: 0.9, key: 0.72, exposure: 0.88 }
];

function buildLevel(levelId) {
  const map = LEVELS[levelId].map, W = map[0].length, H = map.length;
  const root = new THREE.Group();
  const stat = new THREE.Group();
  const bulbs = [], live = [];
  const hx = W / 2, hz = H / 2;
  const th = THEMES[levelId];

  const floorRough = levelId === 17 ? 0.5 : levelId === 3 ? 0.28 : (levelId === 6 || levelId === 16) ? 0.45 : 0.72;
  const floorMat = new THREE.MeshStandardMaterial({ map: groundTexture(levelId, map), roughness: floorRough, metalness: (levelId === 17 || levelId === 16) ? 0.14 : 0.04, envMap: WORLD_ENV.map, envMapIntensity: levelId === 17 ? 0.25 : 0.35 });
  const floor = mesh(new THREE.PlaneGeometry(W, H), floorMat, root, 0, 0.002, 0);
  floor.rotation.x = -Math.PI / 2; floor.castShadow = false;
  const earthTex = canvasTex(512, 512, (g, w, h) => {
    g.fillStyle = '#e4e4e4'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      const cx = rnd() * w, cy = rnd() * h, rr = R(10, 46), s = g.createRadialGradient(cx, cy, 1, cx, cy, rr);
      const v = rnd() < 0.5 ? '255,255,255' : '90,90,70';
      s.addColorStop(0, 'rgba(' + v + ',.45)'); s.addColorStop(1, 'rgba(' + v + ',0)');
      g.fillStyle = s; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
    }
    speckle(g, w, h, 2600, ['rgba(0,0,0,.14)', 'rgba(255,255,255,.3)'], 0.6, 2.2);
  }, [7, 5]);
  const earth = mesh(new THREE.PlaneGeometry(120, 90), new THREE.MeshStandardMaterial({ map: earthTex, color: th.ground, roughness: 1 }), root, 0, -0.06, 0);
  earth.rotation.x = -Math.PI / 2; earth.castShadow = false;
  /* bibir arena dan selokan */
  for (const s of [-1, 1]) {
    mesh(box(W + 0.8, 0.16, 0.22, 0.04), 0xc9c0ae, stat, 0, 0.05, s * (hz + 0.13));
    mesh(box(0.22, 0.16, H + 0.05, 0.04), 0xc9c0ae, stat, s * (hx + 0.13), 0.05, 0);
    mesh(box(0.22, 0.02, H + 0.6), 0x3a3f45, stat, s * (hx + 0.37), -0.02, 0);
  }

  const geyserMeshes = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = map[y][x];
    const px = x - (W - 1) / 2, pz = y - (H - 1) / 2;
    if (ch === '#') {
      const o = obstacle(levelId, x, y, W, H);
      o.position.set(px, 0, pz);
      stat.add(o);
    } else if (ch === 'B') {
      /* Trampolin Ban 3D */
      const bg = new THREE.Group(); bg.position.set(px, 0.01, pz); root.add(bg);
      const tire = mesh(torus(0.32, 0.12), mat(0x22262e, { roughness: 0.65 }), bg, 0, 0.1, 0); tire.rotation.x = Math.PI / 2;
      const pad = mesh(cyl(0.28, 0.28, 0.09, 20), mat(0xffc933, { emissive: 0xff8800, emissiveIntensity: 0.28, roughness: 0.25 }), bg, 0, 0.11, 0);
      mesh(torus(0.16, 0.03), mat(0xff4252, { roughness: 0.2 }), bg, 0, 0.16, 0).rotation.x = Math.PI / 2;
      live.push({ o: pad, f: t => { const sc = 1 + Math.sin(t * 5 + x + y) * 0.06; bg.scale.set(sc, 1 + (sc - 1) * 1.4, sc); } });
    } else if (ch === 'G') {
      /* Geyser Air 3D */
      const gg = new THREE.Group(); gg.position.set(px, 0.01, pz); root.add(gg);
      mesh(cyl(0.34, 0.38, 0.06, 18), mat(0x3a4a5e, { metalness: 0.65, roughness: 0.3 }), gg, 0, 0.03, 0);
      mesh(cyl(0.21, 0.24, 0.08, 16), mat(0x0b78ff, { emissive: 0x00a8ff, emissiveIntensity: 0.55, roughness: 0.1 }), gg, 0, 0.04, 0);
      const warnR = mesh(torus(0.42, 0.045), mat(0x00e5ff, { emissive: 0x00d0ff, emissiveIntensity: 0.9, transparent: true, opacity: 0.25 }), gg, 0, 0.06, 0);
      warnR.rotation.x = Math.PI / 2;
      const jet = mesh(cyl(0.14, 0.28, 1.8, 14), mat(0x88f0ff, { emissive: 0x20c4ff, emissiveIntensity: 0.7, transparent: true, opacity: 0.78, roughness: 0.08 }), gg, 0, 0.9, 0);
      jet.visible = false;
      geyserMeshes.set(x + ',' + y, { warnR, jet, gg });
    } else if (ch === '>' || ch === '<' || ch === '^' || ch === 'v') {
      /* Sabuk Arus / Conveyor 3D */
      const cg = new THREE.Group(); cg.position.set(px, 0.01, pz);
      const ry = ch === '>' ? 0 : ch === '<' ? Math.PI : ch === '^' ? Math.PI / 2 : -Math.PI / 2;
      cg.rotation.y = ry; root.add(cg);
      mesh(box(0.92, 0.05, 0.86, 0.02), mat(0x283345, { metalness: 0.45, roughness: 0.42 }), cg, 0, 0.025, 0);
      const arrowMat = mat(0xffd426, { emissive: 0xff9f00, emissiveIntensity: 0.75, roughness: 0.2 });
      const chevrons = [];
      for (let i = 0; i < 2; i++) {
        const cv = mesh(cone(0.18, 0.26, 3), arrowMat, cg, -0.22 + i * 0.44, 0.06, 0);
        cv.rotation.z = -Math.PI / 2; cv.scale.set(0.6, 1, 0.35); cv.castShadow = false;
        chevrons.push(cv);
      }
      live.push({ o: cg, f: t => {
        chevrons.forEach((cv, idx) => { cv.position.x = -0.32 + ((t * 1.1 + idx * 0.5) % 1) * 0.64; });
      } });
    }
  }

  const back = -hz - 1.7, side = hx + 2.2;
  if (levelId === 0 || levelId === 1) {
    house(stat, -5.1, back - 0.2, 0, '#ffc933', 2.9);
    warung(stat, -1.6, back - 0.3);
    posRonda(stat, 1.9, back + 0.1);
    house(stat, 5.1, back - 0.3, 0, '#f2a07b', 3, 2);
    for (const s of [-1, 1]) {
      house(stat, s * (side + 0.6), -2.6, -s * Math.PI / 2, s < 0 ? '#9fd6a8' : '#e8dcc4', 3.2);
      house(stat, s * (side + 0.6), 1.7, -s * Math.PI / 2, s < 0 ? '#c9b8e8' : '#6fc3e8', 3.4);
    }
    fence(stat, -6.6, -3.6, back + 0.95);
    fence(stat, 3.6, 6.6, back + 0.95, 0x3d5a66);
    for (let i = 0; i < 18; i++) potPlant(stat, -hx + R(0, W), hz + R(0.65, 1.15), R(0.6, 0.95));
    for (let i = 0; i < 9; i++) potPlant(stat, -6.5 + R(0, 13), back + R(1.05, 1.3), R(0.55, 0.8));
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) potPlant(stat, s * (hx + R(0.75, 1.1)), -hz + i * 3 + R(0, 1), R(0.7, 1));
    clothesline(stat, -3.6, hz + 2.1, 3.4);
    for (let i = 0; i < 9; i++) tree(stat, -16 + i * 4 + R(-1, 1), back - R(3, 5), R(1, 1.6));
    tree(stat, side + 2, hz + 1.5, 1.2);
    /* tiang listrik dan kabel kusut */
    for (const s of [-1, 1]) {
      mesh(cyl(0.09, 0.12, 4.2, 8), 0x7d8084, stat, s * (hx + 0.85), 2.1, back + 1.25);
      mesh(box(0.7, 0.07, 0.07), 0x4a4e52, stat, s * (hx + 0.85), 3.9, back + 1.25);
    }
    for (let i = 0; i < 4; i++) wire(stat, new THREE.Vector3(-hx - 0.85, 3.9 - i * 0.13, back + 1.25), new THREE.Vector3(hx + 0.85, 3.9 - i * 0.09, back + 1.25), R(0.2, 0.55));
    galonMesh(stat, -3.6, 0, back + 1.15); galonMesh(stat, -3.15, 0, back + 1.25);
    /* lingkungan desa realistis: sawah, rumpun bambu, gerobak, ayam kampung */
    sawahField(stat, root, -side - 4.2, -1.0, 5.2, 8.5, live);
    sawahField(stat, root, side + 4.4, -0.5, 5.2, 8.2, live);
    bambooGrove(stat, root, -hx - 1.4, back - 0.6, 7, live);
    bambooGrove(stat, root, hx + 1.5, back - 0.8, 6, live);
    gerobak(stat, -hx - 1.65, 3.2, 0.28, 'G. TANI', 'karung');
    chicken(root, -hx - 1.2, hz + 0.9, 0.3, 'rooster', live);
    chicken(root, -hx + 1.8, hz + 1.2, 2.1, 'white', live);
    chicken(root, hx - 1.2, hz + 1.0, 4.0, 'brown', live);
    for (let i = 0; i < 6; i++) mesh(box(0.11, 0.035, 0.24, 0.015), pick([0x1466be, 0xff8fb0, 0x2e9e5b]), stat, R(-6, 6), 0.02, hz + R(0.5, 0.9)).rotation.y = R(0, 6);
  } else if (levelId === 2) {
    mountain(root, -11, -26, 12, 9, 0x4f6478); mountain(root, 6, -30, 15, 12, 0x5d7488); mountain(root, 20, -27, 9, 6.5, 0x54706a);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 46; i++) mesh(cone(0.09, R(0.25, 0.45), 4), pick([0x9bbf4a, 0x86ad3f, 0xb3c95a]), stat, -15 + i * 0.66 + R(-0.2, 0.2), 0.15, back - 1.4 - j * 0.8 + R(-0.2, 0.2)).castShadow = false;
    for (const s of [-1, 1]) {
      house(stat, s * (side + 1.2), -2, -s * Math.PI / 2, '#e8dcc4', 3);
      tree(stat, s * (side + 0.5), 2.4, 1.3);
      tree(stat, s * (hx - 0.5), back - 0.2, 1.1);
      /* bendera berkibar */
      mesh(cyl(0.035, 0.045, 2.6, 8), 0xd8d2c4, stat, s * 3.4, 1.3, back + 0.3);
      for (let i = 0; i < 2; i++) { const f = mesh(box(0.85, 0.25, 0.02), i ? 0xfff4dc : 0xc7321f, root, s * 3.4 + 0.45, 2.42 - i * 0.25, back + 0.3); live.push({ o: f, f: t => { f.rotation.y = Math.sin(t * 3 + s) * 0.25; } }); }
      mesh(box(1.6, 0.12, 0.45, 0.04), 0x8a5a33, stat, s * 1.7, 0.36, back + 0.45);
      for (const k of [-0.65, 0.65]) mesh(box(0.1, 0.34, 0.4), 0x5a5550, stat, s * 1.7 + k, 0.17, back + 0.45);
    }
    fence(stat, -hx, hx, hz + 0.9, 0x6a7078);
    sawahField(stat, root, -10.2, -0.8, 6.2, 9.4, live);
    sawahField(stat, root, 10.2, -0.8, 6.2, 9.4, live);
    bambooGrove(stat, root, -hx - 1.5, -hz - 0.8, 7, live);
    bambooGrove(stat, root, hx + 1.5, -hz - 0.8, 7, live);
    gerobak(stat, -hx - 1.6, 4.2, -0.3, 'PANEN', 'karung');
    chicken(root, -hx - 1.2, 2.2, 1.0, 'white', live);
    chicken(root, hx + 1.3, 2.8, 3.4, 'rooster', live);
    for (let i = 0; i < 90; i++) mesh(cone(0.04, R(0.1, 0.22), 4), pick([0x6f9a3f, 0x8aad48]), stat, (rnd() < 0.5 ? -1 : 1) * (hx + R(0.55, 1.6)), 0.08, R(-hz - 1, hz + 1)).castShadow = false;
  } else if (levelId === 4 || levelId === 7 || levelId === 8) {
    /* Halaman Desa untuk mode Kerja Sama (Moving Out) */
    mountain(root, -12, -24, 11, 8.5, 0x4f6478); mountain(root, 7, -28, 14, 10.5, 0x5d7488);
    house(stat, -4.6, back - 0.2, 0, '#f2a07b', 3.0);
    warung(stat, -0.8, back - 0.3);
    posRonda(stat, 3.2, back + 0.1);
    terasTeduh(stat, hx - 0.5, 0, H);
    sawahField(stat, root, -hx - 3.6, 0, 5.4, H + 1.8, live);
    sawahField(stat, root, 0, back - 3.8, 14, 3.2, live);
    bambooGrove(stat, root, -hx - 1.2, back - 0.6, 8, live);
    bambooGrove(stat, root, hx + 1.8, back - 0.4, 7, live);
    bambooGrove(stat, root, hx + 2.2, hz + 0.4, 5, live);
    gerobak(stat, -hx - 1.5, 2.4, 0.25, 'AIR MINUM', 'galon');
    gerobak(stat, -1.8, hz + 1.5, -0.08, 'G. TANI', 'karung');
    chicken(root, -hx + 1.2, hz + 1.0, 0.5, 'rooster', live);
    chicken(root, -hx + 3.8, hz + 1.3, 2.2, 'white', live);
    chicken(root, 1.8, hz + 1.1, 4.1, 'brown', live);
    fence(stat, -hx, hx - 1.2, back + 0.95);
    for (let i = 0; i < 10; i++) potPlant(stat, -hx + R(0.2, W - 2), hz + R(0.7, 1.0), R(0.65, 0.95));
    clothesline(stat, 3.4, hz + 1.6, 3.2, -0.08);
    for (let i = 0; i < 6; i++) tree(stat, -13 + i * 5.2, back - R(3.2, 4.8), R(1.1, 1.5));
  } else if (levelId === 5) {
    /* Tepi Sawah — pagi cerah, saung bambu, gerobak, ayam */
    mountain(root, -14, -26, 13, 10, 0x4b7e94); mountain(root, 6, -30, 16, 12.5, 0x5d8fa2); mountain(root, 20, -25, 10, 7.5, 0x4e8a72);
    saung(stat, -4.5, back - 0.1);
    saung(stat, 4.5, back - 0.1);
    sawahField(stat, root, -side - 3.0, 0, 6.2, H + 3.2, live);
    sawahField(stat, root, side + 3.0, 0, 6.2, H + 3.2, live);
    sawahField(stat, root, 0, back - 3.2, 18, 3.8, live);
    bambooGrove(stat, root, -hx - 1.3, back - 0.6, 8, live);
    bambooGrove(stat, root, hx + 1.3, back - 0.6, 8, live);
    gerobak(stat, -hx - 1.4, 3.2, 0.2, 'PANEN', 'karung');
    gerobak(stat, hx + 1.5, 3.6, -0.22, 'G. TANI', 'galon');
    chicken(root, -hx + 1.2, hz + 1.1, 0.2, 'rooster', live);
    chicken(root, 0.5, hz + 1.2, 1.9, 'white', live);
    chicken(root, hx - 1.5, hz + 1.0, 3.7, 'brown', live);
    cloud3D(root, -9, 7, -14, 1.4); cloud3D(root, 8, 8, -16, 1.6);
  } else if (levelId === 6) {
    /* Dermaga Desa — senja tropis, perahu kayu bergoyang, air jernih */
    mountain(root, -13, -27, 13, 9, 0x9b6b7a); mountain(root, 11, -29, 15, 11, 0x805d78);
    /* air sungai berkilau luas di sekeliling dermaga */
    const sea = mesh(new THREE.PlaneGeometry(120, 90), mat(0x1da8c4, { roughness: 0.12, metalness: 0.18, emissive: 0x0a5368, emissiveIntensity: 0.25 }), root, 0, -0.04, 0);
    sea.rotation.x = -Math.PI / 2; sea.castShadow = false;
    perahu(root, -hx - 2.3, -1.5, 0.35, 0xe63946, 0.2, live);
    perahu(root, hx + 2.4, 1.2, -0.4, 0xffc933, 2.1, live);
    perahu(root, -3.5, back - 2.3, 1.55, 0x2f9e90, 4.0, live);
    perahu(root, 4.2, back - 2.2, -1.45, 0xf2691e, 5.2, live);
    for (const s of [-1, 1]) {
      for (const z of [-hz + 0.5, 0, hz - 0.5]) {
        mesh(cyl(0.16, 0.18, 1.35, 10), 0x6b4527, stat, s * (hx + 0.42), 0.35, z);
        mesh(torus(0.19, 0.03), 0xfff4dc, stat, s * (hx + 0.42), 0.72, z).rotation.x = Math.PI / 2;
      }
      stringLights(root, new THREE.Vector3(s * (hx + 0.42), 2.1, -hz + 0.5), new THREE.Vector3(s * (hx + 0.42), 2.1, hz - 0.5), bulbs);
    }
    bambooGrove(stat, root, -hx - 3.6, back - 1.2, 6, live);
    bambooGrove(stat, root, hx + 3.6, back - 1.2, 6, live);
    cloud3D(root, -8, 6.5, -14, 1.5); cloud3D(root, 9, 7.5, -15, 1.3);
  } else if (levelId === 11) {
    /* Kebun Bambu — labirin hijau sejuk */
    mountain(root, -12, -25, 13, 8.5, 0x4a7f5f); mountain(root, 10, -27, 14, 9.5, 0x588a68);
    bambooGrove(stat, root, -hx - 1.4, -hz + 0.5, 9, live);
    bambooGrove(stat, root, hx + 1.4, -hz + 0.5, 9, live);
    bambooGrove(stat, root, -hx - 1.4, 2.5, 8, live);
    bambooGrove(stat, root, hx + 1.4, 2.5, 8, live);
    saung(stat, -4.2, back - 0.1); saung(stat, 4.2, back - 0.1);
    sawahField(stat, root, 0, back - 3.6, 16, 3.4, live);
    chicken(root, -hx + 1.0, hz + 1.1, 0.4, 'rooster', live);
    chicken(root, hx - 1.0, hz + 1.1, 2.2, 'brown', live);
    cloud3D(root, -9, 7.2, -14, 1.4); cloud3D(root, 9, 7.8, -15, 1.5);
  } else if (levelId === 12) {
    /* Alun-Alun Desa — lapangan festival luas */
    mountain(root, -14, -26, 14, 9, 0x4f7c8a); mountain(root, 11, -28, 15, 10, 0x5f8c7a);
    house(stat, -5.5, back - 0.3, 0, '#ff8e38', 3.0);
    warung(stat, 0, back - 0.3);
    house(stat, 5.5, back - 0.3, 0, '#20c4ff', 3.0);
    for (const s of [-1, 1]) {
      stringLights(root, new THREE.Vector3(s * (hx + 0.6), 2.8, -hz + 0.5), new THREE.Vector3(s * (hx + 0.6), 2.8, hz - 0.5), bulbs);
      gerobak(stat, s * (hx + 1.8), 1.8, s * 0.2, s < 0 ? 'BAKSO' : 'ES TEH', 'galon');
    }
    cloud3D(root, -10, 7.5, -14, 1.5); cloud3D(root, 8, 8.2, -16, 1.6);
  } else if (levelId === 13 || levelId === 14) {
    /* Pilah Sampah Kilat — halaman bersih dengan dua tong besar di kiri & kanan */
    mountain(root, -12, -25, 12, 8, 0x4c8266); mountain(root, 9, -27, 13, 8.5, 0x5c9074);
    house(stat, -4.5, back - 0.2, 0, '#52e046', 2.8);
    house(stat, 4.5, back - 0.2, 0, '#ffd426', 2.8);
    sawahField(stat, root, -side - 3.0, 0, 5.4, H + 2.0, live);
    sawahField(stat, root, side + 3.0, 0, 5.4, H + 2.0, live);
    bambooGrove(stat, root, -hx - 1.2, back - 0.5, 7, live);
    bambooGrove(stat, root, hx + 1.2, back - 0.5, 7, live);
    chicken(root, -2.5, hz + 1.1, 0.4, 'white', live);
    chicken(root, 2.5, hz + 1.1, 2.5, 'rooster', live);
    cloud3D(root, -8, 7.2, -14, 1.4); cloud3D(root, 8, 7.8, -15, 1.5);
  } else if (levelId === 9 || levelId === 10) {
    /* Jaga Pos Ronda — arena terbuka desa dengan Pos Ronda utama di tengah */
    mountain(root, -12, -25, 12, 9, 0x4f6478); mountain(root, 8, -28, 14, 11, 0x5d7488);
    house(stat, -5.2, back - 0.3, 0, '#f2a07b', 3.0);
    warung(stat, 0, back - 0.3);
    house(stat, 5.2, back - 0.3, 0, '#ffc933', 2.9);
    sawahField(stat, root, -side - 3.4, 0, 5.6, H + 2.4, live);
    sawahField(stat, root, side + 3.4, 0, 5.6, H + 2.4, live);
    bambooGrove(stat, root, -hx - 1.4, back - 0.6, 8, live);
    bambooGrove(stat, root, hx + 1.4, back - 0.6, 8, live);
    gerobak(stat, -hx - 1.6, 2.8, 0.2, 'AIR MINUM', 'galon');
    chicken(root, -hx + 1.4, hz + 1.0, 0.8, 'rooster', live);
    chicken(root, hx - 1.4, hz + 1.1, 2.7, 'white', live);
    /* Pos Ronda utama yang harus dijaga di tengah arena */
    posRonda(stat, 0, 0);
    for (let i = 0; i < 6; i++) tree(stat, -13 + i * 5.2, back - R(3.2, 4.8), R(1.1, 1.5));
  } else {
    const c = carousel(); c.position.set(0, 0.2, 0); c.scale.set(1, 0.82, 1); root.add(c);
    /* komidi dibuat tembus pandang sebagian agar jalur di belakang tetap terbaca */
    c.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.72; o.castShadow = false; } });
    live.push({ o: c, f: t => { c.userData.spin.rotation.y = t * 0.35; } });
    const stalls = [['SATE MADURA', '#c7321f'], ['ES DAWET', '#2e9e5b'], ['LEMPAR GELANG', '#1466be'], ['ARUM MANIS', '#e0508f']];
    stalls.forEach(([name, col], i) => {
      const g = new THREE.Group(); g.position.set(-5.4 + i * 3.6, 0, back - 0.2); stat.add(g);
      mesh(box(2.3, 0.7, 0.8, 0.04), new THREE.MeshStandardMaterial({ map: TEX.wood }), g, 0, 0.35, 0);
      for (const s of [-1.1, 1.1]) mesh(cyl(0.045, 0.045, 1.9, 8), 0xaab0b6, g, s, 0.95, 0.35);
      for (let k = 0; k < 9; k++) mesh(box(0.27, 0.07, 1.3), k % 2 ? mat(0xfff4dc) : mat(parseInt(col.slice(1), 16)), g, -1.08 + k * 0.27, 1.95, 0).rotation.x = 0.22;
      sign(name, col, '#fff4dc', 2, 0.36, g, 0, 1.62, 0.68);
      for (let k = 0; k < 8; k++) mesh(ball(0.11, 10), pick([0xffc933, 0xff5fa8, 0x6dd6ff, 0x8cf07a]), g, -0.9 + k * 0.26, 0.82, R(-0.1, 0.2));
    });
    for (const s of [-1, 1]) {
      for (const z of [-3.4, 0.4, 4]) { const p = mesh(cyl(0.06, 0.07, 2.8, 8), 0x6a6f78, stat, s * (hx + 0.9), 1.4, z); p.castShadow = false; }
      stringLights(root, new THREE.Vector3(s * (hx + 0.9), 2.75, -3.4), new THREE.Vector3(s * (hx + 0.9), 2.75, 0.4), bulbs);
      stringLights(root, new THREE.Vector3(s * (hx + 0.9), 2.75, 0.4), new THREE.Vector3(s * (hx + 0.9), 2.75, 4), bulbs);
      house(stat, s * (side + 1.8), -1, -s * Math.PI / 2, '#8a7aa8', 3.6);
    }
    stringLights(root, new THREE.Vector3(-hx - 0.9, 2.75, -3.4), new THREE.Vector3(0, 3.1, back + 0.5), bulbs);
    stringLights(root, new THREE.Vector3(0, 3.1, back + 0.5), new THREE.Vector3(hx + 0.9, 2.75, -3.4), bulbs);
    for (let i = 0; i < 8; i++) tree(stat, -15 + i * 4.3, back - R(3, 4.5), R(1.1, 1.5));
  }

  if (levelId === 15) {
    /* Stadion Mini: tribun penonton warna-warni & lampu stadion */
    for (const s of [-1, 1]) {
      for (let step = 0; step < 3; step++) {
        mesh(box(W + 1.5, 0.38, 0.68, 0.04), [0xc7321f, 0xffc933, 0x1466be][step], stat, 0, 0.22 + step * 0.36, s * (hz + 1.35 + step * 0.68));
      }
      for (const sx of [-hx - 1.1, hx + 1.1]) {
        mesh(cyl(0.11, 0.14, 4.8, 8), 0xd8e0e8, stat, sx, 2.4, s * (hz + 1.0));
        mesh(box(0.85, 0.42, 0.22, 0.03), mat(0xfffde6, { emissive: 0xffe885, emissiveIntensity: 0.9 }), stat, sx, 4.85, s * (hz + 1.0));
      }
    }
    cloud3D(root, -9, 7.5, -14, 1.4); cloud3D(root, 10, 8.2, -16, 1.6);
  } else if (levelId === 16) {
    /* Teras Rooftop: siluet gedung kota & lampu hias senja */
    const bCols = [0x3b4458, 0x485268, 0x2f384a, 0x566078];
    for (let i = -4; i <= 4; i++) {
      const bh = 3.5 + ((i * 7 + 13) % 5) * 1.4;
      const bw = 2.4 + (Math.abs(i) % 2) * 0.8;
      mesh(box(bw, bh, 2.4, 0.06), bCols[Math.abs(i) % bCols.length], stat, i * 3.1, bh / 2 - 2.2, back - 4.2 - (Math.abs(i) % 2) * 1.6);
    }
    for (const s of [-1, 1]) {
      stringLights(root, new THREE.Vector3(s * (hx + 0.5), 2.3, -hz + 0.5), new THREE.Vector3(s * (hx + 0.5), 2.3, hz - 0.5), bulbs);
    }
    cloud3D(root, -10, 7.2, -16, 1.5); cloud3D(root, 9, 8.0, -18, 1.4);
  } else if (levelId === 17) {
    /* Pesta Kolam: air biru berkilau & payung pantai tropis */
    const pool = mesh(new THREE.PlaneGeometry(120, 90), mat(0x16c2eb, { roughness: 0.08, metalness: 0.16, emissive: 0x0a6c8a, emissiveIntensity: 0.25 }), root, 0, -0.05, 0);
    pool.rotation.x = -Math.PI / 2; pool.castShadow = false;
    const umbColors = [0xff4252, 0xffc933, 0x20c4ff, 0x52e046];
    let ui = 0;
    for (const s of [-1, 1]) for (const z of [-hz + 1.2, hz - 1.2]) {
      const ux = s * (hx + 1.75);
      mesh(cyl(0.06, 0.07, 2.2, 8), 0xfff4dc, stat, ux, 1.1, z);
      mesh(cone(1.15, 0.55, 8), mat(umbColors[ui++ % umbColors.length], { roughness: 0.35 }), stat, ux, 2.25, z);
    }
    cloud3D(root, -8, 7.2, -14, 1.3); cloud3D(root, 9, 7.8, -15, 1.5);
  }
  /* Nuansa Indonesia: Bendera Merah Putih di arena komplek & kampung */
  const benderaMerahPutih = (parent, x, z, h = 2.6, ry = 0.25) => {
    const fg = new THREE.Group(); fg.position.set(x, 0, z); fg.rotation.y = ry; parent.add(fg);
    mesh(cyl(0.032, 0.045, h, 8), 0xf5f5f5, fg, 0, h / 2, 0);
    mesh(ball(0.055, 8), 0xffd426, fg, 0, h + 0.03, 0);
    mesh(box(0.84, 0.28, 0.025), mat(0xd81f26, { roughness: 0.65 }), fg, 0.44, h - 0.16, 0);
    mesh(box(0.84, 0.28, 0.025), mat(0xfffdf8, { roughness: 0.65 }), fg, 0.44, h - 0.44, 0);
  };
  if ([1, 4, 7, 8, 9, 10, 12, 13, 14, 15].includes(levelId)) {
    benderaMerahPutih(stat, -hx - 1.15, -hz + 0.6, 2.75, 0.18);
    benderaMerahPutih(stat, hx + 1.15, -hz + 0.6, 2.75, -0.18);
    if ([1, 9, 10, 15].includes(levelId)) {
      benderaMerahPutih(stat, -hx - 1.35, hz - 0.9, 2.45, 0.28);
      benderaMerahPutih(stat, hx + 1.35, hz - 0.9, 2.45, -0.28);
    }
  }
  let vendor = null;
  if (levelId === 1) {
    vendor = new THREE.Group(); vendor.position.set(-20, 0, hz + 1.7); root.add(vendor);
    mesh(box(0.9, 0.55, 0.6, 0.05), 0x2e9e5b, vendor, 0, 0.55, 0);
    mesh(box(0.8, 0.45, 0.5), mat(0xbfe3ff, { transparent: true, opacity: 0.45, roughness: 0.1 }), vendor, 0, 1.05, 0);
    mesh(box(1.05, 0.09, 0.75, 0.03), 0xc7321f, vendor, 0, 1.33, 0);
    sign('BAKSO MAS YONO', '#fff4dc', '#c7321f', 0.85, 0.2, vendor, 0, 0.6, 0.31);
    for (const s of [-0.3, 0.3]) mesh(torus(0.19, 0.04), 0x222222, vendor, s, 0.22, 0.32);
    mesh(capsule(0.19, 0.34), 0x8a6fb0, vendor, -0.8, 0.62, 0);
    mesh(ball(0.19), 0xb9784e, vendor, -0.8, 1.12, 0);
    mesh(cone(0.27, 0.16, 16), 0xd8b25a, vendor, -0.8, 1.34, 0);
    mesh(capsule(0.1, 0.2), 0x333a4a, vendor, -0.8, 0.2, 0);
  }

  const baked = bake(stat);
  root.add(baked);
  /* beacon panah 3D penunjuk tujuan */
  const beacon = new THREE.Group();
  beacon.visible = false;
  const bRing = mesh(torus(0.62, 0.065), new THREE.MeshStandardMaterial({ color: 0xffd426, emissive: 0xffa800, emissiveIntensity: 0.9, roughness: 0.2 }), beacon, 0, 0.07, 0);
  bRing.rotation.x = Math.PI / 2;
  const bArrow = mesh(cone(0.32, 0.68, 4), new THREE.MeshStandardMaterial({ color: 0x20e5ff, emissive: 0x00a8e8, emissiveIntensity: 0.85, roughness: 0.15 }), beacon, 0, 1.85, 0);
  bArrow.rotation.x = Math.PI;
  beacon.userData = { ring: bRing, arrow: bArrow };
  root.add(beacon);

  /* ring HP Pos Ronda (khusus mode Jaga Pos) */
  let posRing = null;
  if (levelId === 9 || levelId === 10) {
    posRing = mesh(torus(1.25, 0.095), new THREE.MeshStandardMaterial({ color: 0x52e046, emissive: 0x2bb820, emissiveIntensity: 0.9, roughness: 0.2 }), root, 0, 0.06, 0);
    posRing.rotation.x = Math.PI / 2;
  }

  __deco(root, W, H);
  return { root, bulbs, live, theme: th, vendor, W, H, beacon, posRing, geyserMeshes };
}

/* === V27: Interactive 3D Props (Barrel, Gate, Switch, Sprinkler, Gerobak Sayur) === */
function makeBarrelMesh() {
  const g = new THREE.Group();
  const body = new THREE.Group(); g.add(body);
  mesh(cyl(0.32, 0.32, 0.72, 16), mat(0x1e78d6, { roughness: 0.38, metalness: 0.1 }), body, 0, 0.36, 0);
  for (const ry of [0.16, 0.36, 0.56]) {
    const hoop = mesh(torus(0.325, 0.025, 8, 18), mat(0xffc933, { roughness: 0.4, metalness: 0.25 }), body, 0, ry, 0);
    hoop.rotation.x = Math.PI / 2;
  }
  mesh(cyl(0.30, 0.30, 0.05, 14), mat(0x104c91, { roughness: 0.3 }), body, 0, 0.73, 0);
  mesh(cyl(0.06, 0.06, 0.08, 10), mat(0xe8402c, { roughness: 0.3 }), body, 0.13, 0.77, 0.08);
  g.userData = { body };
  return g;
}
function makeGateMesh() {
  const g = new THREE.Group();
  for (const sx of [-0.46, 0.46]) mesh(box(0.14, 0.85, 0.18, 0.02), mat(0x5b6b7a, { roughness: 0.7 }), g, sx, 0.425, 0);
  const bar = new THREE.Group(); g.add(bar);
  mesh(box(0.84, 0.56, 0.14, 0.02), mat(0xf47920, { roughness: 0.42 }), bar, 0, 0.30, 0);
  for (const sx of [-0.26, 0, 0.26]) mesh(box(0.11, 0.58, 0.16, 0.01), mat(0xffffff, { roughness: 0.3 }), bar, sx, 0.30, 0);
  const lamp = mesh(ball(0.09, 10), mat(0x34d399, { emissive: 0x10b981, emissiveIntensity: 0.7 }), g, 0, 0.92, 0);
  g.userData = { bar, lamp };
  return g;
}
function makeSwitchMesh() {
  const g = new THREE.Group();
  mesh(cyl(0.36, 0.42, 0.08, 16), mat(0x334155, { roughness: 0.6 }), g, 0, 0.04, 0);
  const pad = mesh(cyl(0.27, 0.27, 0.09, 16), mat(0x22c55e, { emissive: 0x15803d, emissiveIntensity: 0.55, roughness: 0.25 }), g, 0, 0.10, 0);
  g.userData = { pad };
  return g;
}
function makeSprinklerMesh() {
  const g = new THREE.Group();
  mesh(cyl(0.16, 0.22, 0.12, 12), mat(0x475569, { roughness: 0.5 }), g, 0, 0.06, 0);
  const head = new THREE.Group(); head.position.set(0, 0.20, 0); g.add(head);
  mesh(cyl(0.055, 0.07, 0.18, 10), mat(0xd97706, { metalness: 0.6, roughness: 0.25 }), head, 0, 0, 0);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    const arm = mesh(cyl(0.025, 0.025, 0.32, 8), mat(0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.4 }), head, Math.cos(a) * 0.14, 0.06, Math.sin(a) * 0.14);
    arm.rotation.z = Math.PI / 2; arm.rotation.y = -a;
  }
  g.userData = { head };
  return g;
}
function makeSayurCartMesh() {
  const g = new THREE.Group();
  mesh(box(1.15, 0.42, 0.72, 0.04), mat(0x9a6434, { roughness: 0.78 }), g, 0, 0.44, 0);
  mesh(box(1.24, 0.08, 0.80, 0.02), mat(0x16a34a, { roughness: 0.5 }), g, 0, 0.96, 0);
  for (const sx of [-0.52, 0.52]) for (const sz of [-0.30, 0.30]) mesh(cyl(0.03, 0.03, 0.38, 8), mat(0x6b4527), g, sx, 0.78, sz);
  for (const sz of [-0.38, 0.38]) { const w = mesh(cyl(0.20, 0.20, 0.07, 14), mat(0x22262a), g, 0, 0.20, sz); w.rotation.x = Math.PI / 2; }
  // Colorful veggies inside cart
  for (let i = 0; i < 5; i++) {
    mesh(ball(0.11, 8), mat([0x22c55e, 0xef4444, 0xf97316, 0xeab308, 0x84cc16][i]), g, -0.36 + i * 0.18, 0.68, (i % 2 === 0 ? -0.1 : 0.1));
  }
  return g;
}
