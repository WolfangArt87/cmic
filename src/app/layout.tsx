import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Observatorio de Obras Públicas | CMIC Puebla",
  description: "Sistema de monitoreo y transparencia de obras públicas en el Estado de Puebla - Cámara Mexicana de la Industria de la Construcción Delegación Puebla",
  keywords: ["CMIC", "Puebla", "obras públicas", "transparencia", "construcción", "infraestructura"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
