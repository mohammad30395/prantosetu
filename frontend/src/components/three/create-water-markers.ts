import {
  CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial, RingGeometry, Sprite, SpriteMaterial, SRGBColorSpace,
} from "three";
import { groundHeight, waterSites } from "./scene-config";

const colors = {
  functional: 0x65dfb7,
  "inspection-required": 0xeac478,
  broken: 0xe58d86,
} as const;

function createPin(color: number, status: keyof typeof colors) {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 112;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Water marker drawing context unavailable.");
  const accent = `#${color.toString(16).padStart(6, "0")}`;
  context.beginPath();
  context.moveTo(48, 102);
  context.bezierCurveTo(40, 88, 11, 67, 11, 42);
  context.arc(48, 42, 37, Math.PI, 0);
  context.bezierCurveTo(85, 67, 56, 88, 48, 102);
  context.fillStyle = accent;
  context.fill();
  context.strokeStyle = "rgba(235,255,245,0.75)";
  context.lineWidth = 3;
  context.stroke();
  context.beginPath();
  context.arc(48, 42, 21, 0, Math.PI * 2);
  context.fillStyle = "#12443c";
  context.fill();
  context.strokeStyle = "#f5f0d9";
  context.lineWidth = 3.7;
  context.lineCap = "round";
  context.beginPath();
  if (status === "functional") {
    context.moveTo(40, 53);
    context.lineTo(56, 53);
    context.moveTo(48, 53);
    context.lineTo(48, 34);
    context.lineTo(57, 34);
    context.lineTo(57, 39);
    context.moveTo(48, 34);
    context.lineTo(39, 38);
  } else if (status === "inspection-required") {
    context.moveTo(48, 32);
    context.lineTo(48, 45);
    context.moveTo(48, 51);
    context.lineTo(48, 52);
  } else {
    context.moveTo(41, 35);
    context.lineTo(55, 49);
    context.moveTo(55, 35);
    context.lineTo(41, 49);
  }
  context.stroke();
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

export function createWaterMarkers(parent: Group) {
  const markerGeometry = new RingGeometry(0.83, 0.91, 24);
  markerGeometry.rotateX(-Math.PI / 2);
  const pins = new Map<keyof typeof colors, SpriteMaterial>();
  const rings = waterSites.map(({ x, z, status }, index) => {
    const space = new Group();
    space.position.set(x, groundHeight(x, z), z);
    parent.add(space);

    const ringMaterial = new MeshBasicMaterial({
      color: colors[status], opacity: 0.5, transparent: true, depthWrite: false,
      side: DoubleSide, toneMapped: false,
    });
    const ring = new Mesh(markerGeometry, ringMaterial);
    ring.position.y = 0.19;
    ring.scale.setScalar(index === 0 ? 1.78 : 1.26);
    space.add(ring);

    let material = pins.get(status);
    if (!material) {
      material = new SpriteMaterial({
        map: createPin(colors[status], status), alphaTest: 0.4, toneMapped: false,
      });
      pins.set(status, material);
    }
    const pin = new Sprite(material);
    pin.center.set(0.5, 0.11);
    pin.scale.set(1.64, 1.91, 1);
    pin.position.set(0, index === 0 ? 4.85 : 3.25, 0);
    space.add(pin);
    return { ring, ringMaterial, scale: ring.scale.x };
  });

  return (seconds: number, activity: number, inspection: number) => {
    rings.forEach(({ ring, ringMaterial, scale }, index) => {
      const pulse = 0.5 - 0.5 * Math.cos(seconds * 2.34 + index * 0.9);
      const highlight = index === 1 ? inspection : 0;
      ring.scale.setScalar(scale * (1 + (0.055 + activity * 0.15 + highlight * 0.1) * pulse));
      ringMaterial.opacity = 0.49 - 0.12 * pulse + activity * 0.14 + highlight * 0.18;
    });
  };
}
