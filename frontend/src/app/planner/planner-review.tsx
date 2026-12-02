"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { demoAllocationOptions } from "@/data/demo-scenario";

const reviewTopics = [
  "Asset condition",
  "Repairability",
  "Water quality",
  "Safety",
  "Community needs",
  "Budget",
];

export function PlannerReview() {
  const [selected, setSelected] = useState<(typeof demoAllocationOptions)[number]>(demoAllocationOptions[1]);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section className="operations-section" aria-labelledby="planner-review-title">
      <h2 id="planner-review-title" className="type-h2">Human review</h2>
      <Card className="operations-card planner-review">
        <div className="planner-review-grid">
          <div className="planner-review-selection">
            <p className="prototype-badge type-eyebrow">DEMO</p>
            <fieldset className="planner-options">
              <legend>Selected demonstration plan</legend>
              {demoAllocationOptions.map(option => (
                <label key={option.id}>
                  <input
                    type="radio"
                    name="demo-plan"
                    value={option.id}
                    checked={selected.id === option.id}
                    onChange={() => setSelected(option)}
                  />
                  <span>Plan {option.id} · {option.label}</span>
                </label>
              ))}
            </fieldset>
            <p className="planner-review-status">Pending field verification</p>
          </div>

          <fieldset className="planner-checklist" aria-describedby="review-guidance">
            <legend>Field review checklist</legend>
            <p id="review-guidance" className="type-body-sm text-tone-secondary">Mark topics discussed in this demo. Field verification remains pending.</p>
            <div className="planner-checkboxes">
              {reviewTopics.map(topic => (
                <label key={topic}>
                  <input type="checkbox" />
                  <span>{topic}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="planner-review-actions">
          <Button
            variant="outline"
            aria-expanded={previewOpen}
            aria-controls="demo-review-preview"
            onClick={() => setPreviewOpen(open => !open)}
          >
            {previewOpen ? "Hide demo review" : "Preview demo review"}
          </Button>
          <div id="demo-review-preview" aria-live="polite">
            {previewOpen && (
              <p className="planner-review-note type-body-sm">
                <strong>Demo review for Plan {selected.id} · {selected.label}.</strong> Status remains pending field verification.
              </p>
            )}
          </div>
        </div>
      </Card>
    </section>
  );
}
