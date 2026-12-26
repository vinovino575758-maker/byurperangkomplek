import * as THREE from 'three';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CHARACTERS } from './config';
import type { ProceduralTextures } from './textures';
import type { CharacterId } from './types';

export interface CharacterRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  headPivot: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftEyeLid: THREE.Mesh;
  rightEyeLid: THREE.Mesh;
  leftPupil: THREE.Group;
  rightPupil: THREE.Group;
  poncho: THREE.Mesh;
  ringMesh: THREE.Mesh;
  outerRingMesh: THREE.Mesh | null;
  badgeSprite: THREE.Sprite;
  clothMats: Array<{
    mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    baseColor: THREE.Color;
    baseRough: number;
  }>;
  hairMats: Array<{
    mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial;
    baseColor: THREE.Color;
    baseRough: number;
  }>;
  blinkTimer: number;
  blinking: number;
  wetness: number;
  updateVisuals: (
    dt: number,
    time: number,
    opts: {
      moving: boolean;
      speedRatio: number;
      alive: boolean;
      hasShield: boolean;
      placeAnim: number;
      kickAnim: number;
      throwAnim: number;
      slipTimer: number;
      winPose: boolean;
      squash: number;
      idleTime: number;
      glanceAngle?: number;
      slot: number;
    },
  ) => void;
  dispose: () => void;
}

type TrackFn = <T extends { dispose: () => void }>(obj: T) => T;

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function vinylMat(
  color: string | number,
  track: TrackFn,
  o: THREE.MeshPhysicalMaterialParameters = {},
): THREE.MeshPhysicalMaterial {
  return track(
    new THREE.MeshPhysicalMaterial({
      color,
      roughness: 0.76,
      clearcoat: 0,
      onBeforeCompile:(S: any) =>{S.fragmentShader=S.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=(diffuseColor.rgb*.5+vec3(.07,.08,.1))*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);')},
      ...o,
    }),
  );
}

function makePlayerBadge(label: string, bgColor: string, track: TrackFn): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 56;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 128, 56);

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = '#14243D';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(14, 8, 100, 40, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFF4DC';
  ctx.font = 'bold 26px "Lilita One", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 29);

  const tex = track(new THREE.CanvasTexture(c));
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = track(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.64, 0.28, 1);
  sprite.position.set(0, 1.48, 0);
  sprite.renderOrder = 20;
  return sprite;
}

function createMesh(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  castShadow: boolean,
  p: [number, number, number] = [0, 0, 0],
  s: [number, number, number] = [1, 1, 1],
  r: [number, number, number] = [0, 0, 0],
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(p[0], p[1], p[2]);
  m.scale.set(s[0], s[1], s[2]);
  m.rotation.set(r[0], r[1], r[2]);
  m.castShadow = castShadow;
  m.receiveShadow = true;
  return m;
}

function makeTube(
  pts: Array<[number, number, number]>,
  r: number,
  mat: THREE.Material,
  track: TrackFn,
  castShadow: boolean,
  seg = 20,
): THREE.Group {
  const g = new THREE.Group();
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(p[0], p[1], p[2])));
  g.add(createMesh(track(new THREE.TubeGeometry(c, seg, r, 10)), mat, castShadow));
  const capGeo = track(new THREE.SphereGeometry(r, 14, 10));
  g.add(createMesh(capGeo, mat, castShadow, pts[0]));
  g.add(createMesh(capGeo, mat, castShadow, pts[pts.length - 1]));
  return g;
}

// Tabung meruncing mengikuti kurva (helai rambut, kuncir, lengan, kaki, telinga, ekor)
function makeTaper(
  pts: Array<[number, number, number]>,
  radiusFn: (t: number) => number,
  mat: THREE.Material,
  track: TrackFn,
  castShadow: boolean,
  seg = 16,
  sides = 14,
  flat = 1,
): THREE.Mesh {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => V(p[0], p[1], p[2])));
  const f = c.computeFrenetFrames(seg, false);
  const pos: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    const p = c.getPointAt(t);
    const r = radiusFn(t);
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * Math.PI * 2;
      const q = p
        .clone()
        .addScaledVector(f.normals[i], Math.cos(a) * r)
        .addScaledVector(f.binormals[i], Math.sin(a) * r * flat);
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < seg; i++) {
    for (let j = 0; j < sides; j++) {
      const a = i * sides + j;
      const b = i * sides + ((j + 1) % sides);
      const d = a + sides;
      const e = b + sides;
      idx.push(a, b, d, b, e, d);
    }
  }
  const g = track(new THREE.BufferGeometry());
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return createMesh(g, mat, castShadow);
}

// ---------- Bentuk Kepala Vinyl-Toy (superellipsoid lembut dari figur.js) ----------
const HR = 0.74;
function headPoint(u: number, v: number, grow = 1): THREE.Vector3 {
  const sx = Math.sin(v) * Math.sin(u);
  const sy = Math.cos(v);
  const sz = Math.sin(v) * Math.cos(u);
  const pw = (a: number, e: number) => Math.sign(a) * Math.pow(Math.abs(a), e);
  let x = pw(sx, 0.9) * HR * 1.02;
  const y = pw(sy, 0.9) * HR * 0.99;
  let z = pw(sz, 0.92) * HR * 0.92;
  const low = Math.max(0, -sy);
  x *= 1 - 0.1 * low * low;
  z *= 1 - 0.04 * low;
  return V(x * grow, y * grow, z * grow);
}

function makeParamGrid(
  fn: (u: number, v: number) => THREE.Vector3,
  track: TrackFn,
  nu = 44,
  nv = 34,
): THREE.BufferGeometry {
  const g = track(new THREE.SphereGeometry(1, nu, nv));
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const u = (uv.getX(i) - 0.5) * Math.PI * 2;
    const v = (1 - uv.getY(i)) * Math.PI;
    const q = fn(u, v);
    p.setXYZ(i, q.x, q.y, q.z);
  }
  g.computeVertexNormals();
  return g;
}

function makeLathe(
  pts: Array<[number, number]>,
  mat: THREE.Material,
  track: TrackFn,
  castShadow: boolean,
  sz = 0.78,
): THREE.Mesh {
  const curve = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const geo = track(new THREE.LatheGeometry(curve.getPoints(32), 40));
  return createMesh(geo, mat, castShadow, [0, 0, 0], [1, 1, sz]);
}

function makeCurvedPanel(
  pts: Array<[number, number]>,
  mat: THREE.Material,
  zFn: (x: number, y: number) => number,
  track: TrackFn,
  castShadow: boolean,
): THREE.Mesh {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = track(
    new THREE.ExtrudeGeometry(s, {
      depth: 0.022,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
    }),
  );
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    p.setZ(i, p.getZ(i) + zFn(p.getX(i), p.getY(i)));
  }
  g.computeVertexNormals();
  return createMesh(g, mat, castShadow);
}

interface HeadBuildOpts {
  skin: number | string;
  hair: number | string;
  hairStyle: 'nino' | 'bagas' | 'bara' | 'laras' | 'radi';
  glasses?: boolean;
  glassesColor?: string;
  mouth: 'senyum' | 'lebar';
  stubble?: boolean;
  scrunchieColor?: string;
  eyeY?: number;
  browLift?: number;
}

