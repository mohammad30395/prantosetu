import { Group } from "three";
import { seededRandom, shopSite } from "./scene-config";
import { mountProps, positionAtSite, propMeshes, shelter } from "./scene-props";

export function createRuralShop(parent: Group) {
  const shop = new Group();
  shop.name = "VillageMicroenterprise";
  positionAtSite(shop, shopSite);
  parent.add(shop);

  const parts = propMeshes();
  const { wood, tin, round } = parts;
  shelter(parts, 4.8, 3.1, 0xa27749);
  wood.add(0, 1.31, -1.32, 3.9, 1.95, 0.1, 0x63503b);
  wood.add(-0.45, 0.77, 1.38, 3.68, 0.99, 0.64, 0x91613d);
  for (let plank = 0; plank < 14; plank++) {
    wood.add(-2.2 + plank * 0.255, 0.77, 1.71, 0.237, 0.98, 0.047, plank % 3 ? 0xa27449 : 0xb48958);
  }
  wood.add(-0.45, 1.31, 1.38, 3.9, 0.14, 0.8, 0xc39a60);
  wood.add(0, 2.51, 1.63, 2.0, 0.24, 0.055, 0x51675a);
  wood.add(0, 2.51, 1.667, 1.84, 0.028, 0.018, 0xbca675);

  const packetColors = [0xbf803e, 0x906230, 0xbb6048, 0xb59c56, 0x57755d, 0x9a715b];
  const random = seededRandom(18);
  for (const y of [0.68, 1.16, 1.64, 2.12]) {
    wood.add(0, y, -1.05, 3.88, 0.078, 0.52, 0xaa7d4d);
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 0.34;
      const height = 0.145 + random() * 0.16;
      const color = packetColors[Math.floor(random() * packetColors.length)];
      if (i % 3 === 0) {
        round.add(x, y + height / 2 + 0.04, -0.91, 0.165, height, 0.165, color);
        tin.add(x, y + height + 0.045, -0.91, 0.155, 0.025, 0.15, 0xb9ae89);
      } else {
        wood.add(x, y + height / 2 + 0.04, -0.93, 0.182, height, 0.13, color);
        wood.add(x, y + height * 0.62, -0.861, 0.137, 0.039, 0.013, 0xc3b487);
      }
    }
  }
  for (let i = 0; i < 7; i++) {
    const x = -2 + i * 0.22;
    wood.add(x, 2.2 + random() * 0.16, 1.64, 0.126, 0.28, 0.035, packetColors[i % packetColors.length], 0, 0, -0.06 + random() * 0.12);
  }
  for (const x of [-1.99, -1.62, 0.76]) {
    round.add(x, 1.49, 1.42, 0.22, 0.26, 0.22, 0xaa8654);
    tin.add(x, 1.635, 1.42, 0.2, 0.029, 0.19, 0xbeba9f);
  }
  round.add(1.85, 0.54, 1.4, 0.5, 0.51, 0.5, 0xb09165);
  mountProps(shop, parts);
  return shop;
}
