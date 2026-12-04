import { BoxGeometry, CatmullRomCurve3, CylinderGeometry, Group, Mesh, MeshStandardMaterial, Quaternion, TorusGeometry, TubeGeometry, Vector3 } from "three";
import { workshopSite } from "./scene-config";
import { mountProps, positionAtSite, propMeshes, shelter } from "./scene-props";

export function createTailoringWorkshop(parent: Group) {
  const workshop = new Group();
  workshop.name = "TailoringWorkshop";
  positionAtSite(workshop, workshopSite);
  parent.add(workshop);

  const parts = propMeshes();
  const { wood, tin, round } = parts;
  shelter(parts, 4.7, 3.0, 0xb38552);
  const tableHeight = 1.13;
  wood.add(0.15, tableHeight, 1.09, 2.83, 0.135, 0.96, 0x9c653e);
  wood.add(0.15, 0.96, 1.52, 2.62, 0.19, 0.078, 0x77492e);
  for (const x of [-1.08, 1.37]) {
    for (const z of [0.72, 1.47]) wood.add(x, 0.69, z, 0.12, 0.84, 0.12, 0x745039);
  }
  wood.add(-0.65, 0.681, 0.43, 0.62, 0.12, 0.55, 0x895f43);
  for (const x of [-0.86, -0.43]) {
    for (const z of [0.25, 0.64]) wood.add(x, 0.46, z, 0.07, 0.35, 0.07, 0x72513a);
  }

  const fabrics = [0x785799, 0xc17846, 0xb1556e, 0xd3ac68];
  fabrics.forEach((color, index) => {
    wood.add(-0.84 + index * 0.036, 1.216 + index * 0.037, 1.18, 0.46, 0.04, 0.32, color);
    wood.add(1.17, 1.1 - index * 0.045, 1.539, 0.47, 0.064, 0.029, color);
  });
  wood.add(0.15, 1.205, 1.27, 0.48, 0.024, 0.29, 0x9f557d);
  round.add(0.20, 1.85, 1.06, 0.095, 0.091, 0.095, 0xc17d5c);
  wood.add(0.29, 1.24, 1.2, 1.02, 0.112, 0.44, 0x222c2b);
  wood.add(0.61, 1.42, 1.16, 0.30, 0.42, 0.26, 0x263630);
  tin.add(0.34, 1.298, 1.24, 0.43, 0.023, 0.24, 0xa8acab);
  tin.add(-0.16, 1.44, 1.18, 0.11, 0.33, 0.11, 0x596459);
  mountProps(workshop, parts);

  const enamel = new MeshStandardMaterial({ color: 0x233431, roughness: 0.40, metalness: 0.25 });
  const arm = new CatmullRomCurve3([
    new Vector3(0.63, 1.52, 1.17), new Vector3(0.52, 1.7, 1.17),
    new Vector3(0.24, 1.76, 1.17), new Vector3(-0.05, 1.73, 1.17), new Vector3(-0.17, 1.59, 1.17),
  ]);
  const armMesh = new Mesh(new TubeGeometry(arm, 14, 0.091, 7, false), enamel);
  armMesh.castShadow = true;
  workshop.add(armMesh);

  const axle = new Mesh(new CylinderGeometry(0.048, 0.048, 0.16, 10), enamel);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0.745, 1.56, 1.16);
  workshop.add(axle);

  const wheel = new Group();
  wheel.name = "SewingMachineHandwheel";
  wheel.position.set(0.815, 1.56, 1.16);
  wheel.rotation.y = Math.PI / 2;
  const rim = new Mesh(new TorusGeometry(0.145, 0.027, 7, 16), enamel);
  const spoke = new BoxGeometry(0.268, 0.025, 0.031);
  wheel.add(rim, new Mesh(spoke, enamel));
  const otherSpoke = new Mesh(spoke, enamel);
  otherSpoke.rotation.z = Math.PI / 2;
  wheel.add(otherSpoke);
  workshop.add(wheel);

  const needle = new Mesh(new CylinderGeometry(0.0105, 0.0105, 0.16, 12), new MeshStandardMaterial({
    color: 0xd0cbc6, roughness: 0.86,
  }));
  needle.name = "SewingMachineNeedle";
  needle.position.set(-0.16, 1.31, 1.18);
  needle.castShadow = true;
  needle.receiveShadow = true;
  workshop.add(needle);

  const restingWheel = wheel.quaternion.clone();
  const turn = new Quaternion();
  const axis = new Vector3(0, 0, 1);
  return {
    workshop,
    animateMachine(angle: number) {
      wheel.quaternion.copy(restingWheel).multiply(turn.setFromAxisAngle(axis, angle));
      needle.position.y = 1.31 - 0.062 * (0.5 - 0.5 * Math.cos(angle));
    },
  };
}