function buildVinylHead(
  opts: HeadBuildOpts,
  textures: ProceduralTextures,
  track: TrackFn,
  castShadow: boolean,
): {
  group: THREE.Group;
  skinMat: THREE.MeshPhysicalMaterial;
  hairMat: THREE.MeshPhysicalMaterial;
  leftEyeLid: THREE.Mesh;
  rightEyeLid: THREE.Mesh;
  leftPupil: THREE.Group;
  rightPupil: THREE.Group;
} {
  const G = new THREE.Group();
  const S = vinylMat(opts.skin, track, {
    roughness: 0.54,
    sheen: 0.34,
    sheenColor: new THREE.Color('#ffb39a'),
    sheenRoughness: 0.72,
  });
  const H = vinylMat(opts.hair, track, { roughness: 0.48, clearcoat: 0.22, clearcoatRoughness: 0.4 });

  // Tengkorak halus (di origin lokal 0,0,0 agar DecalGeometry akurat 100%)
  const skull = createMesh(makeParamGrid((u, v) => headPoint(u, v), track, 44, 34), S, castShadow);
  G.add(skull);
  skull.updateMatrixWorld(true);

  const ray = new THREE.Raycaster();
  const frontZ = (x: number, y: number, lift = 0): number => {
    ray.set(V(x, y, 3), V(0, 0, -1));
    const hit = ray.intersectObject(skull)[0];
    return hit ? hit.point.z + lift : 0.6;
  };

  const addDecal = (
    x: number,
    y: number,
    w: number,
    h: number,
    tex: THREE.CanvasTexture,
    depth = 0.5,
  ) => {
    const g = track(
      new DecalGeometry(
        skull,
        V(x, y, frontZ(x, y)),
        new THREE.Euler(0, Math.atan(x * 0.9), 0),
        V(w, h, depth),
      ),
    );
    const dMat = track(
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        roughness: 0.72,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        depthWrite: false,
      }),
    );
    const d = new THREE.Mesh(g, dMat);
    d.renderOrder = 1;
    G.add(d);
  };

  // Pipi merona lembut
  addDecal(-0.42, -0.25, 0.34, 0.26, textures.blushDecal);
  addDecal(0.42, -0.25, 0.34, 0.26, textures.blushDecal);

  // Janggut tipis halus (Ucup / Pak Bara / Pak Darto)
  if (opts.stubble) {
    addDecal(0, -0.47, 0.96, 0.46, textures.stubbleDecal);
  }

  // Mata berlapis glossy + kelopak kedip + iris bergerak
  const eyeY = opts.eyeY ?? -0.05;
  const browLift = opts.browLift ?? 0.19;
  const lidMat = vinylMat(opts.skin, track, { roughness: 0.55 });
  const whiteMat = vinylMat('#fbf7f2', track, { roughness: 0.24, clearcoat: 0.5 });
  const irisMat = vinylMat('#4a2718', track, { roughness: 0.14, clearcoat: 1 });
  const pupilMat = vinylMat('#140b08', track, { roughness: 0.08, clearcoat: 1 });
  const glintMat = track(new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  const lashMat = vinylMat('#2b1a12', track, { roughness: 0.5 });

  const eyeLids: THREE.Mesh[] = [];
  const pupils: THREE.Group[] = [];

  for (const sx of [-1, 1]) {
    const x = sx * 0.265;
    const z = frontZ(x, eyeY);
    const yaw = Math.atan(x * 0.55);
    const e = new THREE.Group();
    e.position.set(x, eyeY, z - 0.012);
    e.rotation.y = yaw;

    // Sklera putih halus
    e.add(createMesh(track(new THREE.SphereGeometry(0.105, 22, 16)), whiteMat, false, [0, 0, 0], [1.05, 0.98, 0.36]));

    // Iris + pupil + kilau cahaya
    const pupilGroup = new THREE.Group();
    pupilGroup.add(
      createMesh(track(new THREE.SphereGeometry(0.074, 20, 14)), irisMat, false, [0, -0.004, 0.027], [1, 1.04, 0.42]),
    );
    pupilGroup.add(
      createMesh(track(new THREE.SphereGeometry(0.041, 16, 12)), pupilMat, false, [0, -0.004, 0.047], [1, 1, 0.4]),
    );
    pupilGroup.add(createMesh(track(new THREE.SphereGeometry(0.019, 10, 8)), glintMat, false, [0.026, 0.028, 0.068]));
    pupilGroup.add(createMesh(track(new THREE.SphereGeometry(0.009, 8, 6)), glintMat, false, [-0.024, -0.02, 0.064]));
    e.add(pupilGroup);
    pupils.push(pupilGroup);

    // Garis bulu mata atas tegas
    e.add(makeTube([[-0.108, 0.042, 0.025], [0, 0.102, 0.048], [0.108, 0.042, 0.025]], 0.017, lashMat, track, false, 12));

    // Kelopak kedip lembut
    const lid = createMesh(
      track(new THREE.SphereGeometry(0.114, 18, 12)),
      lidMat,
      false,
      [0, 0.088, 0.018],
      [1.08, 0.02, 0.45],
    );
    e.add(lid);
    eyeLids.push(lid);
    G.add(e);

    // Alis meruncing (tapered)
    const by = eyeY + browLift;
    G.add(
      makeTaper(
        [
          [x - 0.12, by - 0.01 * -sx, frontZ(x - 0.12, by, 0.012)],
          [x, by + 0.036, frontZ(x, by + 0.036, 0.022)],
          [x + 0.12, by - 0.01 * sx, frontZ(x + 0.12, by, 0.012)],
        ],
        (t) => 0.012 + 0.018 * Math.sin(Math.PI * (0.1 + t * 0.8)),
        H,
        track,
        false,
        10,
        8,
      ),
    );
  }

  // Hidung mungil & telinga halus
  G.add(
    createMesh(
      track(new THREE.SphereGeometry(0.074, 16, 12)),
      S,
      false,
      [0, eyeY - 0.16, frontZ(0, eyeY - 0.16, -0.01)],
      [1.05, 0.84, 0.86],
    ),
  );
  const earInnerMat = vinylMat('#d98f73', track, { roughness: 0.6 });
  for (const sx of [-1, 1]) {
    G.add(createMesh(track(new THREE.SphereGeometry(0.15, 16, 12)), S, castShadow, [sx * 0.735, -0.11, -0.04], [0.55, 1, 0.8]));
    G.add(createMesh(track(new THREE.SphereGeometry(0.075, 12, 10)), earInnerMat, false, [sx * 0.805, -0.11, -0.005], [0.3, 1, 0.75]));
  }

  // Mulut (senyum lembut / senyum lebar bergigi decal)
  const lipMat = vinylMat('#8c3f36', track, { roughness: 0.45 });
  const my = -0.36;
  if (opts.mouth === 'senyum') {
    G.add(
      makeTube(
        [
          [-0.14, my + 0.03, frontZ(-0.14, my + 0.03, 0.004)],
          [-0.06, my - 0.015, frontZ(-0.06, my - 0.015, 0.009)],
          [0.06, my - 0.015, frontZ(0.06, my - 0.015, 0.009)],
          [0.14, my + 0.03, frontZ(0.14, my + 0.03, 0.004)],
        ],
        0.016,
        lipMat,
        track,
        false,
        12,
      ),
    );
  } else {
    addDecal(0, my - 0.01, 0.46, 0.3, textures.smileWideDecal);
  }

  // Kacamata bulat berbingkai tebal & lensa bening mengkilap
  if (opts.glasses) {
    const F = vinylMat(opts.glassesColor ?? '#1a181c', track, { roughness: 0.25, clearcoat: 1 });
    const gz = frontZ(0.265, eyeY) + 0.128;
    for (const sx of [-1, 1]) {
      const sh = new THREE.Shape();
      const w = 0.19;
      const h = 0.17;
      const r = 0.12;
      sh.moveTo(-w + r, -h);
      sh.lineTo(w - r, -h);
      sh.quadraticCurveTo(w, -h, w, -h + r);
      sh.lineTo(w, h - r);
      sh.quadraticCurveTo(w, h, w - r, h);
      sh.lineTo(-w + r, h);
      sh.quadraticCurveTo(-w, h, -w, h - r);
      sh.lineTo(-w, -h + r);
      sh.quadraticCurveTo(-w, -h, -w + r, -h);
      const pts = sh.getPoints(16).map((p) => V(p.x, p.y, 0));
      const frameGeo = track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 48, 0.028, 8, true));
      G.add(createMesh(frameGeo, F, castShadow, [sx * 0.27, eyeY, gz], [1, 1, 1], [0, sx * 0.14, 0]));
      const lensMat = track(
        new THREE.MeshPhysicalMaterial({
          color: '#dff1ff',
          transparent: true,
          opacity: 0.12,
          roughness: 0.02,
          clearcoat: 1,
          depthWrite: false,
        }),
      );
      G.add(createMesh(track(new THREE.ShapeGeometry(sh)), lensMat, false, [sx * 0.27, eyeY, gz], [1, 1, 1], [0, sx * 0.14, 0]));
      G.add(makeTube([[sx * 0.45, eyeY + 0.04, gz - 0.03], [sx * 0.7, eyeY + 0.04, 0.34], [sx * 0.77, eyeY - 0.02, 0]], 0.022, F, track, false, 10));
    }
    G.add(makeTube([[-0.085, eyeY + 0.04, gz + 0.025], [0, eyeY + 0.085, gz + 0.05], [0.085, eyeY + 0.04, gz + 0.025]], 0.024, F, track, false, 10));
  }

  // ---------- Rambut: topi dasar + helai tebal memeluk kepala (figur.js) ----------
  const smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const isSweptFront = opts.hairStyle === 'nino' || opts.hairStyle === 'laras';
  const hairline = (u: number) => {
    const a = Math.abs(u);
    const f = isSweptFront ? 1.02 : 1.0;
    let v = f + (1.5 - f) * smooth(0.6, 1.2, a);
    v += (2.15 - v) * smooth(1.75, 2.5, a);
    return v - (isSweptFront ? 0 : 0.07 * smooth(0.4, 0.75, a) * (1 - smooth(0.75, 1.1, a)));
  };
  G.add(
    createMesh(
      makeParamGrid(
        (u, v) => {
          const l = hairline(u);
          const k = smooth(l - 0.05, l + 0.05, v);
          const lift = isSweptFront ? 1.11 : 1.06 + 0.03 * (1 - smooth(0.3, 1.1, v));
          return headPoint(u, v, lift * (1 - k) + 0.95 * k);
        },
        track,
        44,
        32,
      ),
      H,
      castShadow,
    ),
  );

  const lock = (
    pts: Array<[number, number, number]>,
    r: number,
    flat = 0.6,
    tip = 0.75,
  ) => {
    const q = pts.map(([u, v, g]) => headPoint(u, v, g).toArray() as [number, number, number]);
    G.add(
      makeTaper(
        q,
        (t) =>
          r * Math.pow(Math.max(0, 1 - Math.pow(t, 1.6)), tip) * (0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, t * 1.4))) +
          0.006,
        H,
        track,
        castShadow,
        10,
        9,
        flat,
      ),
    );
  };

  if (opts.hairStyle === 'nino') {
    // Poni menyapu dahi khas Nino
    [
      [-0.5, -1.05, 1.12],
      [-0.2, -0.72, 1.03],
      [0.05, -0.34, 1.0],
      [0.35, -0.02, 1.05],
      [0.1, 0.34, 0.98],
      [0.45, 0.66, 1.04],
      [0.7, 1.02, 1.1],
    ].forEach(([u0, u1, v1], i) => {
      lock(
        [
          [u0 * 0.6, 0.25, 1.08],
          [(u0 + u1) / 2, 0.68, 1.2 + (i % 2) * 0.03],
          [u1, v1 + 0.17 + (i % 2) * 0.04 - 0.07 * Math.abs(u1), 1.09],
        ],
        0.185,
        0.5,
        0.85,
      );
    });
    // Gumpalan atas & belakang
    for (let i = 0; i < 18; i++) {
      const u = Math.atan2(Math.sin(i * 2.39996), Math.cos(i * 2.39996));
      const v = 0.15 + 1.25 * ((i * 0.618) % 1);
      if (Math.abs(u) < 1.15 && v > 0.6) continue;
      const tw = 0.25 * Math.sin(i * 2.1);
      lock(
        [
          [u - tw, Math.max(0.05, v - 0.3), 1.07],
          [u, v, 1.2],
          [u + tw * 1.6, v + 0.34, 1.2 + (i % 3) * 0.05],
        ],
        0.2,
        0.65,
      );
    }
    [
      [-0.5, 0.1, -1.35, 0.55],
      [0.3, 0.05, 1.2, 0.45],
      [2.6, 0.2, 3.0, 0.55],
    ].forEach(([u0, v0, u1, v1]) =>
      lock([[u0, v0 + 0.25, 1.08], [(u0 + u1) / 2, v0, 1.3], [u1, v1, 1.36]], 0.19, 0.65),
    );
  } else if (opts.hairStyle === 'bagas') {
    // Rambut ikal / keriting tebal mengembang khas Bagas turnaround baru!
    for (let i = 0; i < 24; i++) {
      const u = Math.atan2(Math.sin(i * 2.39996), Math.cos(i * 2.39996));
      const v = 0.12 + 1.25 * ((i * 0.618) % 1);
      if (Math.abs(u) < 1.08 && v > 0.72) continue;
      const tw = 0.28 * Math.sin(i * 3.1);
      lock(
        [
          [u, Math.max(0.08, v - 0.22), 1.08],
          [u + tw, v, 1.28 + (i % 2) * 0.06],
          [u - tw * 0.6, v + 0.28, 1.22 + (i % 3) * 0.05],
        ],
        0.22,
        0.78,
        0.55,
      );
    }
    // Poni gelombang ikal di atas dahi
    [-0.78, -0.45, -0.1, 0.24, 0.58, 0.85].forEach((u, i) => {
      lock(
        [
          [u * 0.85, 0.35, 1.15],
          [u + 0.12 * (i % 2 ? 1 : -1), 0.74, 1.27],
          [u + 0.05, 1.02 + (i % 2) * 0.08, 1.16],
        ],
        0.18,
        0.72,
        0.65,
      );
    });
  } else if (opts.hairStyle === 'laras') {
    // Poni rapi + ikat rambut kuning + kuncir kuda tinggi berayun (Laras turnaround baru!)
    [
      [-0.65, -0.82, 1.06],
      [-0.25, -0.42, 0.99],
      [0.08, -0.05, 0.98],
      [0.32, 0.32, 0.99],
      [0.58, 0.75, 1.05],
    ].forEach(([u0, u1, v1], i) => {
      lock(
        [
          [u0 * 0.55, 0.22, 1.1],
          [(u0 + u1) / 2, 0.66, 1.19 + (i % 2) * 0.02],
          [u1, v1 + 0.14, 1.08],
        ],
        0.175,
        0.52,
        0.82,
      );
    });
    // Anak rambut samping membingkai pipi
    for (const sx of [-1, 1]) {
      lock(
        [
          [sx * 0.95, 0.65, 1.12],
          [sx * 1.12, 1.18, 1.13],
          [sx * 1.02, 1.62, 1.05],
        ],
        0.115,
        0.55,
        0.8,
      );
    }
    // Scrunchie / ikat rambut kuning
    const bandMat = vinylMat(opts.scrunchieColor ?? '#f6c844', track, { roughness: 0.65 });
    G.add(
      createMesh(
        track(new THREE.TorusGeometry(0.16, 0.068, 12, 24)),
        bandMat,
        castShadow,
        [0, 0.62, -0.52],
        [1, 1, 0.9],
        [0.9, 0, 0],
      ),
    );
    // Kuncir kuda tinggi tebal melengkung ke belakang (persis turnaround sheet Laras!)
    const pony = makeTaper(
      [
        [0, 0.6, -0.56],
        [0, 0.84, -0.84],
        [0, 0.52, -1.04],
        [0, 0.08, -1.0],
        [0, -0.22, -0.88],
      ],
      (t) => 0.14 + 0.22 * Math.sin(Math.PI * Math.min(1, t * 1.08)) * (1 - t * 0.28),
      H,
      track,
      castShadow,
      18,
      14,
      0.86,
    );
    G.add(pony);
    // Helai tambahan di sisi kuncir
    for (const sx of [-1, 1]) {
      G.add(
        makeTaper(
          [
            [sx * 0.08, 0.58, -0.58],
            [sx * 0.2, 0.72, -0.84],
            [sx * 0.16, 0.34, -0.96],
          ],
          (t) => 0.11 * (1 - t * 0.65),
          H,
          track,
          false,
          10,
          9,
          0.7,
        ),
      );
    }
  } else {
    // Radi / Pak Bara (jambul tegak rapi dari figur.js)
    const tall = opts.hairStyle === 'bara' ? 1.18 : 1.0;
    for (let r = 0; r < 4; r++) {
      for (let c = -3; c <= 3; c++) {
        if (r === 3 && Math.abs(c) > 2) continue;
        const x = c * 0.155 + (r % 2) * 0.06;
        const z = 0.45 - r * 0.23;
        const y = Math.sqrt(Math.max(0.08, 1 - (x / (HR * 1.08)) ** 2 - (z / (HR * 1.08)) ** 2)) * HR * 0.98;
        const a = V(x, y - 0.03, z);
        const len = (0.27 + ((c * 7 + r * 3 + 40) % 4) * 0.02) * tall * (1 - Math.abs(c) * 0.08) * (r === 0 ? 1.08 : 1);
        const m = a.clone().add(V(x * 0.12 + 0.02, len * 0.7, 0.09));
        const e = a.clone().add(V(x * 0.28 + 0.07, len, 0.07 - r * 0.04));
        G.add(
          makeTaper(
            [a.toArray() as [number, number, number], m.toArray() as [number, number, number], e.toArray() as [number, number, number]],
            (t) => 0.15 * Math.pow(Math.max(0, 1 - Math.pow(t, 1.8)), 0.8) + 0.008,
            H,
            track,
            castShadow,
            8,
            9,
            0.75,
          ),
        );
      }
    }
    for (let i = 0; i < 8; i++) {
      const u = -0.78 + i * 0.22;
      lock([[u, 1.09 + 0.03 * (i % 2), 0.985], [u + 0.04, 0.86, 1.11], [u + 0.12, 0.58, 1.2 + (i % 3) * 0.02]], 0.125, 0.6, 0.85);
    }
    for (let i = 0; i < 16; i++) {
      const u = -Math.PI + i * 0.39;
      if (Math.abs(u) < 1.0) continue;
      const v = 0.7 + (i % 3) * 0.22;
      lock([[u, v + 0.3, 1.02], [u, v, 1.11], [u * 0.93, v - 0.3, 1.13]], 0.14, 0.55);
    }
  }

  return {
    group: G,
    skinMat: S,
    hairMat: H,
    leftEyeLid: eyeLids[0],
    rightEyeLid: eyeLids[1],
    leftPupil: pupils[0],
    rightPupil: pupils[1],
  };
}

