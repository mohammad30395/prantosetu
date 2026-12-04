import { BoxGeometry, Group, Mesh, MeshStandardMaterial } from "three";
import { roofFront, roofPitch } from "./create-houses";
import { solarHouse } from "./scene-config";
import { mountProps, positionAtSite, propMeshes } from "./scene-props";

export function createSolarSystem(parent: Group) {
  const house = new Group();
  positionAtSite(house, solarHouse);
  house.position.y -= 0.04;
  house.scale.setScalar(solarHouse.size);
  parent.add(house);

  const array = new Group();
  array.name = "RooftopSolarArray";
  array.position.set(0, roofFront.y, roofFront.z);
  array.rotation.x = roofPitch;
  house.add(array);

  const parts = propMeshes();
  const { wood, tin } = parts;
  for (const x of [-1.63, -0.33, 0.33, 1.63]) {
    for (const z of [-0.55, 0.53]) {
      tin.add(x, 0.105, z, 0.17, 0.12, 0.15, 0xb0b6b4);
    }
  }
  for (const z of [-0.55, 0.53]) tin.add(0, 0.165, z, 3.69, 0.065, 0.106, 0x909b9d);

  for (const x of [-0.94, 0.94]) {
    tin.add(x, 0.22, 0, 1.80, 0.065, 1.62, 0xbeccd0);
    wood.add(x, 0.256, 0, 1.73, 0.017, 1.54, 0x263e55);
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 7; col++) {
        const tint = (row + col * 3) % 6 === 0 ? 0x31598b : 0x1a3f70;
        tin.add(x + (col - 3) * 0.238, 0.27, (row - 2.5) * 0.249, 0.223, 0.013, 0.231, tint);
      }
    }
  }
  mountProps(array, parts);

  const light = new Mesh(new BoxGeometry(0.19, 0.13, 0.08), new MeshStandardMaterial({
    color: 0xe7c190, emissive: 0xe7a34f, emissiveIntensity: 0.38, roughness: 0.75,
  }));
  light.name = "SolarHousePorchLight";
  light.position.set(-0.73, 2.4, 1.8);
  house.add(light);
  return array;
}
