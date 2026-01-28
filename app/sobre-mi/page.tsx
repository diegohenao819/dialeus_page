import Divider from "@/components/layout/divider";
import { Button } from "@/components/ui/button";
import {
  SiFacebook,
  SiSpotify,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sobre Mí",
  description:
    "Conoce a Dialeus, su historia, inspiración y proceso creativo. Un artista musical apasionado por contar historias a través de la música que conecta con el corazón.",
  openGraph: {
    title: "Sobre Dialeus | Conoce al Artista",
    description:
      "Descubre la historia detrás de la música de Dialeus. Su inspiración, valores y proceso creativo.",
    url: "/sobre-mi",
  },
  alternates: {
    canonical: "/sobre-mi",
  },
};

const SobreMi = () => {
  return (
    <main className="w-full min-h-screen bg-background py-20 px-4">
      <div className="w-full max-w-5xl mx-auto">
        {/* Encabezado */}
        <div className="mb-16 animate-in fade-in zoom-in duration-700">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6">
            Sobre Dialeus
          </h1>
          <p className="text-xl text-gray-400">
            Conoce la historia detrás de la música
          </p>
        </div>

        <Divider />

        {/* Sección Principal */}
        <section className="my-20">
          <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 md:p-12 hover:border-blue-500 transition-all">
            <h2 className="text-3xl md:text-4xl font-black text-blue-400 uppercase tracking-tighter mb-6">
              ¿Quién soy?
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Soy Dialeus, un artista musical apasionado por contar historias a
              través de la música. Nací con la necesidad de expresar mis
              emociones más profundas mediante canciones que resuenan en el
              corazón de quienes las escuchan.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Mi música es un viaje emocional que combina géneros contemporáneos
              con letras poéticas y profundas. Cada canción es una invitación
              para conectar con tus propios sentimientos y vivir una aventura
              junto a mí.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Creo que la música tiene el poder de transformar vidas, sanar
              corazones y crear conexiones inesperadas entre almas que se
              sienten solas en el universo.
            </p>
          </div>
        </section>

        <Divider />

        {/* Sección: Inspiración y Proceso Creativo */}
        <section className="my-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all">
              <h3 className="text-2xl font-black text-blue-400 uppercase tracking-tighter mb-4">
                Inspiración
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Mi inspiración proviene del amor, la pasión, el dolor y la
                esperanza. Encuentro melodías en los momentos cotidianos y
                letras en las historias que la gente me comparte. La vida misma
                es mi musa.
              </p>
            </div>

            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all">
              <h3 className="text-2xl font-black text-blue-400 uppercase tracking-tighter mb-4">
                Proceso Creativo
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Comienzo con una emoción, una imagen o una frase que me
                persigue. Luego dejo que la música fluya naturalmente, sin
                forzar nada. El resultado es siempre auténtico y genuino,
                reflejo de mi estado emocional en ese momento.
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* Sección: Valores */}
        <section className="my-20">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-10">
            Mis Valores
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all text-center">
              <h4 className="text-blue-400 font-black text-xl mb-3">
                Autenticidad
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Siempre soy fiel a mí mismo y a mis emociones. No hago música
                para agradar, la hago porque tengo que hacerla.
              </p>
            </div>

            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all text-center">
              <h4 className="text-blue-400 font-black text-xl mb-3">
                Conexión
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Busco conectar genuinamente con mis oyentes, crear un espacio
                donde todos nos sintamos comprendidos y menos solos.
              </p>
            </div>

            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all text-center">
              <h4 className="text-blue-400 font-black text-xl mb-3">
                Evolución
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Estoy en constante crecimiento artístico. Cada canción me enseña
                algo nuevo y me acerca a mi propósito.
              </p>
            </div>
          </div>
        </section>

        <Divider />

        {/* Sección: Redes Sociales y Música */}
        <section className="my-20">
          <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-10">
            Sígueme
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Button
              asChild
              variant="secondary"
              className="border-green-600/50 border bg-green-950/30 text-white hover:bg-green-900/50 h-auto py-6"
            >
              <Link
                href="https://open.spotify.com/artist/3PW0QhzQ0KYsWvUsKertAf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2"
              >
                <SiSpotify size={32} className="text-green-500" />
                <span>Spotify</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
              className="border-red-600/50 border bg-red-950/30 text-white hover:bg-red-900/50 h-auto py-6"
            >
              <Link
                href="https://www.youtube.com/channel/UCVGT0UzwygxBOqQuDXX-HXA"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2"
              >
                <SiYoutube size={32} className="text-red-500" />
                <span>YouTube</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="secondary"
              className="border-blue-600/50 border bg-blue-950/30 text-white hover:bg-blue-900/50 h-auto py-6"
            >
              <Link
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2"
              >
                <SiFacebook size={32} className="text-blue-500" />
                <span>Facebook</span>
              </Link>
            </Button>
          </div>
        </section>

        <Divider />

        {/* CTA */}
        <section className="my-20 text-center">
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-6">
            ¿Tienes una pregunta?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Me encantaría escucharte. Ponte en contacto conmigo.
          </p>
          <Button asChild size="lg" className="hover:bg-blue-500">
            <Link href="/contacto">Enviar Mensaje</Link>
          </Button>
        </section>
      </div>
    </main>
  );
};

export default SobreMi;
