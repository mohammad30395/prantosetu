import { Group, Scene } from "three";
import { addLighting } from "./scene-lighting";
import { createConnectionLines } from "./create-connection-lines";
import { createHouses } from "./create-houses";
import { createPath, createTerrain } from "./create-terrain";
import { createVegetation } from "./create-vegetation";
import { createWaterMarkers } from "./create-water-markers";
import { createWaterPumps } from "./create-water-pumps";
import { buildVillageBatches } from "./scene-meshes";
import { cycleSeconds } from "./scene-config";

function rise(time: number, start: number, end: number) {
  const amount = Math.max(0, Math.min(1, (time - start) / (end - start)));
  return amount * amount * (3 - 2 * amount);
}

export function createEnvironment(small: boolean) {
  const scene = new Scene();
  const village = new Group();
  const sun = addLighting(scene, small);
  scene.add(village);
  const path = createPath();
  createTerrain(village, path);
  const batches = buildVillageBatches();
  createHouses(batches);
  createVegetation(village, batches, path);
  for (const batch of Object.values(batches)) batch.mesh(village);

  const animateWell = createWaterPumps(village);
  const animateMarkers = createWaterMarkers(village);
  const animateArcs = createConnectionLines(village);

  function animate(seconds: number) {
    const phase = seconds % cycleSeconds;
    const markerActivity = rise(phase, 2.5, 4.3) * (1 - rise(phase, 6, 7.8));
    const arcActivity = rise(phase, 5.2, 7.1) * (1 - rise(phase, 8.8, 10));
    const inspection = rise(phase, 8.7, 10.6) * (1 - rise(phase, 12, 13.6));
    animateWell(seconds, inspection);
    animateMarkers(seconds, markerActivity, inspection);
    animateArcs(seconds, arcActivity);
  }

  return { scene, sun, animate };
}
