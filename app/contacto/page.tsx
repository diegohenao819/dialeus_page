import { Metadata } from "next";
import ContactoContent from "./ContactoContent";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta con Dialeus. Envía un mensaje, pregunta sobre colaboraciones, contrataciones o simplemente saluda. Estoy aquí para escucharte.",
  openGraph: {
    title: "Contacta con Dialeus | Artista Musical",
    description:
      "¿Quieres contactar con Dialeus? Envía un mensaje para colaboraciones, contrataciones o simplemente para conectar.",
    url: "/contacto",
  },
  alternates: {
    canonical: "/contacto",
  },
};

export default function Contacto() {
  return <ContactoContent />;
}
