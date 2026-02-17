import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartera 2026 · Dashboard",
  description: "Dashboard de seguimiento y análisis de cartera de inversión",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="dark">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
