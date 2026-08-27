import React, { useState, useEffect } from 'react';
import { Headphones, X, ChevronDown, ChevronUp, ExternalLink, Sparkles, Volume2 } from 'lucide-react';

interface PodcastFloatingWidgetProps {
  episodeId?: string;
  autoOpenDelay?: number;
}

export const PodcastFloatingWidget: React.FC<PodcastFloatingWidgetProps> = ({
  episodeId = '7xRGIPoyPoiSPnWM5MyoXf',
  autoOpenDelay = 1200,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Auto-open after a short delay on page load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, autoOpenDelay);

    return () => clearTimeout(timer);
  }, [autoOpenDelay]);

  if (isDismissed) return null;

  const spotifyEmbedUrl = `https://open.spotify.com/embed/episode/${episodeId}?utm_source=generator&theme=0`;
  const spotifyDirectUrl = `https://open.spotify.com/episode/${episodeId}`;

  return (
    <aside
      aria-label="Reproductor del Podcast Oficial"
      className="fixed bottom-5 left-4 sm:left-6 z-40 font-outfit max-w-[340px] sm:max-w-[360px] w-[calc(100vw-2rem)] transition-all duration-300"
    >
      {/* Minimized Pill */}
      {isOpen && isMinimized && (
        <button
          onClick={() => setIsMinimized(false)}
          className="group flex items-center gap-3 bg-[#121E2B] text-white px-4 py-3 rounded-2xl shadow-2xl border border-white/15 hover:border-[#FA8028] hover:scale-[1.02] transition-all cursor-pointer w-full text-left animate-in slide-in-from-bottom-4 duration-300"
          title="Expandir reproductor de podcast"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8E44AD] to-[#FA8028] flex items-center justify-center shrink-0 shadow-sm relative">
            <Headphones className="w-4 h-4 text-white group-hover:animate-bounce" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#FA8028] rounded-full border-2 border-[#121E2B] animate-pulse" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] uppercase font-black tracking-widest text-[#FA8028]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
              <span>Podcast Oficial</span>
            </div>
            <p className="text-xs font-extrabold text-white truncate">
              Entre Grants y Nonprofits
            </p>
          </div>

          <ChevronUp className="w-4 h-4 text-white/70 group-hover:text-white shrink-0" />
        </button>
      )}

      {/* Expanded Floating Player Card */}
      {isOpen && !isMinimized && (
        <div className="bg-[#121E2B] text-white rounded-3xl shadow-2xl border border-white/15 overflow-hidden animate-in slide-in-from-bottom-6 duration-300 flex flex-col">
          {/* Header */}
          <div className="p-3.5 sm:p-4 bg-gradient-to-r from-[#121E2B] via-[#1a2b3d] to-[#121E2B] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#FA8028] flex items-center justify-center shadow-xs">
                <Volume2 className="w-4 h-4 text-white animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#FA8028]">
                    Último Episodio
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <h4 className="text-xs font-extrabold text-white leading-none">
                  Entre Grants y Nonprofits
                </h4>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Minimizar reproductor"
                aria-label="Minimizar reproductor"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsDismissed(true)}
                className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Cerrar reproductor"
                aria-label="Cerrar reproductor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Spotify Iframe Player */}
          <div className="p-2 sm:p-2.5 bg-black/40">
            <iframe
              src={spotifyEmbedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Reproductor de Spotify - Entre Grants y Nonprofits"
              className="rounded-2xl shadow-inner block"
            />
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2 bg-[#0c151f] flex items-center justify-between text-[11px] text-white/75 border-t border-white/5">
            <span className="flex items-center gap-1 text-white/60">
              <Sparkles className="w-3 h-3 text-[#FA8028]" />
              <span>Espacio Público Podcast</span>
            </span>

            <a
              href={spotifyDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FA8028] hover:text-[#E6711B] inline-flex items-center gap-1 transition-colors"
            >
              <span>Abrir en Spotify</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </aside>
  );
};
