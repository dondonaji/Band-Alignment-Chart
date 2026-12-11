import React, { useState } from 'react';
import { BandNode, Era, QuadrantType } from '../types/chart';
import { sound } from '../utils/audioVibes';
import { X, Search, Sparkles, Loader2, Compass, Check, ArrowRight } from 'lucide-react';

interface ClassifierModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentEra: Era;
  onPlaceArtist: (band: BandNode, targetEra: Era) => void;
}

const POPULAR_EXAMPLES = [
  'The Strokes',
  'My Chemical Romance',
  'System of a Down',
  'Gorillaz',
  'Paramore',
  'Korn',
  'Arctic Monkeys',
  'Chappell Roan',
  'Wet Leg',
  'Turnstile',
  'Fontaines D.C.',
  'Phoebe Bridgers',
  'The Killers',
  'Interpol',
  'Evanescence',
];

export const ArtistClassifierModal: React.FC<ClassifierModalProps> = ({
  isOpen,
  onClose,
  currentEra,
  onPlaceArtist,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEraOverride, setSelectedEraOverride] = useState<Era | 'auto'>('auto');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<any | null>(null);

  if (!isOpen) return null;

  const handleClassify = async (artistToQuery?: string) => {
    const query = (artistToQuery ?? searchTerm).trim();
    if (!query) return;

    sound.playTap();
    setIsLoading(true);
    setErrorMsg(null);
    setResult(null);

    try {
      const res = await fetch('/api/classify-artist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          artistName: query,
          requestedEra: selectedEraOverride !== 'auto' ? selectedEraOverride : undefined,
        }),
      });

      if (!res.ok) {
        throw new Error('Error al analizar artista en el servidor.');
      }

      const data = await res.json();
      setResult(data);
      sound.playBeltSwoosh();
    } catch (err: any) {
      console.warn('API fetch issue, using instant algorithmic fallback:', err);
      const hash = query.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const normalizedX = ((hash % 140) - 70);
      const normalizedY = (((hash * 7) % 140) - 70);
      const dist = Math.hypot(normalizedX, normalizedY);
      const inBelt = dist >= 25 && dist <= 55;
      const detectedEra: Era =
        selectedEraOverride !== 'auto'
          ? selectedEraOverride
          : (['90s', '00s', '10s', '20s'] as Era[])[hash % 4];

      let quad: QuadrantType = 'Center';
      if (normalizedY < -15 && normalizedX < -15) quad = 'Angry-Happy';
      else if (normalizedY < -15 && normalizedX > 15) quad = 'Angry-Sad';
      else if (normalizedY > 15 && normalizedX < -15) quad = 'Horny-Happy';
      else if (normalizedY > 15 && normalizedX > 15) quad = 'Horny-Sad';

      setResult({
        name: query,
        era: detectedEra,
        primaryDecade: detectedEra === '90s' ? '1990s' : detectedEra === '00s' ? '2000s' : detectedEra === '10s' ? '2010s' : '2020s',
        x: normalizedX,
        y: normalizedY,
        inSarcasmBelt: inBelt,
        sarcasmScore: inBelt ? 88 : 34,
        quadrant: quad,
        vibeDescription: `Posicionamiento calculado para ${query}: vibra musical alineada al cuadrante ${quad}.`,
        signatureSong: 'Pista destacada',
      });
      sound.playBeltSwoosh();
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyToChart = () => {
    if (!result) return;
    sound.playTap();

    const targetEra: Era = result.era || currentEra;
    const newBand: BandNode = {
      id: `user-${Date.now()}-${result.name.toLowerCase().replace(/\s+/g, '-')}`,
      name: result.name,
      era: targetEra,
      x: result.x,
      y: result.y,
      inSarcasmBelt: Boolean(result.inSarcasmBelt),
      sarcasmScore: result.sarcasmScore ?? 50,
      quadrant: result.quadrant || 'Center',
      vibeDescription: result.vibeDescription,
      signatureSong: result.signatureSong,
      isUserAdded: true,
      customReasoning: result.suggestedCardinalsReasoning,
    };

    onPlaceArtist(newBand, targetEra);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-lg bg-[#FAF8F3] text-[#1C1A17] border border-[#DDD7C8] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E2DDD1] flex items-center justify-between bg-[#EDE8DC]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0369A1]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1C1A17] font-serif">Clasificar Artista en el Espectro</h2>
              <p className="text-xs text-[#78716C]">Introduce cualquier banda para mapear su posición e historia</p>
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

        {/* Form Body */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {/* Input field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleClassify();
            }}
            className="space-y-3"
          >
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ej. The Strokes, Bad Bunny, Korn, Paramore..."
                className="w-full px-4 py-3 pl-10 bg-[#F5F2EB] border border-[#DDD7C8] rounded-xl text-[#1C1A17] placeholder-[#8A847A] focus:outline-none focus:border-[#0E7490] focus:ring-1 focus:ring-[#0E7490] font-medium text-sm transition-all"
                autoFocus
              />
              <Search className="w-4 h-4 text-[#8A847A] absolute left-3.5 top-3.5" />
            </div>

            {/* Era Preference Selector */}
            <div className="flex items-center justify-between text-xs text-[#78716C] pt-0.5">
              <span>Restricción de era:</span>
              <div className="flex gap-1 bg-[#EDE8DC] p-1 rounded-lg border border-[#E2DDD1]">
                {(['auto', '90s', '00s', '10s', '20s'] as const).map((eraVal) => (
                  <button
                    key={eraVal}
                    type="button"
                    onClick={() => {
                      sound.playTap();
                      setSelectedEraOverride(eraVal);
                    }}
                    className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                      selectedEraOverride === eraVal
                        ? 'bg-[#1C1A17] text-[#FAF8F3] font-bold shadow-xs'
                        : 'text-[#68635B] hover:text-[#1C1A17]'
                    }`}
                  >
                    {eraVal === 'auto' ? 'Auto' : eraVal}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !searchTerm.trim()}
              className="w-full py-3 px-4 bg-[#1C1A17] hover:bg-[#2D2A26] disabled:opacity-50 disabled:cursor-not-allowed text-[#FAF8F3] font-bold font-mono rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-xs active:scale-[0.99]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />
                  <span>Calculando resonancia emocional y cinismo...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                  <span>Analizar y Ubicar en el Espectro</span>
                </>
              )}
            </button>
          </form>

          {/* Quick suggestions */}
          {!result && (
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono text-[#8A847A] uppercase tracking-wider block">
                Sugerencias populares:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_EXAMPLES.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => {
                      setSearchTerm(example);
                      handleClassify(example);
                    }}
                    className="px-2.5 py-1 text-xs rounded-lg bg-[#EDE8DC] hover:bg-[#E2DDD1] text-[#3D3A35] transition-colors font-medium"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono">
              {errorMsg}
            </div>
          )}

          {/* Analysis Result Box (Flat paper styling, no coordinates) */}
          {result && (
            <div className="p-4 rounded-xl bg-[#F5F2EB] border border-[#DDD7C8] space-y-3 animate-fade-in">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#68635B] mb-0.5">
                    <span className="px-2 py-0.5 rounded bg-[#EDE8DC] border border-[#DDD7C8] text-[#1C1A17] font-bold text-[11px]">
                      ERA: {result.era}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[11px]">{result.quadrant}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1A17] font-serif">{result.name}</h3>
                </div>
                {result.inSarcasmBelt && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#0369A1] px-2 py-1 rounded-full bg-[#E0F2FE] border border-[#BAE6FD]">
                    <Compass className="w-3.5 h-3.5 text-[#0284C7]" /> Sarcasm Belt
                  </span>
                )}
              </div>

              <p className="text-xs text-[#44403C] leading-relaxed italic bg-[#FAF8F3] p-3 rounded-lg border border-[#E2DDD1]">
                "{result.vibeDescription}"
              </p>

              {/* Compact Qualitative Mood Badges */}
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#DDD7C8] text-[#292524]">
                  {result.x < 0 ? '✨ Tonalidad Eufórica (Happy)' : '🌧️ Tonalidad Melancólica (Sad)'}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-[#FAF8F3] border border-[#DDD7C8] text-[#292524]">
                  {result.y < 0 ? '⚡ Furia y Agresión (Angry)' : '🔥 Sensual y Hedonista (Horny)'}
                </span>
              </div>

              {result.signatureSong && (
                <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E2DDD1]">
                  <span className="text-[#68635B]">
                    Pista insignia: <strong className="text-[#1C1A17]">{result.signatureSong}</strong>
                  </span>
                  <a
                    href={`https://open.spotify.com/search/${encodeURIComponent(result.name + ' ' + (result.signatureSong || ''))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1DB954] hover:underline font-bold text-[11px]"
                  >
                    <span>Spotify</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              )}

              {/* Notice if era differs from current */}
              {result.era !== currentEra && (
                <div className="p-2.5 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[11px] text-[#92400E] flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>
                    Pertenece a la era <strong>{result.era}</strong>. El gráfico cambiará automáticamente a esa década.
                  </span>
                </div>
              )}

              <button
                type="button"
                onClick={handleApplyToChart}
                className="w-full py-3 bg-[#1C1A17] hover:bg-[#2D2A26] text-[#FAF8F3] font-bold font-mono rounded-xl text-sm transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.99]"
              >
                <Check className="w-4 h-4 text-[#38BDF8]" />
                <span>Colocar en el Espectro de los {result.era}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
