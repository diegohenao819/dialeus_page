"use client";

import {
  SiFacebook,
  SiSpotify,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Menu, XIcon } from "lucide-react"; // Importa un icono de hamburguesa
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full h-16 bg-gray-900 text-white flex items-center justify-between px-6 md:px-10 border-b border-white/10 sticky top-0 z-50 ">
      {/* 1. Logo (Siempre visible) */}
      <div className="flex items-center gap-4 md:min-w-50">
        <Link href="/">
          <Image
            src="/avatar.png"
            alt="Dialeus Logo"
            width={28}
            height={28}
            className="rounded-full hover:opacity-80 transition"
          />
        </Link>
        <Link href="/" className="hover:opacity-80 transition">
          <h1 className="text-sm font-black tracking-[0.2em] uppercase">
            DIALEUS
          </h1>
        </Link>
      </div>

      {/* 2. Centro (OCULTO EN MÓVIL) */}
      {/* 'hidden' lo esconde, 'md:flex' lo muestra en tablets/laptops */}
      <div className="hidden md:flex flex-1 justify-center">
        <ul className="flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-gray-400">
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/">Musica</Link>
          </li>
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/sobre-mi">Sobre mi</Link>
          </li>
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/contacto">Contacto</Link>
          </li>
        </ul>
      </div>

      {/* 3. Redes (OCULTO EN MÓVIL) */}
      <div className="hidden md:flex items-center justify-end gap-6 min-w-50">
        <SiSpotify
          size={18}
          className="hover:text-[#1DB954] cursor-pointer transition-colors"
        />
        <SiYoutube
          size={18}
          className="hover:text-[#FF0000] cursor-pointer transition-colors"
        />
        <SiFacebook
          size={18}
          className="hover:text-[#1877F2] cursor-pointer transition-colors"
        />
      </div>

      {/* 4. Botón Menú Hamburguesa (SOLO VISIBLE EN MÓVIL) */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-white/10 rounded-lg transition animate-bounce
          "
        >
          {isOpen ? <XIcon size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* 5. Menú Desplegable (SOLO VISIBLE EN MÓVIL CUANDO isOpen ES TRUE) */}

      <div
        className={`
  absolute top-16 left-0 w-full bg-gray-900 text-white flex flex-col items-center border-b border-white/10 md:hidden
  transition-all duration-500 ease-in-out
  ${
    isOpen
      ? "opacity-100 translate-y-0 pointer-events-auto"
      : "opacity-0 -translate-y-4 pointer-events-none"
  }
`}
      >
        <ul className="w-full flex flex-col items-center gap-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/">Musica</Link>
          </li>
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/sobre-mi">Sobre mi</Link>
          </li>
          <li className="hover:text-white cursor-pointer transition">
            <Link href="/contacto">Contacto</Link>
          </li>
        </ul>
        <div className="w-full flex items-center justify-center gap-6 pb-4">
          <SiSpotify
            size={18}
            className="hover:text-[#1DB954] cursor-pointer transition-colors"
          />
          <SiYoutube
            size={18}
            className="hover:text-[#FF0000] cursor-pointer transition-colors"
          />
          <SiFacebook
            size={18}
            className="hover:text-[#1877F2] cursor-pointer transition-colors"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
