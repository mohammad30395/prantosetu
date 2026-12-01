import {
  BackSide, Color, DirectionalLight, Fog, HemisphereLight, Mesh, Scene, ShaderMaterial, SphereGeometry, Vector3,
} from "three";

export function addLighting(scene: Scene, small: boolean) {
  scene.fog = new Fog(0xa4baa5, 61, 154);

  const sky = new Mesh(new SphereGeometry(179, 28, 15), new ShaderMaterial({
    side: BackSide,
    depthWrite: false,
    uniforms: {
      skyTop: { value: new Color(0x9cb6ae) },
      horizon: { value: new Color(0xd3d1ab) },
      sunlight: { value: new Color(0xf8e1aa) },
      direction: { value: new Vector3(0.71, 0.19, -0.68).normalize() },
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
        float height = smoothstep(-0.03, 0.68, eye.y);
        float warmth = pow(max(0.0, dot(eye, direction)), 4.5);
        vec3 color = mix(horizon, skyTop, height);
        color = mix(color, sunlight, warmth * 0.82);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false;
  scene.add(sky);

  const ambient = new HemisphereLight(0xc8ded8, 0x69603f, 1.78);
  const sun = new DirectionalLight(0xffe3b3, 2.65);
  sun.position.set(44, 46, -31);
  sun.target.position.set(1, 0, -15);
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
