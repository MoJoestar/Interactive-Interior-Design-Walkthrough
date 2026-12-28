// Time of day: moves the sun and changes sky, window and lamp light
import * as THREE from 'three';
import { sun, ambient, lamps } from './lighting.js';
import { sky } from './decor.js';

const night = new THREE.Color(0x0b1430), dusk = new THREE.Color(0xf29a62), noon = new THREE.Color(0xbfe3f5);

export function setTime(scene, hour) {
  const height = Math.sin((hour - 6) / 12 * Math.PI);        // 1 at noon, below 0 at night
  const day = THREE.MathUtils.clamp(height * 2, 0, 1);
  const color = height < 0.35
    ? night.clone().lerp(dusk, THREE.MathUtils.clamp((height + 0.2) / 0.55, 0, 1))
    : dusk.clone().lerp(noon, Math.min((height - 0.35) / 0.4, 1));
  scene.background = color;
  sky.color.copy(color);
  sun.position.set((12 - hour) * 2, 3 + Math.max(height, 0) * 12, 6);
  sun.color.set(0xff9a55).lerp(new THREE.Color(0xfff4e5), Math.min(Math.max(height, 0) * 1.6, 1));
  sun.intensity = 0.7 * day;
  ambient.intensity = 0.2 + 0.25 * day;
  for (const lamp of lamps) lamp.light.intensity = lamp.power * (1 - 0.55 * day);
}
