import React from 'react';
import { BandNode } from '../types/chart';
import { sound } from '../utils/audioVibes';
import { getYoutubeEmbedUrl, getSpotifySearchUrl } from '../utils/media';
import { X, ExternalLink, Disc, Sparkles, Compass } from 'lucide-react';

interface BandInspectorProps {
  band: BandNode | null;
  onClose: () => void;
  onCompare?: (band: BandNode) => void;
}

export const BandInspectorDrawer: React.FC<BandInspectorProps> = ({
  band,
  onClose,
  onCompare,
}) => {
  if (!band) return null;

  const spotifyQueryUrl = getSpotifySearchUrl(band);
  const youtubeUrl = getYoutubeEmbedUrl(band);

  const getQuadrantLabel = () => {
    switch (band.quadrant) {
      case 'Angry-Happy':
        return 'Furia Eufórica (Angry + Happy)';
      case 'Angry-Sad':
        return 'Melancolía Desgarradora (Angry + Sad)';
      case 'Horny-Happy':
        return 'Hedonismo Eléctrico (Horny + Happy)';
      case 'Horny-Sad':
        return 'Seducción Nocturna (Horny + Sad)';
      default:
        return 'Epicentro Central';
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5 pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-lg bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden transform transition-all duration-300">
        {/* Top Header */}
        <div className="px-4 py-2.5 flex items-center justify-between border-b border-slate-800 bg-slate-950/70">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400">
              <span>ERA: {band.era}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{getQuadrantLabel()}</span>
              {band.isUserAdded && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-400 font-semibold flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" /> Añadido
                  </span>
                </>
              )}
            </div>
            <h3 className="text-lg sm:text-xl font-black tracking-tight text-white font-display truncate">
              {band.name}
            </h3>
          </div>
          <button
            onClick={() => {
              sound.playTap();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Cerrar panel"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Embedded YouTube Video */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={youtubeUrl}
            title={`${band.name} - ${band.signatureSong || 'Music Video'}`}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>

        {/* Compact Content body (coordinates removed, data smaller) */}
        <div className="px-4 py-3 space-y-2.5 max-h-[40vh] overflow-y-auto text-xs">
          {/* Song & Sarcasm info */}
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            {band.signatureSong && (
              <div className="flex items-center gap-1.5 text-slate-300 truncate">
                <Disc className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">Tema: <strong className="text-white">{band.signatureSong}</strong></span>
              </div>
            )}
            {band.inSarcasmBelt ? (
              <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-[10px] flex items-center gap-1 shrink-0">
                <Compass className="w-3 h-3 text-cyan-400" /> Sarcasm Belt
              </span>
            ) : null}
          </div>

          {/* Vibe Quote (compact) */}
          <p className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800/80 text-[11px] text-slate-300 leading-relaxed italic">
            "{band.vibeDescription}"
          </p>
        </div>

        {/* Footer actions: Escuchar en Spotify prominent */}
        <div className="px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-2">
          {onCompare ? (
            <button
              onClick={() => {
                sound.playTap();
                onCompare(band);
              }}
              className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              Comparar
            </button>
          ) : <div />}

          <div className="flex items-center gap-2">
            {/* Spotify button */}
            <a
              href={spotifyQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1DB954] hover:bg-[#1ed760] text-black font-bold text-xs transition-colors shadow-sm active:scale-95"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.503 17.308a.748.748 0 0 1-1.028.248c-2.812-1.718-6.353-2.107-10.524-1.155a.75.75 0 0 1-.334-1.463c4.568-1.042 8.497-.6 11.638 1.342.355.217.47.676.248 1.028zm1.47-3.268a.936.936 0 0 1-1.288.308c-3.218-1.978-8.125-2.55-11.932-1.393a.938.938 0 0 1-.548-1.794c4.354-1.321 9.774-.68 13.46 1.591.408.25.538.78.308 1.288zm.126-3.41c-3.86-2.292-10.228-2.503-13.899-1.389a1.124 1.124 0 0 1-.652-2.152c4.22-1.281 11.258-1.037 15.698 1.598a1.125 1.125 0 0 1-1.147 1.943z"/>
              </svg>
              <span>Escuchar en Spotify</span>
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
            </a>

            <button
              onClick={() => {
                sound.playTap();
                onClose();
              }}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
