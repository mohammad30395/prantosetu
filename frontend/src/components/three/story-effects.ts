import {
  CatmullRomCurve3, Group, InstancedMesh, Mesh, MeshBasicMaterial, Object3D,
  RingGeometry, SphereGeometry, TubeGeometry, Vector3,
} from "three";
import { groundHeight } from "./scene-config";
import type { StoryFrame } from "./story-timeline";

const mint = 0x9df5cc;
const amber = 0xffd089;

function rings(parent: Group, geometry: RingGeometry, sites: Vector3[], color: number, radius: number) {
  const material = new MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false });
  const mesh = new InstancedMesh(geometry, material, sites.length);
  const ring = new Object3D();
  ring.rotation.x = -Math.PI / 2;
  mesh.frustumCulled = false;
  mesh.visible = false;
  parent.add(mesh);

  return (time: number, strength: number) => {
    mesh.visible = strength > 0.004;
    if (!mesh.visible) return;
    material.opacity = 0.68 * strength;
    for (let index = 0; index < sites.length; index++) {
      const pulse = 1 + 0.11 * Math.sin(time * 2.6 - index * 1.6);
      ring.position.copy(sites[index]);
      ring.scale.setScalar(radius * pulse);
      ring.updateMatrix();
      mesh.setMatrixAt(index, ring.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}

function connections(parent: Group, curves: CatmullRomCurve3[], spark: SphereGeometry, color: number, closed = false) {
  const group = new Group();
  const lineMaterial = new MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false });
  const pulseMaterial = new MeshBasicMaterial({ color: 0xe0ffeb, transparent: true, depthWrite: false, toneMapped: false });
  const pulsesPerCurve = closed ? 5 : 2;
  const pulses = new InstancedMesh(spark, pulseMaterial, curves.length * pulsesPerCurve);
  for (const curve of curves) {
    group.add(new Mesh(new TubeGeometry(curve, closed ? 52 : 24, 0.033, 4, closed), lineMaterial));
  }
  pulses.frustumCulled = false;
  group.add(pulses);
  group.visible = false;
  parent.add(group);
  const pulse = new Object3D();

  return (time: number, strength: number) => {
    group.visible = strength > 0.004;
    if (!group.visible) return;
    lineMaterial.opacity = 0.59 * strength;
    pulseMaterial.opacity = 0.87 * strength;
    for (let route = 0; route < curves.length; route++) {
      for (let index = 0; index < pulsesPerCurve; index++) {
        const progress = (time * (closed ? 0.19 : 0.34) + index / pulsesPerCurve + route * 0.13) % 1;
        curves[route].getPointAt(progress, pulse.position);
        const endFade = closed ? 1 : Math.min(1, progress * 8, (1 - progress) * 8);
        pulse.scale.setScalar(0.14 * endFade);
        pulse.updateMatrix();
        pulses.setMatrixAt(route * pulsesPerCurve + index, pulse.matrix);
      }
    }
    pulses.instanceMatrix.needsUpdate = true;
  };
}

function trailPoint(x: number, z: number, rise = 0.32) {
  return new Vector3(x, groundHeight(x, z) + rise, z);
}

export function createStoryEffects(parent: Group, anchors: readonly Vector3[], solarLight: Vector3) {
  const [water, solar, tailor, shop, hub] = anchors;
  const ringGeometry = new RingGeometry(0.94, 1.08, 36);
  const sparkGeometry = new SphereGeometry(1, 8, 6);
  const waterRing = trailPoint(water.x, water.z, 0.24);
  const solarRing = trailPoint(solar.x - 0.5, solar.z + 2.72);
  const tailorRing = trailPoint(tailor.x + 0.25, tailor.z + 2.05);
  const shopRing = trailPoint(shop.x - 0.46, shop.z + 2.22);

  const showNeeds = rings(parent, ringGeometry, [waterRing, solarRing, tailorRing], amber, 1.14);
  const showAssets = rings(parent, ringGeometry, [waterRing, solarRing], mint, 1.29);
  const showLivelihoods = rings(parent, ringGeometry, [tailorRing, shopRing], mint, 1.26);
  const showImpact = rings(parent, ringGeometry, [waterRing, solarRing, tailorRing, shopRing], mint, 1.30);

  const waterLink = new CatmullRomCurve3([hub, trailPoint(8, -1), trailPoint(10.6, 5.9), waterRing]);
  const solarLink = new CatmullRomCurve3([hub, trailPoint(7.8, -5.1), solarRing]);
  const tailorLink = new CatmullRomCurve3([hub, trailPoint(5.9, -0.1), trailPoint(3.5, 4.0), tailorRing]);
  const shopLink = new CatmullRomCurve3([hub, trailPoint(11.7, -4.2), trailPoint(15.4, 0.4, 0.66), shopRing]);
  const showAllocation = connections(parent, [waterLink, solarLink, tailorLink, shopLink], sparkGeometry, mint);
  const roofToPorch = new CatmullRomCurve3([
    solar.clone().add(new Vector3(0.33, 0.65, 1.23)),
    solar.clone().add(new Vector3(-0.19, 0.48, 2.12)),
    solarLight.clone().add(new Vector3(0, 0.09, 0.50)),
    solarLight.clone().add(new Vector3(0, 0, 0.21)),
  ]);
  const showSolarLink = connections(parent, [roofToPorch], sparkGeometry, amber);
  const showLivelihoodLinks = connections(parent, [tailorLink, shopLink], sparkGeometry, mint);

  const circulation = new CatmullRomCurve3([
    tailorRing, trailPoint(3.65, -2.6, 0.62), solarRing,
    trailPoint(17.3, -3.2, 0.65), shopRing,
    trailPoint(12.4, 9.8, 0.54), waterRing, trailPoint(2.9, 6.9, 0.66),
  ], true);
  const showCirculation = connections(parent, [circulation], sparkGeometry, mint, true);

  return ({ time, needs, allocation, assets, livelihoods, impact }: StoryFrame) => {
    showNeeds(time, needs);
    showAllocation(time, allocation);
    showAssets(time, assets);
    showSolarLink(time, assets);
    showLivelihoods(time, livelihoods);
    showLivelihoodLinks(time, livelihoods);
    showImpact(time, impact);
    showCirculation(time, impact);
  };
}
