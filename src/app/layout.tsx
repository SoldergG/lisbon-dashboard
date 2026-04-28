import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lisboa Dashboard — City Data at a Glance",
  description: "Real-time and curated data about Lisbon — weather, transport, tourism, air quality, and more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
