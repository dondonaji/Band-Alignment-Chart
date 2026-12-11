import React from 'react';
import { sound } from '../utils/audioVibes';
import { X, Compass } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-lg bg-[#FAF8F3] text-[#1C1A17] border border-[#DDD7C8] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2DDD1] flex items-center justify-between bg-[#EDE8DC]">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#0E7490]" />
            <h2 className="text-base font-bold text-[#1C1A17] font-serif">La Taxonomía Emocional del Meme Original</h2>
          </div>
          <button
            onClick={() => {
              sound.playTap();
              onClose();
            }}
            className="p-1.5 rounded-lg text-[#78716C] hover:text-[#1C1A17] hover:bg-[#E2DDD1] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto text-xs text-[#44403C] leading-relaxed">
          <div className="p-3.5 rounded-xl bg-[#F5F2EB] border border-[#E2DDD1]">
            <h3 className="font-bold text-[#1C1A17] text-sm mb-1 font-serif">Los Cuatro Puntos Cardinales de la Música</h3>
            <p className="text-[#57534E]">
              A diferencia de las tablas de alineación de D&D (Lawful/Chaotic), este meme legendario de internet descubrió los cuatro impulsos viscerales del rock:
            </p>
            <ul className="mt-2.5 space-y-1.5 font-mono text-[11px] text-[#292524]">
              <li><strong className="text-[#E11D48]">ANGRY (Norte):</strong> Furia visceral, distorsión combativa, protesta social y gritos de catarsis.</li>
              <li><strong className="text-[#4D7C0F]">HORNY (Sur):</strong> Líbido descarada, ritmo sensual, bajos funk y hedonismo nocturno.</li>
              <li><strong className="text-[#D97706]">HAPPY (Oeste):</strong> Energía pop-punk contagiosa, coros eufóricos y saltos luminosos.</li>
              <li><strong className="text-[#4338CA]">SAD (Este):</strong> Melancolía lofi, corazones rotos, lluvia en la ventana y existencialismo.</li>
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD]">
            <h3 className="font-bold text-[#0369A1] text-sm mb-1 font-serif">El Cinturón del Sarcasmo (Sarcasm Belt)</h3>
            <p className="text-[#075985]">
              El hallazgo más brillante del meme es el anillo cian: el <em>Sarcasm Belt</em>. Aquí orbitan bandas como <strong>Cake</strong>, <strong>Blur</strong>, <strong>Hole</strong>, <strong>Nirvana</strong> o <strong>Eels</strong>, que no son puramente alegres ni deprimentes, sino que canalizan un cinismo agudo, ironía generacional y desapego slacker.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#1C1A17] text-sm mb-1 font-serif">Expansión Cronológica (00s, 10s, 20s)</h3>
            <p className="text-[#57534E]">
              Extendimos la misma teoría a las tres décadas subsiguientes: el garage rock revival y emo de los 2000s (The Strokes, SOAD), el psych-rock y bedroom pop de los 2010s (Tame Impala, IDLES, Mitski), y el renacimiento post-hardcore y deadpan de los 2020s (Turnstile, Wet Leg, Chappell Roan, boygenius).
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-[#EDE8DC] border-t border-[#E2DDD1] flex justify-end">
          <button
            onClick={() => {
              sound.playTap();
              onClose();
            }}
            className="px-4 py-2 text-xs font-bold font-mono bg-[#1C1A17] hover:bg-[#2D2A26] text-[#FAF8F3] rounded-xl transition-colors"
          >
            Explorar el Espectro
          </button>
        </div>
      </div>
    </div>
  );
};
