/* potret chibi di pad: model 3D yang sama dengan game */
import * as THREE from 'three';
import { rig } from './karakter/index.ts';
const P = window.__potret = {};
try {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(256, 300); r.toneMapping = THREE.ACESFilmicToneMapping;
  const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(28, 256 / 300, 0.1, 20);
  s.add(new THREE.HemisphereLight(0xffffff, 0x99775a, 2.1));
  const d = new THREE.DirectionalLight(0xfff0d8, 2.2); d.position.set(-2, 3, 3); s.add(d);
  c.position.set(0, 1.05, 3.9); c.lookAt(0, 0.8, 0);
  ['abdul', 'cempluk', 'ucup', 'tika', 'bagas'].forEach((id, i) => {
    const g = rig(id, r), root = g.root, body = new THREE.Group();
    g.ringMesh.visible = false; g.badgeSprite.visible = false;
    root.add(body); body.add(g.bodyPivot);
    g.headPivot.scale.set(.82, .76, .82); g.headPivot.position.y = 2.17; body.scale.set(.96, 1.1, .96);
    root.rotation.y = -0.18;
    s.add(root); r.render(s, c); P[['Nino', 'Radi', 'Pak Bara', 'Laras', 'Bagas'][i]] = r.domElement.toDataURL(); s.remove(root);
  });
  r.dispose(); r.forceContextLoss();
} catch (e) { console.warn(e); }
