import React from 'react';
import { Era } from '../types/chart';
import { EmotionalTour, ERA_TOURS } from '../data/toursData';
import { sound } from '../utils/audioVibes';
import { Search, X, Route, Play } from 'lucide-react';

interface ExplorationBarProps {
  era: Era;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeTour: EmotionalTour | null;
  onSelectTour: (tour: EmotionalTour | null) => void;
}

export const ExplorationBar: React.FC<ExplorationBarProps> = ({
  era,
  searchQuery,
  onSearchChange,
  activeTour,
  onSelectTour,
}) => {
  const tours = ERA_TOURS[era] || [];

  return (
    <div className="w-full max-w-3xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
      {/* Quick Search Spotlight */}
      <div className="relative flex-1 sm:max-w-xs">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar banda o canción..."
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

      {/* Mixtape Tours Horizontal Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-[#78716C] mr-1 hidden md:inline shrink-0">
          Rutas:
        </span>
        {tours.map((tour) => {
          const isActive = activeTour?.id === tour.id;
          return (
            <button
              key={tour.id}
              onClick={() => {
                sound.playBeltSwoosh();
                onSelectTour(isActive ? null : tour);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all shrink-0 border flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#1C1A17] text-[#FAF8F3] border-[#1C1A17] shadow-xs'
                  : 'bg-[#FAF8F3] text-[#3D3A35] border-[#DDD7C8] hover:border-[#C4BCAB] hover:bg-[#EDE8DC]'
              }`}
            >
              <Play className={`w-2 h-2 ${isActive ? 'text-[#38BDF8] fill-[#38BDF8]' : 'text-[#8A847A]'}`} />
              <span className="font-semibold">{tour.title}</span>
            </button>
          );
        })}

        {activeTour && (
          <button
            onClick={() => {
              sound.playTap();
              onSelectTour(null);
            }}
            className="text-[11px] font-mono text-[#8A847A] hover:text-[#1C1A17] px-2 py-1 transition-colors shrink-0"
          >
            Limpiar ruta
          </button>
        )}
      </div>
    </div>
  );
};
