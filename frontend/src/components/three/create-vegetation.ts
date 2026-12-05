import {
  BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, Group, MeshStandardMaterial, Vector3,
} from "three";
import { fields, groundHeight, pondDistance, seededRandom, shopSite, waterSites, workshopSite } from "./scene-config";
import { houseSites } from "./create-houses";
import { MeshInstances, palmTrunkSize, type VillageBatches } from "./scene-meshes";

const leafColors = [0x34532b, 0x537236, 0x4b6931, 0x69833b, 0x6d8a3f, 0x3e6336];
const forestRows = [
  [-45, -24, -4, 11, 39, 53],
  [-52, -36, -19, 32, 47, 60],
  [-51, -31, 1, 29, 55],
  [-37, -21, -2, 17, 49],
  [-60, -46, -28, -11, 7, 22, 39, 58],
  [-72, -59, -49, -32, -21, -7, 11, 24, 38, 50, 69],
  [-81, -69, -50, -37, -28, -13, 1, 15, 31, 39, 55, 67, 82],
];
const palms = [
  [-26, 3, 1], [2.7, -4, 0.95], [19.2, -3.8, 0.87], [24, -7, 0.91], [35, 0, 1.3],
  [-13, -18, 1.15], [-27, -13, 0.85], [-18, -36, 1.08], [9, -23, 1.07],
  [34, -32, 1.26], [20, -45, 0.94], [-9, -51, 1.1], [3, -70, 0.95], [-40, -39, 0.96],
] as const;

