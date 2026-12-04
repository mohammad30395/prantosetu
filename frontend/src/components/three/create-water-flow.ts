import {
  CatmullRomCurve3, Group, InstancedMesh, Mesh, MeshBasicMaterial, Object3D, SphereGeometry, TubeGeometry, Vector3,
} from "three";

export function createWaterFlow(outlet: Group, fallHeight: number) {
  const streamPath = new CatmullRomCurve3([
    new Vector3(), new Vector3(0.006, -fallHeight * 0.48, 0), new Vector3(0.016, -fallHeight, 0),
  ]);
  const stream = new Mesh(new TubeGeometry(streamPath, 6, 0.012, 5, false), new MeshBasicMaterial({
    color: 0xbbeae1, opacity: 0.64, transparent: true, depthWrite: false, toneMapped: false,
  }));
  stream.name = "WaterStream";
  outlet.add(stream);

  const drops = new InstancedMesh(new SphereGeometry(1, 6, 4), new MeshBasicMaterial({
    color: 0xe0f7eb, opacity: 0.74, transparent: true, depthWrite: false, toneMapped: false,
  }), 10);
  drops.frustumCulled = false;
  outlet.add(drops);
  const drop = new Object3D();

  return (seconds: number, emphasis: number) => {
    stream.material.opacity = 0.64 + 0.20 * emphasis;
    for (let index = 0; index < drops.count; index++) {
      const time = (seconds * 2 + index / drops.count) % 1;
      const fall = time * time;
      drop.position.set(fall * 0.016, -fall * fallHeight, 0);
      drop.scale.set(0.007, 0.013 + fall * 0.021, 0.007);
      drop.updateMatrix();
      drops.setMatrixAt(index, drop.matrix);
    }
    drops.instanceMatrix.needsUpdate = true;
  };
}
