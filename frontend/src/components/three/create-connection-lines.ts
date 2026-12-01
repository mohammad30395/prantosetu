import {
  BufferGeometry, Group, Line, LineBasicMaterial, Mesh, MeshBasicMaterial, QuadraticBezierCurve3,
  SphereGeometry, Vector3,
} from "three";
import { groundHeight, waterSites } from "./scene-config";

export function createConnectionLines(parent: Group) {
  const lineMaterial = new LineBasicMaterial({
    color: 0x76dabc, transparent: true, opacity: 0.41, depthWrite: false, toneMapped: false,
  });
  const pulseMaterial = new MeshBasicMaterial({
    color: 0xbafbdf, transparent: true, opacity: 0.68, depthWrite: false, toneMapped: false,
  });
  const dotGeometry = new SphereGeometry(0.072, 7, 4);
  const links = [[0, 1], [1, 3], [3, 2]].map(([from, to], index) => {
    const a = waterSites[from], b = waterSites[to];
    const start = new Vector3(a.x, groundHeight(a.x, a.z) + (from === 0 ? 4.9 : 3.3), a.z);
    const end = new Vector3(b.x, groundHeight(b.x, b.z) + 3.3, b.z);
    const arc = new QuadraticBezierCurve3(start, start.clone().lerp(end, 0.5).add(new Vector3(0, 3.2, 0)), end);
    parent.add(new Line(new BufferGeometry().setFromPoints(arc.getPoints(34)), lineMaterial));
    const dot = new Mesh(dotGeometry, pulseMaterial);
    parent.add(dot);
    return { arc, dot, phase: index * 0.31 };
  });

  return (seconds: number, emphasis: number) => {
    lineMaterial.opacity = 0.52 + 0.26 * emphasis;
    pulseMaterial.opacity = 0.23 + 0.53 * emphasis;
    for (const { arc, dot, phase } of links) {
      const along = (seconds * 0.22 + phase + 0.15) % 1;
      arc.getPoint(along, dot.position);
      dot.scale.setScalar(0.65 + emphasis * 0.42);
    }
  };
}
