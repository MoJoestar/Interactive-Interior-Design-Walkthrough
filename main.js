import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createHouse, walls } from './house.js';
import { createFurniture } from './furniture.js';
import { createLighting } from './lighting.js';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { createDecor } from './decor.js';
import { animateFans } from './animation.js';
import { setupClicks } from './interactions.js';

import { setTime } from './daytime.js';
import { startTour, stopTour, updateTour, touring } from './tour.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xbcd0d6);
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 100);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);

createHouse(scene);
createFurniture(scene);
createLighting(scene);
createDecor(scene);
const look = new PointerLockControls(camera, renderer.domElement);   // game style mouse look
look.pointerSpeed = 0.7;                 // 30% slower mouse look
// Ignore sudden mouse jumps (a browser glitch that spins the view)
window.addEventListener('mousemove', e => {
  if (Math.abs(e.movementX) > 200 || Math.abs(e.movementY) > 200) e.stopImmediatePropagation();
}, true);
setupClicks(scene, camera, renderer.domElement, look, () => walking);

const slider = document.getElementById('time');
function changeTime() {
  const hour = Number(slider.value), minutes = Math.round(hour * 60);
  document.getElementById('clock').textContent = `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
  setTime(scene, hour);
}
slider.oninput = changeTime;
changeTime();

document.getElementById('tourButton').onclick = () => {
  if (!walking) viewButton.click();
  look.unlock();
  document.getElementById('closeButton').click();
  document.getElementById('dot').hidden = true;
  startTour();
};
function endTour() {
  if (!touring()) return;
  stopTour();
  goToRoom(currentRoom);
}
renderer.domElement.addEventListener('pointerdown', endTour);
window.addEventListener('keydown', endTour);

document.getElementById('shotButton').onclick = () => {
  renderer.render(scene, camera);         // draw first, so the image is not blank
  const link = document.createElement('a');
  link.download = 'my-design.png';
  link.href = renderer.domElement.toDataURL('image/png');
  link.click();
};

// For each room: camera position (x, z) and the point it looks at (x, z)
const rooms = {
  door: [0, 4, 0, 8], living: [-2.8, 6.8, -7, 1], bedroom: [-2.8, -2, -7, -6],
  kitchen: [2.8, 0, 7, 5], bathroom: [2.8, -2, 7, -6]
};
let walking = true;
let currentRoom = 'door';

function goToRoom(name) {
  stopTour();
  currentRoom = name;
  const [x, z, lookX, lookZ] = rooms[name];
  controls.enabled = !walking;        // OrbitControls: rotate, pan and zoom
  document.getElementById('dot').hidden = !walking;
  if (walking) {
    camera.position.set(x, 1.6, z);
    camera.lookAt(lookX, 1.1, lookZ);
  } else {
    look.unlock();
    controls.target.set((x + lookX) / 2, 0.5, (z + lookZ) / 2);
    camera.position.set(controls.target.x, 10, controls.target.z + 7);
    controls.update();
  }
}

document.querySelectorAll('[data-room]').forEach(button => button.onclick = () => goToRoom(button.dataset.room));
const viewButton = document.getElementById('viewButton');
viewButton.onclick = () => {
  walking = !walking;
  viewButton.textContent = walking ? 'Orbit view' : 'Walk view';
  goToRoom(currentRoom);
};

const keys = {};
window.addEventListener('keydown', e => keys[e.code] = true);
window.addEventListener('keyup', e => keys[e.code] = false);
window.addEventListener('blur', () => Object.keys(keys).forEach(k => keys[k] = false));

const ray = new THREE.Raycaster();

function walk(delta) {
  if (!walking) return;
  const forward = new THREE.Vector3();
  camera.getWorldDirection(forward);
  forward.y = 0;
  forward.normalize();
  const right = new THREE.Vector3(-forward.z, 0, forward.x);
  const move = new THREE.Vector3();
  if (keys.KeyW) move.add(forward);
  if (keys.KeyS) move.sub(forward);
  if (keys.KeyD) move.add(right);
  if (keys.KeyA) move.sub(right);
  if (move.length() === 0) return;
  move.normalize();
  ray.set(camera.position, move);       // stop before a wall
  const hit = ray.intersectObjects(walls)[0];
  if (hit && hit.distance < 0.35) return;
  move.multiplyScalar(2.5 * delta);
  camera.position.add(move);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  if (touring()) updateTour(camera, delta);
  else walk(delta);
  animateFans(delta);
  if (!walking) controls.update();
  renderer.render(scene, camera);
}
goToRoom('door');
animate();
