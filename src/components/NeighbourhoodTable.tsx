"use client";

import { useState } from "react";
import { NEIGHBOURHOODS, NeighbourhoodStat } from "@/lib/data";

type SortKey = keyof Pick<NeighbourhoodStat, "avgRent" | "walkScore" | "population">;

export default function NeighbourhoodTable() {
  const [sort, setSort] = useState<SortKey>("walkScore");
  const sorted = [...NEIGHBOURHOODS].sort((a, b) => b[sort] - a[sort]);

  const maxRent = Math.max(...NEIGHBOURHOODS.map((n) => n.avgRent));

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
        <div>
          <h2 className="text-sm font-semibold text-white">Neighbourhoods</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Population, rent, and walkability</p>
        </div>
        <div className="flex gap-2">
          {(["walkScore", "avgRent", "population"] as SortKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{
                background: sort === key ? "var(--accent)" : "var(--surface2)",
                color: sort === key ? "white" : "var(--muted)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {key === "walkScore" ? "Walkability" : key === "avgRent" ? "Rent" : "Population"}
            </button>
          ))}
        </div>
      </div>

      {/* Table header */}
      <div
        className="grid grid-cols-12 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
        style={{ color: "var(--muted)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="col-span-3">Neighbourhood</div>
        <div className="col-span-2">Area</div>
        <div className="col-span-2 text-right">Population</div>
        <div className="col-span-3">Avg Rent T1</div>
        <div className="col-span-2 text-right">Walkability</div>
      </div>

      {sorted.map((n, i) => (
        <div
          key={n.name}
          className="grid grid-cols-12 px-5 py-3.5 items-center hover:bg-white/2 transition-colors"
          style={{ borderBottom: i < sorted.length - 1 ? "1px solid var(--border)" : "none" }}
        >
          <div className="col-span-3 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: n.color }} />
            <span className="text-sm font-medium text-white">{n.name}</span>
          </div>
          <div className="col-span-2 text-sm" style={{ color: "var(--muted)" }}>{n.area}</div>
          <div className="col-span-2 text-right text-sm text-white">{n.population.toLocaleString()}</div>
          <div className="col-span-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(n.avgRent / maxRent) * 100}%`,
                    background: `linear-gradient(90deg, var(--accent), ${n.color})`,
                  }}
                />
              </div>
              <span className="text-sm text-white w-14 text-right">€{n.avgRent}</span>
            </div>
          </div>
          <div className="col-span-2 flex items-center justify-end gap-1.5">
            <span className="text-sm font-semibold text-white">{n.walkScore}</span>
            <span
              className="text-xs px-1.5 py-0.5 rounded font-semibold"
              style={{
                background: n.walkScore >= 90 ? "rgba(34,197,94,0.15)" : n.walkScore >= 75 ? "rgba(245,158,11,0.15)" : "rgba(239,68,68,0.15)",
                color: n.walkScore >= 90 ? "#22c55e" : n.walkScore >= 75 ? "#f59e0b" : "#ef4444",
              }}
            >
              {n.walkScore >= 90 ? "Walker's Paradise" : n.walkScore >= 75 ? "Very Walkable" : "Walkable"}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
