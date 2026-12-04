import { Group } from "three";
import { groundHeight, waterSites } from "./scene-config";
import { mountProps, propMeshes, stem } from "./scene-props";

const skin = [0xa87350, 0x986144, 0xb47b54] as const;
const shoes = 0x493e33;

export function createCommunityFigures(parent: Group, workshop: Group, shop: Group) {
  const collector = new Group();
  collector.name = "WaterCollector";
  const { x, z } = waterSites[0];
  collector.position.set(x + 1.67, groundHeight(x, z) + 0.181, z + 0.18);
  collector.rotation.y = -1.03;
  parent.add(collector);

  const tailor = new Group();
  tailor.name = "TailoringWorker";
  tailor.position.set(-0.67, 0.28, 0.45);
  tailor.rotation.y = 0.42;
  workshop.add(tailor);

  const keeper = new Group();
  keeper.name = "VillageShopkeeper";
  keeper.position.set(-0.15, 0.29, 0.72);
  keeper.rotation.y = 0.07;
  shop.add(keeper);

  const water = propMeshes();
  water.soft.add(0, 0.95, 0, 0.43, 0.57, 0.32, 0xbd7351, 0, 0.23);
  water.soft.add(0, 0.52, 0.046, 0.50, 0.89, 0.48, 0xab5c42, 0, 0.16);
  water.soft.add(-0.13, 0.95, -0.10, 0.21, 0.61, 0.18, 0xce9058, 0, 0.24, -0.24);
  water.soft.add(0, 1.39, 0.09, 0.268, 0.33, 0.25, 0xbc7355);
  water.soft.add(0, 1.383, 0.187, 0.184, 0.242, 0.15, skin[0]);
  water.soft.add(0, 1.36, 0.256, 0.036, 0.043, 0.026, skin[0]);
  for (const x of [-0.11, 0.11]) {
    stem(water.round, [x, 0.15, 0.07], [x, 0.045, 0.105], 0.089, 0xad754f);
    water.soft.add(x, 0.038, 0.14, 0.104, 0.072, 0.185, shoes);
    const side = Math.sign(x);
    stem(water.round, [x * 1.55, 1.10, 0.03], [0.20 * side, 0.84, 0.17], 0.096, 0xb86a4e);
    stem(water.round, [0.20 * side, 0.84, 0.17], [0.115 * side, 0.68, 0.40], 0.073, skin[0]);
    water.soft.add(0.115 * side, 0.68, 0.40, 0.081, 0.065, 0.11, skin[0]);
  }
  mountProps(collector, water);

  const sewing = propMeshes();
  sewing.soft.add(0, 0.78, -0.05, 0.43, 0.55, 0.34, 0x806492, 0, 0.11);
  sewing.soft.add(0, 0.48, -0.015, 0.44, 0.23, 0.42, 0x6f547d);
  sewing.soft.add(0, 0.95, 0.02, 0.29, 0.31, 0.25, 0x9a7bac);
  sewing.soft.add(0, 1.205, 0.063, 0.265, 0.32, 0.26, 0x9a7bac);
  sewing.soft.add(0, 1.199, 0.16, 0.18, 0.237, 0.138, skin[1]);
  sewing.soft.add(0, 1.177, 0.221, 0.039, 0.042, 0.025, skin[1]);
  for (const x of [-0.12, 0.12]) {
    stem(sewing.round, [x, 0.43, 0.01], [x, 0.34, 0.24], 0.17, 0x72517b);
    stem(sewing.round, [x, 0.34, 0.24], [x, 0.08, 0.27], 0.13, 0x72517b);
    sewing.soft.add(x, 0.051, 0.34, 0.1, 0.085, 0.19, shoes);
    stem(sewing.round, [x * 1.45, 0.94, -0.03], [x * 1.75, 0.77, 0.20], 0.094, 0x806492);
    stem(sewing.round, [x * 1.75, 0.77, 0.20], [x + 0.10, 0.95, 0.44], 0.066, skin[1]);
    sewing.soft.add(x + 0.10, 0.95, 0.44, 0.082, 0.066, 0.10, skin[1]);
  }
  mountProps(tailor, sewing);

  const merchant = propMeshes();
  merchant.soft.add(0, 1.065, 0, 0.45, 0.64, 0.31, 0xd0aa70);
  merchant.soft.add(0, 0.51, 0, 0.39, 0.62, 0.29, 0x575e51);
  merchant.soft.add(0, 1.51, 0.029, 0.225, 0.285, 0.231, skin[2]);
  merchant.soft.add(0, 1.608, 0.004, 0.232, 0.13, 0.24, 0x352e28);
  merchant.soft.add(0, 1.477, 0.14, 0.056, 0.052, 0.049, skin[2]);
  merchant.round.add(0, 1.356, 0, 0.117, 0.17, 0.116, skin[2]);
  for (const x of [-0.105, 0.105]) {
    stem(merchant.round, [x, 0.41, 0.02], [x, 0.073, 0.025], 0.135, 0x675e49);
    merchant.soft.add(x, 0.046, 0.09, 0.103, 0.088, 0.197, shoes);
    stem(merchant.round, [x * 1.8, 1.24, 0], [x * 2.45, 0.99, 0.18], 0.111, 0xd0aa70);
    stem(merchant.round, [x * 2.45, 0.99, 0.18], [x * 1.1, 1.08, 0.43], 0.074, skin[2]);
    merchant.soft.add(x * 1.1, 1.08, 0.43, 0.084, 0.075, 0.11, skin[2]);
  }
  mountProps(keeper, merchant);
}
