import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${profile.name} — Data · ML · Full-Stack`,
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: profile.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrument.variable} ${syne.variable} ${jetbrains.variable}`}>
      <body className="grain antialiased">
        <div className="grid-bg pointer-events-none fixed inset-0 z-0" aria-hidden />
        {children}
      </body>
    </html>
  );
}
