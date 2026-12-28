import * as THREE from 'three';
import { addFan } from './animation.js';

export const lamps = [];
export let sun, ambient;

// A light and the shape you click to toggle it
function addLamp(scene, x, y, z, radius, power) {
  const light = new THREE.PointLight(0xffe2b8, power, 11);
  light.position.set(x, y - radius, z);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 20), new THREE.MeshBasicMaterial({ color: 0xfff0c0 }));
  bulb.position.set(x, y, z);
  bulb.userData.lamp = { light, bulb, power };
  lamps.push(bulb.userData.lamp);
  scene.add(light, bulb);
}

export function toggleLamp(lamp) {
  lamp.light.visible = !lamp.light.visible;
  lamp.bulb.material.color.setHex(lamp.light.visible ? 0xfff0c0 : 0x666666);
}

export function createLighting(scene) {
  ambient = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambient);
  sun = new THREE.DirectionalLight(0xffffff, 0.6);
  sun.position.set(5, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);

  for (const [x, z] of [[-6, 3], [-6, -4.5]]) {   // fans with a light in the middle
    addFan(scene, x, z);
    addLamp(scene, x, 2.78, z, 0.18, 12);
  }
  for (const [x, z] of [[6, 3], [6, -4.5], [0, 2]]) addLamp(scene, x, 3.05, z, 0.18, 12);

  const stand = new THREE.MeshStandardMaterial({ color: 0x39413f });
  // floor lamp and two bedside lamps: x, z, height
  for (const [x, z, h] of [[-9.3, 5.6, 1.6], [-7.6, -7.5, 0.9], [-4.4, -7.5, 0.9]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.08, h, 12), stand);
    pole.position.set(x, h / 2, z);
    scene.add(pole);
    addLamp(scene, x, h + 0.1, z, 0.16, 3);
  }
}
