import { Group, Object3D, Scene, Vector3 } from "three";
import { addLighting } from "./scene-lighting";
import { createCommunityFigures } from "./create-community-figures";
import { createHouses } from "./create-houses";
import { createRuralShop } from "./create-rural-shop";
import { createSolarSystem } from "./create-solar-system";
import { createTailoringWorkshop } from "./create-tailoring-workshop";
import { createAccessPaths, createPath, createTerrain } from "./create-terrain";
import { createVegetation } from "./create-vegetation";
import { createWaterPumps } from "./create-water-pumps";
import { buildVillageBatches } from "./scene-meshes";
import { groundHeight, shopSite, solarHouse, waterSites, workshopSite } from "./scene-config";
import { createStoryEffects } from "./story-effects";
import type { StoryFrame } from "./story-timeline";

export function createEnvironment(small: boolean) {
  const scene = new Scene();
  scene.name = "IntegratedCommunityDevelopmentEcosystem";
  const village = new Group();
  const sun = addLighting(scene, small);
  scene.add(village);
  const path = createPath();
  const spurs = createAccessPaths();
  const animatePond = createTerrain(village, path, spurs);
  const batches = buildVillageBatches();
  createHouses(batches);
  createVegetation(village, batches, [path, ...spurs], small);
  for (const batch of Object.values(batches)) batch.mesh(village);

  const animatePump = createWaterPumps(village);
  const porchLight = createSolarSystem(village);
  const { workshop, animateMachine } = createTailoringWorkshop(village);
  const shop = createRuralShop(village);
  createCommunityFigures(village, workshop, shop);

  const connections = new Group();
  connections.name = "CommunitySupportAnchors";
  village.add(connections);
  const sites = [
    ["WaterProgrammeAnchor", waterSites[0], 0.9],
    ["SolarAssetAnchor", solarHouse, 3.1],
    ["TailoringAssetAnchor", workshopSite, 1.6],
    ["MicroenterpriseAnchor", shopSite, 1.4],
    ["ResourceAllocationAnchor", { x: 6, z: -4.2 }, 0.4],
  ] as const;
  const positions = sites.map(([name, { x, z }, height]) => {
    const anchor = new Object3D();
    anchor.name = name;
    anchor.position.set(x, groundHeight(x, z) + height, z);
    connections.add(anchor);
    return anchor.position;
  });
  const animateEffects = createStoryEffects(village, positions, porchLight.getWorldPosition(new Vector3()));

  function animate(frame: StoryFrame) {
    animatePump(frame.time, frame.assets);
    animatePond(frame.time);
    porchLight.material.emissiveIntensity = 0.38 + frame.assets * 1.05;
    animateMachine(frame.livelihoodTurn);
    animateEffects(frame);
  }

  return { scene, sun, animate };
}
