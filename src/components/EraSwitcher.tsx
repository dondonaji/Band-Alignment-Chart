import React from 'react';
import { Era } from '../types/chart';
import { ERA_METADATA } from '../data/bandsData';
import { sound } from '../utils/audioVibes';
import { Compass, Sparkles, Search, X } from 'lucide-react';

interface EraSwitcherProps {
  currentEra: Era;
  onSelectEra: (era: Era) => void;
  highlightBelt: boolean;
  onToggleHighlightBelt: () => void;
  onOpenClassifier: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const ERAS: Era[] = ['90s', '00s', '10s', '20s'];

export const EraSwitcher: React.FC<EraSwitcherProps> = ({
  currentEra,
  onSelectEra,
  highlightBelt,
  onToggleHighlightBelt,
  onOpenClassifier,
  searchQuery,
  onSearchChange,
}) => {
  const currentMeta = ERA_METADATA[currentEra];

  return (
    <div className="w-full max-w-3xl flex flex-col gap-3">
      {/* Top Controls Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Era Segmented Tabs */}
        <div className="flex items-center p-1 bg-[#FAF8F3] border border-[#DDD7C8] rounded-xl shadow-xs overflow-x-auto scrollbar-none">
          {ERAS.map((era) => {
            const isActive = currentEra === era;
            return (
              <button
                key={era}
                onClick={() => {
                  sound.playEraShift();
                  onSelectEra(era);
                }}
                className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-sm font-serif font-bold transition-all whitespace-nowrap min-w-[72px] text-center ${
                  isActive
                    ? 'bg-[#1C1A17] text-[#FAF8F3] shadow-sm'
                    : 'text-[#68635B] hover:text-[#1C1A17] hover:bg-[#EDE8DC]'
                }`}
              >
                {era}
              </button>
            );
          })}
        </div>

        {/* Search spotlight input + Sarcasm belt toggle + Classify */}
        <div className="flex items-center gap-2">
          {/* Quick search input (spotlights on chart) */}
          <div className="relative flex-1 sm:w-48">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar artista..."
              className="w-full pl-8 pr-7 py-2 bg-[#FAF8F3] border border-[#DDD7C8] rounded-xl text-xs text-[#1C1A17] placeholder-[#8A847A] focus:outline-none focus:border-[#0E7490] focus:ring-1 focus:ring-[#0E7490] transition-colors"
            />
            <Search className="w-3.5 h-3.5 text-[#8A847A] absolute left-2.5 top-2.5" />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-2.5 text-[#8A847A] hover:text-[#1C1A17]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Sarcasm Belt Glow Toggle */}
          <button
            onClick={() => {
              sound.playBeltSwoosh();
              onToggleHighlightBelt();
            }}
            className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold transition-all flex items-center justify-center gap-1.5 border shrink-0 ${
              highlightBelt
                ? 'bg-[#E0F2FE] border-[#BAE6FD] text-[#0369A1] shadow-xs'
                : 'bg-[#FAF8F3] border-[#DDD7C8] text-[#78716C] hover:text-[#1C1A17] hover:bg-[#EDE8DC]'
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${highlightBelt ? 'text-[#0284C7] animate-spin-slow' : 'text-[#8A847A]'}`} />
            <span className="hidden sm:inline">Sarcasm Belt:</span>
            <span>{highlightBelt ? 'Activo' : 'Atenuado'}</span>
          </button>

          {/* Add Artist modal trigger */}
          <button
            onClick={() => {
              sound.playTap();
              onOpenClassifier();
            }}
            className="px-3.5 py-2 rounded-xl text-xs font-bold font-mono bg-[#1C1A17] hover:bg-[#2D2A26] text-[#FAF8F3] transition-all flex items-center gap-1.5 shadow-sm active:scale-95 shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="hidden sm:inline">+ Clasificar Artista</span>
            <span className="sm:hidden">+ Artista</span>
          </button>
        </div>
      </div>

      {/* Era Editorial Context Banner */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-[#FAF8F3] border border-[#DDD7C8] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div>
          <div className="flex items-center gap-2 text-[#78716C] mb-1 font-mono text-[11px]">
            <span className="font-bold text-[#1C1A17] uppercase tracking-wide">{currentMeta.cardinalSub}</span>
            <span aria-hidden="true">·</span>
            <span>{currentMeta.tagline}</span>
          </div>
          <p className="text-[#44403C] leading-relaxed font-sans">
            {currentMeta.sarcasmBeltDescription}
          </p>
        </div>
        <div className="shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[#E2DDD1] sm:pl-4 text-[#78716C] flex flex-col sm:items-end">
          <span className="font-mono text-[10px] uppercase text-[#0E7490] tracking-wider">Pistas insignia</span>
          <span className="font-serif font-bold text-[#1C1A17] text-xs">{currentMeta.highlightTrack}</span>
        </div>
      </div>
    </div>
  );
};
