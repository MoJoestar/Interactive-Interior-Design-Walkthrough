import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// Every clickable furniture item is stored here
export const furniture = [];

// Adds a box to a group. Size first, then position
export function box(group, w, h, d, x, y, z, material) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(0.04, Math.min(w, h, d) * 0.3)), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

// Adds a cylinder (legs, round table tops)
export function cylinder(group, radius, height, x, y, z, material) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 24), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

// Four legs placed at the corners
function legs(group, x, z, height, material) {
  for (const sx of [-x, x]) {
    for (const sz of [-z, z]) cylinder(group, 0.035, height, sx, height / 2, sz, material);
  }
}

const wood = new THREE.MeshStandardMaterial({ color: 0x5a4030, roughness: 0.6 });
const white = new THREE.MeshPhongMaterial({ color: 0xf4f4f0, shininess: 60 });

// Sofa and armchair share these designs, only the width is different
function seatDesigns(width, material) {
  const modern = new THREE.Group();
  box(modern, width, 0.25, 0.9, 0, 0.3, 0, material);              // base
  box(modern, width, 0.6, 0.22, 0, 0.7, -0.34, material);          // backrest
  box(modern, 0.2, 0.35, 0.9, -width / 2, 0.58, 0, material);      // left arm
  box(modern, 0.2, 0.35, 0.9, width / 2, 0.58, 0, material);       // right arm
  legs(modern, width / 2 - 0.1, 0.35, 0.18, wood);

  const rounded = new THREE.Group();
  box(rounded, width, 0.35, 0.9, 0, 0.22, 0, material);
  for (const x of [-width / 2, width / 2]) {
    const arm = cylinder(rounded, 0.18, 0.9, x, 0.55, 0, material); // round arms
    arm.rotation.x = Math.PI / 2;
  }
  const back = cylinder(rounded, 0.25, width, 0, 0.72, -0.3, material); // round back
  back.rotation.z = Math.PI / 2;
  box(rounded, width - 0.4, 0.15, 0.65, 0, 0.47, 0.08, material);  // cushion

  const block = new THREE.Group();   // low chunky design
  box(block, width, 0.4, 0.95, 0, 0.2, 0, material);
  box(block, width + 0.5, 0.75, 0.25, 0, 0.38, -0.55, material);
  for (const x of [-width / 2 - 0.12, width / 2 + 0.12]) box(block, 0.25, 0.65, 0.95, x, 0.33, 0, material);
  box(block, width - 0.1, 0.12, 0.75, 0, 0.46, 0.05, material);
  return [modern, rounded, block];
}

function tableDesigns(material) {
  const square = new THREE.Group();
  box(square, 1.1, 0.08, 0.65, 0, 0.42, 0, material);
  legs(square, 0.48, 0.25, 0.4, wood);

  const round = new THREE.Group();
  cylinder(round, 0.5, 0.07, 0, 0.42, 0, material);
  cylinder(round, 0.09, 0.4, 0, 0.2, 0, wood);
  cylinder(round, 0.3, 0.04, 0, 0.02, 0, wood);

  const slab = new THREE.Group();
  box(slab, 1.2, 0.08, 0.7, 0, 0.42, 0, material);
  for (const x of [-0.55, 0.55]) box(slab, 0.08, 0.4, 0.7, x, 0.2, 0, material);
  box(slab, 1.05, 0.04, 0.55, 0, 0.14, 0, wood);
  return [square, round, slab];
}

function bedDesigns(material) {
  const panel = new THREE.Group();
  box(panel, 1.8, 0.3, 2.2, 0, 0.2, 0, wood);                      // frame
  box(panel, 1.7, 0.22, 2.05, 0, 0.46, 0.03, white);               // mattress
  box(panel, 1.72, 0.08, 1.3, 0, 0.6, 0.42, material);             // blanket
  box(panel, 1.9, 1.1, 0.14, 0, 0.6, -1.12, material);             // flat headboard
  box(panel, 0.65, 0.14, 0.4, -0.4, 0.64, -0.75, white);
  box(panel, 0.65, 0.14, 0.4, 0.4, 0.64, -0.75, white);

  const slats = new THREE.Group();
  legs(slats, 0.85, 1.05, 0.3, wood);
  box(slats, 1.9, 0.12, 2.25, 0, 0.33, 0, material);
  box(slats, 1.7, 0.22, 2.05, 0, 0.5, 0.03, white);
  box(slats, 1.72, 0.08, 1.3, 0, 0.64, 0.42, material);
  for (let i = 0; i < 7; i++) box(slats, 0.14, 1, 0.08, -0.81 + i * 0.27, 0.85, -1.12, material);
  box(slats, 1.1, 0.14, 0.4, 0, 0.68, -0.75, white);               // one long pillow

  const poster = new THREE.Group();
  box(poster, 1.9, 0.45, 2.25, 0, 0.23, 0, wood);
  box(poster, 1.7, 0.22, 2.05, 0, 0.55, 0.03, white);
  box(poster, 1.72, 0.08, 1.3, 0, 0.69, 0.42, material);
  for (const x of [-0.92, 0.92]) for (const z of [-1.1, 1.1]) cylinder(poster, 0.05, 2.1, x, 1.05, z, wood);
  for (const z of [-1.1, 1.1]) box(poster, 1.9, 0.08, 0.08, 0, 2.1, z, material);
  box(poster, 0.7, 0.14, 0.4, -0.4, 0.73, -0.75, white);
  box(poster, 0.7, 0.14, 0.4, 0.4, 0.73, -0.75, white);
  return [panel, slats, poster];
}

