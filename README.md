# Lisboa Dashboard — City Data at a Glance

A real-time city data dashboard for **Lisbon, Portugal**, built with **Next.js 15**, **Recharts**, and **Tailwind CSS v4**. Fetches live weather from the Open-Meteo API and visualises curated data about the city — metro status, tourism trends, air quality, neighbourhood stats, and more.

## Features

- **Live Weather** — temperature, humidity, wind, feels-like, UV index (Open-Meteo API, no key needed)
- **Air Quality** — AQI with PM2.5, PM10, NO₂, O₃ breakdown
- **Metro Status** — real-time disruption alerts for all 4 Lisbon metro lines
- **Tourism Charts** — monthly visitors (thousands) and hotel occupancy % for 2024 (Recharts)
- **Neighbourhood Table** — sortable by walkability, rent, and population for 8 Lisbon bairros
- **City Facts** — key statistics (population, sun days, founded, etc.)
- **Server-side data fetching** — weather cached 15 minutes with Next.js `revalidate`
- **No API keys needed** — Open-Meteo is free and open

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | [Next.js 15](https://nextjs.org) App Router (Server + Client Components) |
| Language | TypeScript |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) |
| Charts | [Recharts](https://recharts.org) |
| Weather API | [Open-Meteo](https://open-meteo.com) (free, no key) |
| Fonts | Geist Sans via `next/font` |

## Project Structure

```
lisbon-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout + SEO metadata
│   │   ├── page.tsx                   # Main dashboard (async, fetches weather)
│   │   └── globals.css                # Design tokens + global styles
│   ├── components/
│   │   ├── WeatherCard.tsx            # Live weather card (server component)
│   │   ├── AirQuality.tsx             # AQI display
│   │   ├── MetroStatus.tsx            # Metro line status
│   │   ├── FactsGrid.tsx              # Lisbon city facts grid
│   │   ├── TourismChart.tsx           # Visitors/occupancy chart (Recharts)
│   │   └── NeighbourhoodTable.tsx     # Sortable neighbourhood table
│   └── lib/
│       └── data.ts                    # Data, types, Open-Meteo fetch
└── package.json
```

## Getting Started

```bash
git clone https://github.com/SoldergG/lisbon-dashboard.git
cd lisbon-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — no environment variables required.

## Data Sources

| Widget | Source |
|--------|--------|
| Weather | [Open-Meteo](https://open-meteo.com) — free, no API key |
| Air Quality | Mock data (replace with [OpenAQ](https://openaq.org) or [IQAir](https://www.iqair.com/air-pollution-data-api)) |
| Metro status | Curated (replace with [Metropolitano de Lisboa](https://www.metrolisboa.pt) scraper or RSS) |
| Tourism | INE Portugal / Turismo de Portugal estimates (2023–2024) |
| Neighbourhood stats | Curated from public INE and rental platform data |

## Extending with Live Data

To add real metro alerts, set up a cron-triggered scraper and store results in Supabase. Then fetch from a Route Handler:

```ts
// src/app/api/metro/route.ts
export async function GET() {
  const { data } = await supabase.from("metro_status").select("*");
  return Response.json(data);
}
```

## Deployment

Deploy to Vercel — zero config required. The weather widget will automatically revalidate every 15 minutes in production.

## License

MIT

---

Built by [Lucas Salvador](https://github.com/SoldergG) · Portugal
