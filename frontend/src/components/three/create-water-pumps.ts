import {
  BoxGeometry, type BufferGeometry, CylinderGeometry, Group, InstancedMesh,
  type Material, type Matrix4, Mesh, MeshStandardMaterial, TorusGeometry,
} from "three";
import { groundHeight, waterSites } from "./scene-config";
import { createWaterFlow } from "./create-water-flow";

const metalColor = 0x538078;

export function createWaterPumps(parent: Group) {
  const enamel = new MeshStandardMaterial({ color: metalColor, metalness: 0.47, roughness: 0.53 });
  const trim = new MeshStandardMaterial({ color: 0x315750, metalness: 0.53, roughness: 0.48 });
  const galvanized = new MeshStandardMaterial({ color: 0xa4aaa0, metalness: 0.46, roughness: 0.37 });
  const concrete = new MeshStandardMaterial({ color: 0xb4a68b, roughness: 0.89 });
  const damp = new MeshStandardMaterial({ color: 0x838d7c, roughness: 0.62 });
  const potMaterial = new MeshStandardMaterial({
    color: 0xa9b5a8, metalness: 0.45, roughness: 0.37,
  });
  const dark = new MeshStandardMaterial({ color: 0x415b50, roughness: 0.55 });
  const box = new BoxGeometry(1, 1, 1);
  const cylinder = new CylinderGeometry(0.5, 0.5, 1, 20);

  function place(group: Group, material: MeshStandardMaterial, x: number, y: number, z: number,
    sx: number, sy: number, sz: number, shape: BufferGeometry = cylinder, zRotation = 0) {
    const mesh = new Mesh(shape, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    mesh.rotation.z = zRotation;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  function pot(group: Group, x: number, z: number, size: number) {
    const vessel = new CylinderGeometry(0.28 * size, 0.18 * size, 0.32 * size, 18);
    const lip = new TorusGeometry(0.198 * size, 0.027 * size, 7, 18);
    place(group, potMaterial, x, 0.31 * size + 0.065, z, 1, 1, 1, vessel);
    place(group, dark, x, 0.48 * size + 0.061, z, 0.36 * size, 0.023, 0.36 * size);
    const opening = new Mesh(lip, galvanized);
    opening.position.set(x, 0.48 * size + 0.07, z);
    opening.rotation.x = -Math.PI / 2;
    group.add(opening);
  }

  let lever: Group | undefined;
  let waterFlow: ReturnType<typeof createWaterFlow> | undefined;
  const duplicateParts = new Map<BufferGeometry, Map<Material, Matrix4[]>>();
  waterSites.forEach(({ x, z }, index) => {
    const primary = index === 0;
    const well = new Group();
    const scale = primary ? 1.94 : 0.72;
    well.position.set(x, groundHeight(x, z) - 0.01, z);
    well.rotation.y = primary ? -0.16 : 0.32 * index;
    well.scale.setScalar(scale);

    place(well, concrete, 0.29, 0.033, 0.09, 3.04, 0.24, 2.88);
    place(well, damp, 0.3, 0.161, 0.09, 2.48, 0.034, 2.36);
    place(well, trim, 0, 0.229, 0, 0.76, 0.14, 0.62, box);
    place(well, enamel, 0, 1.14, 0, 0.34, 1.77, 0.34);
    place(well, galvanized, 0.004, 0.62, 0.006, 0.36, 0.075, 0.36);
    place(well, trim, 0, 1.97, 0, 0.39, 0.2, 0.39);
    place(well, galvanized, 0, 2.067, 0, 0.39, 0.059, 0.39);
    place(well, enamel, 0.41, 1.58, 0, 0.18, 0.6, 0.17, cylinder, Math.PI / 2);
    place(well, enamel, 0.69, 1.51, 0, 0.185, 0.19, 0.18);
    place(well, galvanized, 0.69, 1.403, 0, 0.201, 0.055, 0.198);

    const handle = new Group();
    handle.position.set(-0.028, 2.12, 0);
    well.add(handle);
    place(well, galvanized, -0.028, 2.12, 0, 0.18, 0.19, 0.2, box);
    place(handle, trim, -0.51, 0.027, 0, 1.09, 0.088, 0.1, box);
    place(handle, enamel, -1.016, -0.089, 0, 0.29, 0.1, 0.106, box, 0.51);
    place(handle, galvanized, 0.065, 0, 0, 0.12, 0.14, 0.14);

    if (primary) {
      parent.add(well);
      lever = handle;
      pot(well, 0.68, -0.005, 0.88);
      pot(well, 1.052, 0.525, 0.66);
      waterFlow = createWaterFlow(well);
    } else {
      well.updateMatrixWorld(true);
      well.traverse((object) => {
        if (!(object instanceof Mesh) || Array.isArray(object.material)) return;
        let grouped = duplicateParts.get(object.geometry);
        if (!grouped) duplicateParts.set(object.geometry, grouped = new Map());
        const matrices = grouped.get(object.material) ?? [];
        matrices.push(object.matrixWorld);
        grouped.set(object.material, matrices);
      });
    }
  });

  for (const [geometry, grouped] of duplicateParts) {
    for (const [material, matrices] of grouped) {
      const parts = new InstancedMesh(geometry, material, matrices.length);
      matrices.forEach((matrix, index) => parts.setMatrixAt(index, matrix));
      parts.receiveShadow = true;
      parts.castShadow = true;
      parent.add(parts);
    }
  }

  return (seconds: number, emphasis: number) => {
    if (lever) lever.rotation.z = (0.028 + 0.06 * emphasis) * Math.sin(seconds * Math.PI * 2 * 0.64);
    waterFlow?.(seconds, emphasis);
  };
}
