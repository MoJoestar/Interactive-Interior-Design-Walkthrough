import * as THREE from 'three';
import { box, cylinder } from './furniture.js';
import { addTexture } from './house.js';

export const sky = new THREE.MeshBasicMaterial({ color: 0xbfe3f5 });

// Fixed objects (not customizable)
export function createDecor(scene) {
  const paint = color => new THREE.MeshStandardMaterial({ color, roughness: 0.6 });
  const wood = paint(0x7a5439), white = paint(0xf4f4f0), dark = paint(0x39413f);
  const green = paint(0x4f7a52), clay = paint(0xb8755a), gold = paint(0xc9a24b), blue = paint(0x5d7f99);
  addTexture(wood, 'wood.jpg', 1, 1);
  const group = (x, z, turn = 0) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = turn;
    scene.add(g);
    return g;
  };

  // Front door with handle
  const door = group(0, 7.9);
  box(door, 1.5, 2.6, 0.08, 0, 1.3, 0, wood);
  for (const y of [0.7, 1.85]) box(door, 1, 0.8, 0.04, 0, y, -0.05, wood);
  cylinder(door, 0.05, 0.12, -0.55, 1.2, -0.1, gold).rotation.x = Math.PI / 2;
  box(door, 0.22, 0.05, 0.05, -0.47, 1.2, -0.17, gold);

  // Windows with frames and curtains
  for (const [x, z, turn] of [[-9.9, 3, Math.PI / 2], [-9.9, -5, Math.PI / 2], [6, 7.9, Math.PI]]) {
    const w = group(x, z, turn);
    box(w, 2.2, 1.4, 0.05, 0, 1.8, 0, sky);
    for (const y of [1.1, 2.5]) box(w, 2.35, 0.1, 0.12, 0, y, 0, white);
    for (const fx of [-1.12, 0, 1.12]) box(w, 0.08, 1.4, 0.12, fx, 1.8, 0, white);
    for (const fx of [-1.45, 1.45]) box(w, 0.45, 2.3, 0.1, fx, 1.5, 0.08, clay);
  }

  // Potted plants
  for (const [x, z] of [[-9.3, 7.3], [-2.7, -7.3], [-1.5, 7.3], [2.7, 7.3]]) {
    const p = group(x, z);
    cylinder(p, 0.25, 0.45, 0, 0.23, 0, clay);
    for (const [px, py] of [[0, 0.95], [-0.18, 0.75], [0.18, 0.72]]) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.27, 12, 12), green);
      leaf.position.set(px, py, 0);
      leaf.castShadow = true;
      p.add(leaf);
    }
  }

  // Paintings: x, z, rotation
  for (const [x, z, turn] of [[-1.9, -0.5, Math.PI / 2], [1.9, 0, -Math.PI / 2], [-6, -7.9, 0]]) {
    const art = group(x, z, turn);
    box(art, 1.3, 0.9, 0.05, 0, 2, 0, dark);
    box(art, 1.15, 0.75, 0.02, 0, 2, 0.04, blue);
    box(art, 0.45, 0.35, 0.02, -0.2, 1.9, 0.055, gold);
  }

  // Bookshelf
  const shelf = group(-6, 7.7, Math.PI);
  for (const x of [-1, 1]) box(shelf, 0.08, 2.2, 0.4, x, 1.1, 0, wood);
  for (let row = 0; row < 4; row++) {
    box(shelf, 2, 0.06, 0.4, 0, 0.15 + row * 0.65, 0, wood);
    if (row < 3) for (let i = 0; i < 9; i++) box(shelf, 0.1, 0.35 + (i % 3) * 0.06, 0.25, -0.8 + i * 0.14, 0.38 + row * 0.65, 0, [clay, blue, green, gold][i % 4]);
  }

  // Bedroom: wardrobe and nightstands
  const robe = group(-9.55, -2.5, Math.PI / 2);
  box(robe, 2, 2.4, 0.7, 0, 1.2, 0, wood);
  for (const x of [-0.12, 0.12]) box(robe, 0.04, 0.4, 0.04, x, 1.2, 0.38, gold);
  for (const x of [-7.6, -4.4]) box(group(x, -7.5), 0.6, 0.55, 0.5, 0, 0.28, 0, wood);

  // Dining table and fruit bowl
  const table = group(5.5, 3.5);
  box(table, 2, 0.08, 1.1, 0, 0.76, 0, wood);
  cylinder(table, 0.1, 0.74, 0, 0.37, 0, dark);
  cylinder(table, 0.22, 0.08, 0, 0.84, 0, white);
  for (const x of [-0.08, 0.08]) cylinder(table, 0.07, 0.12, x, 0.92, 0, x < 0 ? clay : gold);

  // Kitchen counter, stove, sink, cupboards and fridge
  const k = group(9.5, 2.5, -Math.PI / 2);
  box(k, 4.5, 0.9, 0.8, 0, 0.45, 0, dark);
  box(k, 4.6, 0.07, 0.85, 0, 0.93, 0, white);
  for (const x of [-1.7, -1.2]) cylinder(k, 0.18, 0.03, x, 0.98, 0, dark);
  box(k, 0.7, 0.02, 0.5, 0.8, 0.98, 0, blue);
  cylinder(k, 0.03, 0.35, 0.8, 1.14, -0.3, gold);
  for (let i = 0; i < 4; i++) box(k, 1, 0.8, 0.4, -1.6 + i * 1.07, 2.3, -0.2, wood);
  box(k, 1, 2.2, 0.8, 3, 1.1, 0, white);
  box(k, 0.05, 0.7, 0.06, 2.65, 1.4, 0.43, dark);

  // Toilet: base, bowl, seat ring, tank and button
  const t = group(3.4, -7.5);
  cylinder(t, 0.16, 0.3, 0, 0.15, 0.1, white);
  cylinder(t, 0.27, 0.22, 0, 0.4, 0.15, white).scale.z = 1.25;
  const seat = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 12, 32), white);
  seat.rotation.x = Math.PI / 2;
  seat.scale.y = 1.25;
  seat.position.set(0, 0.53, 0.17);
  t.add(seat);
  box(t, 0.65, 0.6, 0.22, 0, 0.75, -0.28, white);
  cylinder(t, 0.05, 0.04, 0, 1.07, -0.28, gold);

  // Mirror, towels and bath mat
  const mirror = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshPhongMaterial({ color: 0xaac4cc, shininess: 120 }));
  mirror.position.set(6, 1.85, -7.9);
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 12, 40), gold);
  frame.position.copy(mirror.position);
  scene.add(mirror, frame);
  const towels = group(9.85, -6.5, -Math.PI / 2);
  box(towels, 1.2, 0.04, 0.04, 0, 1.5, 0.08, gold);
  for (const x of [-0.3, 0.3]) box(towels, 0.4, 0.7, 0.06, x, 1.18, 0.1, x < 0 ? blue : clay);
  box(group(7.8, -4), 0.8, 0.03, 1.4, 0, 0.02, 0, blue);
  box(group(0, 1), 1.6, 0.02, 9, 0, 0.01, 0, clay);   // hallway runner
}
