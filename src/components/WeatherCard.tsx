import { WeatherData } from "@/lib/data";

export default function WeatherCard({ weather }: { weather: WeatherData | null }) {
  if (!weather) {
    return (
      <div className="card p-5">
        <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>Weather · Lisboa</p>
        <p className="text-white/50 text-sm">Weather unavailable</p>
      </div>
    );
  }

  return (
    <div className="card p-5">
      <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--accent)" }}>
        Weather · Lisboa
      </p>
      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">{weather.icon}</span>
        <div>
          <p className="text-4xl font-bold text-white">{weather.temperature}°C</p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>{weather.description}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
        {[
          { label: "Feels like", value: `${weather.feelsLike}°C` },
          { label: "Humidity", value: `${weather.humidity}%` },
          { label: "Wind", value: `${weather.windSpeed} km/h` },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-xs mb-0.5" style={{ color: "var(--muted)" }}>{s.label}</p>
            <p className="text-sm font-semibold text-white">{s.value}</p>
          </div>
        ))}
      </div>
      {weather.uvIndex > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
          <span>UV Index:</span>
          <span
            className="px-2 py-0.5 rounded-full text-white font-semibold"
            style={{
              background: weather.uvIndex >= 8 ? "#ef4444" : weather.uvIndex >= 5 ? "#f59e0b" : "#22c55e",
              fontSize: "11px",
            }}
          >
            {weather.uvIndex} {weather.uvIndex >= 8 ? "Very High" : weather.uvIndex >= 5 ? "High" : weather.uvIndex >= 3 ? "Moderate" : "Low"}
          </span>
        </div>
      )}
    </div>
  );
}
