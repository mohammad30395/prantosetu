import { Group, Object3D, Scene } from "three";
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

export function createEnvironment(small: boolean) {
  const scene = new Scene();
  scene.name = "IntegratedCommunityDevelopmentEcosystem";
  const village = new Group();
  const sun = addLighting(scene, small);
  scene.add(village);
  const path = createPath();
  const spurs = createAccessPaths();
  createTerrain(village, path, spurs);
  const batches = buildVillageBatches();
  createHouses(batches);
  createVegetation(village, batches, [path, ...spurs], small);
  for (const batch of Object.values(batches)) batch.mesh(village);

  const animate = createWaterPumps(village);
  createSolarSystem(village);
  const workshop = createTailoringWorkshop(village);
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
  for (const [name, { x, z }, height] of sites) {
    const anchor = new Object3D();
    anchor.name = name;
    anchor.position.set(x, groundHeight(x, z) + height, z);
    connections.add(anchor);
  }

  return { scene, sun, animate };
}
