import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar";

/* ===============================
   Load Fonts
================================ */

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
});

/* ===============================
   Metadata
================================ */

export const metadata: Metadata = {
  title: "🌿 CalmPath Therapy",
  description: "Compassionate therapy for anxiety, stress, and emotional healing.",
};

/* ===============================
   Root Layout
================================ */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable}`}
    >
      <body className="antialiased bg-background min-h-screen text-body">
        <Navbar />
        {children}
      </body>
    </html>
  );
}