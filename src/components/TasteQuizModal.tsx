import React, { useState } from 'react';
import { BandNode, Era } from '../types/chart';
import { sound } from '../utils/audioVibes';
import { X, Sparkles, Compass, Check, ArrowRight } from 'lucide-react';

interface TasteQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentEra: Era;
  onAddUserPin: (pin: BandNode) => void;
}

const QUESTIONS = [
  {
    id: 'heartbreak',
    title: '1. Cuando sufres un desamor devastador, tu reacción inmediata es:',
    options: [
      { text: 'Romper una pared mientras suena distorsión desgarradora', dx: 30, dy: -45 },
      { text: 'Llorar en silencio en la cama con una guitarra acústica lofi', dx: 60, dy: -10 },
      { text: 'Escribir un tuit con ironía cínica y salir a bailar descontrolado', dx: -20, dy: 50, sarcasm: true },
      { text: 'Irte de fiesta salvaje a la playa con tus amigos para olvidarlo todo', dx: -60, dy: 35 },
    ],
  },
  {
    id: 'guitars',
    title: '2. ¿Cómo prefieres que suenen los instrumentos?',
    options: [
      { text: 'Fuzz atronador, afinaciones graves y gritos desgarrados', dx: 10, dy: -60 },
      { text: 'Bajos sexys con slap, ritmo funky y groove bailable', dx: -40, dy: 65 },
      { text: 'Melodías jangle agridulces con coros pop luminosos', dx: -55, dy: -10 },
      { text: 'Trompetas mariachi fuera de tono y un bajo irónico desganado', dx: -15, dy: 20, sarcasm: true },
    ],
  },
  {
    id: 'attitude',
    title: '3. Tu postura hacia la sociedad y el optimismo:',
    options: [
      { text: 'La furia es la única respuesta racional ante la injusticia', dx: -20, dy: -65 },
      { text: 'La vida es absurda; mejor reírse con sarcasmo en una tumbona', dx: 10, dy: 15, sarcasm: true },
      { text: 'El romanticismo trágico le da belleza a la melancolía', dx: 65, dy: 40 },
      { text: '¡Vivir el momento, divertirse y saltar hasta reventar!', dx: -70, dy: 10 },
    ],
  },
];

