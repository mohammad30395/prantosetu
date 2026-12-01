"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import type { mountRuralWaterScene } from "@/components/three/rural-water-renderer";

const poster = "/illustrations/rural-water-poster.webp";
type SceneState = "poster" | "live" | "fallback";
type RendererHandle = ReturnType<typeof mountRuralWaterScene>;

export function HeroScene() {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<RendererHandle | null>(null);
  const [state, setState] = useState<SceneState>("poster");
  const [paused, setPaused] = useState(false);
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

  return (
    <>
      <div className="hero-scene" ref={surfaceRef} data-scene-state={state}>
        <Image
          src={useSvg ? "/illustrations/rural-water-ecosystem.svg" : poster}
          alt="Illustration of a rural Bangladeshi village with tin-roof homes, fields, and shared hand-operated tube wells."
          width={1000}
          height={620}
          loading="eager"
          fetchPriority="high"
          unoptimized
          onError={() => setUseSvg(true)}
        />
      </div>

      <div className="hero-guide" id="prototype-guide" tabIndex={-1}>
        <div>
          <p className="hero-guide-label">Fictional demo data <span aria-hidden="true">·</span> {useSvg ? "AI-generated SVG illustration" : "AI-assisted 3D illustration"}</p>
          <p>Compare the inventory, an example asset passport, and a preset intervention plan.</p>
          <ul className="hero-marker-legend" aria-label="Illustrative water-point markers">
            <li><StatusBadge status="functional" /></li>
            <li><StatusBadge status="inspection-required" /></li>
            <li><StatusBadge status="broken" /></li>
          </ul>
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
    </>
  );
}
