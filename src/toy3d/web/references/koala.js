// Fluffy koala, round 3 B. Its proportions and coat are in the reference asset bank.
import { THREE, V3, mk, sph, lathe, limb, ellipsoid, rgba, sstep, lerp, fixNormals, orient } from '../engine/core.js';
import { faceShell, faceCanvas, ell } from '../engine/faces.js';
import { FUR_HOOK } from '../engine/guoguo.js';

// Face decals in head units (extent R): the bead eyes (round, one glint) or a closed arc, faint blush.
export function koalaFaces(name, pal, R) {
  const draw = (g, blink) => {
    for (const s of [-1, 1]) {
      const x = s * 0.45 * R, y = -0.25 * R, r = 0.12 * R;
      if (blink) {
        g.beginPath(); g.moveTo(x - r * 1.1, y + r * 0.15); g.quadraticCurveTo(x, y - r * 0.9, x + r * 1.1, y + r * 0.15);
        g.lineWidth = r * 0.42; g.strokeStyle = pal.ink; g.stroke();
      } else {
        ell(g, x, y, r, r * 1.08, pal.ink);
        ell(g, x + r * 0.35, y + r * 0.4, r * 0.3, r * 0.3, pal.glint);
      }
      const gr = g.createRadialGradient(s * 0.62 * R, -0.55 * R, 0, s * 0.62 * R, -0.55 * R, 0.22 * R);
      gr.addColorStop(0, rgba(pal.blush, 0.35)); gr.addColorStop(1, rgba(pal.blush, 0));
      g.fillStyle = gr; g.fillRect(s * 0.62 * R - 0.25 * R, -0.8 * R, 0.5 * R, 0.5 * R);
    }
  };
  return {
    [`${name}_neutral`]: faceCanvas(R, (g) => draw(g, false)),
    [`${name}_blink`]: faceCanvas(R, (g) => draw(g, true)),
  };
}

// ---- round 3 (Tim, 2026-10-19): "a bit more realistic … make it feel fluffy" ----
// GuoGuo's shell fur on every furred part, real-koala markings (white chin, chest and ear tufts, a
// big dark leathery nose), 3D bead eyes sunk into short pile, and a fur lid for the blink. A
// character whose params carry `fur` builds here. Lengths in metres before the character's scale.
// GuoGuo's shell-fur shader with the strands jittered off a rotated lattice, so close-ups show no grid
const STRAND = 'vec3 c = vFurPos * uDensity; vec3 f = fract(c) - 0.5;';
const KOALA_FUR_HOOK = function (sh) {
  FUR_HOOK.call(this, sh);
  if (!sh.fragmentShader.includes(STRAND)) throw new Error('toy3d koala: the fur shader changed (strand lattice not found)');
  sh.fragmentShader = sh.fragmentShader.replace(STRAND, 'vec3 c = mat3(0.8, 0.36, -0.48, -0.6, 0.48, -0.64, 0.0, 0.8, 0.6) * vFurPos * uDensity;\n' +
    '    vec3 jit = vec3(furHash(floor(c) + 11.0), furHash(floor(c) + 23.0), furHash(floor(c) + 37.0)) - 0.5;\n' +
    '    vec3 f = fract(c) - 0.5 - 0.6 * jit;');
};
function furGroup(geo, paint, F, { len = F.len, density = F.density } = {}) {
  const p = geo.attributes.position, n = geo.attributes.normal, col = new Float32Array(p.count * 3), fs = new Float32Array(p.count), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const k = paint(c, p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i));
    col.set([c.r, c.g, c.b], i * 3); fs[i] = typeof k === 'number' ? k : 1;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('furScale', new THREE.BufferAttribute(fs, 1));
  const g = new THREE.Group();
  const u = { len: { value: len }, push: { value: V3(0, F.droop, 0) }, twist: { value: 0 }, twistY: { value: new THREE.Vector2(10, 11) } };
  for (let i = 0; i <= F.shells; i++) {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: F.roughness, metalness: 0 });
    Object.assign(mat.userData, { k: i / F.shells, density, ...u });
    mat.onBeforeCompile = KOALA_FUR_HOOK;
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = i === 0; m.receiveShadow = true;
    if (i) m.userData.noAO = true;
    g.add(m);
  }
  return g;
}

