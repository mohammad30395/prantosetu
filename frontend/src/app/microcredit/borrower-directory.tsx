"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import type { DemoBorrower } from "@/data/demo-microcredit";

type BorrowerSummary = Pick<DemoBorrower, "id" | "name" | "village"> & { status: DemoBorrower["loans"][number]["status"] };

export function BorrowerDirectory({ borrowers }: { borrowers: readonly BorrowerSummary[] }) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const matches = borrowers.filter(({ id, name, village }) =>
    `${id} ${name} Village ${village}`.toLowerCase().includes(search),
  );

  return (
    <>
      <div className="microcredit-search-field">
        <label htmlFor="borrower-search">Search by borrower ID, name, or village</label>
        <input
          id="borrower-search"
          type="search"
          placeholder="e.g. MC-001"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <p className="type-body-sm text-tone-secondary" role="status">
        {matches.length === 0 ? "No borrowers match your search." : `Showing ${matches.length} of ${borrowers.length} borrowers.`}
      </p>
      <ul className="microcredit-borrowers" role="list">
        {matches.map(({ id, name, village, status }) => (
          <li key={id}>
            <Card as="article" className="operations-card">
              <div>
                <h3 className="type-h3">{name}</h3>
                <p className="type-body-sm text-tone-secondary">{id} · Village {village}</p>
              </div>
              <div><StatusBadge status={status} /></div>
              <div>
                <Button as="a" href={`/microcredit/${id}/`} variant="outline" size="sm" aria-label={`View profile for ${name}, ${id}`}>
                  View profile
                </Button>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </>
  );
}
