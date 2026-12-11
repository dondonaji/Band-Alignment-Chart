import React from 'react';
import { BandNode } from '../types/chart';
import { getYoutubeEmbedUrl, getSpotifySearchUrl } from '../utils/media';
import { ExternalLink, X, Disc, Compass } from 'lucide-react';

interface BandHoverCardProps {
  band: BandNode;
  position: { x: number; y: number };
  onClose: () => void;
  onOpenDetails?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const BandHoverCard: React.FC<BandHoverCardProps> = ({
  band,
  position,
  onClose,
  onOpenDetails,
  onMouseEnter,
  onMouseLeave,
}) => {
  const embedUrl = getYoutubeEmbedUrl(band);
  const spotifyUrl = getSpotifySearchUrl(band);

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      className="absolute z-40 w-72 sm:w-80 -translate-x-1/2 -translate-y-full mb-3 pointer-events-auto bg-[#FAF8F3] text-[#1C1A17] border border-[#D5CEBF] rounded-2xl shadow-2xl shadow-black/25 overflow-hidden animate-fade-in transition-all"
    >
      {/* Header bar */}
      <div className="px-3.5 py-2 bg-[#EDE8DC] border-b border-[#E2DDD1] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#68635B] uppercase tracking-wider">
            <span>{band.era}</span>
            {band.inSarcasmBelt && (
              <>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-0.5 text-[#0E7490] font-semibold">
                  <Compass className="w-2.5 h-2.5" /> Sarcasm Belt
                </span>
              </>
            )}
          </div>
          <h4 className="text-sm font-bold font-serif text-[#1C1A17] truncate leading-tight">
            {band.name}
          </h4>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="p-1 rounded text-[#78716C] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors shrink-0"
          aria-label="Cerrar ventana"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Simple Embedded YouTube Video */}
      <div className="relative w-full aspect-video bg-black">
        <iframe
          src={embedUrl}
          title={`${band.name} - ${band.signatureSong || 'Music Video'}`}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>

      {/* Compact Info Section (no coordinates, curated typography) */}
      <div className="p-3 space-y-2 text-xs">
        {band.signatureSong && (
          <div className="flex items-center gap-1.5 text-[11px] text-[#44403C]">
            <Disc className="w-3.5 h-3.5 text-[#0E7490] shrink-0" />
            <span className="truncate">
              Pista: <strong className="text-[#1C1A17]">{band.signatureSong}</strong>
            </span>
          </div>
        )}

        {band.vibeDescription && (
          <p className="text-[11px] text-[#57534E] leading-relaxed italic bg-[#F5F2EB] p-2 rounded-lg border border-[#E8E3D7] line-clamp-2">
            "{band.vibeDescription}"
          </p>
        )}

        {/* Action: Escuchar en Spotify */}
        <div className="pt-1 flex items-center justify-between gap-2 border-t border-[#E8E3D7]">
          {onOpenDetails && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails();
              }}
              className="text-[11px] font-medium text-[#78716C] hover:text-[#1C1A17] underline-offset-2 hover:underline"
            >
              Fijar reproductor
            </button>
          )}

          <a
            href={spotifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold text-[11px] transition-transform shadow-sm active:scale-95"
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
  );
};
