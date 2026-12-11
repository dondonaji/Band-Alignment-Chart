import React from 'react';
import { Era } from '../types/chart';
import { EmotionalTour, ERA_TOURS } from '../data/toursData';
import { sound } from '../utils/audioVibes';
import { Route, Sparkles, X, Play } from 'lucide-react';

interface EmotionalTourBarProps {
  era: Era;
  activeTour: EmotionalTour | null;
  onSelectTour: (tour: EmotionalTour | null) => void;
}

export const EmotionalTourBar: React.FC<EmotionalTourBarProps> = ({
  era,
  activeTour,
  onSelectTour,
}) => {
  const tours = ERA_TOURS[era] || [];

  return (
    <div className="w-full max-w-3xl flex flex-col gap-2">
      {/* Header title */}
      <div className="flex items-center justify-between text-xs font-mono text-[#68635B] px-1">
        <div className="flex items-center gap-1.5">
          <Route className="w-3.5 h-3.5 text-[#0E7490]" />
          <span className="uppercase tracking-wider font-semibold">Rutas Emocionales & Mixtapes</span>
        </div>
        {activeTour && (
          <button
            onClick={() => {
              sound.playTap();
              onSelectTour(null);
            }}
            className="text-[11px] text-[#8A847A] hover:text-[#1C1A17] flex items-center gap-1 transition-colors"
          >
            <span>Ver mapa libre</span>
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Tour Pills */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
        {tours.map((tour) => {
          const isActive = activeTour?.id === tour.id;
          return (
            <button
              key={tour.id}
              onClick={() => {
                sound.playBeltSwoosh();
                onSelectTour(isActive ? null : tour);
              }}
              className={`px-3 py-2 rounded-xl text-left transition-all shrink-0 border ${
                isActive
                  ? 'bg-[#1C1A17] text-[#FAF8F3] border-[#1C1A17] shadow-md scale-[1.01]'
                  : 'bg-[#FAF8F3] text-[#3D3A35] border-[#E2DDD1] hover:border-[#C4BCAB] hover:bg-[#F5F2EB]'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-0.5">
                <Play className={`w-2.5 h-2.5 ${isActive ? 'text-[#38BDF8] fill-[#38BDF8]' : 'text-[#78716C]'}`} />
                <span className="font-serif font-bold text-xs leading-none">
                  {tour.title}
                </span>
              </div>
              <span className={`block text-[10px] font-mono leading-none ${isActive ? 'text-[#D6D3CD]' : 'text-[#78716C]'}`}>
                {tour.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active tour detail note */}
      {activeTour && (
        <div className="p-2.5 rounded-xl bg-[#FAF8F3] border border-[#DDD7C8] text-[11px] text-[#44403C] leading-relaxed flex items-center justify-between gap-3 animate-fade-in">
          <p className="italic">
            "{activeTour.description}"
          </p>
          <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded bg-[#EDE8DC] text-[#292524] font-semibold">
            {activeTour.bandIds.length} paradas
          </span>
        </div>
      )}
    </div>
  );
};
