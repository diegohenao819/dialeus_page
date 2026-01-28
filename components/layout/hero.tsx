import { Button } from "@/components/ui/button";
import { Music } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <main className="w-full flex items-center h-[80vh] justify-center bg-background py-20 px-4 relative overflow-hidden">
      <div className=" w-full  z-0 absolute inset-0 ">
        <Image
          src="/diego_avatar_scaled.png"
          alt="Retrato artístico de Dialeus"

          fill
          className="object-cover object-center brightness-50"
          priority
        />
      </div>

      <div className="relative z-10 text-center px-4 mt-2 animate-in fade-in zoom-in duration-700 justify-center flex flex-col items-center">
        <p className="text-yellow-300 text-xl font-bold">Artista Musical</p>
        <h1 className="text-5xl md:text-9xl font-extrabold text-white tracking-widest z-10 p-7 ">
          DIALEUS
        </h1>
        <p className="text-gray-400 font-black text-xl">Escúchalo en todas las plataformas.</p>

        <div className="mt-10 gap-7 flex flex-col md:flex-row items-center justify-center">
          <Button variant="outline" size="lg" className="hover:bg-amber-300/50">
            <Music className="w-4 h-4 mr-2 animate-bounce duration-700 " />
            Escuchar ahora
          </Button>

          <Button variant="secondary" size="lg">
            Tours
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Hero;
