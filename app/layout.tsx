import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bucovina Experiences | Experiențe autentice locale",
  description: "Rezervă cazări, mese tradiționale și activități cu localnici în Bucovina. Cerere internațională în creștere, ofertă profesională încă mică.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body className="bg-stone-50 text-stone-900">{children}</body>
    </html>
  );
}