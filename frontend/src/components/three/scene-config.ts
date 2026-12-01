import { PerspectiveCamera, Vector3 } from "three";

export const sceneAspect = 1000 / 620;
export const cycleSeconds = 14;
export const pond = { x: 26, z: -17, radiusX: 11.5, radiusZ: 6.7 };
export const waterSites = [
  { x: 11, z: 8, status: "functional" },
  { x: -3, z: -14, status: "inspection-required" },
  { x: 14, z: -17, status: "functional" },
  { x: 3, z: -25, status: "broken" },
] as const;

export const villagePath = [
  [1, 34], [8, 18], [10, 10], [8, -1], [-6, -12], [-8, -23], [-1, -31],
  [5, -44], [-2, -59], [-13, -89], [-18, -117],
] as const;

export const fields = [
  { x: -13, z: 7, width: 15, depth: 13, angle: -0.13, color: 0x879b42 },
  { x: 29, z: 6, width: 16, depth: 10, angle: 0.2, color: 0x7f943f },
  { x: -22, z: -18, width: 16, depth: 11, angle: -0.3, color: 0x7f934a },
  { x: 21, z: -33, width: 19, depth: 12, angle: -0.2, color: 0xa1a64e },
  { x: -23, z: -44, width: 20, depth: 12, angle: 0.2, color: 0x8c9b4e },
  { x: 10, z: -59, width: 23, depth: 12, angle: 0.1, color: 0x80964a },
] as const;

export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function pondDistance(x: number, z: number) {
  return Math.hypot((x - pond.x) / pond.radiusX, (z - pond.z) / pond.radiusZ);
}

export function groundHeight(x: number, z: number) {
  const folds = 0.52 * Math.sin(x * 0.115 + z * 0.04) * Math.cos(z * 0.104)
    + 0.31 * Math.sin(x * 0.23 - z * 0.17)
    + 0.12 * Math.sin(x * 0.58 + z * 0.64);
  const hills = 5.8 * Math.exp(-(((z + 100) / 40) ** 2)) * (0.55 + 0.45 * Math.cos(x * 0.035 + 0.9));
  const shoreline = pondDistance(x, z);
  const basin = Math.min(1, Math.max(0, (1.24 - shoreline) / 0.45));
  return (folds + hills) * (1 - basin) - basin * 1.12;
}

const cameraBase = new Vector3(21, 27, 48);
const cameraTarget = new Vector3(1.5, 1.4, -10);

export function configureCamera(camera: PerspectiveCamera, aspect: number, seconds: number) {
  const cycle = (seconds / cycleSeconds) * Math.PI * 2;
  const baseFov = 43;
  const fov = aspect <= sceneAspect
    ? baseFov
    : 2 * Math.atan(Math.tan(baseFov * Math.PI / 360) * sceneAspect / aspect) * 180 / Math.PI;
  if (camera.aspect !== aspect || camera.fov !== fov) {
    camera.aspect = aspect;
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.position.copy(cameraBase);
  camera.position.x += Math.sin(cycle) * 0.62;
  camera.position.y += (1 - Math.cos(cycle)) * 0.18;
  camera.lookAt(cameraTarget);
}