function buildHand(skinMat: THREE.Material, sx: number, track: TrackFn, castShadow: boolean): THREE.Group {
  const g = new THREE.Group();
  g.add(createMesh(track(new THREE.SphereGeometry(0.125, 16, 12)), skinMat, castShadow, [0, 0, 0], [0.95, 1.05, 0.8]));
  // Jari kecil lembut
  [-0.068, -0.022, 0.022, 0.068].forEach((x) => {
    g.add(
      makeTaper(
        [[x, -0.04, 0.01], [x * 1.15, -0.15, 0.02]],
        () => 0.032,
        skinMat,
        track,
        false,
        5,
        8,
      ),
    );
  });
  // Jempol
  g.add(createMesh(track(new THREE.SphereGeometry(0.052, 10, 8)), skinMat, false, [-sx * 0.09, -0.02, 0.05], [1, 1.35, 1]));
  return g;
}

type VinylStyle = 'nino' | 'bagas' | 'bara' | 'laras' | 'radi';

interface VinylPreset {
  style: VinylStyle;
  skin: string;
  hair: string;
  top: string;
  sleeve?: string;
  pants: string;
  shoe: string;
  sole: string;
  glasses?: boolean;
  stubble?: boolean;
  mouth: 'senyum' | 'lebar';
  bareCalves?: boolean;
}

