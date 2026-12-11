import { THREE, mk } from '../engine/core.js';
import { createKit } from './kit.js';
import { bindMotion } from './motion.js';
import * as ocean from './one-stop-below-the-ocean.js';
import * as chalk from './koalas-chalk-door.js';
import * as umbrella from './bean-bots-tiny-umbrella.js';
import * as chair from './chair-takes-a-bow.js';
import * as paper from './paper-waterfall.js';

export { createKit } from './kit.js';
export { bindMotion } from './motion.js';

export const references = new Map([
  ['one-stop-below-the-ocean', { ...ocean, duration: 26 }],
  ['koalas-chalk-door', { ...chalk, duration: 26 }],
  ['bean-bots-tiny-umbrella', { ...umbrella, duration: 27 }],
  ['chair-takes-a-bow', { ...chair, duration: 25.8 }],
  ['paper-waterfall', { ...paper, duration: 26.2 }],
]);

export function createStage(look, width, height) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(look.bg);
  scene.fog = new THREE.FogExp2(look.bg, .092);
  const ground = mk(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({ color: look.floor, roughness: .66 }),
    scene, [0, -.018, 0], { cast: false },
  );
  ground.rotation.x = -Math.PI / 2;

  const hemi = new THREE.HemisphereLight('#fff7ed', '#b8a5a6', 2.5);
  const key = new THREE.DirectionalLight('#ffecd7', 3.05);
  key.position.set(-3.3, 5.6, 4.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = .022;
  key.shadow.radius = 3;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: .1, far: 18 });

  const rim = new THREE.DirectionalLight('#daeaff', 1.25);
  rim.position.set(3, 3, -5);
  scene.add(hemi, key, rim);

  const camera = new THREE.PerspectiveCamera(32, width / height, .04, 65);
  const shot = (eye, focus, fov) => {
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.position.set(...eye);
    camera.lookAt(...focus);
  };
  return { scene, camera, shot, hemi, key, rim };
}

export function createReference(id, bank, width, height) {
  const reference = references.get(id);
  if (!reference) throw new Error(`Unknown Toy3D reference ${id}`);

  const kit = createKit(bank);
  const world = createStage(reference.look, width, height);
  const cast = reference.buildSet(kit, world.scene);
  const direction = reference.buildMotion(kit, world, cast);
  const step = bindMotion(kit, world, cast, direction);
  return { ...world, cast, step };
}

export function createRenderer(width, height) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance',
  });
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.13;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}
