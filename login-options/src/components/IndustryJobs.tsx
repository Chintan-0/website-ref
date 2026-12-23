"use client";

import { type Industry, useStore } from "@/lib/store";

export function IndustryJobs({ industry }: { industry: Industry }) {
  const data = useStore();
  const list = data?.jobs.filter((j) => j.open && j.industry === industry).slice(0, 4) ?? [];
  return (
    <div className="jobs">
      {list.map((j) => (
        <article key={j.id} className="job">
          <h3>{j.title}</h3>
          <div className="meta">
            <span>📍 {j.location}</span>
            <span>{j.type}</span>
            <span>{j.exp}</span>
          </div>
          <p>{j.desc}</p>
        </article>
      ))}
      {data && !list.length && <p className="muted">No sample roles are open in this industry right now.</p>}
    </div>
  );
}
