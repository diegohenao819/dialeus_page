"use client";

import Divider from "@/components/layout/divider";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const ContactoContent = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "¡Mensaje enviado correctamente! Te responderé pronto.",
        });
        setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
      } else {
        setMessage({
          type: "error",
          text: data.error || "Hubo un error al enviar el mensaje.",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Error de conexión. Intenta de nuevo.",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-background py-20 px-4">
      <div className="w-full max-w-5xl mx-auto">
        {/* Encabezado */}
        <div className="mb-16 animate-in fade-in zoom-in duration-700">
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6">
            Contacto
          </h1>
          <p className="text-xl text-gray-400">
            Hablemos, estoy aquí para escucharte
          </p>
        </div>

        <Divider />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          {/* Información de Contacto */}
          <div className="md:col-span-1">
            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 h-full">
              <h3 className="text-2xl font-black text-blue-400 uppercase tracking-tighter mb-8">
                Información
              </h3>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <Mail className="text-blue-400 shrink-0 mt-1" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white font-semibold">
                      diegohenao819@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="text-blue-400 shrink-0 mt-1" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Teléfono</p>
                    <p className="text-white font-semibold">Por determinar</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="text-blue-400 shrink-0 mt-1" size={24} />
                  <div>
                    <p className="text-gray-400 text-sm">Ubicación</p>
                    <p className="text-white font-semibold">Colombia</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-gray-700">
                <p className="text-gray-400 text-sm mb-4">Sígueme en</p>
                <div className="flex gap-4">
                  <a
                    href="https://open.spotify.com/artist/3PW0QhzQ0KYsWvUsKertAf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sígueme en Spotify"
                    className="w-10 h-10 rounded-full bg-green-950/30 border border-green-600/50 flex items-center justify-center hover:bg-green-900/50 transition"
                  >
                    <span className="text-green-500 text-lg">♪</span>
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCVGT0UzwygxBOqQuDXX-HXA"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sígueme en YouTube"
                    className="w-10 h-10 rounded-full bg-red-950/30 border border-red-600/50 flex items-center justify-center hover:bg-red-900/50 transition"
                  >
                    <span className="text-red-500 text-lg">▶</span>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Sígueme en Facebook"
                    className="w-10 h-10 rounded-full bg-blue-950/30 border border-blue-600/50 flex items-center justify-center hover:bg-blue-900/50 transition"
                  >
                    <span className="text-blue-500 text-lg">f</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="md:col-span-2">
            <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 hover:border-blue-500 transition-all">
              <h3 className="text-2xl font-black text-blue-400 uppercase tracking-tighter mb-8">
                Enviar Mensaje
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nombre */}
                <div>
                  <label
                    htmlFor="nombre"
                    className="block text-white font-semibold mb-2"
                  >
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    placeholder="Tu nombre"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-white font-semibold mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    placeholder="tu@email.com"
                  />
                </div>

                {/* Asunto */}
                <div>
                  <label
                    htmlFor="asunto"
                    className="block text-white font-semibold mb-2"
                  >
                    Asunto *
                  </label>
                  <input
                    type="text"
                    id="asunto"
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition"
                    placeholder="¿Cuál es el tema?"
                  />
                </div>

                {/* Mensaje */}
                <div>
                  <label
                    htmlFor="mensaje"
                    className="block text-white font-semibold mb-2"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition resize-none"
                    placeholder="Cuéntame lo que quieras..."
                  />
                </div>

                {/* Mensaje de Respuesta */}
                {message && (
                  <div
                    role="alert"
                    className={`p-4 rounded-lg ${
                      message.type === "success"
                        ? "bg-green-950/30 border border-green-600/50 text-green-400"
                        : "bg-red-950/30 border border-red-600/50 text-red-400"
                    }`}
                  >
                    {message.text}
                  </div>
                )}

                {/* Botón Enviar */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
                >
                  {loading ? "Enviando..." : "Enviar Mensaje"}
                </Button>

                <p className="text-gray-400 text-sm">
                  Los campos marcados con * son obligatorios.
                </p>
              </form>
            </div>
          </div>
        </div>

        <Divider />

        {/* Sección: Tiempo de Respuesta */}
        <section className="my-16">
          <div className="bg-blue-950 border border-gray-700 rounded-lg p-8 text-center hover:border-blue-500 transition-all">
            <h3 className="text-2xl font-black text-blue-400 uppercase tracking-tighter mb-3">
              Tiempo de Respuesta
            </h3>
            <p className="text-gray-300 text-lg">
              Intento responder todos los mensajes en un máximo de 48 horas.
              Gracias por tu paciencia.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ContactoContent;