function frondGeometry() {
  const positions: number[] = [];
  function spine(z: number) {
    const t = z / 3.7;
    return 0.83 * Math.sin(t * Math.PI) - 0.7 * t * t;
  }
  const firstY = spine(0.21);
  positions.push(-0.03, 0, 0, 0.034, 0, 0, 0.034, firstY, 0.21,
    -0.03, 0, 0, 0.034, firstY, 0.21, -0.03, firstY, 0.21);
  for (let i = 0; i < 11; i++) {
    const z = 0.21 + i * 0.32;
    const y = spine(z);
    const nextY = spine(z + 0.35);
    positions.push(-0.03, y, z, 0.034, y, z, 0.035, nextY, z + 0.35,
      -0.03, y, z, 0.035, nextY, z + 0.35, -0.028, nextY, z + 0.35);
    for (const side of [-1, 1]) {
      const reach = Math.sin((i + 1) / 12 * Math.PI) * 0.75 + 0.16;
      positions.push(0, y, z, side * reach * 0.61, y - 0.075, z + 0.19,
        side * reach, y - 0.23, z + 0.53, 0, y, z, side * reach, y - 0.23, z + 0.53, 0, y + 0.009, z + 0.16);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function tuftGeometry() {
  const positions: number[] = [];
  for (const angle of [0, 1.27, 2.64, 4.2, 5.1]) {
    const x = Math.cos(angle), z = Math.sin(angle);
    positions.push(-0.035 * z, 0, -0.035 * x, 0.035 * z, 0, 0.035 * x, x * 0.18, 0.42, z * 0.18);
  }
  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.computeVertexNormals();
  return geo;
}

export function createVegetation(parent: Group, { trunks, palmTrunks, foliage }: VillageBatches, paths: CatmullRomCurve3[], small: boolean) {
  const random = seededRandom(8341);
  const pickLeaf = () => leafColors[Math.floor(random() * leafColors.length)];
  const pathSamples = paths.flatMap((path, index) => path.getPoints(index === 0 ? 76 : 16));
  const buildings = [...houseSites, workshopSite, shopSite];
  const isClear = (x: number, z: number, padding: number) =>
    pondDistance(x, z) > 1.12 &&
    !waterSites.some((site, index) => Math.hypot(site.x - x, site.z - z) < padding + (index === 0 ? 2.24 : 1.25)) &&
    !buildings.some(house => Math.abs(house.x - x) < padding + 3 && Math.abs(house.z - z) < padding + 2.2) &&
    !pathSamples.some(point => Math.hypot(point.x - x, point.z - z) < padding + 0.8);

  const base = new Vector3();
  const tip = new Vector3();
  const attachment = new Vector3();
  const crown = new Vector3();
  const offset = new Vector3();

  function addWood(start: Vector3, end: Vector3, width: number) {
    offset.subVectors(end, start);
    const heading = Math.atan2(offset.x, offset.z);
    const tilt = Math.atan2(Math.hypot(offset.x, offset.z), offset.y);
    trunks.add(start.x + offset.x / 2, start.y + offset.y / 2, start.z + offset.z / 2,
      width, offset.length(), width, 0x685a43, heading, tilt);
  }

  function tree(x: number, z: number, size: number) {
    const y = groundHeight(x, z);
    const trunkHeight = (3.05 + random() * 1.8) * size;
    const trunkWidth = (0.25 + random() * 0.26) * size;
    base.set(x, y - 0.17 * size, z);
    tip.set(x + 0.22 * size, y + trunkHeight, z);
    addWood(base, tip, trunkWidth);
    const spread = (1.02 + random() * 0.85) * size;
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4;
      const core = i >= 10;
      const radius = spread * (core ? random() * 0.38 : 0.46 + random() * 0.70);
      const canopyHeight = y + trunkHeight + ((core ? 0.55 : -0.08) + random() * 0.9) * size;
      const width = (core ? 0.88 + random() * 0.23 : 0.48 + random() * 0.53) * spread;
      crown.set(x + radius * Math.sin(a), canopyHeight, z + radius * Math.cos(a));
      attachment.copy(base).lerp(tip, core ? 0.88 : 0.65 + (i % 3) * 0.07);
      addWood(attachment, crown, trunkWidth * (core ? 0.39 : 0.31));
      foliage.add(crown.x, crown.y, crown.z,
        width, width * (0.63 + random() * 0.31), width * (0.69 + random() * 0.29), pickLeaf(), a,
        random() * 0.6, random() * 0.55);
    }
  }

  forestRows.forEach((row, index) => {
    for (const position of row) {
      const x = position + random() * 4 - 2, z = 4 - index * 14 + random() * 6;
      if (isClear(x, z, 1.25)) tree(x, z, 0.81 + random() * 0.73);
    }
  });

  for (const [x, z, size] of [[-11, 17, 1.15], [21, 18, 1.15], [-21, 16, 1.36], [37, -9, 1.16], [6, -36, 0.9]]) {
    tree(x, z, size);
  }

  const fronds = new MeshInstances(frondGeometry(), new MeshStandardMaterial({
    side: DoubleSide, roughness: 0.88,
  }));
  for (const [x, z, size] of palms) {
    const baseHeight = groundHeight(x, z) - 0.17 * size;
    const crownHeight = baseHeight + palmTrunkSize.height * size;
    palmTrunks.add(x, baseHeight, z, size, size, size, 0x958461);
    for (let i = 0; i < 11; i++) {
      const angle = i * Math.PI * 2 / 11 + (random() - 0.5) * 0.32;
      const scale = size * (0.8 + random() * 0.35);
      fronds.add(x + palmTrunkSize.lean * size, crownHeight - (i % 2 ? 0.05 : 0.13) * size, z, scale, scale, scale,
        pickLeaf(), angle, -0.2 + random() * 0.47);
    }
  }
  fronds.mesh(parent);

  for (let i = 0; i < 460; i++) {
    const x = (random() - 0.5) * 110, z = 28 - random() * 110;
    if (!isClear(x, z, 0.32)) continue;
    const size = 0.2 + random() ** 2 * 0.66;
    foliage.add(x, groundHeight(x, z) + size * 0.29, z, size, size * 0.65, size * 1.1, pickLeaf(), random() * 6);
  }

  const grass = new MeshInstances(tuftGeometry(), new MeshStandardMaterial({
    side: DoubleSide, roughness: 0.94,
  }), false);
  for (let i = 0; i < (small ? 1700 : 2500); i++) {
    const x = (random() - 0.5) * 94, z = 33 - random() * 74;
    if (!isClear(x, z, 0.0)) continue;
    const scale = 0.47 + random() * 0.61;
    grass.add(x, groundHeight(x, z) + 0.035, z, scale, scale, scale, pickLeaf(), random() * 6);
  }
  for (const field of fields) {
    const cos = Math.cos(field.angle), sin = Math.sin(field.angle);
    for (let dz = -field.depth / 2 + 0.4; dz < field.depth / 2; dz += 0.65) {
      for (let dx = -field.width / 2 + 0.35; dx < field.width / 2; dx += 0.77) {
        const x = field.x + dx * cos + dz * sin + random() * 0.16;
        const z = field.z - dx * sin + dz * cos + random() * 0.11;
        if (!isClear(x, z, 0.0)) continue;
        const size = 0.69 + random() * 0.45;
        grass.add(x, groundHeight(x, z) + 0.10, z, size, size * 0.75, size, random() > 0.48 ? 0xa2ac48 : 0x748631, random() * 6);
      }
    }
  }
  grass.mesh(parent);
}
