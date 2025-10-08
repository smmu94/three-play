import * as THREE from "three";
import getLayer from "./getLayer.js";
import { OrbitControls } from "jsm/controls/OrbitControls.js";

const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer();
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const ctrls = new OrbitControls(camera, renderer.domElement);
ctrls.enableDamping = true;

const textLoader = new THREE.TextureLoader();

const path = "./assets/textures/leather/";
const map  = textLoader.load(`${path}baseColor.png`, (tex) => {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
});

const normalMap  = textLoader.load(`${path}normal.png`, (tex) => {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
});

const roughnessMap  = textLoader.load(`${path}roughness.png`, (tex) => {
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
});

const geometry = new THREE.TorusKnotGeometry(1, 0.4, 128, 16);
const material = new THREE.MeshStandardMaterial({
  map,
  metalness: 0.5,
  normalMap,
  normalScale: new THREE.Vector2(2, 2),
  roughnessMap
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

const keyLight = new THREE.DirectionalLight(0xffffff, 1);
keyLight.position.set(-2, 2, 2);
scene.add(keyLight);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444);
scene.add(hemiLight);

// Sprites BG
const gradientBackground = getLayer({
  hue: 0.5,
  numSprites: 8,
  opacity: 0.2,
  radius: 10,
  size: 24,
  z: -15.5,
});
scene.add(gradientBackground);

function animate() {
  requestAnimationFrame(animate);
  // cube.rotation.x += 0.01;
  // cube.rotation.y += 0.02;
  renderer.render(scene, camera);
  ctrls.update();
}

animate();

function handleWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', handleWindowResize, false);