export function buildKoala(ch, M, faces, name) {
  const P = ch.palette, Q = ch.params, F = Q.fur;
  const C = (k) => new THREE.Color(P[k]);
  const GREY = C('fur'), DARK = C('fur_dark'), WHITE = C('white'), INNER = C('ear_inner'), PAW = C('paw');
  const R = Q.head_r, B = Q.body, E = Q.eye, N = Q.nose, EA = Q.ear;
  const root = new THREE.Group(); root.scale.setScalar(ch.scale);
  const hips = new THREE.Group(); hips.position.y = Q.hips_y; root.add(hips);
  const body = new THREE.Group(); hips.add(body);

  // body: a short plump pear, seam at the back; white chest and belly down the front
  const h = B.height, w = B.width;
  const prof = [[0.001, 0], [w * 0.78, 0], [w * 0.97, h * 0.12], [w, h * 0.38], [w * 0.92, h * 0.66], [w * 0.68, h * 0.88], [w * 0.3, h], [0.001, h * 1.02]];
  const bodyGeo = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 72, Math.PI);
  bodyGeo.scale(1, 1, B.depth); fixNormals(bodyGeo);
  body.add(furGroup(bodyGeo, (c, x, y, z) => {
    const th = Math.abs(Math.atan2(x, z)) / (Math.PI / 180);
    c.copy(GREY).lerp(DARK, sstep(110, 170, th) * 0.7);
    c.lerp(WHITE, (1 - sstep(B.chest_deg - 12, B.chest_deg + 12, th)) * sstep(h * 0.18, h * 0.32, y) * (1 - sstep(h * 0.86, h * 0.97, y)));
  }, F));

  // head: round, a touch wide and flat at the front; white chin under the nose; short pile round the eyes and nose
  const neck = new THREE.Group(); neck.position.y = h * 0.92; body.add(neck);
  const head = new THREE.Group(); head.position.y = R * 0.86; neck.add(head);
  const [hx, hy, hz] = Q.head_shape.map((k) => k * R);
  const onHead = (x, y) => hz * Math.sqrt(Math.max(0, 1 - (x / hx) ** 2 - (y / hy) ** 2));
  const eyeAt = [-1, 1].map((s) => V3(s * E.x * R, E.y * R, onHead(s * E.x * R, E.y * R)));
  const noseAt = V3(0, N.y * R, onHead(0, N.y * R));
  head.add(furGroup(ellipsoid(hx, hy, hz, null, 96, 72), (c, x, y, z) => {
    c.copy(GREY).lerp(DARK, sstep(0.0, -0.8, z / hz) * sstep(0.2, 0.9, y / hy) * 0.5);   // a shade darker over the crown at the back
    const yb = (N.y - N.h) * R, chin = sstep(yb + 0.2 * R, yb - 0.02 * R, y) * sstep(0.2 * hz, 0.6 * hz, z);   // white below the nose
    c.lerp(WHITE, chin * (1 - sstep(0.42 * hx, 0.62 * hx, Math.abs(x))));
    const v = V3(x, y, z);
    let k = 1;
    for (const e of eyeAt) k = Math.min(k, lerp(F.face, 1, sstep(E.r * R * 1.1, E.r * R * 2.6, e.distanceTo(v))));
    k = Math.min(k, lerp(F.face, 1, sstep(N.w * R * 0.9, N.w * R * 1.8, Math.hypot((x - noseAt.x) * 1.0, (y - noseAt.y) * 0.65, z - noseAt.z))));
    return k;
  }, F));

  // the nose: big, dark and leathery, a vertical spoon a little wider at the top
  const mNose = new THREE.MeshPhysicalMaterial({ color: P.nose, roughness: N.roughness, clearcoat: N.clearcoat, clearcoatRoughness: 0.35 });
  const nose = mk(ellipsoid(N.w * R, N.h * R, N.d * R, (x, y, z) => [x * (1 + N.taper * y / (N.h * R)), y, z]), mNose, head,
    [0, noseAt.y, noseAt.z - N.sink * R]);
  nose.rotation.x = N.tilt;

  // bead eyes, sunk into the short pile, each with a glint; the blink squashes the bead to a dark slit
  const mEye = new THREE.MeshPhysicalMaterial({ color: P.ink, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
  const mGlint = new THREE.MeshBasicMaterial({ color: P.glint });
  const eyes = eyeAt.map((at) => {
    const eye = new THREE.Group(); eye.position.copy(at).addScaledVector(at.clone().normalize(), -E.sink * R); head.add(eye);
    orient(eye, V3(at.x / hx ** 2, at.y / hy ** 2, at.z / hz ** 2), V3(0, 1, 0));   // out along the head's surface normal
    const bead = sph(E.r * R, mEye, eye); bead.scale.set(1, 1.08, 0.75);
    const glint = sph(E.r * R * 0.24, mGlint, eye, [E.r * R * 0.35, E.r * R * 0.42, E.r * R * 0.7]); glint.castShadow = false;
    return { bead, glint };
  });
  const blinkTex = faces[`${name}_blink`];
  let cur = faces[`${name}_neutral`];
  // world.js swaps a.face.material.map per expression; here that opens or closes the beads
  const face = { material: { get map() { return cur; }, set map(t) {
    cur = t; const shut = t === blinkTex;
    for (const e of eyes) { e.bead.scale.y = shut ? 0.16 : 1.08; e.bead.position.y = shut ? -E.r * R * 0.25 : 0; e.glint.visible = !shut; }
  } } };

  // the ears: big round fluffy discs at the top corners; white long tufts on the rim and inside, grey behind
  const ears = [-1, 1].map((s) => {
    const ear = new THREE.Group(); ear.position.set(s * EA.x * R, EA.y * R, EA.z * R); head.add(ear);
    ear.rotation.set(0, s * EA.yaw, -s * EA.roll);
    const er = EA.r * R, ed = er * EA.thick;
    ear.add(furGroup(ellipsoid(er, er * 1.08, ed), (c, x, y, z, nx, ny, nz) => {
      const rim = sstep(0.62, 0.95, Math.hypot(x / er, y / (er * 1.08)));
      const front = sstep(-0.2, 0.5, nz);
      c.copy(GREY).lerp(INNER, front * (1 - rim)).lerp(WHITE, Math.max(rim * sstep(-0.6, 0.2, nz), front * 0.35));
      return lerp(1, EA.tuft, Math.max(rim, front * 0.7));
    }, F, { len: F.len }));
    return ear;
  });

  // limbs: furred capsules, darker paws with short pile
  const capsule = (r, l, parent, paint, len = F.len) => { const g = new THREE.CapsuleGeometry(r, l, 10, 28); g.translate(0, -l / 2, 0); parent.add(furGroup(g, paint, F, { len })); };
  const furLimb = (l1, l2, r1, r2, endGeo, inner) => {
    const j1 = new THREE.Group(), j2 = new THREE.Group(), e = new THREE.Group();
    const paintLimb = (c, x, y, z, nx) => { c.copy(GREY).lerp(WHITE, inner ? sstep(0.2, 0.9, inner * nx) * 0.6 : 0); };
    capsule(r1, l1, j1, paintLimb); j2.position.y = -l1; j1.add(j2);
    capsule(r2, l2, j2, paintLimb); e.position.y = -l2; j2.add(e);
    e.add(furGroup(endGeo, (c) => c.copy(PAW), F, { len: F.len * F.paw }));
    return { j1, j2, e };
  };
  const A = Q.arm, Lg = Q.leg;
  const arms = [-1, 1].map((s) => {
    const pawGeo = ellipsoid(0.028, 0.032, 0.022); pawGeo.translate(0, -0.005, 0.004);
    const L = furLimb(A.upper, A.lower, A.r, A.r * 0.92, pawGeo, -s);
    L.j1.position.set(s * w * 0.86, h * 0.72, 0); body.add(L.j1);
    return L;
  });
  const legs = [-1, 1].map((s) => {
    const footGeo = ellipsoid(0.034, 0.022, 0.05); footGeo.translate(0, -0.01, 0.018);
    const L = furLimb(Lg.upper, Lg.lower, Lg.r, Lg.r * 0.95, footGeo, 0);
    L.j1.position.set(s * w * 0.48, 0.01, 0); hips.add(L.j1);
    return L;
  });
  return { root, hips, body, neck, head, face, arms, legs, ears };
}
