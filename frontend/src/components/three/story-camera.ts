import { type PerspectiveCamera, Vector3 } from "three";
import { storyDuration } from "./story-config";
import { easeBetween } from "./story-timeline";

const sceneAspect = 1200 / 960;
const eye = new Vector3(10.15, 10.8, 28.25);
const target = new Vector3(8.1, 1.22, -3.45);

const poses = [
  { time: 0, eye: [0, 0, 0], target: [0, 0, 0] },
  { time: 2.3, eye: [-0.44, 0.20, -0.25], target: [-0.30, 0, 0.10] },
  { time: 6.4, eye: [0.30, 0.68, -0.39], target: [0.06, 0.11, -0.18] },
  { time: 10.3, eye: [1.05, -0.36, -1.48], target: [0.53, -0.15, 0.72] },
  { time: 14.2, eye: [-0.76, -0.26, 0.30], target: [-0.68, 0.04, 0.25] },
  { time: 17.4, eye: [0.01, 0.53, 0.27], target: [0.04, 0.14, -0.38] },
  { time: storyDuration, eye: [0, 0, 0], target: [0, 0, 0] },
] as const;

export function createStoryCamera() {
  const lookAt = new Vector3();

  return (camera: PerspectiveCamera, aspect: number, time: number, small: boolean) => {
    const fov = 2 * Math.atan(Math.tan(43 * Math.PI / 360) * sceneAspect / aspect) * 180 / Math.PI;
    if (camera.aspect !== aspect || camera.fov !== fov) {
      camera.aspect = aspect;
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }

    let next = 1;
    while (next < poses.length - 1 && poses[next].time < time) next++;
    const from = poses[next - 1];
    const to = poses[next];
    const blend = easeBetween(time, from.time, to.time);
    const strength = small ? 0.57 : 1;
    camera.position.set(
      eye.x + (from.eye[0] + (to.eye[0] - from.eye[0]) * blend) * strength,
      eye.y + (from.eye[1] + (to.eye[1] - from.eye[1]) * blend) * strength,
      eye.z + (from.eye[2] + (to.eye[2] - from.eye[2]) * blend) * strength,
    );
    lookAt.set(
      target.x + (from.target[0] + (to.target[0] - from.target[0]) * blend) * strength,
      target.y + (from.target[1] + (to.target[1] - from.target[1]) * blend) * strength,
      target.z + (from.target[2] + (to.target[2] - from.target[2]) * blend) * strength,
    );
    camera.lookAt(lookAt);
  };
}
