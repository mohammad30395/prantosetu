import { type PerspectiveCamera, type Scene, Vector3 } from "three";
import { moduleAnchors } from "./story-config";
import type { StoryFrame } from "./story-timeline";

export function createHeroOverlayRenderer(surface: HTMLElement, scene: Scene) {
  const art = surface.parentElement;
  if (!art) return;

  const stage = art.parentElement;
  const leaders = art.querySelector<SVGSVGElement>(".hero-leaders");
  if (!stage || !leaders) return;

  const links = moduleAnchors.flatMap(name => {
    const anchor = scene.getObjectByName(name);
    const card = art.querySelector<HTMLElement>(`[data-scene-anchor="${name}"]`);
    const group = leaders.querySelector<SVGGElement>(`[data-leader="${name}"]`);
    const path = group?.querySelector("path");
    const dot = group?.querySelector("circle");
    if (!anchor || !card || !group || !path || !dot) return [];
    return [{
      position: anchor.getWorldPosition(new Vector3()), card, group, path, dot, x: 0, y: 0, left: 0, middle: 0,
    }];
  });

  const projected = new Vector3();
  let dirty = true;
  let lastTime = -1;
  let artWidth = 0;
  let artHeight = 0;
  let sceneX = 0;
  let sceneY = 0;
  let sceneWidth = 0;
  let sceneHeight = 0;
  let projectLeaders = false;

  const measure = () => {
    const frame = art.getBoundingClientRect();
    const canvas = surface.getBoundingClientRect();
    artWidth = frame.width;
    artHeight = frame.height;
    sceneX = canvas.left - frame.left;
    sceneY = canvas.top - frame.top;
    sceneWidth = canvas.width;
    sceneHeight = canvas.height;
    projectLeaders = leaders.getClientRects().length > 0;
    if (!projectLeaders) return;
    for (const link of links) {
      const card = link.card.getBoundingClientRect();
      link.x = card.left + card.width * 0.51 - frame.left;
      link.y = card.bottom - frame.top;
      link.left = card.left - frame.left;
      link.middle = card.top + card.height * 0.58 - frame.top;
    }
  };

  const resize = new ResizeObserver(() => { dirty = true; });
  resize.observe(art);
  resize.observe(surface);
  for (const link of links) resize.observe(link.card);

  const draw = (frame: StoryFrame, camera: PerspectiveCamera) => {
    const { time, needs, allocation, assets, livelihoods, impact } = frame;
    if (!dirty && time >= lastTime && time - lastTime < 1 / 33) return;
    if (dirty) {
      measure();
      dirty = false;
    }
    lastTime = time;

    stage.style.setProperty("--allocation-emphasis", Math.max(needs * 0.47, allocation, impact * 0.86).toFixed(2));
    stage.style.setProperty("--assets-emphasis", Math.max(assets, impact * 0.86).toFixed(2));
    stage.style.setProperty("--microcredit-emphasis", Math.max(livelihoods, impact * 0.86).toFixed(2));
    stage.style.setProperty("--impact-emphasis", impact.toFixed(2));
    stage.style.setProperty("--impact-offset", (-(time * 0.6 % 1)).toFixed(3));

    if (!projectLeaders) return;
    for (const link of links) {
      projected.copy(link.position).project(camera);
      const x = Math.round((sceneX + (projected.x + 1) * sceneWidth / 2) * 10) / 10;
      const y = Math.round((sceneY + (1 - projected.y) * sceneHeight / 2) * 10) / 10;
      const useSide = y <= link.y + 12 && x < link.left - 4;
      const inside = projected.z >= -1 && projected.z <= 1 && x > 7 && x < artWidth - 4 && y > 4 && y < artHeight - 4
        && (useSide || y > link.y);
      link.group.setAttribute("visibility", inside ? "visible" : "hidden");
      if (!inside) continue;
      const startX = useSide ? link.left : link.x;
      const startY = useSide ? link.middle : link.y;
      const controlX = useSide ? (startX + x) / 2 : startX;
      const controlY = useSide ? startY : startY + Math.min(30, (y - startY) * 0.53);
      link.path.setAttribute("d", `M${startX.toFixed(1)} ${startY.toFixed(1)} Q${controlX.toFixed(1)} ${controlY.toFixed(1)} ${x} ${y}`);
      link.dot.setAttribute("cx", String(x));
      link.dot.setAttribute("cy", String(y));
    }
  };

  const destroy = () => {
    resize.disconnect();
    for (const link of links) link.group.setAttribute("visibility", "hidden");
    for (const key of ["allocation-emphasis", "assets-emphasis", "microcredit-emphasis", "impact-emphasis", "impact-offset"]) {
      stage.style.removeProperty(`--${key}`);
    }
  };

  return { draw, destroy };
}
