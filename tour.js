// Guided camera tour. Every move is a straight line through a doorway, so it never crosses a wall
import * as THREE from 'three';

// camera x, z | look-at x, z | seconds | caption
const stops = [
  [0, 6.8, 0, 0, 0, 'Welcome home'], [0, 3, -5, 3, 3, ''], [-3, 3, -7, 2, 2.5, ''],
  [-3.2, 5.8, -7, 1.5, 4, 'Living room'], [-3, 3, -6, 2, 2, ''], [0, 3, 0, -4, 2, ''],
  [0, -4, -5, -4, 4, ''], [-3, -4, -7, -6, 2.5, ''], [-3.3, -2.2, -7, -6.5, 4, 'Bedroom'],
  [-3, -4, -6, -5, 2, ''], [0, -4, 5, -4, 2, ''], [3, -4, 8, -6, 2.5, ''],
  [3, -2.2, 8, -6, 4, 'Bathroom'], [3, -4, 0, -4, 2, ''], [0, -4, 0, 3, 2, ''],
  [0, 3, 5, 3, 4, ''], [3, 3, 7, 4, 2.5, ''], [3.2, 0.8, 7, 4.5, 4, 'Kitchen and dining']
];
let time = -1;   // -1 means the tour is off
const from = new THREE.Vector3(), to = new THREE.Vector3();
const caption = document.getElementById('caption');

export const touring = () => time >= 0;
export function startTour() { time = 0; }
export function stopTour() { time = -1; caption.textContent = ''; }

export function updateTour(camera, delta) {
  time += delta;
  let t = time, i = 1;
  while (i < stops.length && t > stops[i][4]) t -= stops[i++][4];
  if (i === stops.length) { time = 0; return; }              // loop
  const a = stops[i - 1], b = stops[i];
  const k = THREE.MathUtils.smoothstep(t / b[4], 0, 1);
  camera.position.set(a[0], 1.6, a[1]).lerp(to.set(b[0], 1.6, b[1]), k);
  from.set(a[2], 1.1, a[3]);
  camera.lookAt(from.lerp(to.set(b[2], 1.1, b[3]), k));
  caption.textContent = b[5] || (k < 0.3 ? a[5] : '');
}
