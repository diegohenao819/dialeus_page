import {
  SiFacebook,
  SiSpotify,
  SiYoutube,
} from "@icons-pack/react-simple-icons";
import { Menu } from "lucide-react"; // Importa un icono de hamburguesa
import Image from "next/image";

const Navbar = () => {
  return (
    <nav className="w-full h-16 bg-gray-900 text-white flex items-center justify-between px-6 md:px-10 border-b border-white/10 sticky top-0 z-50 ">
      {/* 1. Logo (Siempre visible) */}
      <div className="flex items-center gap-4 md:min-w-[200px]">
        <Image
          src="/avatar.png"
          alt="Dialeus Logo"
          width={28}
          height={28}
          className="rounded-full"
        />
        <h1 className="text-sm font-black tracking-[0.2em] uppercase">
          DIALEUS
        </h1>
      </div>

      {/* 2. Centro (OCULTO EN MÓVIL) */}
      {/* 'hidden' lo esconde, 'md:flex' lo muestra en tablets/laptops */}
      <div className="hidden md:flex flex-1 justify-center">
        <ul className="flex items-center gap-10 text-[11px] font-bold uppercase tracking-widest text-gray-400">
          <li className="hover:text-white cursor-pointer transition">Musica</li>
          <li className="hover:text-white cursor-pointer transition">
            Sobre mi
          </li>
          <li className="hover:text-white cursor-pointer transition">
            Contacto
          </li>
        </ul>
      </div>

      {/* 3. Redes (OCULTO EN MÓVIL) */}
      <div className="hidden md:flex items-center justify-end gap-6 min-w-[200px]">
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
        <button className="p-2 hover:bg-white/10 rounded-lg transition">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
