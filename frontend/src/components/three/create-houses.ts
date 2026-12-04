import { groundHeight, solarHouse } from "./scene-config";
import type { MeshInstances, VillageBatches } from "./scene-meshes";

export const houseSites = [
  { x: -7, z: -7, size: 0.96, yaw: -0.3, style: 0 },
  solarHouse,
  { x: -17, z: -13, size: 0.88, yaw: 0.22, style: 1 },
  { x: 3, z: -18, size: 0.84, yaw: -0.17, style: 2 },
  { x: 18, z: -9, size: 0.92, yaw: 0.32, style: 1 },
  { x: 31, z: -8, size: 0.84, yaw: 0.12, style: 0 },
  { x: 39, z: -21, size: 0.81, yaw: -0.36, style: 2 },
  { x: 2, z: -29, size: 1.05, yaw: 0.2, style: 0 },
  { x: -13, z: -30, size: 0.84, yaw: -0.35, style: 2 },
  { x: -23, z: -33, size: 0.74, yaw: -0.5, style: 1 },
  { x: -7, z: -42, size: 0.93, yaw: 0.19, style: 0 },
  { x: 13, z: -47, size: 0.9, yaw: -0.44, style: 2 },
  { x: 28, z: -49, size: 0.72, yaw: 0.29, style: 1 },
  { x: 35, z: -55, size: 0.81, yaw: -0.23, style: 0 },
  { x: -18, z: -57, size: 0.8, yaw: 0.25, style: 2 },
  { x: -7, z: -62, size: 0.77, yaw: -0.13, style: 1 },
] as const;

export const roofPitch = 0.43;
export const roofFront = { y: 2.99, z: 1.007 };

const palettes = [
  { wall: 0xb28b62, roof: 0x7c9293, rib: 0xa2ada7 },
  { wall: 0xa17d50, roof: 0x718382, rib: 0x929b93 },
  { wall: 0xa59870, roof: 0x8b9291, rib: 0xb2b3a0 },
] as const;

export function createHouses({ building, roofing, trim }: VillageBatches) {
  for (const { x, z, size, yaw, style } of houseSites) {
    const base = groundHeight(x, z) - 0.16;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    const palette = palettes[style];
    function place(batch: MeshInstances, lx: number, ly: number, lz: number,
      sx: number, sy: number, sz: number, color: number, tilt = 0) {
      batch.add(x + (lx * cos + lz * sin) * size, base + ly * size, z + (lz * cos - lx * sin) * size,
        sx * size, sy * size, sz * size, color, yaw, tilt);
    }

    place(building, 0, 0.19, 0, 5.4, 0.48, 3.89, 0x95836b);
    place(building, 0, 1.47, 0, 4.92, 2.32, 3.42, palette.wall);
    place(trim, 0, 0.49, 1.73, 4.94, 0.2, 0.18, 0x66543f);
    place(building, -0.74, 0.19, 2.13, 1.58, 0.23, 0.82, 0x9e8869);
    for (const corner of [-2.42, 2.42]) {
      for (const side of [-1.7, 1.7]) place(trim, corner, 1.56, side, 0.13, 2.22, 0.14, 0x66533b);
    }

    for (let i = -9; i <= 9; i++) {
      place(trim, i * 0.247, 1.56, 1.726, 0.026, 2.04, 0.027, i % 2 ? 0x978367 : 0xc2a278);
    }

    place(trim, -0.73, 1.33, 1.76, 0.94, 1.73, 0.17, 0x5b4934);
    place(trim, -0.73, 1.3, 1.86, 0.72, 1.53, 0.06, 0x2f3a2f);
    place(trim, 1.05, 1.61, 1.78, 1.07, 0.85, 0.14, 0x66583d);
    place(trim, 1.05, 1.61, 1.86, 0.89, 0.65, 0.05, 0x3c4b40);
    place(trim, 1.05, 1.63, 1.91, 0.055, 0.65, 0.05, 0xa6986e);
    place(trim, 1.05, 1.58, 1.92, 0.89, 0.059, 0.049, 0xa6986e);
    place(trim, 2.48, 1.61, 0.08, 0.08, 0.74, 0.89, 0x594c34);
    place(trim, 2.53, 1.61, 0.08, 0.06, 0.56, 0.71, 0x3b4435);

    place(building, 0, 2.74, 0, 4.96, 0.32, 1.65, palette.wall);
    for (const side of [-1, 1]) {
      place(roofing, 0, roofFront.y, side * roofFront.z, 5.66, 0.115, 2.25, palette.roof, side * roofPitch);
      for (let i = -11; i <= 11; i++) {
        place(roofing, i * 0.241, 3.063, side * roofFront.z, 0.043, 0.048, 2.23, palette.rib, side * roofPitch);
      }
      place(trim, 0, 2.56, side * 2.05, 5.65, 0.092, 0.075, 0x4b5f5a);
    }
    place(roofing, 0, 3.51, 0, 5.69, 0.09, 0.15, 0xa1a8a0);

    for (let i = 0; i < 4; i++) {
      const postX = 1 + (i * 0.53);
      place(trim, postX, 0.49, 2.98, 0.095, 0.97, 0.095, 0x796148);
    }
    for (const rail of [0.34, 0.66]) {
      place(trim, 1.79, rail, 2.98, 1.69, 0.081, 0.106, 0x846b47);
    }
  }
}
