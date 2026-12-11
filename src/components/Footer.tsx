import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#DDD7C8] bg-[#EDE8DC]/60 py-8 px-4 text-center text-xs text-[#78716C] font-mono">
      <div className="max-w-3xl mx-auto space-y-1.5">
        <p className="text-[#44403C] font-serif font-semibold text-sm">
          Band Alignment Chart: Atlas Musical 1990–2020s
        </p>
        <p className="text-[11px] text-[#78716C]">
          Basado en la taxonomía emocional de internet: Furia, Líbido, Optimismo, Melancolía y el Cinturón de Sarcasmo.
        </p>
      </div>
    </footer>
  );
};