const PRESETS: Record<CharacterId, VinylPreset> = {
  // Abdul -> Nino exact (navy zip hoodie, white zipper/drawstrings, NR logo, round glasses, joggers, white sneakers)
  abdul: {
    style: 'nino',
    skin: '#f6bd96',
    hair: '#232a45',
    top: '#1e2848',
    pants: '#1b2238',
    shoe: '#f6f4ef',
    sole: '#e8e5de',
    glasses: true,
    mouth: 'senyum',
  },
  // Bagas -> Bagas NEW turnaround sheet (open red plaid flannel, charcoal graphic tee, black headphones, khaki cargo pants + keychain, red sneakers)
  bagas: {
    style: 'bagas',
    skin: '#e0a274',
    hair: '#2e211b',
    top: '#a92c25',
    pants: '#a8926e',
    shoe: '#c6362c',
    sole: '#f5f2ec',
    mouth: 'lebar',
  },
  // Ucup -> Pak Bara exact (grey cable-knit cardigan, navy tee, round glasses, stubble, dark shorts, orange-sole sneakers)
  ucup: {
    style: 'bara',
    skin: '#e09c6c',
    hair: '#17171c',
    top: '#a9a8ab',
    pants: '#1d2238',
    shoe: '#f6f4ef',
    sole: '#f07c1f',
    glasses: true,
    stubble: true,
    mouth: 'lebar',
    bareCalves: true,
  },
  // Tika -> Laras NEW turnaround sheet (mint/teal & cream varsity jacket, yellow hood, pastel rainbow fanny pack, round glasses, high ponytail + yellow scrunchie, cuffed jeans, yellow sneakers)
  tika: {
    style: 'laras',
    skin: '#f6be98',
    hair: '#4a3529',
    top: '#5cb2a6',
    sleeve: '#f2e8b8',
    pants: '#3d587c',
    shoe: '#f4c44e',
    sole: '#f6f4ef',
    glasses: true,
    mouth: 'senyum',
  },
  // Cempluk -> Radi exact (charcoal-brown tailored suit blazer, lapels, white collared shirt, striped tie, trousers, white sneakers)
  cempluk: {
    style: 'radi',
    skin: '#e6a174',
    hair: '#34231c',
    top: '#3b2a25',
    pants: '#35251f',
    shoe: '#f6f4ef',
    sole: '#e8e5de',
    mouth: 'senyum',
  },
};

