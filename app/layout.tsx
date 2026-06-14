import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
});

export const metadata: Metadata = {
  title: "Panduan Laning MLBB - Kuasai Map Anda",
  description: "Pelajari strategi laning profesional, prioritas rotasi, dan kesalahan umum bagi semua peran di Mobile Legends Bang Bang. Panduan lengkap Gold Lane, Exp Lane, Mid Lane, Jungle, dan Roam.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${rajdhani.variable} scroll-smooth`}>
      <body className="font-body bg-mlbb-navy text-gray-200 antialiased selection:bg-mlbb-gold/30 selection:text-mlbb-gold-light min-h-screen">
        {children}
      </body>
    </html>
  );
}
