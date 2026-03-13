import type { Metadata } from "next";
import { Outfit, Shrikhand } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const shrikhand = Shrikhand({
  variable: "--font-shrikhand",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Bendito Pollo | El Sabor que Bendice tu Hambre",
  description: "Pollo asado, frito, alitas y más. Sabor casero con entrega rápida. ¡Pide ahora!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${shrikhand.variable}`}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
