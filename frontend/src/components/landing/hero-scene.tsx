"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HeroImpactCycle, HeroModuleCards } from "@/components/landing/hero-overlays";
import type { mountRuralWaterScene } from "@/components/three/rural-water-renderer";
import { storyStages, storySummary } from "@/components/three/story-config";

const poster = "/illustrations/community-ecosystem-poster.webp";
type SceneState = "poster" | "live" | "fallback";
type RendererHandle = ReturnType<typeof mountRuralWaterScene>;

export function HeroScene() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<RendererHandle | null>(null);
  const [state, setState] = useState<SceneState>("poster");
  const [paused, setPaused] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [useSvg, setUseSvg] = useState(false);

  useEffect(() => {
    const surface = surfaceRef.current;
    if (!surface) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;
    let pendingContext: WebGL2RenderingContext | null = null;

    function publish(next: SceneState) {
      if (!surface) return;
      surface.dataset.sceneState = next;
      setState(next);
    }

    function dispose() {
      generation++;
      handleRef.current?.destroy();
      handleRef.current = null;
      pendingContext?.getExtension("WEBGL_lose_context")?.loseContext();
      pendingContext = null;
    }

    function update() {
      if (!surface) return;
      dispose();
      setPaused(false);
      setStageIndex(0);
      if (motion.matches) {
        publish("poster");
        return;
      }

      const canvas = document.createElement("canvas");
      let context: WebGL2RenderingContext | null = null;
      try {
        context = canvas.getContext("webgl2", {
          alpha: false, antialias: true, powerPreference: "high-performance",
        });
      } catch {
        publish("fallback");
        return;
      }
      if (!context) {
        publish("fallback");
        return;
      }
      const attempt = generation;
      pendingContext = context;
      void import("@/components/three/rural-water-renderer").then(({ mountRuralWaterScene }) => {
        if (attempt !== generation) return;
        handleRef.current = mountRuralWaterScene(surface, canvas, context, next => {
          if (attempt === generation) publish(next);
        }, stage => {
          if (attempt === generation) setStageIndex(stage);
        });
        pendingContext = null;
      }).catch(() => {
        if (attempt === generation) {
          dispose();
          publish("fallback");
        }
      });
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      dispose();
    };
  }, []);

  const showingSvg = useSvg && state !== "live";
  const chapter = state === "live" ? storyStages[stageIndex] : undefined;

  return (
    <div className="hero-composition" data-story-stage={chapter ? stageIndex + 1 : undefined}>
      <div className="hero-art">
        <div className="hero-scene" ref={surfaceRef} data-scene-state={state}>
          <Image
            src={useSvg ? "/illustrations/rural-water-ecosystem.svg" : poster}
            alt={showingSvg
              ? "Water-programme illustration of a rural Bangladeshi village and shared hand-operated tube wells."
              : "Fictional rural Bangladeshi village with a hand-operated tube well, a solar-roof house, a tailoring workshop, and a village shop linked by footpaths."}
            width={1200}
            height={960}
            loading="eager"
            fetchPriority="high"
            unoptimized
            onError={() => setUseSvg(true)}
          />
        </div>
        <HeroModuleCards />
        <HeroImpactCycle />
      </div>

      <div className="hero-story-panel" id="prototype-guide" tabIndex={-1}>
        <div className="hero-story-caption">
          <div className="hero-story-copy" aria-hidden={chapter ? true : undefined}>
            <p className="hero-story-title">Community development story</p>
            <p>{storySummary}</p>
          </div>
          {chapter && <div className="hero-story-copy">
            <div className="hero-story-heading">
              <p className="hero-story-step">
                <span className="sr-only">Stage </span>{String(stageIndex + 1).padStart(2, "0")}
                <span aria-hidden="true"> / </span><span className="sr-only"> of </span>05
              </p>
              <p className="hero-story-title">{chapter.title}</p>
            </div>
            <p>{chapter.description}</p>
          </div>}
        </div>
        <div className="hero-guide">
          <p className="hero-guide-label">{showingSvg ? "Fictional water programme · AI-generated SVG illustration" : "Fictional village · AI-assisted 3D illustration"}</p>
          <p>Illustrative programme workflow and intended community outcomes.</p>
        </div>
        <button
          className="hero-scene-toggle"
          type="button"
          disabled={state !== "live"}
          onClick={() => {
            handleRef.current?.setPaused(!paused);
            setPaused(!paused);
          }}
        >
          {paused ? "Resume animation" : "Pause animation"}
        </button>
      </div>
    </div>
  );
}