// A set of four chairs. style 0 = solid back, style 1 = spindle back
function chairSet(style, material) {
  const set = new THREE.Group();
  const places = [[-0.45, -0.75, 0], [0.45, -0.75, 0], [-0.45, 0.75, Math.PI], [0.45, 0.75, Math.PI]];
  for (const [x, z, turn] of places) {
    const chair = new THREE.Group();
    if (style === 0) {
      box(chair, 0.48, 0.08, 0.46, 0, 0.47, 0, material);
      box(chair, 0.48, 0.5, 0.06, 0, 0.76, -0.2, material);
      legs(chair, 0.19, 0.18, 0.44, wood);
    } else if (style === 2) {
      box(chair, 0.46, 0.14, 0.46, 0, 0.46, 0, material);
      cylinder(chair, 0.22, 0.06, 0, 0.82, -0.2, material).rotation.x = Math.PI / 2;
      cylinder(chair, 0.03, 0.35, 0, 0.6, -0.2, wood);
      cylinder(chair, 0.04, 0.42, 0, 0.21, 0, wood);
      cylinder(chair, 0.24, 0.04, 0, 0.02, 0, wood);
    } else {
      cylinder(chair, 0.26, 0.07, 0, 0.47, 0, material);
      for (const sx of [-0.16, 0, 0.16]) cylinder(chair, 0.022, 0.45, sx, 0.72, -0.2, material);
      box(chair, 0.46, 0.1, 0.06, 0, 0.98, -0.2, material);
      legs(chair, 0.14, 0.14, 0.45, material);
    }
    chair.position.set(x, 0, z);
    chair.rotation.y = turn;
    set.add(chair);
  }
  return set;
}

function vanityDesigns(material) {
  const cabinet = new THREE.Group();
  box(cabinet, 1.2, 0.75, 0.55, 0, 0.4, 0, material);
  box(cabinet, 0.02, 0.6, 0.02, 0, 0.42, 0.29, wood);              // door line
  box(cabinet, 1.26, 0.06, 0.6, 0, 0.81, 0, white);
  cylinder(cabinet, 0.22, 0.12, 0, 0.9, 0, white);                 // basin

  const floating = new THREE.Group();
  box(floating, 1.3, 0.28, 0.5, 0, 0.65, 0, material);             // wall-mounted drawer
  box(floating, 1.3, 0.05, 0.5, 0, 0.25, 0, material);             // open shelf
  box(floating, 0.5, 0.18, 0.4, 0, 0.88, 0, white);                // square basin

  const table = new THREE.Group();
  box(table, 1.3, 0.1, 0.55, 0, 0.78, 0, material);
  legs(table, 0.6, 0.22, 0.75, material);
  cylinder(table, 0.28, 0.16, 0, 0.91, 0, white);
  return [cabinet, floating, table];
}

// Puts an item in the scene and shows only its first design
function addItem(scene, name, designNames, designs, material, colors, x, z, turn) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = turn;
  designs.forEach(design => group.add(design));
  const item = { name, group, designs, designNames, material, colors };
  group.userData.item = item;
  setDesign(item, 0);
  scene.add(group);
  furniture.push(item);
}

export function setDesign(item, index) {
  item.designs.forEach((design, i) => design.visible = i === index);
  item.current = index;
}

// All designs share one material, so the color stays when the design changes
export function setColor(item, color) {
  item.material.color.setHex(color);
}

const black = new THREE.MeshPhongMaterial({ color: 0x15181a, shininess: 90 });
const water = new THREE.MeshPhongMaterial({ color: 0x9fd0dd, shininess: 120 });

