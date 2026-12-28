import * as THREE from 'three';

const fans = [];

export function addFan(scene, x, z) {
  const fan = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({ color: 0x5a4030 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 10), material);
  rod.position.y = 0.15;
  fan.add(rod);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.2), material);
    blade.position.x = 0.55;
    arm.add(blade);
    arm.rotation.y = i * Math.PI / 2;
    fan.add(arm);
  }
  fan.position.set(x, 2.92, z);
  scene.add(fan);
  fans.push(fan);
}

// Called every frame. delta = seconds since the last frame
export function animateFans(delta) {
  for (const fan of fans) fan.rotation.y += 3 * delta;
}
