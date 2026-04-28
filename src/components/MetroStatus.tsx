import { METRO_LINES } from "@/lib/data";

const STATUS_CONFIG = {
  normal: { label: "Normal", color: "#22c55e", dot: "#22c55e" },
  delayed: { label: "Delayed", color: "#f59e0b", dot: "#f59e0b" },
  disrupted: { label: "Disrupted", color: "#ef4444", dot: "#ef4444" },
};

export default function MetroStatus() {
  const hasIssues = METRO_LINES.some((l) => l.status !== "normal");

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#a855f7" }}>
          Metro Lisboa
        </p>
        <span
          className="text-xs px-2 py-0.5 rounded-full font-semibold"
          style={{
            background: hasIssues ? "rgba(245,158,11,0.15)" : "rgba(34,197,94,0.15)",
            color: hasIssues ? "#f59e0b" : "#22c55e",
          }}
        >
          {hasIssues ? "Partial Disruption" : "All Normal"}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {METRO_LINES.map((line) => {
          const cfg = STATUS_CONFIG[line.status];
          return (
            <div key={line.line} className="flex items-start gap-3">
              <div
                className="w-3 h-3 rounded-full mt-1 flex-shrink-0"
                style={{ background: line.color, boxShadow: `0 0 6px ${line.color}88` }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-white truncate">{line.line}</span>
                  <span className="text-xs flex-shrink-0 font-semibold" style={{ color: cfg.color }}>
                    {cfg.label}
                  </span>
                </div>
                {line.status !== "normal" && (
                  <p className="text-xs mt-0.5 truncate" style={{ color: "var(--muted)" }}>
                    {line.message}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs mt-4 pt-3 border-t" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
        Source: Metropolitano de Lisboa
      </p>
    </div>
  );
}
