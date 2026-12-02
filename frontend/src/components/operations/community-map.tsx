"use client";

import { useState } from "react";
import { demoVillages, type DemoVillageName } from "@/data/demo-scenario";

const mapVillages = {
  A: { left: "19%", top: "28%", focus: "Inventory review", note: "One of the ten water points is listed as broken in this fictional inventory.", kind: "inventory" },
  B: { left: "52%", top: "22%", focus: "Potential service gap", note: "Two functional points are listed for 200 households. Field teams would assess capacity and access.", kind: "access" },
  C: { left: "37%", top: "62%", focus: "Inspection and repair assessment", note: "Eight water points are listed as broken. A field inspection would assess their condition and repairability.", kind: "inspection" },
  D: { left: "77%", top: "53%", focus: "Potential service gap", note: "Three functional points are listed for 250 households. Field teams would assess capacity and access.", kind: "access" },
  E: { left: "69%", top: "83%", focus: "Inventory review", note: "All eight points are marked functional in this fictional inventory. Water quality and access still require field verification.", kind: "inventory" },
} satisfies Record<DemoVillageName, { left: string; top: string; focus: string; note: string; kind: string }>;

export function CommunityMap() {
  const [selected, setSelected] = useState<(typeof demoVillages)[number]>(demoVillages[1]);
  const detail = mapVillages[selected.name];

  return (
    <div className="community-map-grid">
      <figure className="community-map-figure">
        <div className="community-schematic" role="group" aria-label="Select a fictional village">
          <svg viewBox="0 0 600 390" aria-hidden="true" focusable="false">
            <defs>
              <pattern id="schematic-fields" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
                <path d="M2 0v12" stroke="#7bbb9d" strokeWidth="2" opacity=".52" />
              </pattern>
            </defs>
            <rect width="600" height="390" fill="#e5f2e7" />
            <path d="M0 4h172l43 93-26 71L42 189 0 161zM426 0h174v115l-84 21-51-46zM458 233l142-40v197H463l-43-55z" fill="#cde7d1" />
            <path d="m0 35 154-15 39 92-42 50-141 8zM440 12l150-1v99l-76 18-50-49zM477 240l109-28v167h-96l-45-54z" fill="url(#schematic-fields)" />
            <path d="M266-16c-38 70-30 112 40 140 69 28 70 68 36 110s-35 86 12 109c25 12 28 26 38 66" fill="none" stroke="#f9fbf3" strokeWidth="44" />
            <path d="M266-16c-38 70-30 112 40 140 69 28 70 68 36 110s-35 86 12 109c25 12 28 26 38 66" fill="none" stroke="#9ed8d0" strokeWidth="33" />
            <path d="M0 255q67-22 114-146l195-24 152 122-48 116-191-81L114 109m108 133-120 103m359-138 139-44" fill="none" stroke="#f9fbf3" strokeWidth="9" />
            <path d="M0 255q67-22 114-146l195-24 152 122-48 116-191-81L114 109m108 133-120 103m359-138 139-44" fill="none" stroke="#82a99c" strokeWidth="2" strokeDasharray="5 7" />
            <g fill="#76b29a">
              <circle cx="60" cy="212" r="5" /><circle cx="71" cy="223" r="4" /><circle cx="52" cy="229" r="4" />
              <circle cx="156" cy="272" r="5" /><circle cx="142" cy="280" r="4" /><circle cx="158" cy="288" r="4" />
              <circle cx="383" cy="53" r="5" /><circle cx="396" cy="61" r="4" /><circle cx="376" cy="68" r="4" />
              <circle cx="540" cy="161" r="5" /><circle cx="551" cy="169" r="4" /><circle cx="531" cy="174" r="4" />
            </g>
          </svg>
          {demoVillages.map(village => {
            const { left, top, kind } = mapVillages[village.name];
            return (
              <button
                key={village.name}
                className="community-marker"
                data-kind={kind}
                style={{ left, top }}
                type="button"
                aria-label={`Village ${village.name}`}
                aria-pressed={selected.name === village.name}
                onClick={() => setSelected(village)}
              >
                {village.name}
              </button>
            );
          })}
        </div>
        <figcaption className="type-caption text-tone-secondary">AI-generated schematic of fictional villages. Positions are illustrative.</figcaption>
      </figure>
      <div className="community-focus">
        <div className="community-selection" aria-live="polite" aria-atomic="true">
          <h3 className="type-h3">Village {selected.name}</h3>
          <p className="community-focus-label">{detail.focus}</p>
          <p className="type-body-sm text-tone-secondary">
            {selected.households} households · {selected.total} water points
          </p>
          <p className="type-body-sm text-tone-secondary">{selected.functional} functional · {selected.broken} broken</p>
          <p className="type-body-sm text-tone-secondary">{detail.note}</p>
        </div>
        <ul className="community-legend type-body-sm" aria-label="Illustrative assessment priorities" role="list">
          <li><strong>B, D</strong> Potential service-gap assessment</li>
          <li><strong>C</strong> Inspection and repair assessment</li>
        </ul>
      </div>
    </div>
  );
}
