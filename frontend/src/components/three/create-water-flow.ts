import {
  BufferGeometry, Float32BufferAttribute, Group, InstancedMesh, Line, LineBasicMaterial,
  MeshBasicMaterial, Object3D, SphereGeometry,
} from "three";

const outletX = 0.69;
const outletY = 1.372;
const dropDistance = 0.875;

export function createWaterFlow(well: Group) {
  const stream = new BufferGeometry();
  stream.setAttribute("position", new Float32BufferAttribute([
    outletX, outletY, 0, outletX + 0.008, outletY - 0.35, 0,
    outletX + 0.025, outletY - dropDistance, 0.023,
  ], 3));
  const strand = new Line(stream, new LineBasicMaterial({
    color: 0xbff1e5, opacity: 0.5, transparent: true, depthWrite: false, toneMapped: false,
  }));
  well.add(strand);

  const material = new MeshBasicMaterial({
    color: 0xbbece8, transparent: true, opacity: 0.64, depthWrite: false, toneMapped: false,
  });
  const count = 16;
  const drops = new InstancedMesh(new SphereGeometry(1, 6, 4), material, count);
  drops.frustumCulled = false;
  well.add(drops);
  const drop = new Object3D();

  return (seconds: number, emphasis: number) => {
    for (let i = 0; i < count; i++) {
      const time = (seconds * 1.28 + i / count) % 1;
      const fall = time * time;
      drop.position.set(outletX + fall * 0.025 + Math.sin(i * 1.2) * 0.013 * fall,
        outletY - fall * dropDistance, 0.025 * fall);
      const width = 0.01 + (i % 4) * 0.0027;
      drop.scale.set(width, 0.024 + fall * 0.057, width);
      drop.updateMatrix();
      drops.setMatrixAt(i, drop.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;
    material.opacity = 0.5 + emphasis * 0.2;
  };
}