function tvDesigns(material) {
  return [0, 1, 2].map(style => {
    const tv = new THREE.Group();
    if (style === 0) {          // low cabinet
      box(tv, 2.2, 0.45, 0.45, 0, 0.25, 0, material);
      box(tv, 0.3, 0.1, 0.2, 0, 0.52, 0, black);
      box(tv, 1.6, 0.9, 0.06, 0, 1.02, 0, black);
    } else if (style === 1) {   // wall mounted
      box(tv, 2.6, 1.8, 0.08, 0, 1.3, -0.25, material);
      box(tv, 1.9, 1.05, 0.06, 0, 1.45, -0.17, black);
      box(tv, 2.2, 0.08, 0.35, 0, 0.55, -0.1, material);
    } else {                    // easel stand
      for (const x of [-0.5, 0.5]) box(tv, 0.08, 1.3, 0.08, x, 0.63, 0, material).rotation.z = x * 0.35;
      box(tv, 1.5, 0.85, 0.07, 0, 1.2, 0.08, black);
    }
    return tv;
  });
}

// The tub is a floor and four sides with water inside
function bathDesigns(material) {
  return [0, 1, 2].map(style => {
    const tub = new THREE.Group();
    if (style === 1) {          // oval tub
      const shell = cylinder(tub, 0.55, 0.6, 0, 0.3, 0, material);
      shell.scale.x = 1.8;
      cylinder(tub, 0.47, 0.02, 0, 0.61, 0, water).scale.x = 1.85;
      return tub;
    }
    const y = style === 2 ? 0.18 : 0;   // style 2 stands on feet
    box(tub, 2, 0.12, 1, 0, y + 0.08, 0, material);
    for (const z of [-0.46, 0.46]) box(tub, 2, 0.5, 0.1, 0, y + 0.36, z, material);
    for (const x of [-0.96, 0.96]) box(tub, 0.1, 0.5, 0.82, x, y + 0.36, 0, material);
    box(tub, 1.82, 0.04, 0.82, 0, y + 0.45, 0, water);
    if (style === 2) legs(tub, 0.85, 0.38, 0.22, wood);
    return tub;
  });
}

function rugDesigns(material) {
  const plain = new THREE.Group();
  box(plain, 3.6, 0.02, 2.6, 0, 0.01, 0, material);
  const round = new THREE.Group();
  cylinder(round, 1.7, 0.02, 0, 0.01, 0, material);
  const striped = new THREE.Group();
  for (let i = 0; i < 9; i++) box(striped, 0.4, 0.02, 2.6, -1.6 + i * 0.4, 0.01, 0, i % 2 ? white : material);
  return [plain, round, striped];
}

export function createFurniture(scene) {
  const fabrics = [0xc9b79c, 0x7d8285, 0x6f8574];
  const woods = [0x8b6444, 0x4a3326, 0xeeeae2];
  // name, design names, design builder, colors, x, z, rotation
  function add(name, names, build, colors, x, z, turn) {
    const material = new THREE.MeshStandardMaterial({ color: colors[0], roughness: 0.8 });
    addItem(scene, name, names, build(material), material, colors, x, z, turn);
  }
  const seats = ['Modern', 'Rounded', 'Block'];
  add('Sofa', seats, m => seatDesigns(2.4, m), fabrics, -6, 4.3, Math.PI);
  add('Loveseat', seats, m => seatDesigns(1.5, m), fabrics, -8.9, 2.2, Math.PI / 2);
  add('Armchair', seats, m => seatDesigns(0.8, m), [0x6f8574, 0xc9b79c, 0xa5604a], -3.5, 0.9, -Math.PI / 2);
  add('Coffee table', ['Rectangle', 'Round', 'Slab'], tableDesigns, woods, -6, 2.3, 0);
  add('TV unit', ['Low cabinet', 'Wall panel', 'Easel'], tvDesigns, woods, -6, -0.6, 0);
  add('Rug', ['Rectangle', 'Round', 'Striped'], rugDesigns, [0xb9aa93, 0x6f8574, 0xa5604a], -6, 2.4, 0);
  add('Bed', ['Panel', 'Slatted', 'Four poster'], bedDesigns, fabrics, -6, -6.7, 0);
  add('Dining chairs', ['Solid back', 'Spindle back', 'Swivel'], m => [0, 1, 2].map(i => chairSet(i, m)), woods, 5.5, 3.5, 0);
  add('Vanity cabinet', ['Cabinet', 'Floating', 'Open table'], vanityDesigns, woods, 6, -7.6, 0);
  add('Bathtub', ['Classic', 'Oval', 'On feet'], bathDesigns, [0xf4f4f0, 0x7d8285, 0x39413f], 9.2, -4, Math.PI / 2);
}
