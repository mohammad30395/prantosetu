import {
  ACESFilmicToneMapping, InstancedMesh, Line, Material, Mesh, PCFShadowMap,
  PerspectiveCamera, Scene, Sprite, SRGBColorSpace, Texture, WebGLRenderer,
} from "three";
import { createEnvironment } from "./create-environment";
import { createHeroOverlayRenderer } from "./hero-overlay-renderer";
import { createStoryCamera } from "./story-camera";
import { createStoryTimeline } from "./story-timeline";

type SceneState = "poster" | "live" | "fallback";
type ReadyState = (state: SceneState) => void;

function disposeScene(scene: Scene) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  scene.traverse((object) => {
    if (object instanceof InstancedMesh) object.dispose();
    if (object instanceof Mesh || object instanceof Line) geometries.add(object.geometry);
    if (object instanceof Mesh || object instanceof Line || object instanceof Sprite) {
      for (const material of [object.material].flat()) materials.add(material);
    }
  });
  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value instanceof Texture) textures.add(value);
    }
    material.dispose();
  }
  for (const texture of textures) texture.dispose();
  for (const geometry of geometries) geometry.dispose();
  scene.clear();
}

export function mountRuralWaterScene(
  surface: HTMLElement,
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext,
  publish: ReadyState,
  publishStage: (stage: number) => void,
) {
  const small = window.matchMedia("(width < 64rem)").matches;
  const environment = createEnvironment(small);
  const camera = new PerspectiveCamera(43, 1, 0.3, 250);
  const configureCamera = createStoryCamera();
  const sampleStory = createStoryTimeline();
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, context: gl });
  } catch (error) {
    disposeScene(environment.scene);
    throw error;
  }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.07;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  canvas.setAttribute("aria-hidden", "true");
  surface.append(canvas);
  const overlays = createHeroOverlayRenderer(surface, environment.scene);
  let visible = false;
  let paused = false;
  let lost = false;
  let disposed = false;
  let hasFrame = false;
  let needsFrame = true;
  let frame = 0;
  let seconds = 0;
  let previous = -1;
  let width = 0;
  let height = 0;
  let measuredFrames = 0;
  let pixelRatio = 0;
  let resizeBuffer = true;
  let nextRender = 0;
  let smallViewport = small;
  let publishedStage = -1;

  function renderable() {
    return !disposed && !lost && !document.hidden && visible && width > 0 && height > 0;
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = -1;
    nextRender = 0;
  }

  function schedule() {
    if (!frame && renderable() && (!paused || needsFrame)) frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    if (!renderable()) return;
    const interval = 1000 / (smallViewport ? 36 : 60);
    if (!needsFrame && now + 1.5 < nextRender) {
      schedule();
      return;
    }

    if (previous >= 0 && !paused) seconds += Math.min((now - previous) / 1000, 0.08);
    previous = paused ? -1 : now;
    nextRender = nextRender ? Math.max(nextRender + interval, now) : now + interval;
    needsFrame = false;
    try {
      if (resizeBuffer) {
        if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
        renderer.setSize(width, height, false);
        resizeBuffer = false;
      }
      const story = sampleStory(seconds);
      configureCamera(camera, width / height, story.time, smallViewport);
      environment.animate(story);
      renderer.render(environment.scene, camera);
      if (gl.isContextLost() || renderer.info.render.calls === 0) {
        if (gl.isContextLost()) onLoss();
        else destroy();
        return;
      }
      overlays?.draw(story, camera);

      if (measuredFrames < 2) {
        canvas.dataset.drawCalls = String(renderer.info.render.calls);
        canvas.dataset.triangles = String(renderer.info.render.triangles);
        measuredFrames++;
      }
      if (story.stage !== publishedStage) {
        publishedStage = story.stage;
        publishStage(story.stage);
      }
      if (!hasFrame) {
        hasFrame = true;
        performance.mark("prantosetu:scene-first-frame");
        publish("live");
      }
    } catch {
      destroy();
      return;
    }
    schedule();
  }

  function syncSize() {
    const bounds = surface.getBoundingClientRect();
    const newWidth = Math.round(bounds.width);
    const newHeight = Math.round(bounds.height);
    smallViewport = window.matchMedia("(width < 64rem)").matches;
    const ratio = Math.min(window.devicePixelRatio || 1, smallViewport ? 1.15 : 1.55,
      Math.sqrt(1_450_000 / Math.max(1, newWidth * newHeight)));
    if (width === newWidth && height === newHeight && ratio === pixelRatio) return;
    width = newWidth;
    height = newHeight;
    pixelRatio = ratio;
    if (width && height) {
      resizeBuffer = true;
      needsFrame = true;
      schedule();
    }
  }

  function syncVisibility() {
    if (!renderable()) stop();
    else schedule();
  }

  function onLoss(event?: Event) {
    event?.preventDefault();
    lost = true;
    hasFrame = false;
    stop();
    publish("fallback");
  }

  function onRestore() {
    if (disposed) return;
    lost = false;
    needsFrame = true;
    measuredFrames = 0;
    renderer.shadowMap.needsUpdate = true;
    schedule();
  }

  const resize = new ResizeObserver(syncSize);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio > 0;
    syncVisibility();
  });

  function destroy() {
    if (disposed) return;
    disposed = true;
    stop();
    intersection.disconnect();
    resize.disconnect();
    overlays?.destroy();
    document.removeEventListener("visibilitychange", syncVisibility);
    canvas.removeEventListener("webglcontextlost", onLoss);
    canvas.removeEventListener("webglcontextrestored", onRestore);
    environment.sun.shadow.dispose();
    disposeScene(environment.scene);
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    publish("fallback");
  }

  document.addEventListener("visibilitychange", syncVisibility);
  canvas.addEventListener("webglcontextlost", onLoss);
  canvas.addEventListener("webglcontextrestored", onRestore);
  const bounds = surface.getBoundingClientRect();
  visible = bounds.bottom > 0 && bounds.top < window.innerHeight && bounds.right > 0 && bounds.left < window.innerWidth;
  resize.observe(surface);
  intersection.observe(surface);
  syncSize();

  return {
    destroy,
    setPaused(value: boolean) {
      paused = value;
      stop();
      schedule();
    },
  };
}
