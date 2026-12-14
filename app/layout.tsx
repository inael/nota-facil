import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "NotaFacil - Calculadoras Academicas Online Gratis", template: "%s | NotaFacil" },
  description: "Calculadoras academicas gratuitas: media ponderada, nota ENEM, CR/CRA, conversor de notas, simulador de aprovacao. 100% online, sem cadastro.",
  keywords: ["calculadora academica", "media ponderada", "nota enem", "coeficiente rendimento", "conversor notas", "simulador aprovacao", "calculadora notas", "media escolar"],
  authors: [{ name: "NotaFacil" }],
  openGraph: {
    title: "NotaFacil - Calculadoras Academicas Online Gratis",
    description: "Calculadoras academicas gratuitas: media ponderada, nota ENEM, CR/CRA, conversor de notas. Sem cadastro.",
    url: "https://nota.itbooster.com.br",
    siteName: "NotaFacil",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "NotaFacil - Calculadoras Academicas Online", description: "Calcule medias, simule notas do ENEM e muito mais. Gratis." },
  robots: { index: true, follow: true },
  metadataBase: new URL("https://nota.itbooster.com.br"),
  alternates: { canonical: "/" },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="alternate" hrefLang="pt-BR" href="https://nota.itbooster.com.br" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization",
          name: "NotaFacil", url: "https://nota.itbooster.com.br",
          description: "Calculadoras academicas online gratuitas para estudantes brasileiros.",
        }) }} />
      </head>
      <body className={`${inter.className} bg-white text-gray-900 min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
