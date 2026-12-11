import React, { useState } from 'react';
import { BandNode } from '../types/chart';
import { getYoutubeEmbedUrl, getSpotifySearchUrl } from '../utils/media';
import { sound } from '../utils/audioVibes';
import {
  ExternalLink,
  X,
  Disc,
  Compass,
  ChevronDown,
  ChevronUp,
  SkipForward,
  SkipBack,
  Maximize2,
  Sparkles,
} from 'lucide-react';

interface MusicPlayerDockProps {
  currentBand: BandNode | null;
  onClose: () => void;
  onSelectBand: (band: BandNode) => void;
  eraBands: BandNode[];
  activeTourBandIds?: string[];
}

export const MusicPlayerDock: React.FC<MusicPlayerDockProps> = ({
  currentBand,
  onClose,
  onSelectBand,
  eraBands,
  activeTourBandIds,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!currentBand) {
    return null;
  }

  const embedUrl = getYoutubeEmbedUrl(currentBand);
  const spotifyUrl = getSpotifySearchUrl(currentBand);

  // Determine tour list or general era list for next/prev navigation
  const navigationList = activeTourBandIds && activeTourBandIds.length > 0
    ? eraBands.filter((b) => activeTourBandIds.includes(b.id))
    : eraBands;

  const currentIndex = navigationList.findIndex((b) => b.id === currentBand.id);

  const handleNext = () => {
    sound.playTap();
    if (currentIndex >= 0 && currentIndex < navigationList.length - 1) {
      onSelectBand(navigationList[currentIndex + 1]);
    } else if (navigationList.length > 0) {
      onSelectBand(navigationList[0]);
    }
  };

  const handlePrev = () => {
    sound.playTap();
    if (currentIndex > 0) {
      onSelectBand(navigationList[currentIndex - 1]);
    } else if (navigationList.length > 0) {
      onSelectBand(navigationList[navigationList.length - 1]);
    }
  };

  // Find 2 other bands sharing similar quadrant
  const siblingBands = eraBands
    .filter((b) => b.id !== currentBand.id && b.quadrant === currentBand.quadrant)
    .slice(0, 3);

  return (
    <div className="fixed bottom-3 inset-x-3 sm:inset-x-auto sm:right-6 sm:w-[420px] z-50 pointer-events-auto">
      <div className="bg-[#FAF8F3] text-[#1C1A17] border border-[#DDD7C8] rounded-2xl shadow-2xl shadow-black/20 overflow-hidden transition-all duration-300">
        {/* Top dock strip */}
        <div className="px-3.5 py-2.5 bg-[#EDE8DC] border-b border-[#E2DDD1] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse" />
            <div className="min-w-0">
              <span className="text-[10px] font-mono tracking-wider text-[#68635B] uppercase block leading-none mb-0.5">
                Reproduciendo en el espectro · {currentBand.era}
              </span>
              <h4 className="text-sm font-bold font-serif text-[#1C1A17] truncate leading-tight">
                {currentBand.name}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Prev & Next in sequence */}
            <button
              onClick={handlePrev}
              title="Banda anterior"
              className="p-1 rounded-md text-[#68635B] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleNext}
              title="Siguiente banda"
              className="p-1 rounded-md text-[#68635B] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Expand / Minimize toggle */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              title={isExpanded ? 'Contraer video' : 'Expandir video'}
              className="p-1 rounded-md text-[#68635B] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors"
            >
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>

            {/* Close */}
            <button
              onClick={() => {
                sound.playTap();
                onClose();
              }}
              title="Cerrar reproductor"
              className="p-1 rounded-md text-[#8A847A] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors ml-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Embedded YouTube Player */}
        <div
          className={`relative w-full bg-black transition-all duration-300 ${
            isExpanded ? 'aspect-video' : 'h-[175px]'
          }`}
        >
          <iframe
            src={embedUrl}
            title={`${currentBand.name} - ${currentBand.signatureSong || 'Music Video'}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Bottom Metadata & Controls */}
        <div className="p-3 bg-[#FAF8F3] space-y-2 text-xs border-t border-[#E8E3D7]">
          {/* Song + Sarcasm belt tag */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[#3D3A35] min-w-0">
              <Disc className="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
              <span className="truncate text-[11px] font-medium">
                Pista: <strong className="text-[#1C1A17]">{currentBand.signatureSong || 'Tema icónico'}</strong>
              </span>
            </div>

            {currentBand.inSarcasmBelt && (
              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] shrink-0">
                <Compass className="w-2.5 h-2.5" /> Sarcasm Belt
              </span>
            )}
          </div>

          {/* Vibe Quote */}
          <p className="text-[11px] text-[#57534E] leading-relaxed italic bg-[#F5F2EB] p-2 rounded-lg border border-[#E8E3D7] line-clamp-2">
            "{currentBand.vibeDescription}"
          </p>

          {/* Siblings / Similar Vibe bands in same quadrant */}
          {siblingBands.length > 0 && (
            <div className="pt-0.5 flex items-center gap-1 text-[10px] text-[#78716C] overflow-x-auto scrollbar-none">
              <span className="shrink-0 font-mono">Misma vibra:</span>
              {siblingBands.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    sound.playTap();
                    onSelectBand(s);
                  }}
                  className="px-2 py-0.5 rounded bg-[#EDE8DC] hover:bg-[#E2DDD1] text-[#292524] transition-colors shrink-0 font-medium"
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}

          {/* Action Row */}
          <div className="pt-1.5 flex items-center justify-between gap-2 border-t border-[#E8E3D7]">
            <span className="text-[10px] font-mono text-[#8A847A]">
              Cuadrante: {currentBand.quadrant}
            </span>

            {/* Escuchar en Spotify */}
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold text-[11px] transition-transform active:scale-95 shadow-sm"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.308a.748.748 0 0 1-1.028.248c-2.812-1.718-6.353-2.107-10.524-1.155a.75.75 0 0 1-.334-1.463c4.568-1.042 8.497-.6 11.638 1.342.355.217.47.676.248 1.028zm1.47-3.268a.936.936 0 0 1-1.288.308c-3.218-1.978-8.125-2.55-11.932-1.393a.938.938 0 0 1-.548-1.794c4.354-1.321 9.774-.68 13.46 1.591.408.25.538.78.308 1.288zm.126-3.41c-3.86-2.292-10.228-2.503-13.899-1.389a1.124 1.124 0 0 1-.652-2.152c4.22-1.281 11.258-1.037 15.698 1.598a1.125 1.125 0 0 1-1.147 1.943z"/>
              </svg>
              <span>Escuchar en Spotify</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
