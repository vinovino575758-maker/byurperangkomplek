import * as THREE from 'three';

export interface ProceduralTextures {
  pavingMap: THREE.CanvasTexture;
  pavingBump: THREE.CanvasTexture;
  cementMap: THREE.CanvasTexture;
  cementBump: THREE.CanvasTexture;
  terraceMap: THREE.CanvasTexture;
  mudMap: THREE.CanvasTexture;
  mudRough: THREE.CanvasTexture;
  cardboardMap: THREE.CanvasTexture;
  cardboardBump: THREE.CanvasTexture;
  crateWoodMap: THREE.CanvasTexture;
  wallPlasterMap: THREE.CanvasTexture;
  wallPlasterBump: THREE.CanvasTexture;
  roofTileMap: THREE.CanvasTexture;
  roofTileBump: THREE.CanvasTexture;
  tinMap: THREE.CanvasTexture;
  drumMap: THREE.CanvasTexture;
  fabricBump: THREE.CanvasTexture;
  sarungMap: THREE.CanvasTexture;
  jersey7Map: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  hazardBorder: THREE.CanvasTexture;
  puddleMap: THREE.CanvasTexture;
  warungSign: THREE.CanvasTexture;
  posRondaSign: THREE.CanvasTexture;
  pasarSign: THREE.CanvasTexture;
  skyHalaman: THREE.CanvasTexture;
  skyGang: THREE.CanvasTexture;
  skyVoli: THREE.CanvasTexture;
  skyPasar: THREE.CanvasTexture;
  knitGreyMap: THREE.CanvasTexture;
  knitWarmMap: THREE.CanvasTexture;
  knitBump: THREE.CanvasTexture;
  hoodieNavyMap: THREE.CanvasTexture;
  hoodiePurpleMap: THREE.CanvasTexture;
  suitMap: THREE.CanvasTexture;
  tabbyFurMap: THREE.CanvasTexture;
  stubbleMap: THREE.CanvasTexture;
  flannelRedMap: THREE.CanvasTexture;
  graphicTeeMap: THREE.CanvasTexture;
  cargoMap: THREE.CanvasTexture;
  denimMap: THREE.CanvasTexture;
  knitBumpGray: THREE.CanvasTexture;
  fannyPackMap: THREE.CanvasTexture;
  blushDecal: THREE.CanvasTexture;
  smileWideDecal: THREE.CanvasTexture;
  stubbleDecal: THREE.CanvasTexture;
  ninoLogoDecal: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function finalizeTex(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = Math.max(1, Math.min(8, anisotropy));
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

function noiseDots(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  count: number,
  colors: string[],
  minR = 0.5,
  maxR = 2.4,
  seed = 1,
): void {
  let s = seed | 0;
  const rnd = () => {
    s = (s * 1664525 + 1013904223) | 0;
    return ((s >>> 0) % 10000) / 10000;
  };
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
    const r = minR + rnd() * (maxR - minR);
    ctx.beginPath();
    ctx.arc(rnd() * w, rnd() * h, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function makeSkyTexture(topHex: string, midHex: string, bottomHex: string, sunGlowHex?: string, stars = false): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, topHex);
  g.addColorStop(0.55, midHex);
  g.addColorStop(1, bottomHex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  if (sunGlowHex) {
    const sg = ctx.createRadialGradient(130, 155, 6, 130, 155, 145);
    sg.addColorStop(0, sunGlowHex);
    sg.addColorStop(1, 'rgba(255,200,140,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, 512, 256);
  }

  if (stars) {
    noiseDots(ctx, 512, 170, 95, ['rgba(255,248,220,0.85)', 'rgba(200,220,255,0.6)'], 0.6, 1.8, 77);
  } else {
    // Awan lembut bergaris
    ctx.fillStyle = 'rgba(255,250,242,0.18)';
    for (let i = 0; i < 9; i++) {
      const cx = (i * 68 + 20) % 512;
      const cy = 60 + (i % 3) * 32;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 48 + (i % 3) * 14, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeSignTexture(
  bg: string,
  border: string,
  title: string,
  subtitle: string,
  textColor: string,
  accent: string,
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 192);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 192);
  // Subtle wood/weather texture
  noiseDots(ctx, 512, 192, 350, ['rgba(0,0,0,0.06)', 'rgba(255,255,255,0.05)'], 1, 3.5, 42);
  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 492, 172);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 468, 148);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = textColor;
  ctx.font = 'bold 54px "Lilita One", Impact, sans-serif';
  ctx.fillText(title, 256, 80);

  ctx.fillStyle = accent;
  ctx.font = 'bold 28px "Nunito", sans-serif';
  ctx.fillText(subtitle, 256, 136);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures(renderer: THREE.WebGLRenderer): ProceduralTextures {
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const created: THREE.CanvasTexture[] = [];
  const reg = <T extends THREE.CanvasTexture>(t: T): T => {
    created.push(t);
    return t;
  };

  // 1. Paving block Gang Melati (albedo + bump)
  const [pavC, pav] = makeCanvas(256, 256);
  const [pavBC, pavB] = makeCanvas(256, 256);
  pav.fillStyle = '#5c584e';
  pav.fillRect(0, 0, 256, 256);
  pavB.fillStyle = '#202020';
  pavB.fillRect(0, 0, 256, 256);
  const brickColors = ['#9c9488', '#a89f92', '#8e867c', '#b0a698', '#969086'];
  for (let row = 0; row < 8; row++) {
    const off = (row % 2) * 32;
    for (let col = -1; col < 5; col++) {
      const x = col * 64 + off + 3;
      const y = row * 32 + 3;
      pav.fillStyle = brickColors[(row * 7 + col * 3 + 16) % brickColors.length];
      pav.fillRect(x, y, 58, 26);
      pavB.fillStyle = '#d8d8d8';
      pavB.fillRect(x, y, 58, 26);
    }
  }
  // Subtle moss in paving crevices
  noiseDots(pav, 256, 256, 180, ['rgba(78,108,62,0.28)', 'rgba(65,90,48,0.2)'], 1, 3.2, 101);
  noiseDots(pav, 256, 256, 420, ['rgba(0,0,0,0.08)', 'rgba(255,248,232,0.08)'], 0.6, 1.8, 102);
  noiseDots(pavB, 256, 256, 450, ['rgba(120,120,120,0.3)', 'rgba(255,255,255,0.2)'], 0.6, 1.8, 103);
  const pavingMap = reg(finalizeTex(pavC, true, aniso));
  const pavingBump = reg(finalizeTex(pavBC, false, aniso));

  // 2. Semen retak Lapangan Voli
  const [cemC, cem] = makeCanvas(256, 256);
  const [cemBC, cemB] = makeCanvas(256, 256);
  cem.fillStyle = '#929690';
  cem.fillRect(0, 0, 256, 256);
  cemB.fillStyle = '#b0b0b0';
  cemB.fillRect(0, 0, 256, 256);
  noiseDots(cem, 256, 256, 900, ['rgba(68,72,66,0.16)', 'rgba(218,220,210,0.14)', 'rgba(84,104,64,0.12)'], 0.8, 3.2, 201);
  noiseDots(cemB, 256, 256, 900, ['rgba(60,60,60,0.25)', 'rgba(240,240,240,0.2)'], 0.8, 2.5, 202);
  // Retakan halus
  cem.strokeStyle = 'rgba(54,58,52,0.45)';
  cem.lineWidth = 1.6;
  cem.beginPath();
  cem.moveTo(24, 12);
  cem.lineTo(80, 66);
  cem.lineTo(96, 118);
  cem.lineTo(152, 165);
  cem.stroke();
  cemB.strokeStyle = '#303030';
  cemB.lineWidth = 2;
  cemB.beginPath();
  cemB.moveTo(24, 12);
  cemB.lineTo(80, 66);
  cemB.lineTo(96, 118);
  cemB.lineTo(152, 165);
  cemB.stroke();
  const cementMap = reg(finalizeTex(cemC, true, aniso));
  const cementBump = reg(finalizeTex(cemBC, false, aniso));

  // 3. Keramik Teras Halaman Ucup
  const [terC, ter] = makeCanvas(256, 256);
  ter.fillStyle = '#9c9586';
  ter.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      ter.fillStyle = (r + c) % 2 === 0 ? '#dcd4c2' : '#cfc5b0';
      ter.fillRect(c * 128 + 5, r * 128 + 5, 118, 118);
    }
  }
  noiseDots(ter, 256, 256, 280, ['rgba(120,108,88,0.1)', 'rgba(255,255,250,0.16)'], 0.8, 2.8, 301);
  const terraceMap = reg(finalizeTex(terC, true, aniso));

  // 4. Tanah Becek Pasar Malam
  const [mudC, mud] = makeCanvas(256, 256);
  const [mudRC, mudR] = makeCanvas(256, 256);
  mud.fillStyle = '#47424a';
  mud.fillRect(0, 0, 256, 256);
  mudR.fillStyle = '#b0b0b0';
  mudR.fillRect(0, 0, 256, 256);
  noiseDots(mud, 256, 256, 700, ['rgba(32,28,36,0.45)', 'rgba(98,88,82,0.28)', 'rgba(54,49,58,0.35)'], 1, 5, 401);
  // Bercak mengilap lembab pada roughness map
  noiseDots(mudR, 256, 256, 90, ['rgba(45,45,45,0.65)', 'rgba(210,210,210,0.4)'], 6, 24, 402);
  const mudMap = reg(finalizeTex(mudC, true, aniso));
  const mudRough = reg(finalizeTex(mudRC, false, aniso));

  // 5. Kardus Mi Instan (serat, lakban, teks kuas)
  const [karC, kar] = makeCanvas(256, 256);
  const [karBC, karB] = makeCanvas(256, 256);
  kar.fillStyle = '#bf8952';
  kar.fillRect(0, 0, 256, 256);
  karB.fillStyle = '#909090';
  karB.fillRect(0, 0, 256, 256);
  // Serat horizontal kardus bergelombang
  for (let y = 0; y < 256; y += 6) {
    kar.fillStyle = y % 12 === 0 ? 'rgba(92,56,28,0.1)' : 'rgba(245,205,152,0.08)';
    kar.fillRect(0, y, 256, 3);
    karB.fillStyle = y % 12 === 0 ? '#707070' : '#b2b2b2';
    karB.fillRect(0, y, 256, 3);
  }
  // Lakban cokelat muda
  kar.fillStyle = 'rgba(224,186,120,0.92)';
  kar.fillRect(108, 0, 40, 256);
  kar.fillStyle = 'rgba(210,170,104,0.85)';
  kar.fillRect(0, 114, 256, 28);
  // Label cetak warung
  kar.fillStyle = '#7d3a24';
  kar.fillRect(18, 28, 76, 34);
  kar.fillStyle = '#fff4dc';
  kar.font = 'bold 18px "Nunito", sans-serif';
  kar.textAlign = 'center';
  kar.fillText('MI SORE', 56, 51);
  // Panah atas kardus
  kar.fillStyle = '#5c3c22';
  kar.fillRect(182, 198, 42, 4);
  kar.beginPath();
  kar.moveTo(192, 192);
  kar.lineTo(186, 178);
  kar.lineTo(198, 178);
  kar.fill();
  noiseDots(kar, 256, 256, 300, ['rgba(70,40,18,0.16)', 'rgba(255,220,170,0.12)'], 0.6, 2.2, 501);
  const cardboardMap = reg(finalizeTex(karC, true, aniso));
  const cardboardBump = reg(finalizeTex(karBC, false, aniso));

  // 6. Peti kayu
  const [wdC, wd] = makeCanvas(256, 256);
  wd.fillStyle = '#6c492c';
  wd.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 4; i++) {
    wd.fillStyle = i % 2 === 0 ? '#a87c4f' : '#9c7044';
    wd.fillRect(8, i * 62 + 8, 240, 48);
    // Paku
    wd.fillStyle = '#332820';
    wd.beginPath();
    wd.arc(22, i * 62 + 32, 4, 0, Math.PI * 2);
    wd.arc(234, i * 62 + 32, 4, 0, Math.PI * 2);
    wd.fill();
  }
  noiseDots(wd, 256, 256, 360, ['rgba(42,26,12,0.2)', 'rgba(220,180,126,0.1)'], 0.8, 2.5, 601);
  const crateWoodMap = reg(finalizeTex(wdC, true, aniso));

  // 7. Tembok plester tua berlumut
  const [wlC, wl] = makeCanvas(256, 256);
  const [wlBC, wlB] = makeCanvas(256, 256);
  wl.fillStyle = '#e7ddc6';
  wl.fillRect(0, 0, 256, 256);
  wlB.fillStyle = '#a0a0a0';
  wlB.fillRect(0, 0, 256, 256);
  // Gradien lembab & lumut bawah
  const mg = wl.createLinearGradient(0, 180, 0, 256);
  mg.addColorStop(0, 'rgba(92,102,68,0)');
  mg.addColorStop(1, 'rgba(72,82,52,0.45)');
  wl.fillStyle = mg;
  wl.fillRect(0, 180, 256, 76);
  noiseDots(wl, 256, 256, 480, ['rgba(120,104,80,0.12)', 'rgba(255,250,240,0.18)', 'rgba(94,76,62,0.1)'], 1, 5, 701);
  noiseDots(wlB, 256, 256, 480, ['rgba(70,70,70,0.25)', 'rgba(200,200,200,0.25)'], 1, 3, 702);
  const wallPlasterMap = reg(finalizeTex(wlC, true, aniso));
  const wallPlasterBump = reg(finalizeTex(wlBC, false, aniso));

  // 8. Genteng terakota
  const [rfC, rf] = makeCanvas(256, 256);
  const [rfBC, rfB] = makeCanvas(256, 256);
  rf.fillStyle = '#8b3e2b';
  rf.fillRect(0, 0, 256, 256);
  rfB.fillStyle = '#606060';
  rfB.fillRect(0, 0, 256, 256);
  const tileCols = ['#b55336', '#c2603d', '#9e462d', '#ad4e32', '#8f3f2a'];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const col = tileCols[(r * 5 + c * 3) % tileCols.length];
      rf.fillStyle = col;
      rf.fillRect(c * 32 + 2, r * 32 + 2, 28, 28);
      rf.fillStyle = 'rgba(0,0,0,0.18)';
      rf.fillRect(c * 32 + 2, r * 32 + 26, 28, 4);
      rfB.fillStyle = '#d4d4d4';
      rfB.fillRect(c * 32 + 4, r * 32 + 2, 24, 24);
    }
  }
  const roofTileMap = reg(finalizeTex(rfC, true, aniso, 2, 1));
  const roofTileBump = reg(finalizeTex(rfBC, false, aniso, 2, 1));

  // 9. Seng berkarat
  const [tnC, tn] = makeCanvas(256, 256);
  tn.fillStyle = '#8c969f';
  tn.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 16) {
    tn.fillStyle = x % 32 === 0 ? 'rgba(255,255,255,0.16)' : 'rgba(20,28,36,0.18)';
    tn.fillRect(x, 0, 8, 256);
  }
  noiseDots(tn, 256, 256, 220, ['rgba(156,74,38,0.34)', 'rgba(122,52,24,0.28)'], 1, 7, 901);
  const tinMap = reg(finalizeTex(tnC, true, aniso));

  // 10. Drum bekas pot
  const [drC, dr] = makeCanvas(256, 256);
  dr.fillStyle = '#b95a35';
  dr.fillRect(0, 0, 256, 256);
  dr.fillStyle = '#8f4024';
  dr.fillRect(0, 74, 256, 14);
  dr.fillRect(0, 168, 256, 14);
  noiseDots(dr, 256, 256, 260, ['rgba(80,38,20,0.28)', 'rgba(232,162,102,0.16)'], 1, 5, 1001);
  const drumMap = reg(finalizeTex(drC, true, aniso));

  // 11. Anyaman kain (bump)
  const [fbC, fb] = makeCanvas(128, 128);
  fb.fillStyle = '#808080';
  fb.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    fb.fillStyle = '#9a9a9a';
    fb.fillRect(0, y, 128, 2);
  }
  for (let x = 0; x < 128; x += 4) {
    fb.fillStyle = 'rgba(70,70,70,0.5)';
    fb.fillRect(x, 0, 2, 128);
  }
  const fabricBump = reg(finalizeTex(fbC, false, aniso, 2, 2));

  // 12. Sarung kotak-kotak Ucup
  const [srC, sr] = makeCanvas(128, 128);
  sr.fillStyle = '#1f6a48';
  sr.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i += 32) {
    sr.fillStyle = 'rgba(255,201,51,0.55)';
    sr.fillRect(i, 0, 8, 128);
    sr.fillRect(0, i, 128, 8);
    sr.fillStyle = 'rgba(20,36,61,0.45)';
    sr.fillRect(i + 16, 0, 6, 128);
    sr.fillRect(0, i + 16, 128, 6);
  }
  const sarungMap = reg(finalizeTex(srC, true, aniso));

  // 13. Jersei Bagas #7
  const [jsC, js] = makeCanvas(128, 128);
  js.fillStyle = '#c7321f';
  js.fillRect(0, 0, 128, 128);
  js.fillStyle = 'rgba(255,244,220,0.92)';
  js.fillRect(0, 16, 128, 12);
  js.font = 'bold 62px "Lilita One", Impact, sans-serif';
  js.textAlign = 'center';
  js.textBaseline = 'middle';
  js.fillText('7', 64, 76);
  const jersey7Map = reg(finalizeTex(jsC, true, aniso));

  // 14. Contact Shadow radial
  const [csC, cs] = makeCanvas(128, 128);
  const csg = cs.createRadialGradient(64, 64, 6, 64, 64, 62);
  csg.addColorStop(0, 'rgba(10, 18, 32, 0.58)');
  csg.addColorStop(0.6, 'rgba(10, 18, 32, 0.24)');
  csg.addColorStop(1, 'rgba(10, 18, 32, 0)');
  cs.fillStyle = csg;
  cs.fillRect(0, 0, 128, 128);
  const contactShadow = reg(new THREE.CanvasTexture(csC));
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  // 15. Tepi putih terang penanda bahaya (wajib terbaca saat basah & gelap)
  const [hzC, hz] = makeCanvas(128, 128);
  hz.clearRect(0, 0, 128, 128);
  hz.fillStyle = 'rgba(47, 184, 255, 0.28)';
  hz.fillRect(6, 6, 116, 116);
  hz.strokeStyle = 'rgba(255, 255, 255, 0.96)';
  hz.lineWidth = 10;
  hz.strokeRect(8, 8, 112, 112);
  hz.fillStyle = 'rgba(255, 255, 255, 0.48)';
  hz.beginPath();
  hz.moveTo(64, 34);
  hz.lineTo(94, 64);
  hz.lineTo(64, 94);
  hz.lineTo(34, 64);
  hz.closePath();
  hz.fill();
  const hazardBorder = reg(new THREE.CanvasTexture(hzC));
  hazardBorder.colorSpace = THREE.SRGBColorSpace;

  // 16. Genangan air organik
  const [pdC, pd] = makeCanvas(128, 128);
  pd.clearRect(0, 0, 128, 128);
  const pg = pd.createRadialGradient(64, 64, 12, 64, 64, 58);
  pg.addColorStop(0, 'rgba(42, 152, 224, 0.85)');
  pg.addColorStop(0.72, 'rgba(28, 124, 198, 0.65)');
  pg.addColorStop(1, 'rgba(28, 124, 198, 0)');
  pd.fillStyle = pg;
  pd.beginPath();
  pd.ellipse(64, 64, 56, 48, 0.2, 0, Math.PI * 2);
  pd.fill();
  pd.strokeStyle = 'rgba(210, 244, 255, 0.55)';
  pd.lineWidth = 3;
  pd.beginPath();
  pd.ellipse(54, 54, 28, 22, -0.2, 0.3, 2.2);
  pd.stroke();
  const puddleMap = reg(new THREE.CanvasTexture(pdC));
  puddleMap.colorSpace = THREE.SRGBColorSpace;

  // 17. Papan nama khas Indonesia
  const warungSign = reg(makeSignTexture('#1466be', '#ffc933', 'WARUNG BU SUM', 'ES TEH · GORENGAN · MI', '#fff4dc', '#ffc933'));
  const posRondaSign = reg(makeSignTexture('#fff4dc', '#14243d', 'POS RONDA RT 04', 'GRIYA SUMBER ASRI', '#14243d', '#c7321f'));
  const pasarSign = reg(makeSignTexture('#241a3f', '#ffc933', 'PASAR MALAM', 'MALAM LIBURAN · BUKA', '#ffc933', '#ff7fb0'));

  // 18. Langit backdrop per level
  const skyHalaman = reg(makeSkyTexture('#2f7de0', '#8bc6ff', '#e7f5ff', 'rgba(255,250,220,0.8)'));
  const skyGang = reg(makeSkyTexture('#3861a8', '#e69b75', '#ffd7a0', 'rgba(255,214,132,0.85)'));
  const skyVoli = reg(makeSkyTexture('#2d3f59', '#6e7b8e', '#d6a47d', 'rgba(255,196,120,0.65)'));
  const skyPasar = reg(makeSkyTexture('#0c1328', '#1d2144', '#392c54', undefined, true));

  // 19. Tekstur Kardigan Rajut Kabel (gaya Pak Bara: abu & krem-oranye)
  const makeKnitPair = (baseHex: string, lightHex: string, darkHex: string, drawBump: boolean) => {
    const [kc, k] = makeCanvas(256, 256);
    k.fillStyle = baseHex;
    k.fillRect(0, 0, 256, 256);
    for (let x = 0; x < 256; x += 16) {
      for (let y = 0; y < 256; y += 12) {
        k.strokeStyle = (Math.floor(x / 16) % 2 === 0) ? lightHex : darkHex;
        k.lineWidth = 2.6;
        k.beginPath();
        k.moveTo(x + 2, y);
        k.lineTo(x + 8, y + 9);
        k.lineTo(x + 14, y);
        k.stroke();
      }
      if (Math.floor(x / 16) % 4 === 0) {
        k.fillStyle = 'rgba(0,0,0,0.08)';
        k.fillRect(x, 0, 2, 256);
      }
    }
    noiseDots(k, 256, 256, 240, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.06)'], 0.6, 1.8, 1201);
    return reg(finalizeTex(kc, !drawBump, aniso, 1.4, 1.4));
  };
  const knitGreyMap = makeKnitPair('#9a9ea6', '#bfc4cc', '#6f737c', false);
  const knitWarmMap = makeKnitPair('#f28c4b', '#ffb57d', '#c45b24', false);
  const knitBump = makeKnitPair('#808080', '#eaeaea', '#343434', true);

  // 20. Tekstur Fleece Hoodie + jahitan & emblem (gaya Nino untuk Abdul & Tika)
  const makeHoodieTex = (bgHex: string, seamHex: string, badgeText: string) => {
    const [hc, h] = makeCanvas(256, 256);
    h.fillStyle = bgHex;
    h.fillRect(0, 0, 256, 256);
    // Anyaman lembut fleece
    noiseDots(h, 256, 256, 520, ['rgba(255,255,255,0.04)', 'rgba(0,0,0,0.07)'], 0.6, 1.8, 1301);
    // Garis jahitan bahu & saku kanguru
    h.strokeStyle = seamHex;
    h.lineWidth = 3;
    h.beginPath();
    h.moveTo(0, 56);
    h.quadraticCurveTo(128, 72, 256, 56);
    h.stroke();
    h.beginPath();
    h.moveTo(46, 246);
    h.lineTo(66, 170);
    h.lineTo(190, 170);
    h.lineTo(210, 246);
    h.stroke();
    // Emblem dada halus
    h.fillStyle = 'rgba(255,255,255,0.88)';
    h.font = 'bold 28px "Nunito", sans-serif';
    h.textAlign = 'center';
    h.fillText(badgeText, 184, 118);
    return reg(finalizeTex(hc, true, aniso));
  };
  const hoodieNavyMap = makeHoodieTex('#1f3254', 'rgba(12,18,32,0.55)', 'NR');
  const hoodiePurpleMap = makeHoodieTex('#583482', 'rgba(30,14,50,0.55)', 'TK');

  // 21. Tekstur Wol Jas Rapi + Saku Dada (gaya Radi untuk Bagas)
  const [stC, st] = makeCanvas(256, 256);
  st.fillStyle = '#473634';
  st.fillRect(0, 0, 256, 256);
  // Subtle diagonal twill weave
  st.strokeStyle = 'rgba(255,235,220,0.04)';
  st.lineWidth = 2;
  for (let i = -256; i < 512; i += 8) {
    st.beginPath();
    st.moveTo(i, 0);
    st.lineTo(i + 256, 256);
    st.stroke();
  }
  noiseDots(st, 256, 256, 280, ['rgba(0,0,0,0.07)', 'rgba(255,240,220,0.04)'], 0.8, 2.0, 1401);
  // Crimson pocket square accent
  st.fillStyle = '#c7321f';
  st.fillRect(166, 98, 28, 12);
  const suitMap = reg(finalizeTex(stC, true, aniso));

  // 22. Tekstur Bulu Belang Kucing Abu (gaya ABU referensi)
  const [abC, ab] = makeCanvas(256, 256);
  const abGrad = ab.createLinearGradient(0, 0, 0, 256);
  abGrad.addColorStop(0, '#eb923c');
  abGrad.addColorStop(0.65, '#df7d28');
  abGrad.addColorStop(1, '#c96b1f');
  ab.fillStyle = abGrad;
  ab.fillRect(0, 0, 256, 256);
  // Belang harimau melengkung lembut
  ab.fillStyle = 'rgba(168, 72, 18, 0.55)';
  for (let y = 18; y < 250; y += 34) {
    ab.beginPath();
    ab.ellipse(128, y, 108, 9, 0, 0, Math.PI * 2);
    ab.fill();
  }
  noiseDots(ab, 256, 256, 480, ['rgba(255,216,162,0.18)', 'rgba(148,60,14,0.14)'], 0.8, 2.4, 1501);
  const tabbyFurMap = reg(finalizeTex(abC, true, aniso));

  // 23. Tekstur Janggut Tipis / Stubble (Pak Darto gaya Pak Bara)
  const [sbC, sb] = makeCanvas(128, 128);
  sb.clearRect(0, 0, 128, 128);
  noiseDots(sb, 128, 128, 620, ['rgba(48,34,26,0.42)', 'rgba(72,54,42,0.28)'], 0.5, 1.35, 1601);
  const stubbleMap = reg(finalizeTex(sbC, true, aniso));

  // 24. Tekstur Kemeja Flanel Kotak-Kotak Merah Hitam (Bagas turnaround baru)
  const [flC, fl] = makeCanvas(256, 256);
  fl.fillStyle = '#9e2620';
  fl.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 32) {
    fl.fillStyle = 'rgba(24, 14, 16, 0.55)';
    fl.fillRect(i, 0, 14, 256);
    fl.fillRect(0, i, 256, 14);
    fl.fillStyle = 'rgba(218, 68, 52, 0.42)';
    fl.fillRect(i + 18, 0, 6, 256);
    fl.fillRect(0, i + 18, 256, 6);
  }
  fl.fillStyle = 'rgba(255, 224, 200, 0.08)';
  for (let i = 0; i < 256; i += 4) {
    fl.fillRect(i, 0, 1, 256);
    fl.fillRect(0, i, 256, 1);
  }
  const flannelRedMap = reg(finalizeTex(flC, true, aniso, 2.2, 2.2));

  // 25. Kaos Dalam Hitam Bergrafis Putih (Bagas)
  const [gtC, gt] = makeCanvas(256, 256);
  gt.fillStyle = '#2d2d34';
  gt.fillRect(0, 0, 256, 256);
  noiseDots(gt, 256, 256, 300, ['rgba(255,255,255,0.04)', 'rgba(0,0,0,0.08)'], 0.8, 2, 1701);
  gt.fillStyle = 'rgba(245, 242, 236, 0.88)';
  gt.textAlign = 'center';
  gt.save();
  gt.translate(128, 128);
  gt.rotate(-0.08);
  gt.font = 'bold 34px "Nunito", sans-serif';
  gt.fillText('PLAY', 0, -22);
  gt.font = 'bold 28px "Lilita One", sans-serif';
  gt.fillText('HARD', 0, 14);
  gt.strokeStyle = 'rgba(245,242,236,0.75)';
  gt.lineWidth = 4;
  gt.beginPath();
  gt.moveTo(-46, 28);
  gt.quadraticCurveTo(0, 42, 48, 26);
  gt.stroke();
  gt.restore();
  const graphicTeeMap = reg(finalizeTex(gtC, true, aniso, 1, 1));

  // 26. Tekstur Celana Kargo Khaki (Bagas)
  const [cgC, cg] = makeCanvas(256, 256);
  cg.fillStyle = '#a8926e';
  cg.fillRect(0, 0, 256, 256);
  cg.strokeStyle = 'rgba(65,48,28,0.08)';
  cg.lineWidth = 2;
  for (let i = -256; i < 512; i += 6) {
    cg.beginPath();
    cg.moveTo(i, 0);
    cg.lineTo(i + 256, 256);
    cg.stroke();
  }
  noiseDots(cg, 256, 256, 360, ['rgba(60,42,24,0.09)', 'rgba(255,240,210,0.07)'], 0.8, 2.2, 1801);
  const cargoMap = reg(finalizeTex(cgC, true, aniso, 2, 2));

  // 27. Tekstur Denim Biru (Laras / Tika)
  const [dnC, dn] = makeCanvas(256, 256);
  dn.fillStyle = '#3d587c';
  dn.fillRect(0, 0, 256, 256);
  dn.strokeStyle = 'rgba(210,230,255,0.09)';
  dn.lineWidth = 1.5;
  for (let i = -256; i < 512; i += 5) {
    dn.beginPath();
    dn.moveTo(i, 0);
    dn.lineTo(i + 256, 256);
    dn.stroke();
  }
  noiseDots(dn, 256, 256, 480, ['rgba(20,30,52,0.12)', 'rgba(220,236,255,0.09)'], 0.7, 2.2, 1901);
  const denimMap = reg(finalizeTex(dnC, true, aniso, 2, 2));

  // 28. Bump Map Rajut V-Stitch persis figur.js (grayscale NoColorSpace)
  const [kgC, kg] = makeCanvas(256, 256);
  kg.fillStyle = '#808080';
  kg.fillRect(0, 0, 256, 256);
  kg.lineCap = 'round';
  for (let x = 0; x < 256; x += 32) {
    for (let y = -16; y < 272; y += 16) {
      kg.lineWidth = 9;
      kg.strokeStyle = '#e8e8e8';
      kg.beginPath();
      kg.moveTo(x + 6, y);
      kg.lineTo(x + 15, y + 13);
      kg.moveTo(x + 26, y);
      kg.lineTo(x + 17, y + 13);
      kg.stroke();
    }
  }
  const knitBumpGray = reg(finalizeTex(kgC, false, aniso, 5, 4));

  // 29. Tas Selempang / Fanny Pack Pastel (Laras / Tika)
  const [fpC, fp] = makeCanvas(256, 128);
  const fpGrad = fp.createLinearGradient(0, 0, 256, 128);
  fpGrad.addColorStop(0, '#f59c7e');
  fpGrad.addColorStop(0.36, '#f6d468');
  fpGrad.addColorStop(0.7, '#8cd6c4');
  fpGrad.addColorStop(1, '#7bb8e8');
  fp.fillStyle = fpGrad;
  fp.fillRect(0, 0, 256, 128);
  fp.strokeStyle = '#405064';
  fp.lineWidth = 8;
  fp.beginPath();
  fp.moveTo(20, 46);
  fp.lineTo(236, 46);
  fp.stroke();
  fp.fillStyle = '#fff8ec';
  fp.fillRect(108, 36, 40, 20);
  const fannyPackMap = reg(finalizeTex(fpC, true, aniso, 1, 1));

  // 30. Decals wajah vinyl-toy persis figur.js
  const [blC, bl] = makeCanvas(128, 128);
  const blG = bl.createRadialGradient(64, 64, 4, 64, 64, 62);
  blG.addColorStop(0, 'rgba(236, 108, 92, 0.56)');
  blG.addColorStop(1, 'rgba(236, 108, 92, 0)');
  bl.fillStyle = blG;
  bl.fillRect(0, 0, 128, 128);
  const blushDecal = reg(finalizeTex(blC, true, aniso));
  blushDecal.wrapS = blushDecal.wrapT = THREE.ClampToEdgeWrapping;

  const [swC, sw] = makeCanvas(384, 256);
  sw.clearRect(0, 0, 384, 256);
  const smilePath = () => {
    sw.beginPath();
    sw.moveTo(30, 62);
    sw.quadraticCurveTo(192, 92, 354, 62);
    sw.bezierCurveTo(330, 248, 54, 248, 30, 62);
    sw.closePath();
  };
  smilePath();
  sw.fillStyle = '#5a1c1c';
  sw.fill();
  sw.save();
  smilePath();
  sw.clip();
  sw.fillStyle = '#fffaf3';
  sw.fillRect(0, 0, 384, 112);
  sw.fillStyle = '#e5706a';
  sw.beginPath();
  sw.ellipse(192, 215, 102, 55, 0, 0, Math.PI * 2);
  sw.fill();
  sw.restore();
  smilePath();
  sw.lineWidth = 12;
  sw.strokeStyle = '#8c3f36';
  sw.stroke();
  const smileWideDecal = reg(finalizeTex(swC, true, aniso));
  smileWideDecal.wrapS = smileWideDecal.wrapT = THREE.ClampToEdgeWrapping;

  const [sdC, sd] = makeCanvas(512, 256);
  sd.clearRect(0, 0, 512, 256);
  {
    let seed = 7;
    const rr = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 2800; i++) {
      const a = rr() * Math.PI * 2;
      const r = Math.sqrt(rr());
      const x = 256 + Math.cos(a) * r * 230;
      const y = 140 + Math.sin(a) * r * 105;
      if (Math.abs(x - 256) < 110 && y < 135) continue;
      sd.fillStyle = 'rgba(60, 38, 28, 0.34)';
      sd.fillRect(x, y, 3, 3);
    }
  }
  const stubbleDecal = reg(finalizeTex(sdC, true, aniso));
  stubbleDecal.wrapS = stubbleDecal.wrapT = THREE.ClampToEdgeWrapping;

  const [nlC, nl] = makeCanvas(256, 256);
  nl.clearRect(0, 0, 256, 256);
  nl.strokeStyle = 'rgba(255,255,255,0.95)';
  nl.lineWidth = 16;
  nl.lineCap = 'round';
  nl.lineJoin = 'round';
  nl.beginPath();
  nl.moveTo(58, 178);
  nl.lineTo(58, 86);
  nl.lineTo(118, 178);
  nl.lineTo(118, 86);
  nl.moveTo(148, 178);
  nl.lineTo(148, 86);
  nl.quadraticCurveTo(206, 86, 206, 118);
  nl.quadraticCurveTo(206, 146, 148, 146);
  nl.moveTo(176, 146);
  nl.lineTo(208, 178);
  nl.stroke();
  const ninoLogoDecal = reg(finalizeTex(nlC, true, aniso));
  ninoLogoDecal.wrapS = ninoLogoDecal.wrapT = THREE.ClampToEdgeWrapping;

  return {
    pavingMap,
    pavingBump,
    cementMap,
    cementBump,
    terraceMap,
    mudMap,
    mudRough,
    cardboardMap,
    cardboardBump,
    crateWoodMap,
    wallPlasterMap,
    wallPlasterBump,
    roofTileMap,
    roofTileBump,
    tinMap,
    drumMap,
    fabricBump,
    sarungMap,
    jersey7Map,
    contactShadow,
    hazardBorder,
    puddleMap,
    warungSign,
    posRondaSign,
    pasarSign,
    skyHalaman,
    skyGang,
    skyVoli,
    skyPasar,
    knitGreyMap,
    knitWarmMap,
    knitBump,
    hoodieNavyMap,
    hoodiePurpleMap,
    suitMap,
    tabbyFurMap,
    stubbleMap,
    flannelRedMap,
    graphicTeeMap,
    cargoMap,
    denimMap,
    knitBumpGray,
    fannyPackMap,
    blushDecal,
    smileWideDecal,
    stubbleDecal,
    ninoLogoDecal,
    dispose: () => {
      for (const t of created) t.dispose();
    },
  };
}
