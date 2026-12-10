import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";

const baloo2 = Baloo_2({ subsets: ["latin"], weight: ["600", "800"], variable: "--font-titres" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-texte" });

export const metadata: Metadata = {
  title: "Phénix · Envol",
  description: "Structurer la recherche de financements de l'association Phénix.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${baloo2.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
