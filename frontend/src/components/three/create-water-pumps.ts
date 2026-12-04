import {
  CatmullRomCurve3, CylinderGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry,
  TubeGeometry, Vector2, Vector3,
} from "three";
import { groundHeight, waterSites } from "./scene-config";
import { createWaterFlow } from "./create-water-flow";
import { mountProps, propMeshes } from "./scene-props";

const enamel = 0x32675b;
const castIron = 0x284c43;
const machined = 0x97a498;
const pivotAxis = new Vector3(0, 0, 1);
const vertical = new Vector3(0, 1, 0);

export function createWaterPumps(parent: Group) {
  const site = waterSites[0];
  const well = new Group();
  well.name = "CommunityTubeWell";
  well.position.set(site.x, groundHeight(site.x, site.z) - 0.045, site.z);
  well.rotation.y = -0.19;
  well.scale.setScalar(1.51);
  parent.add(well);

  const parts = propMeshes();
  const { wood, tin, round } = parts;
  round.add(0.11, 0.045, 0.04, 2.66, 0.17, 2.47, 0xb6a78b);
  round.add(0.11, 0.133, 0.04, 2.48, 0.04, 2.31, 0x9a987f);
  wood.add(0.31, 0.137, 1.02, 0.22, 0.023, 0.49, 0x655e4e, -0.13);
  for (let index = 0; index < 4; index++) {
    wood.add(0.24 + index * 0.044, 0.153, 1.034, 0.015, 0.012, 0.34, 0x9b9d8d);
  }
  round.add(0, 0.184, 0, 0.53, 0.072, 0.53, castIron);
  round.add(0, 0.63, 0, 0.284, 0.87, 0.284, enamel);
  round.add(0, 0.94, 0, 0.38, 0.114, 0.38, castIron);
  round.add(0, 1.075, 0, 0.34, 0.19, 0.34, enamel);
  round.add(0, 1.178, 0, 0.39, 0.049, 0.39, castIron);
  round.add(0, 1.205, 0, 0.121, 0.037, 0.121, machined);
  round.add(0, 0.39, 0, 0.297, 0.035, 0.297, 0x45756a);
  for (const x of [-0.15, 0.15]) {
    for (const z of [-0.15, 0.15]) round.add(x, 0.234, z, 0.057, 0.042, 0.057, machined);
  }
  for (const z of [-0.072, 0.072]) {
    tin.add(-0.184, 1.21, z, 0.105, 0.32, 0.045, castIron, 0, 0, 0.62);
    round.add(-0.276, 1.346, z, 0.124, 0.048, 0.124, castIron, 0, Math.PI / 2);
  }
  round.add(-0.276, 1.346, 0, 0.071, 0.229, 0.071, machined, 0, Math.PI / 2);
  round.add(0.151, 0.987, 0, 0.168, 0.135, 0.168, castIron, 0, 0, Math.PI / 2);
  mountProps(well, parts);

  const paintedMetal = new MeshStandardMaterial({ color: enamel, metalness: 0.39, roughness: 0.48 });
  const bareMetal = new MeshStandardMaterial({ color: machined, metalness: 0.43, roughness: 0.43 });

  const outlet = new Group();
  outlet.name = "PumpWaterOutlet";
  outlet.position.set(0.575, 0.798, 0);
  const spoutPath = new CatmullRomCurve3([
    new Vector3(0.15, 0.985, 0), new Vector3(0.34, 0.985, 0),
    new Vector3(0.53, 0.957, 0), new Vector3(0.575, 0.878, 0), outlet.position.clone(),
  ]);
  const spout = new Mesh(new TubeGeometry(spoutPath, 12, 0.066, 10, false), paintedMetal);
  spout.castShadow = true;
  spout.receiveShadow = true;
  well.add(spout, outlet);
  const outletRim = new Mesh(new TorusGeometry(0.054, 0.016, 7, 16), bareMetal);
  outletRim.rotation.x = Math.PI / 2;
  outlet.add(outletRim);

  const vessel = new Mesh(new LatheGeometry([
    [0, 0], [0.13, 0], [0.197, 0.055], [0.217, 0.13], [0.195, 0.23], [0.136, 0.286],
    [0.125, 0.32], [0.143, 0.324], [0.143, 0.342], [0.104, 0.342],
    [0.109, 0.305], [0.125, 0.273], [0.175, 0.213], [0.187, 0.117], [0.153, 0.047], [0, 0.031],
  ].map(([x, y]) => new Vector2(x, y)), 24), bareMetal);
  vessel.position.set(outlet.position.x + 0.016, 0.153, 0);
  vessel.name = "WaterCollectionVessel";
  vessel.castShadow = true;
  vessel.receiveShadow = true;
  well.add(vessel);
  const animateWater = createWaterFlow(outlet, outlet.position.y - vessel.position.y - 0.27);

  const pivot = new Group();
  pivot.name = "PumpHandlePivot";
  pivot.position.set(-0.276, 1.346, 0);
  const handle = new Group();
  handle.name = "PumpOperatingHandle";
  well.add(pivot);
  pivot.add(handle);
  const handlePath = new CatmullRomCurve3([
    new Vector3(0.278, 0.064, 0), new Vector3(0, 0, 0), new Vector3(-0.36, -0.08, 0),
    new Vector3(-0.76, -0.245, 0), new Vector3(-1.08, -0.285, 0), new Vector3(-1.29, -0.258, 0),
  ]);
  const lever = new Mesh(new TubeGeometry(handlePath, 18, 0.041, 8, false), paintedMetal);
  lever.castShadow = true;
  lever.receiveShadow = true;
  handle.add(lever);
  const gripEnd = new Mesh(new SphereGeometry(0.044, 10, 7), paintedMetal);
  gripEnd.position.copy(handlePath.getPoint(1));
  gripEnd.scale.set(1.55, 1, 1);
  handle.add(gripEnd);
  const linkage = new Mesh(new CylinderGeometry(0.031, 0.031, 1, 10), bareMetal);
  linkage.name = "PumpPistonLinkage";
  linkage.castShadow = true;
  well.add(linkage);
  const pin = new Mesh(new CylinderGeometry(0.053, 0.053, 0.111, 12), bareMetal);
  const handleJoint = new Vector3(0.278, 0.064, 0);
  pin.position.copy(handleJoint);
  pin.rotation.x = Math.PI / 2;
  handle.add(pin);

  const remote = propMeshes();
  for (const { x, z } of waterSites.slice(1)) {
    const height = groundHeight(x, z);
    remote.round.add(x, height + 0.035, z, 1.36, 0.13, 1.36, 0xa59d84);
    remote.round.add(x, height + 0.61, z, 0.18, 1.11, 0.18, enamel);
    remote.round.add(x, height + 1.15, z, 0.23, 0.16, 0.23, castIron);
    remote.tin.add(x - 0.35, height + 1.235, z, 0.75, 0.052, 0.058, enamel, 0, 0, 0.12);
    remote.tin.add(x + 0.182, height + 0.89, z, 0.32, 0.069, 0.078, enamel);
  }
  mountProps(parent, remote);

  const upper = new Vector3();
  const lower = new Vector3();
  const direction = new Vector3();
  return (seconds: number, emphasis: number) => {
    const angle = (0.051 + 0.093 * emphasis) * Math.sin(seconds * Math.PI);
    handle.rotation.z = angle;
    upper.copy(handleJoint).applyAxisAngle(pivotAxis, angle).add(pivot.position);
    lower.set(0, 1.141 + upper.y - 1.41, 0);
    direction.copy(upper).sub(lower);
    linkage.position.copy(lower).lerp(upper, 0.5);
    linkage.scale.y = direction.length();
    linkage.quaternion.setFromUnitVectors(vertical, direction.normalize());
    animateWater(seconds, emphasis);
  };
}
