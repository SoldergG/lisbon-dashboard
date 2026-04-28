// ─── Lisbon Static & Curated Data ─────────────────────────────────────────────
// Live weather is fetched from Open-Meteo (free, no API key needed)

export interface WeatherData {
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  description: string;
  icon: string;
  uvIndex: number;
}

export interface MetroLine {
  line: string;
  color: string;
  status: "normal" | "delayed" | "disrupted";
  message: string;
}

export interface TourismStat {
  month: string;
  visitors: number; // thousands
  hotels: number;   // occupancy %
}

export interface NeighbourhoodStat {
  name: string;
  area: string;
  population: number;
  avgRent: number; // €/month for T1
  walkScore: number; // 0–100
  color: string;
}

// Lisbon Metro lines
export const METRO_LINES: MetroLine[] = [
  { line: "Azul (Blue)", color: "#1e88e5", status: "normal", message: "Running normally" },
  { line: "Amarela (Yellow)", color: "#fdd835", status: "normal", message: "Running normally" },
  { line: "Verde (Green)", color: "#43a047", status: "delayed", message: "Delays of ~8 min between Rato and Cais do Sodré" },
  { line: "Vermelha (Red)", color: "#e53935", status: "normal", message: "Running normally" },
];

// Lisbon neighbourhood data
export const NEIGHBOURHOODS: NeighbourhoodStat[] = [
  { name: "Chiado", area: "Centro", population: 8200, avgRent: 1850, walkScore: 96, color: "#3b82f6" },
  { name: "Baixa", area: "Centro", population: 5800, avgRent: 1650, walkScore: 98, color: "#06b6d4" },
  { name: "Bairro Alto", area: "Centro", population: 9100, avgRent: 1750, walkScore: 92, color: "#8b5cf6" },
  { name: "Intendente", area: "Norte", population: 12400, avgRent: 1200, walkScore: 88, color: "#10b981" },
  { name: "Mouraria", area: "Centro", population: 7600, avgRent: 1400, walkScore: 90, color: "#f59e0b" },
  { name: "Príncipe Real", area: "Centro", population: 6900, avgRent: 2100, walkScore: 94, color: "#ec4899" },
  { name: "Belém", area: "Oeste", population: 14200, avgRent: 1300, walkScore: 75, color: "#f97316" },
  { name: "Alcântara", area: "Oeste", population: 11800, avgRent: 1500, walkScore: 82, color: "#22d3ee" },
];

// Tourism data (2023–2024 INE estimates)
export const TOURISM_MONTHLY: TourismStat[] = [
  { month: "Jan", visitors: 580, hotels: 62 },
  { month: "Feb", visitors: 640, hotels: 67 },
  { month: "Mar", visitors: 820, hotels: 74 },
  { month: "Apr", visitors: 1100, hotels: 88 },
  { month: "May", visitors: 1250, hotels: 90 },
  { month: "Jun", visitors: 1380, hotels: 93 },
  { month: "Jul", visitors: 1520, hotels: 97 },
  { month: "Aug", visitors: 1480, hotels: 95 },
  { month: "Sep", visitors: 1300, hotels: 91 },
  { month: "Oct", visitors: 1050, hotels: 82 },
  { month: "Nov", visitors: 710, hotels: 70 },
  { month: "Dec", visitors: 820, hotels: 78 },
];

// Lisbon key facts
export const LISBON_FACTS = [
  { label: "Population", value: "548,703", icon: "👥", desc: "City of Lisbon (2021)" },
  { label: "Metro Area", value: "~3M", icon: "🌆", desc: "Greater Lisbon region" },
  { label: "Elevation", value: "2–226m", icon: "⛰️", desc: "Lowest to highest point" },
  { label: "Founded", value: "~1200 BC", icon: "🏛️", desc: "One of Europe's oldest cities" },
  { label: "Sun Days", value: "290+", icon: "☀️", desc: "Sunny days per year" },
  { label: "Airport", value: "Humberto Delgado", icon: "✈️", desc: "~31M passengers (2023)" },
];

// Air quality index (mock — replace with real API)
export const AIR_QUALITY = {
  aqi: 42,
  level: "Good",
  color: "#22c55e",
  pm25: 8.2,
  pm10: 18.5,
  no2: 24.1,
  o3: 62.0,
};

export async function fetchLisbonWeather(): Promise<WeatherData> {
  // Open-Meteo — free, no API key. Coords: Lisbon 38.7169, -9.1395
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=38.7169&longitude=-9.1395" +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,uv_index,weather_code" +
    "&wind_speed_unit=kmh&timezone=Europe%2FLisbon";

  const res = await fetch(url, { next: { revalidate: 900 } }); // cache 15 min
  if (!res.ok) throw new Error("Weather fetch failed");
  const json = await res.json();
  const c = json.current;

  const code: number = c.weather_code;
  const { icon, desc } = weatherCodeToIcon(code);

  return {
    temperature: Math.round(c.temperature_2m),
    feelsLike: Math.round(c.apparent_temperature),
    humidity: c.relative_humidity_2m,
    windSpeed: Math.round(c.wind_speed_10m),
    description: desc,
    icon,
    uvIndex: c.uv_index ?? 0,
  };
}

function weatherCodeToIcon(code: number): { icon: string; desc: string } {
  if (code === 0) return { icon: "☀️", desc: "Clear sky" };
  if (code <= 2) return { icon: "⛅", desc: "Partly cloudy" };
  if (code === 3) return { icon: "☁️", desc: "Overcast" };
  if (code <= 49) return { icon: "🌫️", desc: "Foggy" };
  if (code <= 59) return { icon: "🌦️", desc: "Drizzle" };
  if (code <= 69) return { icon: "🌧️", desc: "Rain" };
  if (code <= 79) return { icon: "🌨️", desc: "Snow" };
  if (code <= 82) return { icon: "🌧️", desc: "Showers" };
  if (code <= 99) return { icon: "⛈️", desc: "Thunderstorm" };
  return { icon: "🌤️", desc: "Variable" };
}