export function buildChibiCharacter(
  charId: CharacterId,
  textures: ProceduralTextures,
  playerLabel: string,
  ringStyle = 'solid',
  hatTint = 'default',
  castShadow = true,
): CharacterRig {
  const def = CHARACTERS[charId];
  const preset = PRESETS[charId];
  const disposables: Array<{ dispose: () => void }> = [];
  const track: TrackFn = (o) => {
    disposables.push(o);
    return o;
  };

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  // Skala 0.345 agar tinggi ~1.05 unit dunia (pas di grid arena & panggung)
  const FIG_SCALE = preset.style === 'bara' ? 0.53 : 0.5;
  bodyPivot.scale.setScalar(FIG_SCALE);
  root.add(bodyPivot);

  const clothMats: CharacterRig['clothMats'] = [];
  const hairMats: CharacterRig['hairMats'] = [];
  const regCloth = (m: THREE.MeshPhysicalMaterial) => {
    clothMats.push({ mat: m, baseColor: m.color.clone(), baseRough: m.roughness });
    return m;
  };

  const skinMat = vinylMat(preset.skin, track, {
    roughness: 0.54,
    sheen: 0.32,
    sheenColor: new THREE.Color('#ffb39a'),
  });

  // Material pakaian per karakter
  const topMat = regCloth(
    preset.style === 'bara'
      ? vinylMat(preset.top, track, {
          roughness: 0.88,
          bumpMap: textures.knitBumpGray,
          bumpScale: 0.06,
          sheen: 0.45,
          sheenColor: new THREE.Color('#e8e4de'),
        })
      : preset.style === 'bagas'
        ? vinylMat('#ffffff', track, {
            map: textures.flannelRedMap,
            roughness: 0.86,
            sheen: 0.3,
          })
        : vinylMat(preset.top, track, {
            roughness: preset.style === 'radi' ? 0.68 : 0.84,
            sheen: 0.25,
          }),
  );

  const sleeveMat = preset.sleeve
    ? regCloth(vinylMat(preset.sleeve, track, { roughness: 0.84, sheen: 0.28 }))
    : topMat;

  const pantsMat = regCloth(
    preset.style === 'bagas'
      ? vinylMat('#ffffff', track, { map: textures.cargoMap, roughness: 0.85 })
      : preset.style === 'laras'
        ? vinylMat('#ffffff', track, { map: textures.denimMap, roughness: 0.84 })
        : vinylMat(preset.pants, track, { roughness: 0.8 }),
  );

  const shoeMat = vinylMat(preset.shoe, track, { roughness: 0.38, clearcoat: 0.16 });
  const soleMat = vinylMat(preset.sole, track, { roughness: 0.58 });
  const laceMat = vinylMat('#ebe8e2', track, { roughness: 0.65 });

  // ---------- Kaki & Sneakers (dengan pivot pinggul untuk animasi lari) ----------
  const legs: THREE.Group[] = [];
  for (const sx of [-1, 1]) {
    const legPivot = new THREE.Group();
    legPivot.position.set(sx * 0.23, 0.78, 0);
    bodyPivot.add(legPivot);

    // Paha/celana relatif terhadap pivot pinggul y=0.78
    legPivot.add(
      makeTaper(
        [
          [0, 0, 0],
          [sx * 0.015, -0.28, 0.005],
          [sx * 0.025, preset.bareCalves ? -0.34 : -0.54, 0.01],
        ],
        (t) => 0.19 - 0.035 * t,
        pantsMat,
        track,
        castShadow,
        10,
        16,
      ),
    );

    if (preset.bareCalves) {
      legPivot.add(makeTaper([[sx * 0.015, -0.28, 0], [sx * 0.025, -0.54, 0.01]], () => 0.12, skinMat, track, castShadow, 8, 12));
    }

    // Lipatan bawah jeans (Laras / Tika)
    if (preset.style === 'laras') {
      const cuffMat = vinylMat('#5d7ca6', track, { roughness: 0.86 });
      legPivot.add(
        createMesh(
          track(new THREE.TorusGeometry(0.165, 0.038, 10, 22)),
          cuffMat,
          castShadow,
          [sx * 0.024, -0.5, 0.01],
          [1, 1, 0.96],
          [Math.PI / 2, 0, 0],
        ),
      );
    }

    // Saku kargo samping + gantungan kunci perak (Bagas turnaround baru!)
    if (preset.style === 'bagas') {
      legPivot.add(
        createMesh(
          track(new RoundedBoxGeometry(0.08, 0.19, 0.18, 2, 0.02)),
          pantsMat,
          false,
          [sx * 0.165, -0.26, 0.01],
        ),
      );
      if (sx === -1) {
        const keyMat = vinylMat('#cfd4dc', track, { metalness: 0.85, roughness: 0.22 });
        legPivot.add(createMesh(track(new THREE.TorusGeometry(0.035, 0.008, 8, 16)), keyMat, false, [-0.145, -0.02, 0.11]));
        legPivot.add(createMesh(track(new THREE.BoxGeometry(0.018, 0.1, 0.018)), keyMat, false, [-0.15, -0.1, 0.11]));
        legPivot.add(createMesh(track(new THREE.BoxGeometry(0.014, 0.085, 0.016)), keyMat, false, [-0.125, -0.09, 0.115], [1, 1, 1], [0, 0, 0.2]));
      }
    }

    // Sneakers RoundedBoxGeometry (sol tebal + upper + tali!)
    legPivot.add(
      createMesh(
        track(new RoundedBoxGeometry(0.37, 0.19, 0.53, 4, 0.095)),
        shoeMat,
        castShadow,
        [sx * 0.03, -0.615, 0.075],
        [1, 1, 1],
        [0, sx * 0.1, 0],
      ),
    );
    legPivot.add(
      createMesh(
        track(new RoundedBoxGeometry(0.4, 0.085, 0.56, 3, 0.04)),
        soleMat,
        castShadow,
        [sx * 0.03, -0.71, 0.075],
        [1, 1, 1],
        [0, sx * 0.1, 0],
      ),
    );
    for (let i = 0; i < 3; i++) {
      legPivot.add(
        makeTube(
          [
            [sx * 0.03 - 0.07, -0.518 - i * 0.008, 0.11 + i * 0.06],
            [sx * 0.03 + 0.07, -0.518 - i * 0.008, 0.11 + i * 0.06],
          ],
          0.012,
          laceMat,
          track,
          false,
          8,
        ),
      );
    }

    legs.push(legPivot);
  }

  // Pinggul halus
  bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.4, 24, 16)), pantsMat, castShadow, [0, 0.76, 0], [1, 0.6, 0.74]));

  // ---------- Badan / Torso LatheGeometry ----------
  const torso = makeLathe(
    [
      [0.001, 0.72],
      [0.37, 0.73],
      [0.445, 0.8],
      [0.43, 1.05],
      [0.42, 1.3],
      [0.36, 1.48],
      [0.2, 1.6],
      [0.001, 1.63],
    ],
    topMat,
    track,
    castShadow,
    0.78,
  );
  bodyPivot.add(torso);
  torso.updateMatrixWorld(true);

  const ray = new THREE.Raycaster();
  const tz = (x: number, y: number): number => {
    ray.set(V(x, y, 3), V(0, 0, -1));
    const h = ray.intersectObject(torso)[0];
    return h ? h.point.z : 0;
  };
  const zf = (lift: number) => (x: number, y: number) => tz(x, Math.min(1.55, y)) + lift;

  const makeStrip = (
    x0: (t: number) => number,
    x1: (t: number) => number,
    y0: number,
    y1: number,
    m: THREE.Material,
    lift: number,
  ): THREE.Mesh => {
    const g = track(new THREE.PlaneGeometry(1, 1, 8, 22));
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i) + 0.5;
      const y = y0 + (y1 - y0) * t;
      const a = x0(t);
      const b = x1(t);
      const x = a + (b - a) * (p.getX(i) + 0.5);
      p.setXYZ(i, x, y, zf(lift)(x, y));
    }
    g.computeVertexNormals();
    if ('side' in m) (m as THREE.Material & { side: THREE.Side }).side = THREE.DoubleSide;
    return createMesh(g, m, castShadow);
  };

  // Leher halus
  bodyPivot.add(createMesh(track(new THREE.CylinderGeometry(0.17, 0.19, 0.22, 20)), skinMat, castShadow, [0, 1.62, 0]));

  // ---------- Detail Kostum per Karakter ----------
  if (preset.style === 'nino') {
    const hoodTint = hatTint !== 'default' ? hatTint : preset.top;
    const hoodMat = vinylMat(hoodTint, track, { roughness: 0.84, sheen: 0.28 });
    bodyPivot.add(
      createMesh(
        track(new THREE.TorusGeometry(0.27, 0.115, 16, 40)),
        hoodMat,
        castShadow,
        [0, 1.54, -0.04],
        [1.08, 0.95, 0.85],
        [Math.PI / 2 - 0.12, 0, 0],
      ),
    );
    bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.3, 20, 14)), hoodMat, castShadow, [0, 1.36, -0.29], [1.1, 0.95, 0.6]));
    // Resleting metalik + tali hoodie putih + saku kanguru
    bodyPivot.add(makeStrip(() => -0.011, () => 0.011, 0.78, 1.45, vinylMat('#9da6ba', track, { metalness: 0.72, roughness: 0.3 }), 0.012));
    const cordMat = vinylMat('#dfe3ec', track, { roughness: 0.65 });
    const seamMat = vinylMat('#0d1222', track, { roughness: 0.85 });
    for (const sx of [-1, 1]) {
      bodyPivot.add(
        makeTube(
          [
            [sx * 0.1, 1.48, tz(sx * 0.1, 1.45) + 0.09],
            [sx * 0.12, 1.32, tz(0.12, 1.32) + 0.036],
            [sx * 0.115, 1.12, tz(0.115, 1.12) + 0.036],
          ],
          0.016,
          cordMat,
          track,
          false,
          12,
        ),
      );
      bodyPivot.add(
        makeTube(
          [
            [sx * 0.11, 1.02, zf(0.012)(0.11, 1.02)],
            [sx * 0.2, 0.95, zf(0.012)(0.2, 0.95)],
            [sx * 0.3, 0.86, zf(0.012)(0.3, 0.86)],
          ],
          0.012,
          seamMat,
          track,
          false,
          10,
        ),
      );
    }
    bodyPivot.add(
      createMesh(
        track(new THREE.TorusGeometry(0.418, 0.04, 12, 42)),
        topMat,
        castShadow,
        [0, 0.79, 0],
        [1, 0.79, 1],
        [Math.PI / 2, 0, 0],
      ),
    );
    // Logo NR putih di dada (DecalGeometry akurat di atas torso!)
    const logoGeo = track(
      new DecalGeometry(torso, V(0.19, 1.21, tz(0.19, 1.21)), new THREE.Euler(0, 0.4, 0), V(0.27, 0.27, 0.4)),
    );
    const logoMesh = new THREE.Mesh(
      logoGeo,
      track(
        new THREE.MeshStandardMaterial({
          map: textures.ninoLogoDecal,
          transparent: true,
          polygonOffset: true,
          polygonOffsetFactor: -6,
          depthWrite: false,
        }),
      ),
    );
    logoMesh.renderOrder = 2;
    bodyPivot.add(logoMesh);
  } else if (preset.style === 'bagas') {
    // Kaos dalam hitam bergrafis di tengah dada (di balik kemeja flanel terbuka!)
    const teeMat = regCloth(vinylMat('#ffffff', track, { map: textures.graphicTeeMap, roughness: 0.9 }));
    bodyPivot.add(makeStrip(() => -0.175, () => 0.175, 0.74, 1.56, teeMat, 0.014));
    // Kerah kemeja flanel
    for (const sx of [-1, 1]) {
      bodyPivot.add(
        makeCurvedPanel(
          [
            [sx * 0.18, 1.58],
            [sx * 0.29, 1.44],
            [sx * 0.19, 1.38],
            [sx * 0.165, 1.52],
          ],
          topMat,
          zf(0.024),
          track,
          castShadow,
        ),
      );
      // Tepi depan flanel terbuka
      bodyPivot.add(
        makeTaper(
          [0.74, 1.0, 1.28, 1.54].map((y) => [sx * 0.18, y, tz(sx * 0.18, Math.min(y, 1.52)) + 0.022] as [number, number, number]),
          () => 0.028,
          topMat,
          track,
          false,
          12,
          8,
        ),
      );
    }
    // Headphone hitam menggantung di leher (persis Bagas turnaround baru!)
    const hpMat = vinylMat('#22242a', track, { roughness: 0.35, clearcoat: 0.4 });
    const hpPadMat = vinylMat('#363840', track, { roughness: 0.72 });
    const hpArc = makeTube(
      [
        [-0.24, 1.54, 0.16],
        [-0.28, 1.62, -0.05],
        [0, 1.66, -0.26],
        [0.28, 1.62, -0.05],
        [0.24, 1.54, 0.16],
      ],
      0.044,
      hpMat,
      track,
      castShadow,
      20,
    );
    bodyPivot.add(hpArc);
    for (const sx of [-1, 1]) {
      const cup = createMesh(
        track(new THREE.CylinderGeometry(0.11, 0.11, 0.095, 18)),
        hpMat,
        castShadow,
        [sx * 0.21, 1.48, 0.22],
        [1, 1, 1],
        [0.25, 0, sx * 1.1],
      );
      bodyPivot.add(cup);
      bodyPivot.add(
        createMesh(
          track(new THREE.TorusGeometry(0.088, 0.025, 10, 18)),
          hpPadMat,
          false,
          [sx * 0.17, 1.48, 0.22],
          [1, 1, 1],
          [0.25, Math.PI / 2, sx * 0.2],
        ),
      );
    }
  } else if (preset.style === 'laras') {
    // Jaket varsity mint/teal + tudung kuning + kaos putih + tas selempang pastel (Laras turnaround baru!)
    const hoodYellowMat = regCloth(vinylMat(hatTint !== 'default' ? hatTint : '#f5d26a', track, { roughness: 0.85, sheen: 0.3 }));
    const stripeTrim = vinylMat('#f2e8b8', track, { roughness: 0.8 });
    // Tudung kuning di bahu & belakang
    bodyPivot.add(
      createMesh(
        track(new THREE.TorusGeometry(0.28, 0.11, 16, 36)),
        hoodYellowMat,
        castShadow,
        [0, 1.55, -0.04],
        [1.08, 0.92, 0.86],
        [Math.PI / 2 - 0.1, 0, 0],
      ),
    );
    bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.29, 18, 14)), hoodYellowMat, castShadow, [0, 1.37, -0.28], [1.1, 0.92, 0.58]));
    // Kaos putih di dalam jaket varsity
    bodyPivot.add(makeStrip((t) => -0.09 - 0.04 * t, (t) => 0.09 + 0.04 * t, 0.74, 1.55, vinylMat('#f8f7f2', track, { roughness: 0.88 }), 0.013));
    // Tepi karet bawah jaket varsity (kuning-mint)
    bodyPivot.add(
      createMesh(
        track(new THREE.TorusGeometry(0.422, 0.048, 12, 42)),
        hoodYellowMat,
        castShadow,
        [0, 0.79, 0],
        [1, 0.79, 1],
        [Math.PI / 2, 0, 0],
      ),
    );
    // Kancing tepi varsity
    for (const sx of [-1, 1]) {
      bodyPivot.add(
        makeTaper(
          [0.82, 1.04, 1.26, 1.48].map((y) => [sx * 0.125, y, tz(sx * 0.125, y) + 0.02] as [number, number, number]),
          () => 0.026,
          stripeTrim,
          track,
          false,
          10,
          8,
        ),
      );
    }
    // Pin kupu-kupu kuning kecil di dada kanan
    bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.048, 10, 8)), hoodYellowMat, false, [0.22, 1.33, tz(0.22, 1.33) + 0.022], [1.2, 0.9, 0.45]));

    // Tas selempang / fanny pack pastel diagonal (persis gambar baru!)
    const strapMat = vinylMat('#5f7894', track, { roughness: 0.75 });
    bodyPivot.add(
      makeTube(
        [
          [-0.26, 1.54, tz(-0.26, 1.48) + 0.02],
          [-0.14, 1.3, tz(-0.14, 1.3) + 0.045],
          [0.08, 1.06, tz(0.08, 1.06) + 0.055],
          [0.32, 0.88, 0.06],
          [0.1, 1.15, -0.35],
          [-0.26, 1.54, -0.18],
        ],
        0.028,
        strapMat,
        track,
        false,
        24,
      ),
    );
    const packMat = vinylMat('#ffffff', track, { map: textures.fannyPackMap, roughness: 0.58, clearcoat: 0.15 });
    const pack = createMesh(
      track(new RoundedBoxGeometry(0.36, 0.2, 0.13, 3, 0.055)),
      packMat,
      castShadow,
      [-0.02, 1.15, 0.35],
      [1, 1, 1],
      [-0.08, 0.06, -0.52],
    );
    bodyPivot.add(pack);
  } else if (preset.style === 'radi') {
    // Jas cokelat tua rapi + kemeja putih + dasi garis + lapel ExtrudeGeometry (persis figur.js Radi!)
    const shirtMat = vinylMat('#f7f5f0', track, { roughness: 0.82 });
    const lapelMat = vinylMat('#43302a', track, { roughness: 0.62 });
    const tieMat = vinylMat('#16161c', track, { roughness: 0.52 });
    bodyPivot.add(makeStrip((t) => -0.01 - 0.17 * t, (t) => 0.01 + 0.17 * t, 1.12, 1.56, shirtMat, 0.012));
    bodyPivot.add(
      makeStrip(
        (t) => -0.035 - 0.035 * Math.min(t, 0.2) * 2.5,
        (t) => 0.035 + 0.035 * Math.min(t, 0.2) * 2.5,
        1.1,
        1.46,
        tieMat,
        0.03,
      ),
    );
    bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.058, 12, 10)), tieMat, false, [0, 1.47, tz(0, 1.47) + 0.03], [1, 0.85, 0.6]));
    for (const sx of [-1, 1]) {
      bodyPivot.add(
        makeCurvedPanel(
          [
            [sx * 0.19, 1.57],
            [sx * 0.31, 1.42],
            [sx * 0.23, 1.37],
            [sx * 0.27, 1.31],
            [sx * 0.01, 1.08],
            [sx * 0.05, 1.2],
          ],
          lapelMat,
          zf(0.022),
          track,
          castShadow,
        ),
      );
      bodyPivot.add(
        makeCurvedPanel(
          [
            [0, 1.53],
            [sx * 0.15, 1.58],
            [sx * 0.11, 1.45],
          ],
          shirtMat,
          zf(0.038),
          track,
          false,
        ),
      );
      bodyPivot.add(
        makeTube(
          [
            [sx * 0.14, 0.93, zf(0.015)(0.14, 0.93)],
            [sx * 0.29, 0.94, zf(0.015)(0.29, 0.94)],
          ],
          0.012,
          vinylMat('#1d1310', track),
          track,
          false,
          8,
        ),
      );
    }
    bodyPivot.add(
      createMesh(track(new THREE.SphereGeometry(0.034, 10, 8)), vinylMat('#1b110e', track, { clearcoat: 1 }), false, [0.01, 1.0, tz(0, 1.0) + 0.02], [1, 1, 0.6]),
    );
  } else {
    // Kardigan rajut abu-abu Pak Bara (Ucup) + kaos dalam navy + name badge oranye-putih
    bodyPivot.add(makeStrip((t) => -0.05 - 0.15 * t, (t) => 0.05 + 0.15 * t, 0.74, 1.57, vinylMat('#23356b', track, { roughness: 0.85 }), 0.012));
    for (const sx of [-1, 1]) {
      bodyPivot.add(
        makeTaper(
          [0.74, 0.9, 1.1, 1.3, 1.45, 1.57].map((y) => {
            const x = sx * (0.075 + (0.17 * (y - 0.74)) / 0.83);
            return [x, y, tz(x, Math.min(y, 1.55)) + 0.025] as [number, number, number];
          }),
          () => 0.043,
          topMat,
          track,
          castShadow,
          18,
          10,
        ),
      );
    }
    bodyPivot.add(
      createMesh(
        track(new THREE.TorusGeometry(0.425, 0.045, 12, 42)),
        topMat,
        castShadow,
        [0, 0.79, 0],
        [1, 0.79, 1],
        [Math.PI / 2, 0, 0],
      ),
    );
    const orangeMat = vinylMat('#ff8a1f', track, { emissive: '#ff6a00', emissiveIntensity: 0.35 });
    bodyPivot.add(createMesh(track(new THREE.SphereGeometry(0.052, 12, 10)), orangeMat, false, [-0.27, 1.33, tz(-0.27, 1.33) + 0.02], [1, 1, 0.45]));
    bodyPivot.add(createMesh(track(new RoundedBoxGeometry(0.15, 0.065, 0.03, 2, 0.01)), vinylMat('#ffffff', track), false, [0.29, 1.2, tz(0.29, 1.2) + 0.015], [1, 1, 1], [0, 0.55, 0]));
    bodyPivot.add(createMesh(track(new THREE.BoxGeometry(0.05, 0.066, 0.035)), orangeMat, false, [0.34, 1.2, tz(0.34, 1.2) + 0.02], [1, 1, 1], [0, 0.6, 0]));
  }

  // ---------- Lengan (dengan pivot bahu untuk animasi lari, lempar, menang) ----------
  const arms: THREE.Group[] = [];
  for (const sx of [-1, 1]) {
    const armPivot = new THREE.Group();
    armPivot.position.set(sx * 0.34, 1.4, 0);
    bodyPivot.add(armPivot);

    // Lengan relatif terhadap bahu
    armPivot.add(
      makeTaper(
        [
          [0, 0, 0],
          [sx * 0.24, -0.27, 0.01],
          [sx * 0.32, -0.52, 0.03],
        ],
        (t) => 0.17 - 0.045 * t,
        sleeveMat,
        track,
        castShadow,
        12,
        14,
      ),
    );
    armPivot.add(createMesh(track(new THREE.SphereGeometry(0.165, 16, 12)), sleeveMat, castShadow, [0, 0, 0]));

    // Manset / strip varsity
    const cuffMat =
      preset.style === 'laras'
        ? vinylMat('#5cb2a6', track, { roughness: 0.8 })
        : sleeveMat;
    const cuff = createMesh(
      track(new THREE.TorusGeometry(0.112, 0.034, 10, 22)),
      cuffMat,
      castShadow,
      [sx * 0.31, -0.5, 0.028],
      [1, 1, 1],
      [Math.PI / 2, sx * 0.2, 0],
    );
    armPivot.add(cuff);
    if (preset.style === 'radi') {
      armPivot.add(
        createMesh(
          track(new THREE.CylinderGeometry(0.095, 0.095, 0.08, 16)),
          vinylMat('#f7f5f0', track),
          false,
          [sx * 0.32, -0.55, 0.03],
          [1, 1, 1],
          [0, 0, sx * 0.2],
        ),
      );
    }

    const handG = buildHand(skinMat, sx, track, castShadow);
    handG.position.set(sx * 0.34, -0.62, 0.035);
    handG.rotation.z = sx * 0.2;
    armPivot.add(handG);
    arms.push(armPivot);
  }

  // ---------- Kepala ----------
  const builtHead = buildVinylHead(
    {
      skin: preset.skin,
      hair: preset.hair,
      hairStyle: preset.style,
      glasses: preset.glasses,
      glassesColor: preset.style === 'laras' ? '#3a2b26' : '#141418',
      mouth: preset.mouth,
      stubble: preset.stubble,
      scrunchieColor: '#f6c844',
    },
    textures,
    track,
    castShadow,
  );
  const headPivot = builtHead.group;
  headPivot.position.set(0, 2.29, 0.02);
  bodyPivot.add(headPivot);

  hairMats.push({
    mat: builtHead.hairMat,
    baseColor: builtHead.hairMat.color.clone(),
    baseRough: builtHead.hairMat.roughness,
  });

  // ---------- Jas Hujan Pelindung (Item Shield) ----------
  const ponchoMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffd23f,
      transparent: true,
      opacity: 0.36,
      roughness: 0.14,
      clearcoat: 1,
      depthWrite: false,
    }),
  );
  const poncho = new THREE.Mesh(track(new THREE.SphereGeometry(0.56, 22, 16)), ponchoMat);
  poncho.scale.set(1.3, 1.5, 1.25);
  poncho.position.y = 0.74;
  poncho.visible = false;
  root.add(poncho);

  // ---------- Cincin kaki identifikasi warna pemain ----------
  const ringMat = track(
    new THREE.MeshBasicMaterial({
      color: def.hex,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
    }),
  );
  const ringMesh = new THREE.Mesh(track(new THREE.RingGeometry(0.32, 0.42, 32)), ringMat);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.022;
  root.add(ringMesh);

  let outerRingMesh: THREE.Mesh | null = null;
  if (ringStyle !== 'solid') {
    const outerMat = track(
      new THREE.MeshBasicMaterial({
        color: ringStyle === 'double' ? def.accentHex : 0xffffff,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      }),
    );
    outerRingMesh = new THREE.Mesh(
      track(new THREE.RingGeometry(0.45, ringStyle === 'wave' ? 0.53 : 0.49, 28)),
      outerMat,
    );
    outerRingMesh.rotation.x = -Math.PI / 2;
    outerRingMesh.position.y = 0.02;
    root.add(outerRingMesh);
  }

  const badgeSprite = makePlayerBadge(playerLabel, def.color, track);
  root.add(badgeSprite);

  const rig: CharacterRig = {
    root,
    bodyPivot,
    headPivot,
    leftArm: arms[0],
    rightArm: arms[1],
    leftLeg: legs[0],
    rightLeg: legs[1],
    leftEyeLid: builtHead.leftEyeLid,
    rightEyeLid: builtHead.rightEyeLid,
    leftPupil: builtHead.leftPupil,
    rightPupil: builtHead.rightPupil,
    poncho,
    ringMesh,
    outerRingMesh,
    badgeSprite,
    clothMats,
    hairMats,
    blinkTimer: 2 + Math.random() * 3.5,
    blinking: 0,
    wetness: 0,
    updateVisuals(dt, time, opts) {
      // Wet cloth darkening
      const targetWet = opts.alive ? 0 : 1;
      this.wetness = THREE.MathUtils.damp(this.wetness, targetWet, 6, dt);
      if (this.wetness > 0.005 || targetWet > 0) {
        const shade = 1 - this.wetness * 0.4;
        for (const cm of this.clothMats) {
          cm.mat.color.copy(cm.baseColor).multiplyScalar(shade);
          cm.mat.roughness = THREE.MathUtils.lerp(cm.baseRough, 0.34, this.wetness);
        }
        for (const hm of this.hairMats) {
          hm.mat.color.copy(hm.baseColor).multiplyScalar(1 - this.wetness * 0.25);
          hm.mat.roughness = THREE.MathUtils.lerp(hm.baseRough, 0.2, this.wetness);
        }
      }

      // Blinking eyes
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        this.blinking = 0.14;
        this.blinkTimer = 2.4 + Math.random() * 3.6;
      }
      if (this.blinking > 0) {
        this.blinking = Math.max(0, this.blinking - dt);
      }
      const blinkAmt = this.blinking > 0 ? Math.sin((this.blinking / 0.14) * Math.PI) : 0;
      const lidScaleY = 0.02 + blinkAmt * 1.1;
      this.leftEyeLid.scale.y = lidScaleY;
      this.rightEyeLid.scale.y = lidScaleY;

      // Pupil glance toward nearest water bag
      const gazeX = THREE.MathUtils.clamp((opts.glanceAngle ?? 0) * 0.025, -0.024, 0.024);
      this.leftPupil.position.x = THREE.MathUtils.damp(this.leftPupil.position.x, gazeX, 10, dt);
      this.rightPupil.position.x = THREE.MathUtils.damp(this.rightPupil.position.x, gazeX, 10, dt);

      this.poncho.visible = opts.hasShield && opts.alive;
      if (this.poncho.visible) {
        this.poncho.rotation.y = time * 1.1;
      }

      if (this.outerRingMesh && ringStyle === 'wave') {
        const pulse = 1 + Math.sin(time * 5 + opts.slot) * 0.08;
        this.outerRingMesh.scale.set(pulse, pulse, 1);
      }

      // Reset poses
      const baseY = 0;
      this.bodyPivot.position.y = baseY;
      this.bodyPivot.rotation.set(0, 0, 0);
      this.headPivot.rotation.set(0, 0, 0);
      this.leftLeg.rotation.set(0, 0, 0);
      this.rightLeg.rotation.set(0, 0, 0);
      this.leftArm.rotation.set(0, 0, 0);
      this.rightArm.rotation.set(0, 0, 0);

      if (!opts.alive) {
        // Duduk manyun basah kuyup (khas PRD + figur.js!)
        this.bodyPivot.position.y = -0.14;
        this.leftLeg.rotation.set(-1.35, 0, -0.14);
        this.rightLeg.rotation.set(-1.35, 0, 0.14);
        this.leftArm.rotation.set(-0.32, 0, -0.25);
        this.rightArm.rotation.set(-0.32, 0, 0.25);
        this.headPivot.rotation.set(0.28, Math.sin(time * 2 + opts.slot) * 0.1, Math.sin(time * 1.5) * 0.06);
      } else if (opts.winPose) {
        const hop = Math.abs(Math.sin(time * 6.5));
        this.bodyPivot.position.y = hop * 0.18;
        this.leftArm.rotation.z = -2.25 - hop * 0.22;
        this.rightArm.rotation.z = 2.25 + hop * 0.22;
        this.headPivot.rotation.z = Math.sin(time * 4.5) * 0.08;
      } else if (opts.slipTimer > 0) {
        this.bodyPivot.rotation.z = Math.sin(time * 22) * 0.28;
        this.leftArm.rotation.z = -1.1;
        this.rightArm.rotation.z = 1.1;
      } else if (opts.moving) {
        const freq = 13.5 * Math.min(1.4, opts.speedRatio);
        const s = Math.sin(time * freq);
        this.leftLeg.rotation.x = s * 0.72;
        this.rightLeg.rotation.x = -s * 0.72;
        this.leftArm.rotation.x = -s * 0.75;
        this.rightArm.rotation.x = s * 0.75;
        this.bodyPivot.position.y = Math.abs(Math.cos(time * freq)) * 0.055;
        this.bodyPivot.rotation.x = 0.11;
        this.bodyPivot.rotation.z = s * 0.04;
      } else {
        // Pernapasan halus + gerak kepala hidup
        const breath = Math.sin(time * 2.6 + opts.slot * 1.3) * 0.012;
        this.bodyPivot.scale.set(
          FIG_SCALE * (1 - breath * 0.4),
          FIG_SCALE * (1 + breath),
          FIG_SCALE * (1 - breath * 0.4),
        );
        this.headPivot.rotation.z = Math.sin(time * 1.1 + opts.slot) * 0.045;
        this.headPivot.rotation.y = Math.sin(time * 0.7 + opts.slot * 2) * 0.06;
      }

      if (opts.placeAnim > 0) {
        const k = Math.sin(opts.placeAnim * Math.PI);
        this.rightArm.rotation.x -= k * 0.8;
        this.leftArm.rotation.x -= k * 0.6;
        this.bodyPivot.rotation.x += k * 0.14;
      }
      if (opts.kickAnim > 0) {
        this.rightLeg.rotation.x -= Math.sin(opts.kickAnim * Math.PI) * 1.1;
      }
      if (opts.throwAnim > 0) {
        this.rightArm.rotation.x -= Math.sin(opts.throwAnim * Math.PI) * 1.35;
      }

      // Squash & stretch ringan saat taruh kantong / mendarat
      const sq = opts.squash * 0.14;
      if (opts.moving || !opts.alive || opts.winPose || sq !== 0) {
        this.bodyPivot.scale.set(
          FIG_SCALE * (1 + sq * 0.7),
          FIG_SCALE * (1 - sq),
          FIG_SCALE * (1 + sq * 0.7),
        );
      }
    },
    dispose() {
      for (const d of disposables) d.dispose();
    },
  };

  return rig;
}

