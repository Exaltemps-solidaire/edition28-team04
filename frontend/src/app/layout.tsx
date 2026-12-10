import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phénix · Envol",
  description: "Structurer la recherche de financements de l'association Phénix.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
