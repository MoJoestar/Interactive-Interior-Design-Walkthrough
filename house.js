import * as THREE from 'three';

export const walls = [];   // used to stop the camera at walls
const loader = new THREE.TextureLoader();

// Puts an image on a material. A missing file just leaves the plain color
export function addTexture(material, file, repeatX, repeatY) {
  loader.load('assets/textures/' + file, texture => {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeatX, repeatY);
    texture.colorSpace = THREE.SRGBColorSpace;
    material.map = texture;
    material.needsUpdate = true;
  });
}

export function createHouse(scene) {
  const floorMaterial = new THREE.MeshStandardMaterial();
  addTexture(floorMaterial, 'floor.png', 8, 6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  // A plane has one visible side. It faces down, so orbit view sees through it
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), new THREE.MeshLambertMaterial({ color: 0xf2f0ea, emissive: 0x333333 }));
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 3.2;
  scene.add(floor, ceiling);

  const paint = new THREE.MeshLambertMaterial({ color: 0xe9e5dc });
  addTexture(paint, 'wall.jpg', 3, 1);
  function wall(w, d, x, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 3.2, d), paint);
    mesh.position.set(x, 1.6, z);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    walls.push(mesh);
  }
  wall(20, 0.15, 0, -8); wall(20, 0.15, 0, 8);
  wall(0.15, 16, -10, 0); wall(0.15, 16, 10, 0);
  for (const x of [-2, 2]) {            // hallway walls with two doorways each
    wall(0.15, 3.1, x, -6.45); wall(0.15, 5.2, x, -0.5); wall(0.15, 4.1, x, 5.95);
  }
  wall(8, 0.15, -6, -1); wall(8, 0.15, 6, -1);
}
