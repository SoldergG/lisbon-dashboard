import { LISBON_FACTS } from "@/lib/data";

export default function FactsGrid() {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white mb-3">Lisboa at a Glance</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {LISBON_FACTS.map((fact) => (
          <div key={fact.label} className="card p-4 text-center">
            <div className="text-2xl mb-2">{fact.icon}</div>
            <p className="text-lg font-bold text-white mb-0.5">{fact.value}</p>
            <p className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{fact.label}</p>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{fact.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
