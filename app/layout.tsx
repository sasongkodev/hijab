import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

/**
 * Montserrat – Primary typeface for ModestShop.
 * Weights: 300 (light), 400 (regular), 600 (semibold), 700 (bold), 800 (extrabold).
 * Applied as a CSS variable for Tailwind integration.
 */
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modest Shop – Premium Hijab & Modest Fashion E-Commerce",
  description:
    "Shop premium hijabs, pashmina, abayas, and modest fashion. Save up to 50% on elegant collections. Your one-stop destination for timeless modest style.",
  keywords: [
    "hijab",
    "modest fashion",
    "pashmina",
    "abaya",
    "muslim fashion",
    "e-commerce",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
