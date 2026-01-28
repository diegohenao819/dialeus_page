"use client";

import { Button } from "@/components/ui/button";
import { SiSpotify, SiYoutube } from "@icons-pack/react-simple-icons";
import Link from "next/link";

interface CardProps {
  videoId?: string;
  title?: string;
  description?: string;
}

const Card = ({ videoId, title, description }: CardProps) => {
  return (
    <article className="flex flex-col md:flex-row w-full max-w-5xl mx-auto bg-blue-950 mt-4 border border-gray-700 rounded-lg overflow-hidden shadow-xl hover:border-blue-500 transition-all">
      {/* Left section: Video Wrapper */}
      {/* w-full md:w-1/2 splits space evenly on desktop */}
      <div className="w-full md:w-1/2 relative">
        {/* aspect-video enforces 16:9 ratio automatically */}
        <div className="aspect-video w-full">
          <iframe
            className="w-full h-full absolute top-0 left-0"
            src={
              videoId
                ? `https://www.youtube.com/embed/${videoId}`
                : "https://www.youtube.com/embed/dQw4w9WgXcQ"
            }
            title={title ? `Video musical: ${title}` : "Video musical de Dialeus"}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Right section: Content */}
      {/* Changed pl-2 to p-6 or p-8 for breathing room */}
      {/* Removed fixed h-64 so it grows with content */}
      <div className="w-full md:w-1/2 bg-blue-950 flex flex-col justify-center p-6 md:p-8">
        <h3 className="text-blue-400 text-sm font-semibold mb-2 uppercase tracking-wide">
          Single Release
        </h3>
        <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter mb-4">
          {title || "Dialeus"}
        </h2>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
          {description || "Una canción de amor que no se olvida."}
        </p>

        <div className="flex gap-3 flex-wrap">
          <Button
            asChild
            variant="secondary"
            className="border-red-600/50 border bg-red-950/30 text-white hover:bg-red-900/50"
          >
            <Link
              href="https://music.youtube.com/channel/UCVGT0UzwygxBOqQuDXX-HXA"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiYoutube size={18} className="mr-2 text-red-500" />
              YouTube
            </Link>
          </Button>

          <Button
            asChild
            variant="secondary"
            className="border-green-600/50 border bg-green-950/30 text-white hover:bg-green-900/50"
          >
            <Link
              href="https://open.spotify.com/artist/3PW0QhzQ0KYsWvUsKertAf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiSpotify size={18} className="mr-2 text-green-500" />
              Spotify
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
};

export default Card;
