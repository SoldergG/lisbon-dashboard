"use client";

import { useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TOURISM_MONTHLY } from "@/lib/data";

export default function TourismChart() {
  const [view, setView] = useState<"visitors" | "hotels">("visitors");

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-sm font-semibold text-white">Tourism 2024</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Monthly visitors & hotel occupancy</p>
        </div>
        <div className="flex gap-2">
          {(["visitors", "hotels"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{
                background: view === v ? "var(--accent)" : "var(--surface2)",
                color: view === v ? "white" : "var(--muted)",
                border: "none",
                cursor: "pointer",
              }}
            >
              {v === "visitors" ? "Visitors" : "Occupancy"}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <ComposedChart data={TOURISM_MONTHLY} barSize={24}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="month" tick={{ fill: "#4a5568", fontSize: 11 }} axisLine={false} tickLine={false} />
          {view === "visitors" ? (
            <>
              <YAxis tick={{ fill: "#4a5568", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}K`} />
              <Tooltip
                contentStyle={{ background: "#0e1420", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#e8edf5" }}
                formatter={(v) => [`${v}K visitors`, "Tourists"]}
              />
              <Bar dataKey="visitors" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Line type="monotone" dataKey="visitors" stroke="#06b6d4" strokeWidth={2} dot={false} />
            </>
          ) : (
            <>
              <YAxis tick={{ fill: "#4a5568", fontSize: 11 }} axisLine={false} tickLine={false} domain={[50, 100]} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{ background: "#0e1420", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "10px", color: "#e8edf5" }}
                formatter={(v) => [`${v}%`, "Hotel Occupancy"]}
              />
              <Bar dataKey="hotels" fill="#10b981" radius={[6, 6, 0, 0]} />
              <Line type="monotone" dataKey="hotels" stroke="#4ade80" strokeWidth={2} dot={false} />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>Source: Turismo de Portugal / INE estimates</p>
    </div>
  );
}
