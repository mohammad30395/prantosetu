import {
  BoxGeometry, CylinderGeometry, Euler, type Group, MeshStandardMaterial, Quaternion, SphereGeometry, Vector3,
} from "three";
import { groundHeight } from "./scene-config";
import { MeshInstances } from "./scene-meshes";

type Point = readonly [number, number, number];
const up = new Vector3(0, 1, 0);

export function propMeshes() {
  const matte = new MeshStandardMaterial({ roughness: 0.86 });
  const metal = new MeshStandardMaterial({ roughness: 0.46, metalness: 0.28 });
  return {
    wood: new MeshInstances(new BoxGeometry(), matte),
    tin: new MeshInstances(new BoxGeometry(), metal),
    round: new MeshInstances(new CylinderGeometry(0.5, 0.5, 1, 12), matte),
    soft: new MeshInstances(new SphereGeometry(0.5, 10, 7), matte),
  };
}

export function mountProps(parent: Group, batches: ReturnType<typeof propMeshes>) {
  for (const mesh of Object.values(batches)) mesh.mesh(parent);
}

export function stem(batch: MeshInstances, from: Point, to: Point, width: number, color: number) {
  const start = new Vector3(...from);
  const direction = new Vector3(...to).sub(start);
  const length = direction.length();
  const rotation = new Euler().setFromQuaternion(
    new Quaternion().setFromUnitVectors(up, direction.normalize()), "YXZ",
  );
  start.addScaledVector(direction, length * 0.5);
  batch.add(start.x, start.y, start.z, width, length, width, color, rotation.y, rotation.x, rotation.z);
}

export function positionAtSite(group: Group, { x, z, yaw }: { x: number; z: number; yaw: number }) {
  group.position.set(x, groundHeight(x, z) - 0.12, z);
  group.rotation.y = yaw;
}

export function shelter({ wood, tin }: ReturnType<typeof propMeshes>, width: number, depth: number, color: number) {
  wood.add(0, 0.14, 0, width + 0.25, 0.29, depth + 0.28, 0xa58a61);
  wood.add(0, 1.37, -depth / 2, width, 2.37, 0.14, color);
  for (const x of [-width / 2, width / 2]) {
    for (const z of [-depth / 2, depth / 2]) {
      wood.add(x, 1.49, z, 0.16, 2.52, 0.16, 0x785238);
    }
    wood.add(x, 1.31, -depth * 0.24, 0.12, 2.05, depth * 0.5, color);
    wood.add(x, 2.69, 0, 0.15, 0.18, depth + 0.12, 0x72533a);
  }
  for (let x = -width / 2 + 0.13; x < width / 2; x += 0.24) {
    wood.add(x, 1.42, -depth / 2 + 0.092, 0.027, 2.22, 0.033, 0xa3794d);
  }
  wood.add(0, 2.67, depth / 2, width + 0.18, 0.18, 0.15, 0x644634);
  const halfRoof = depth / 2 + 0.43;
  const slope = 0.34;
  const slopeLength = halfRoof / Math.cos(slope);
  for (const side of [-1, 1]) {
    tin.add(0, 3.10, side * halfRoof / 2, width + 0.76, 0.083, slopeLength, 0x647a78, 0, side * slope);
    for (let x = -(width + 0.65) / 2; x < (width + 0.65) / 2; x += 0.16) {
      tin.add(x, 3.153, side * halfRoof / 2, 0.039, 0.026, slopeLength, 0x8e9a8f, 0, side * slope);
    }
    wood.add(0, 2.84, side * halfRoof, width + 0.76, 0.105, 0.06, 0x4e594e);
  }
  tin.add(0, 3.403, 0, width + 0.76, 0.09, 0.11, 0x83938c);
}
