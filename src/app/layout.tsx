import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Scripts from "@/components/Scripts";
import ScrollAnimations from "@/components/ScrollAnimations";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const BASE_DOMAIN = "https://www.estudiojuridicotoscanocostamagna.com.ar/";
const SITE_URL = new URL(BASE_DOMAIN);
const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString();

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: "Toscano Costamagna & Asociados - Estudio Jurídico",
  description:
    "Estudio Jurídico especializado en Derecho Laboral, Civil y Penal. 20 años de experiencia en causas de ART, derecho laboral, civil y comercial.",
};

const legalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  "@id": `${BASE_DOMAIN}#legalservice`,
  name: "Toscano Costamagna & Asociados",
  description:
    "Estudio Jurídico especializado en Derecho Laboral, Civil y Penal. 20 años de experiencia en causas de ART, derecho laboral, civil y comercial.",
  url: BASE_DOMAIN,
  image: absoluteUrl("/img/hero.jpg"),
  logo: absoluteUrl("/img/favicon.png"),
  telephone: ["011 5379-9311", "011 7537-6298"],
  email: "carlatoscano123@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "San Martín 431",
    addressLocality: "Quilmes",
    postalCode: "B1878",
    addressRegion: "Provincia de Buenos Aires",
    addressCountry: "AR",
  },
  areaServed: "Quilmes, Provincia de Buenos Aires",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Áreas de práctica",
    itemListElement: [
      "Accidentes de Trabajo (ART)",
      "Despidos y Reclamos Laborales",
      "Sucesiones",
      "Daños y Perjuicios",
      "Derecho Civil y Comercial",
      "Divorcios y Familia",
      "Derecho Penal",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name,
      },
    })),
  },
  sameAs: ["https://www.instagram.com/p/CE1lWrcpTHu/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="canonical" href={BASE_DOMAIN} />
        <link rel="icon" href="/img/favicon.png" />
        <link rel="apple-touch-icon" href="/img/favicon.png" />
        <meta
          property="og:title"
          content="Toscano Costamagna & Asociados - Estudio Jurídico"
        />
        <meta
          property="og:description"
          content="Defensa legal clara, cercana y efectiva. Atención en accidentes de trabajo, reclamos laborales, sucesiones, daños, familia y derecho penal."
        />
        <meta property="og:url" content={BASE_DOMAIN} />
        <meta property="og:site_name" content="Toscano Costamagna & Asociados" />
        <meta property="og:locale" content="es_AR" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={absoluteUrl("/img/hero.jpg")} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="800" />
        <meta
          property="og:image:alt"
          content="Toscano Costamagna & Asociados - Estudio Jurídico"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(legalServiceSchema).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="antialiased overflow-x-hidden">
        <Navbar />
        {children}
        <Scripts />
        <ScrollAnimations />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
