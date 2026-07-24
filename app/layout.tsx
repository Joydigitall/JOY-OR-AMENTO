import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "700", "800"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://joydigital.com.br"),
  title: { default: "JOYDIGITAL — Marketing que posiciona", template: "%s | JOYDIGITAL" },
  description: "A agência de marketing digital que transforma presença em posicionamento.",
  openGraph: { title: "JOYDIGITAL — Marketing que posiciona", description: "Estratégia, criação e resultado para marcas em movimento.", type: "website", locale: "pt_BR" },
  twitter: { card: "summary_large_image", title: "JOYDIGITAL — Marketing que posiciona" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className={`${cormorant.variable} ${manrope.variable}`}><body>{children}<div className="grain" /></body></html>;
}
