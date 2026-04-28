import { AIR_QUALITY } from "@/lib/data";

export default function AirQuality() {
  const aq = AIR_QUALITY;
  const pct = Math.min((aq.aqi / 300) * 100, 100);

  return (
    <div className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent2)" }}>
        Air Quality · AQI
      </p>
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
          style={{ background: `${aq.color}22`, border: `2px solid ${aq.color}` }}
        >
          {aq.aqi}
        </div>
        <div>
          <p className="text-lg font-bold" style={{ color: aq.color }}>{aq.level}</p>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Air quality is satisfactory</p>
        </div>
      </div>

      {/* AQI bar */}
      <div className="h-1.5 rounded-full mb-4 overflow-hidden" style={{ background: "var(--surface2)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, #22c55e, ${aq.color})`,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs">
        {[
          { label: "PM2.5", value: `${aq.pm25} µg/m³` },
          { label: "PM10", value: `${aq.pm10} µg/m³` },
          { label: "NO₂", value: `${aq.no2} µg/m³` },
          { label: "O₃", value: `${aq.o3} µg/m³` },
        ].map((p) => (
          <div key={p.label} className="flex justify-between px-2 py-1 rounded-lg" style={{ background: "var(--surface2)" }}>
            <span style={{ color: "var(--muted)" }}>{p.label}</span>
            <span className="font-medium text-white">{p.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
