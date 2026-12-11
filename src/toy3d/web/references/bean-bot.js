import { THREE, mk, sph, lathe, ellipsoid } from '../engine/core.js';

function capsule(r, len, mat, parent, pos) { return mk(new THREE.CapsuleGeometry(r, len, 8, 20), mat, parent, pos); }
function glow(color, M, k = 0.9) { return M.soft(color, { emissive: color, emissiveIntensity: k, roughness: 0.25 }); }
function glass(color) { return new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, metalness: 0.0 }); }

// ---- the three little robots: each returns {root, body, head, arms:[l,r], legs:[l,r]} (head pivot at its base) ----
export function buildBeanBot(M) {   // "bean bot": cream vinyl, a round head with a dark visor face, cyan eyes, coral antenna + ears
  const P = { shell: '#f4efe6', accent: '#e9825e', visor: '#25304a', eye: '#8ff0ff' };
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const mS = M.soft(P.shell), mA = M.soft(P.accent);
  // legs + feet
  const legs = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.055, 0.075, 0); body.add(g);
    capsule(0.03, 0.05, mS, g, [0, 0, 0]); mk(new THREE.SphereGeometry(0.045, 24, 16), mA, g, [0, -0.06, 0.015]).scale.set(1, 0.6, 1.3); return g; });
  // the bean body
  lathe([[0, 0], [0.085, 0.005], [0.115, 0.05], [0.12, 0.11], [0.1, 0.17], [0.06, 0.2], [0, 0.205]], mS, body, [0, 0.07, 0]).scale.z = 0.92;
  mk(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 32), mA, body, [0, 0.17, 0.105]).rotation.x = Math.PI / 2;   // a chest button
  // arms: little capsules with coral mitts
  const arms = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(s * 0.115, 0.22, 0); body.add(g);
    const a = capsule(0.025, 0.07, mS, g, [0, -0.045, 0]); a.position.x = s * 0.01; sph(0.034, mA, g, [s * 0.012, -0.105, 0]);
    g.rotation.z = s * 0.35; return g; });
  // head
  const head = new THREE.Group(); head.position.y = 0.27; body.add(head);
  const skull = sph(0.135, mS, head, [0, 0.12, 0], [1.08, 0.96, 1]); skull.geometry = new THREE.SphereGeometry(0.135, 64, 48);
  const visor = mk(ellipsoid(0.11, 0.08, 0.05), glass(P.visor), head, [0, 0.11, 0.098]);
  void visor;
  const eyes = [];
  for (const s of [-1, 1]) {
    eyes.push(mk(ellipsoid(0.017, 0.026, 0.01), glow(P.eye, M, 1.1), head, [s * 0.042, 0.115, 0.146]));
    const ear = mk(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 32), mA, head, [s * 0.145, 0.12, 0]); ear.rotation.z = Math.PI / 2;
  }
  mk(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 12), mS, head, [0, 0.285, 0]);
  sph(0.026, glow(P.accent, M, 0.35), head, [0, 0.33, 0]);
  return { root, body, head, arms, legs, eyes };
}
