import { Suspense } from "react";
import WeatherCard from "@/components/WeatherCard";
import MetroStatus from "@/components/MetroStatus";
import TourismChart from "@/components/TourismChart";
import NeighbourhoodTable from "@/components/NeighbourhoodTable";
import FactsGrid from "@/components/FactsGrid";
import AirQuality from "@/components/AirQuality";
import { fetchLisbonWeather } from "@/lib/data";

async function Weather() {
  let weather = null;
  try {
    weather = await fetchLisbonWeather();
  } catch {
    // fallback rendered inside WeatherCard
  }
  return <WeatherCard weather={weather} />;
}

export default function Home() {
  return (
    <div className="min-h-screen fade-in">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b" style={{ background: "rgba(8,12,20,0.85)", backdropFilter: "blur(16px)", borderColor: "var(--border)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold gradient-text">Lisboa Dashboard</h1>
            <p className="text-xs" style={{ color: "var(--muted)" }}>City data at a glance</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs" style={{ color: "var(--muted)" }}>
              Updated {new Date().toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit" })}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Row 1: Weather + Air Quality + Metro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <Suspense fallback={<div className="card p-6 animate-pulse h-40" />}>
            <Weather />
          </Suspense>
          <AirQuality />
          <MetroStatus />
        </div>

        {/* Row 2: Facts */}
        <div className="mb-6">
          <FactsGrid />
        </div>

        {/* Row 3: Tourism chart */}
        <div className="mb-6">
          <TourismChart />
        </div>

        {/* Row 4: Neighbourhood table */}
        <NeighbourhoodTable />

        {/* Footer */}
        <footer className="mt-10 pt-6 border-t text-center text-xs" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          <p>
            Data sources: Open-Meteo (weather), INE Portugal (statistics), Metropolitano de Lisboa (metro) ·{" "}
            <a href="https://github.com/SoldergG/lisbon-dashboard" className="hover:text-white transition-colors">
              View source
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
