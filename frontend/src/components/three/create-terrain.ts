import {
  BufferGeometry, CatmullRomCurve3, CircleGeometry, Color, DataTexture, Float32BufferAttribute, Group,
  LinearFilter, LinearMipmapLinearFilter, Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping,
  RGBAFormat, Vector3,
} from "three";
import { accessPaths, fields, groundHeight, pond, pondDistance, seededRandom, villagePath } from "./scene-config";
import { storyDuration } from "./story-config";

type GroundOptions = {
  color?: number;
  grain?: DataTexture;
  roughness?: number;
};

function landscapeMaterial({ color = 0xffffff, grain, roughness = 0.95 }: GroundOptions) {
  return new MeshStandardMaterial({ color, map: grain ?? null, vertexColors: true, roughness });
}

function groundMesh(geometry: BufferGeometry, material: MeshStandardMaterial, parent: Group) {
  geometry.computeVertexNormals();
  const mesh = new Mesh(geometry, material);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export function createPath() {
  return new CatmullRomCurve3(villagePath.map(([x, z]) => new Vector3(x, 0, z)));
}

export function createAccessPaths() {
  return accessPaths.map(path => new CatmullRomCurve3(path.map(([x, z]) => new Vector3(x, 0, z))));
}

function addPath(parent: Group, pathway: CatmullRomCurve3, grain: DataTexture, halfWidth: number, segments: number, rise: number) {
  const points = pathway.getPoints(segments);
  const vertices: number[] = [];
  const indices: number[] = [];
  const uv: number[] = [];
  const colors: number[] = [];
  const edge = new Color(0x997949);
  const middle = new Color(0xc7a478);
  for (let row = 0; row < points.length; row++) {
    const point = points[row];
    const angle = pathway.getTangent(row / (points.length - 1));
    const width = halfWidth * (1 + 0.14 * Math.sin(row * 0.19) - row / segments * 0.23);
    for (let col = 0; col < 7; col++) {
      const edgeAmount = col / 3 - 1;
      const x = point.x + angle.z * edgeAmount * width;
      const z = point.z - angle.x * edgeAmount * width;
      vertices.push(x, groundHeight(x, z) + rise, z);
      uv.push(col / 3, row * 0.13);
      colors.push(...middle.clone().lerp(edge, Math.abs(edgeAmount) * 0.8).toArray());
      if (row && col) {
        const i = row * 7 + col;
        indices.push(i, i - 8, i - 1, i, i - 7, i - 8);
      }
    }
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  mesh.setAttribute("color", new Float32BufferAttribute(colors, 3));
  mesh.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  mesh.setIndex(indices);
  groundMesh(mesh, landscapeMaterial({ grain }), parent);
}

function fieldGround(parent: Group, grain: DataTexture) {
  const dark = new Color(0x666930);
  for (const field of fields) {
    const patch = new PlaneGeometry(field.width, field.depth, 24, 24);
    patch.rotateX(-Math.PI / 2);
    patch.rotateY(field.angle);
    patch.translate(field.x, 0, field.z);
    const positions = patch.attributes.position;
    const colors: number[] = [];
    const crop = new Color(field.color);
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);
      const localZ = (z - field.z) * Math.cos(field.angle) + (x - field.x) * Math.sin(field.angle);
      const rib = 0.5 + 0.5 * Math.cos(localZ * 15);
      positions.setY(i, groundHeight(x, z) + 0.045 + rib * 0.043);
      colors.push(...crop.clone().lerp(dark, rib * 0.32).toArray());
    }
    patch.setAttribute("color", new Float32BufferAttribute(colors, 3));
    groundMesh(patch, landscapeMaterial({ grain }), parent);
  }
}

function pondSurface(parent: Group) {
  const bank = new CircleGeometry(1, 52);
  bank.rotateX(-Math.PI / 2);
  const positions = bank.attributes.position;
  const colors: number[] = [];
  const shallow = new Color(0x76907b);
  const deep = new Color(0x325f59);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i);
    const edge = 1 + 0.06 * Math.sin(Math.atan2(z, x) * 5) + 0.04 * Math.cos(Math.atan2(z, x) * 8);
    positions.setXYZ(i, pond.x + x * pond.radiusX * edge, -0.45, pond.z + z * pond.radiusZ * edge);
    colors.push(...(i === 0 ? deep : shallow).toArray());
  }
  bank.setAttribute("color", new Float32BufferAttribute(colors, 3));
  const material = landscapeMaterial({ roughness: 0.27 });
  const phase = { value: 0 };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.pondPhase = phase;
    shader.vertexShader = `varying vec2 pondPosition;\n${shader.vertexShader}`.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\npondPosition = position.xz;",
    );
    shader.fragmentShader = `varying vec2 pondPosition;\nuniform float pondPhase;\n${shader.fragmentShader}`.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
       float ripple = sin(pondPosition.x * 1.6 + pondPosition.y * 3.8 - pondPhase * 4.0);
       float glint = ripple * (0.5 - 0.5 * cos(pondPhase));
       diffuseColor.rgb += vec3(0.011, 0.017, 0.014) * glint;`,
    );
  };
  groundMesh(bank, material, parent);
  return (seconds: number) => { phase.value = seconds * (Math.PI * 2 / storyDuration); };
}

export function createTerrain(parent: Group, pathway: CatmullRomCurve3, spurs: CatmullRomCurve3[]) {
  const random = seededRandom(139);
  const side = 64;
  const bytes = new Uint8Array(side * side * 4);
  for (let i = 0; i < bytes.length; i += 4) {
    const shade = 177 + random() * 78;
    bytes.set([shade, shade, shade, 255], i);
  }
  const grain = new DataTexture(bytes, side, side, RGBAFormat);
  grain.wrapS = RepeatWrapping;
  grain.wrapT = RepeatWrapping;
  grain.generateMipmaps = true;
  grain.minFilter = LinearMipmapLinearFilter;
  grain.magFilter = LinearFilter;
  grain.needsUpdate = true;

  const floor = new PlaneGeometry(220, 177, 176, 142);
  floor.rotateX(-Math.PI / 2);
  floor.translate(0, 0, -45);
  const positions = floor.attributes.position;
  const uv = floor.attributes.uv;
  const colors: number[] = [];
  const shade = new Color(0x3c5c29);
  const sun = new Color(0x87964b);
  const mud = new Color(0x685c40);
  const tint = new Color();
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i);
    positions.setY(i, groundHeight(x, z));
    const variation = 0.47 + 0.18 * Math.sin(0.18 * x + 0.14 * z)
      + 0.19 * Math.cos(x * 0.31 - z * 0.25) + 0.13 * random();
    tint.copy(shade).lerp(sun, variation);
    if (pondDistance(x, z) < 1.3) tint.lerp(mud, 0.43);
    colors.push(tint.r, tint.g, tint.b);
    uv.setXY(i, x * 0.24, z * 0.24);
  }
  floor.setAttribute("color", new Float32BufferAttribute(colors, 3));
  groundMesh(floor, landscapeMaterial({ grain }), parent);
  fieldGround(parent, grain);
  addPath(parent, pathway, grain, 1.22, 128, 0.09);
  for (const spur of spurs) addPath(parent, spur, grain, 0.72, 28, 0.075);
  return pondSurface(parent);
}