export const TasteQuizModal: React.FC<TasteQuizModalProps> = ({
  isOpen,
  onClose,
  currentEra,
  onAddUserPin,
}) => {
  const [userName, setUserName] = useState('');
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [resultPin, setResultPin] = useState<BandNode | null>(null);

  if (!isOpen) return null;

  const handleSelectOption = (index: number) => {
    sound.playTap();
    const updated = [...selectedAnswers];
    updated[currentStep] = index;
    setSelectedAnswers(updated);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      let totalX = 0;
      let totalY = 0;
      let sarcasmVotes = 0;

      QUESTIONS.forEach((q, qIndex) => {
        const choice = q.options[updated[qIndex]];
        if (choice) {
          totalX += choice.dx;
          totalY += choice.dy;
          if (choice.sarcasm) sarcasmVotes++;
        }
      });

      const avgX = Math.round(totalX / QUESTIONS.length);
      const avgY = Math.round(totalY / QUESTIONS.length);
      const dist = Math.hypot(avgX, avgY);
      const inBelt = sarcasmVotes >= 2 || (dist >= 25 && dist <= 55);

      const name = userName.trim() || 'Tú (Alineación)';
      const pin: BandNode = {
        id: `user-pin-${Date.now()}`,
        name: `★ ${name}`,
        era: currentEra,
        x: avgX,
        y: avgY,
        inSarcasmBelt: inBelt,
        sarcasmScore: inBelt ? 92 : 38,
        quadrant:
          avgY < 0
            ? avgX < 0
              ? 'Angry-Happy'
              : 'Angry-Sad'
            : avgX < 0
            ? 'Horny-Happy'
            : 'Horny-Sad',
        vibeDescription: `Alineación personal de ${name}: energía situada en el cuadrante ${
          avgY < 0 ? 'ANGRY' : 'HORNY'
        } / ${avgX < 0 ? 'HAPPY' : 'SAD'}.${
          inBelt ? ' ¡Calificas con honores dentro del Sarcasm Belt!' : ''
        }`,
        signatureSong: 'Tu Banda Sonora Mental',
        isUserAdded: true,
      };

      setResultPin(pin);
      sound.playBeltSwoosh();
    }
  };

  const handleApply = () => {
    if (!resultPin) return;
    sound.playTap();
    onAddUserPin(resultPin);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-lg bg-[#FAF8F3] text-[#1C1A17] border border-[#DDD7C8] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2DDD1] flex items-center justify-between bg-[#EDE8DC]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1C1A17] font-serif">Test de Resonancia Musical</h2>
              <p className="text-xs text-[#78716C]">Descubre en qué cuadrante orbita tu alma en la era {currentEra}</p>
            </div>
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

        {/* Quiz Flow */}
        <div className="p-6 space-y-4">
          {!resultPin ? (
            <div className="space-y-4">
              {currentStep === 0 && (
                <div className="mb-4">
                  <label className="block text-xs font-mono text-[#68635B] mb-1.5">
                    ¿Cómo quieres que se llame tu marcador en el mapa?
                  </label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Tu nombre o apodo (ej. Alex / Mi Alma)"
                    className="w-full px-3.5 py-2.5 bg-[#F5F2EB] border border-[#DDD7C8] rounded-xl text-[#1C1A17] placeholder-[#8A847A] text-sm focus:outline-none focus:border-[#0E7490]"
                  />
                </div>
              )}

              <div>
                <span className="text-[11px] font-mono text-[#0E7490] block mb-1">
                  Pregunta {currentStep + 1} de {QUESTIONS.length}
                </span>
                <h3 className="text-sm font-serif font-bold text-[#1C1A17] mb-3">
                  {QUESTIONS[currentStep].title}
                </h3>
              </div>

              <div className="space-y-2">
                {QUESTIONS[currentStep].options.map((option, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className="w-full text-left p-3.5 rounded-xl bg-[#F5F2EB] border border-[#E2DDD1] hover:border-[#0E7490] hover:bg-[#FAF8F3] transition-all text-xs text-[#292524] flex items-center justify-between group active:scale-[0.99]"
                  >
                    <span>{option.text}</span>
                    <ArrowRight className="w-4 h-4 text-[#8A847A] group-hover:text-[#0E7490] transition-colors shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="p-4 rounded-xl bg-[#F5F2EB] border border-[#DDD7C8] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#0E7490] uppercase tracking-wider font-semibold">
                    Alineación Calculada
                  </span>
                  {resultPin.inSarcasmBelt && (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#E0F2FE] border border-[#BAE6FD] text-[#0369A1] flex items-center gap-1">
                      <Compass className="w-3 h-3 text-[#0284C7]" /> Sarcasm Belt
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[#1C1A17] font-serif">{resultPin.name}</h3>
                <p className="text-xs text-[#44403C] italic leading-relaxed">"{resultPin.vibeDescription}"</p>

                {/* Compact Qualitative Mood Badges */}
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#DDD7C8] text-[#292524]">
                    {resultPin.x < 0 ? '✨ Tonalidad Eufórica (Happy)' : '🌧️ Tonalidad Melancólica (Sad)'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#DDD7C8] text-[#292524]">
                    {resultPin.y < 0 ? '⚡ Furia y Agresión (Angry)' : '🔥 Sensual y Hedonista (Horny)'}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApply}
                className="w-full py-3 bg-[#1C1A17] hover:bg-[#2D2A26] text-[#FAF8F3] font-bold font-mono rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-xs active:scale-[0.99]"
              >
                <Check className="w-4 h-4 text-[#38BDF8]" />
                <span>Fijar mi Marcador en el Espectro</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
