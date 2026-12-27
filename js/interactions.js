import * as THREE from 'three';
import { setDesign, setColor } from './furniture.js';
import { toggleLamp } from './lighting.js';

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const get = id => document.getElementById(id);
let selected = null;

function closePanel() {
  if (selected) selected.material.emissive.setHex(0x000000);
  selected = null;
  get('panel').hidden = true;
}

function openPanel(item) {
  closePanel();
  selected = item;
  item.material.emissive.setHex(0x332b14);   // highlight the selection
  get('itemName').textContent = item.name;
  get('designs').replaceChildren();
  get('colors').replaceChildren();
  item.designNames.forEach((name, i) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => setDesign(item, i);
    get('designs').append(button);
  });
  item.colors.forEach(color => {
    const button = document.createElement('button');
    button.style.background = '#' + color.toString(16).padStart(6, '0');
    button.onclick = () => setColor(item, color);
    get('colors').append(button);
  });
  get('panel').hidden = false;
}

// The raycaster also hits hidden designs, so we skip them
function isVisible(object) {
  while (object) {
    if (!object.visible) return false;
    object = object.parent;
  }
  return true;
}

export function setupClicks(scene, camera, canvas, look, isWalking) {
  let startX = 0, startY = 0;
  get('closeButton').onclick = closePanel;
  look.addEventListener('lock', closePanel);
  canvas.addEventListener('pointerdown', e => { startX = e.clientX; startY = e.clientY; });
  canvas.addEventListener('pointerup', e => {
    // A drag is for looking around, not clicking
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 5) return;
    // First click in walk view captures the mouse
    if (isWalking() && !look.isLocked) return look.lock();
    // A captured mouse aims with the dot in the middle of the screen
    if (look.isLocked) mouse.set(0, 0);
    else mouse.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(mouse, camera);
    const hit = raycaster.intersectObjects(scene.children, true).find(h => isVisible(h.object));
    let object = hit ? hit.object : null;
    // Climb up from the clicked part to the whole item
    while (object && !object.userData.item && !object.userData.lamp) object = object.parent;
    if (!object) return;
    if (object.userData.lamp) toggleLamp(object.userData.lamp);
    else { look.unlock(); openPanel(object.userData.item); }
  });
}
