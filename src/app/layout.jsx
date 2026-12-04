import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import BotaoWhatsApp from "@/components/BotaoWhatsApp";
import { SacolinhaProvider } from "@/components/Sacolinha";
import { loja } from "@/lib/loja";

const titulo = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--fonte-titulo",
  display: "swap",
});
const texto = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--fonte-texto", display: "swap" });

const descricao = `${loja.slogan}. Colares artesanais com pedras naturais, simbolismo e numerologia, feitos à mão em ${loja.cidade}.`;

export const metadata = {
  metadataBase: new URL(loja.siteUrl),
  title: { default: `${loja.marca} · ${loja.slogan}`, template: `%s · ${loja.marca}` },
  description: descricao,
  openGraph: {
    title: `${loja.marca} · ${loja.slogan}`,
    description: descricao,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#f8f4ec" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${titulo.variable} ${texto.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <SacolinhaProvider>
          <Cabecalho />
          <main>{children}</main>
          <Rodape />
          <BotaoWhatsApp />
        </SacolinhaProvider>
      </body>
    </html>
  );
}
