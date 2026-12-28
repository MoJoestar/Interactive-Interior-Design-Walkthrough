# Interactive Interior Design Walkthrough (CSCI452)
A four-room house (living room, bedroom, kitchen/dining, bathroom) with switchable furniture designs and colors.

## Run
Needs a modern browser. Three.js 0.160.0 is included in lib/, so no internet is needed.
In this folder run `python -m http.server 8000`, then open http://localhost:8000.

## Controls
WASD walk, click to capture the mouse and look around (Esc frees it), room buttons jump between rooms. "Orbit view": drag rotates, right-drag pans, wheel zooms.
Click furniture for designs and colors. Click a lamp or bulb to toggle it.
Optional textures: wall.jpg, wood.jpg in assets/textures.

## Competition features
Rounded furniture; time-of-day slider; guided tour (click or press a key to stop); save photo.

## Files
- js/daytime.js, js/tour.js: time of day, camera tour
- lib/: local copy of Three.js (not our code)
- index.html, style.css: page and interface
- js/main.js: scene, camera, walking, render loop
- js/house.js: floor texture, walls, fixed objects
- js/furniture.js: furniture designs and colors
- js/lighting.js: lights and switches
- js/interactions.js: raycasting and panel
- js/animation.js: ceiling fans
- js/decor.js: fixed furniture and decorations
- assets/textures/floor.png: generated wood texture
