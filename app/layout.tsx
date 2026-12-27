import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { profile, site } from "./content";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const title = `${profile.name} | ${profile.headline}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  openGraph: { title, description: site.description, type: "website", locale: "en_US" },
  robots: { index: site.indexable, follow: site.indexable },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
