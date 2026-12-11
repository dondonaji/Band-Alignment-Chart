import React, { useState } from 'react';
import { BandNode } from '../types/chart';
import { sound } from '../utils/audioVibes';
import { X, ArrowRightLeft, Sparkles, Compass } from 'lucide-react';

interface BandComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseBand: BandNode | null;
  allBands: BandNode[];
}

export const BandComparisonModal: React.FC<BandComparisonModalProps> = ({
  isOpen,
  onClose,
  baseBand,
  allBands,
}) => {
  const [targetBandId, setTargetBandId] = useState<string>(
    allBands.find((b) => b.id !== baseBand?.id)?.id || ''
  );

  if (!isOpen || !baseBand) return null;

  const targetBand = allBands.find((b) => b.id === targetBandId);

  // Compute differences
  const dx = targetBand ? targetBand.x - baseBand.x : 0;
  const dy = targetBand ? targetBand.y - baseBand.y : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white font-display">Comparador de Espectro</h2>
          </div>
          <button
            onClick={() => {
              sound.playTap();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {/* Select other band */}
          <div>
            <label className="block text-xs font-mono text-slate-400 mb-1.5">
              Comparar <strong>{baseBand.name}</strong> con:
            </label>
            <select
              value={targetBandId}
              onChange={(e) => {
                sound.playTap();
                setTargetBandId(e.target.value);
              }}
              className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs font-medium focus:outline-none focus:border-cyan-400"
            >
              {allBands
                .filter((b) => b.id !== baseBand.id)
                .map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.era})
                  </option>
                ))}
            </select>
          </div>

          {targetBand && (
            <div className="space-y-3 pt-2">
              {/* Cards Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                {/* Band 1 */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="font-mono text-[10px] text-cyan-400 block">ERA {baseBand.era}</span>
                  <h4 className="font-bold text-white text-sm font-display truncate">{baseBand.name}</h4>
                  <div className="text-[10px] font-mono text-slate-300">
                    <div>{baseBand.x < 0 ? '✨ Happy' : '🌧️ Sad'} · {baseBand.y < 0 ? '⚡ Angry' : '🔥 Horny'}</div>
                  </div>
                  {baseBand.inSarcasmBelt && (
                    <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 font-mono">
                      En Sarcasm Belt
                    </span>
                  )}
                </div>

                {/* Band 2 */}
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <span className="font-mono text-[10px] text-cyan-400 block">ERA {targetBand.era}</span>
                  <h4 className="font-bold text-white text-sm font-display truncate">{targetBand.name}</h4>
                  <div className="text-[10px] font-mono text-slate-300">
                    <div>{targetBand.x < 0 ? '✨ Happy' : '🌧️ Sad'} · {targetBand.y < 0 ? '⚡ Angry' : '🔥 Horny'}</div>
                  </div>
                  {targetBand.inSarcasmBelt && (
                    <span className="inline-block px-1.5 py-0.5 rounded text-[10px] bg-cyan-950 text-cyan-300 font-mono">
                      En Sarcasm Belt
                    </span>
                  )}
                </div>
              </div>

              {/* Analysis Comparison Verdict */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-cyan-500/30 text-xs text-slate-300 space-y-2">
                <span className="font-mono font-bold text-cyan-400 text-[11px] block uppercase">
                  Veredicto de Alineación Cardinal:
                </span>
                <p>
                  • <strong>{dx > 0 ? targetBand.name : baseBand.name}</strong> es más{' '}
                  <span className="text-purple-400 font-bold">triste / melancólico (SAD)</span> por un margen de {Math.abs(dx)} puntos.
                </p>
                <p>
                  • <strong>{dy > 0 ? targetBand.name : baseBand.name}</strong> es más{' '}
                  <span className="text-emerald-400 font-bold">sensual / hedonista (HORNY)</span> por un margen de {Math.abs(dy)} puntos (mientras que{' '}
                  <strong>{dy > 0 ? baseBand.name : targetBand.name}</strong> canaliza más{' '}
                  <span className="text-rose-400 font-bold">furia visceral (ANGRY)</span>).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
