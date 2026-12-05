import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, Euler, IcosahedronGeometry, InstancedMesh,
  Material, Matrix4, MeshStandardMaterial, Object3D, Quaternion, Vector3,
} from "three";

type Instance = { matrix: Matrix4; color: Color };

export const palmTrunkSize = { height: 6.6, lean: 0.68 } as const;

function createPalmTrunkGeometry() {
  const { height, lean } = palmTrunkSize;
  const geometry = new CylinderGeometry(0.12, 0.21, height, 7, 5);
  geometry.translate(0, height / 2, 0);
  const { position, normal } = geometry.attributes;
  const direction = new Vector3();
  for (let index = 0; index < position.count; index++) {
    const t = position.getY(index) / height;
    position.setX(index, position.getX(index) + lean * t * t);
    // Apply the inverse transpose of the bend to keep side normals continuous across the cylinder seam.
    direction.fromBufferAttribute(normal, index);
    direction.y -= direction.x * 2 * lean * t / height;
    direction.normalize();
    normal.setXYZ(index, direction.x, direction.y, direction.z);
  }
  return geometry;
}

export class MeshInstances {
  private readonly instances: Instance[] = [];
  private readonly position = new Vector3();
  private readonly scale = new Vector3();
  private readonly rotation = new Euler();
  private readonly quaternion = new Quaternion();

  constructor(
    private readonly geometry: BufferGeometry,
    private readonly material: Material,
    private readonly shadows = true,
  ) {}

  add(x: number, y: number, z: number, sx: number, sy: number, sz: number,
      color: number | Color, ry = 0, rx = 0, rz = 0) {
    this.position.set(x, y, z);
    this.scale.set(sx, sy, sz);
    this.quaternion.setFromEuler(this.rotation.set(rx, ry, rz, "YXZ"));
    this.instances.push({
      matrix: new Matrix4().compose(this.position, this.quaternion, this.scale),
      color: new Color(color),
    });
  }

  mesh(parent: Object3D) {
    const mesh = new InstancedMesh(this.geometry, this.material, this.instances.length);
    this.instances.forEach(({ matrix, color }, index) => {
      mesh.setMatrixAt(index, matrix);
      mesh.setColorAt(index, color);
    });
    mesh.castShadow = this.shadows;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
}

export function buildVillageBatches() {
  const matte = new MeshStandardMaterial({ roughness: 0.93 });
  const metal = new MeshStandardMaterial({ roughness: 0.58, metalness: 0.21 });
  const crown = new IcosahedronGeometry(1, 1);
  const vertices = crown.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
    const ripple = 1 + 0.13 * Math.sin(x * 10 + z * 7) * Math.cos(y * 9 - z * 8);
    vertices.setXYZ(i, x * ripple, y * ripple, z * ripple);
  }
  return {
    building: new MeshInstances(new BoxGeometry(1, 1, 1), matte),
    roofing: new MeshInstances(new BoxGeometry(1, 1, 1), metal),
    trim: new MeshInstances(new BoxGeometry(1, 1, 1), matte, false),
    trunks: new MeshInstances(new CylinderGeometry(0.32, 0.5, 1, 7), matte),
    palmTrunks: new MeshInstances(createPalmTrunkGeometry(), matte),
    foliage: new MeshInstances(crown, matte),
  };
}

export type VillageBatches = ReturnType<typeof buildVillageBatches>;
