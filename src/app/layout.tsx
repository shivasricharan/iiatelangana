import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "IIA Telangana Chapter — Rooted in Legacy. Designed for Tomorrow.",
  description: "Indian Institute of Architects — Telangana Chapter. Honouring our architectural heritage. Enabling meaningful connections. Creating new possibilities for the profession.",
  openGraph: { title: "IIA Telangana Chapter", description: "Rooted in Legacy. Designed for Tomorrow.", type: "website" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full`}>
      <body className="antialiased min-h-full">{children}</body>
    </html>
  );
}
