import React from 'react';
import { sound } from '../utils/audioVibes';
import { Search, X, Filter } from 'lucide-react';

interface FilterBarProps {
  filterQuery: string;
  onFilterChange: (query: string) => void;
  selectedQuadrant: string;
  onQuadrantChange: (quadrant: string) => void;
}

const QUADRANTS = [
  { id: 'all', label: 'Todas' },
  { id: 'sarcasm', label: 'Sarcasm Belt' },
  { id: 'Angry-Happy', label: 'Angry / Happy' },
  { id: 'Angry-Sad', label: 'Angry / Sad' },
  { id: 'Horny-Happy', label: 'Horny / Happy' },
  { id: 'Horny-Sad', label: 'Horny / Sad' },
];

export const FilterBar: React.FC<FilterBarProps> = ({
  filterQuery,
  onFilterChange,
  selectedQuadrant,
  onQuadrantChange,
}) => {
  return (
    <div className="w-full max-w-3xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
      {/* Live search input */}
      <div className="relative flex-1">
        <input
          type="text"
          value={filterQuery}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Buscar banda o canción en esta era..."
          className="w-full pl-9 pr-8 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-colors font-medium"
        />
        <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
        {filterQuery && (
          <button
            onClick={() => {
              sound.playTap();
              onFilterChange('');
            }}
            className="absolute right-2.5 top-2.5 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Quadrants filter chips */}
      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
        <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0 ml-1 hidden sm:block" />
        {QUADRANTS.map((quad) => {
          const isActive = selectedQuadrant === quad.id;
          return (
            <button
              key={quad.id}
              onClick={() => {
                sound.playTap();
                onQuadrantChange(quad.id);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-mono whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-slate-100 text-slate-950 font-bold'
                  : 'bg-slate-900 border border-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              {quad.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
