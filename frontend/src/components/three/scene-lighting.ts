import {
  BackSide, Color, DirectionalLight, Fog, HemisphereLight, Mesh, Scene, ShaderMaterial, SphereGeometry, Vector3,
} from "three";

export function addLighting(scene: Scene, small: boolean) {
  scene.fog = new Fog(0xa8c6b2, 36, 138);

  const sky = new Mesh(new SphereGeometry(179, 28, 15), new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    uniforms: {
      skyTop: { value: new Color(0x7eaebf) },
      horizon: { value: new Color(0xc3d6c6) },
      sunlight: { value: new Color(0xffe6a8) },
      direction: { value: new Vector3(-0.58, 0.32, 0.64).normalize() },
    },
    vertexShader: `
      varying vec3 skyPosition;
      void main() {
        skyPosition = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      varying vec3 skyPosition;
      uniform vec3 skyTop;
      uniform vec3 horizon;
      uniform vec3 sunlight;
      uniform vec3 direction;
      void main() {
        vec3 eye = normalize(skyPosition - cameraPosition);
        float height = smoothstep(-0.1, 0.39, eye.y);
        float warmth = pow(max(0.0, dot(eye, direction)), 4.5);
        vec3 color = mix(horizon, skyTop, height);
        color = mix(color, sunlight, warmth * 0.82);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false;
  scene.add(sky);

  const ambient = new HemisphereLight(0xc7dce3, 0x797151, 1.65);
  const sun = new DirectionalLight(0xffe1ac, 2.75);
  sun.position.set(-29, 40, 18);
  sun.target.position.set(5, 0, -10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 768 : 1536, small ? 768 : 1536);
  sun.shadow.camera.left = -37;
  sun.shadow.camera.right = 37;
  sun.shadow.camera.top = 37;
  sun.shadow.camera.bottom = -37;
  sun.shadow.camera.near = 0.5;
  sun.shadow.camera.far = 137;
  sun.shadow.bias = -0.00034;
  sun.shadow.normalBias = 0.045;
  sun.shadow.radius = 2;
  scene.add(ambient, sun, sun.target);
  return sun;
}
