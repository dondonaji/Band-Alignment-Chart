import React, { useState } from 'react';
import { Era } from '../types/chart';
import { sound } from '../utils/audioVibes';
import { Volume2, VolumeX, Sparkles, HelpCircle, Plus } from 'lucide-react';

interface HeaderProps {
  currentEra: Era;
  onSelectEra: (era: Era) => void;
  onOpenQuiz: () => void;
  onOpenAbout: () => void;
  onOpenClassifier: () => void;
}

const ERAS: Era[] = ['90s', '00s', '10s', '20s'];

export const Header: React.FC<HeaderProps> = ({
  currentEra,
  onSelectEra,
  onOpenQuiz,
  onOpenAbout,
  onOpenClassifier,
}) => {
  const [isMuted, setIsMuted] = useState(sound.getMuted());

  const handleToggleSound = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
    if (!muted) sound.playTap();
  };

  return (
    <header className="w-full bg-[#FAF8F3]/90 backdrop-blur-md border-b border-[#E2DDD1] sticky top-0 z-40 px-3 sm:px-6 py-2.5 flex items-center justify-between text-[#1C1A17]">
      {/* Zone 1: Single text element wordmark in curated serif */}
      <div className="flex items-center gap-2">
        <a
          href="/"
          className="text-base sm:text-lg font-black tracking-tight font-serif text-[#1C1A17] hover:text-[#0E7490] transition-colors whitespace-nowrap"
        >
          Band Alignment
        </a>
      </div>

      {/* Zone 2: UNIFIED Single Decade Switcher Tabs */}
      <div className="flex items-center p-0.5 bg-[#EDE8DC] border border-[#DDD7C8] rounded-xl shadow-xs">
        {ERAS.map((era) => {
          const isActive = currentEra === era;
          return (
            <button
              key={era}
              onClick={() => {
                sound.playEraShift();
                onSelectEra(era);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-serif font-bold transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-[#1C1A17] text-[#FAF8F3] shadow-xs'
                  : 'text-[#68635B] hover:text-[#1C1A17] hover:bg-[#E2DDD1]/80'
              }`}
            >
              {era}
            </button>
          );
        })}
      </div>

      {/* Zone 3: Actions (Sound, + Artista, Tu Coordenada) */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Classify artist action */}
        <button
          onClick={() => {
            sound.playTap();
            onOpenClassifier();
          }}
          className="px-2.5 sm:px-3 py-1.5 text-xs font-mono font-semibold bg-[#FAF8F3] hover:bg-[#EDE8DC] border border-[#DDD7C8] text-[#1C1A17] rounded-lg transition-colors flex items-center gap-1 active:scale-95"
        >
          <Plus className="w-3.5 h-3.5 text-[#0E7490]" />
          <span className="hidden sm:inline">Añadir Artista</span>
          <span className="sm:hidden">Artista</span>
        </button>

        {/* Taste Quiz */}
        <button
          onClick={() => {
            sound.playTap();
            onOpenQuiz();
          }}
          className="px-2.5 sm:px-3 py-1.5 text-xs font-mono font-bold text-[#FAF8F3] bg-[#1C1A17] hover:bg-[#2D2A26] rounded-lg transition-colors flex items-center gap-1 shadow-xs active:scale-95"
        >
          <Sparkles className="w-3 h-3 text-[#38BDF8]" />
          <span className="hidden sm:inline">Tu Coordenada</span>
          <span className="sm:hidden">Test</span>
        </button>

        {/* Info button */}
        <button
          onClick={() => {
            sound.playTap();
            onOpenAbout();
          }}
          title="Acerca del meme original"
          className="p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1A17] hover:bg-[#EDE8DC] transition-colors"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Sound toggle button */}
        <button
          onClick={handleToggleSound}
          title={isMuted ? 'Activar efectos sonoros' : 'Silenciar sonido'}
          className="p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1A17] hover:bg-[#EDE8DC] transition-colors"
          aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#0E7490]" />}
        </button>
      </div>
    </header>
  );
};
