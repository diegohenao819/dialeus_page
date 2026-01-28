import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-roboto",
});

// URL base del sitio (cambiar en producción)
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://dialeus-fan-page.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dialeus | Artista Musical Oficial",
    template: "%s | Dialeus",
  },
  description:
    "Página oficial de Dialeus, artista musical. Descubre su música, canciones como Escápate Conmigo, Devórame Despacio y más. Conecta con su mundo de emociones y melodías.",
  keywords: [
    "Dialeus",
    "artista musical",
    "cantante",
    "música latina",
    "Escápate Conmigo",
    "Devórame Despacio",
    "Tus Ojos Traen Certeza",
    "Arde en Calma",
    "No Escondas Tu Infierno",
    "Te pido Perdón",
    "Ya te olvidé",
    "Universos Paralelos",
    "música romántica",
    "canciones de amor",
    "música en español",
    "Dialeus fan page",
    "cantautor colombiano",
    "música Pereira",
    "pop alternativo",
    "letras de canciones",
    "álbumes de Dialeus",
    "conciertos de Dialeus",
    "nueva música Dialeus",
    "videos musicales Dialeus",
    "Dialeus Spotify",
    "Dialeus YouTube",
    "Dialeus Instagram",
    "Dialeus Facebook",
    "Pereira",
    "Colombia",
    "Artista independiente colombiano",
  ],
  authors: [{ name: "Dialeus" }],
  creator: "Dialeus",
  publisher: "Dialeus",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_LA",
    url: siteUrl,
    siteName: "Dialeus - Artista Musical",
    title: "Dialeus | Artista Musical Oficial",
    description:
      "Descubre la música de Dialeus. Canciones que conectan con tu alma, letras que cuentan historias de amor, pasión y esperanza.",
    images: [
      {
        url: "/dialeus.png",
        width: 1200,
        height: 630,
        alt: "Dialeus - Artista Musical",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dialeus | Artista Musical Oficial",
    description:
      "Descubre la música de Dialeus. Canciones que conectan con tu alma.",
    images: ["/dialeus.png"],
    creator: "@dialeus",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "music",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    name: "Dialeus",
    description:
      "Artista musical apasionado por contar historias a través de la música.",
    url: siteUrl,
    image: `${siteUrl}/dialeus.png`,
    genre: ["Música Latina", "Pop", "Romántico"],
    sameAs: [
      "https://open.spotify.com/artist/3PW0QhzQ0KYsWvUsKertAf",
      "https://music.youtube.com/channel/UCVGT0UzwygxBOqQuDXX-HXA",
      "https://www.youtube.com/@dialeus",
      "https://open.spotify.com/artist/dialeus",
      "https://www.facebook.com/dialeus",
    ],
    track: [
      {
        "@type": "MusicRecording",
        name: "Escápate Conmigo",
        description:
          "Una invitación a vivir una aventura juntos, dejando todo atrás.",
      },
      {
        "@type": "MusicRecording",
        name: "Devórame Despacio",
        description: "Una canción sobre el deseo y la pasión.",
      },
      {
        "@type": "MusicRecording",
        name: "Tus Ojos Traen Certeza",
        description: "Cuando estoy perdido, sus ojos me rescatan.",
      },
      {
        "@type": "MusicRecording",
        name: "Arde en Calma",
        description: "Una oda a esa mujer guerrera, soñadora e indomable.",
      },
      {
        "@type": "MusicRecording",
        name: "Universos Paralelos",
        description:
          "Una canción que explora la conexión entre dos almas destinadas a encontrarse.",
      },
    ],
  };

  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/dialeus.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${roboto.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
