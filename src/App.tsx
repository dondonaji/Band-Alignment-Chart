/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BandNode, Era } from './types/chart';
import { INITIAL_BANDS, ERA_METADATA } from './data/bandsData';
import { EmotionalTour } from './data/toursData';
import { Header } from './components/Header';
import { ExplorationBar } from './components/ExplorationBar';
import { AlignmentChart } from './components/AlignmentChart';
import { MusicPlayerDock } from './components/MusicPlayerDock';
import { ArtistClassifierModal } from './components/ArtistClassifierModal';
import { TasteQuizModal } from './components/TasteQuizModal';
import { AboutModal } from './components/AboutModal';
import { BandComparisonModal } from './components/BandComparisonModal';
import { Footer } from './components/Footer';
import { Sparkles } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'band_alignment_chart_custom_bands_v3';

export default function App() {
  const [currentEra, setCurrentEra] = useState<Era>('90s');
  const [bands, setBands] = useState<BandNode[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          const customUserBands = parsed.filter((b: BandNode) => b.isUserAdded);
          return [...INITIAL_BANDS, ...customUserBands];
        }
      } catch (e) {
        console.warn('Could not parse stored bands', e);
      }
    }
    return INITIAL_BANDS;
  });

  // Active playing band in dock
  const [activeBand, setActiveBand] = useState<BandNode | null>(() => {
    return INITIAL_BANDS.find((b) => b.id === '90s-nirvana') || null;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTour, setActiveTour] = useState<EmotionalTour | null>(null);

  // Modals state
  const [isClassifierOpen, setIsClassifierOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [comparisonBaseBand, setComparisonBaseBand] = useState<BandNode | null>(null);

  // Success toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 4000);
  };

  // Sync custom bands to LocalStorage
  useEffect(() => {
    try {
      const userAddedBands = bands.filter((b) => b.isUserAdded);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(userAddedBands));
    } catch (e) {
      console.warn('Storage quota exceeded or unavailable', e);
    }
  }, [bands]);

  // When era switches, reset tour and pick era anchor
  const handleEraChange = (era: Era) => {
    setCurrentEra(era);
    setActiveTour(null);
    setSearchQuery('');
    const firstEraBand = bands.find((b) => b.era === era);
    if (firstEraBand) {
      setActiveBand(firstEraBand);
    }
  };

  // When a tour is picked, queue up the first band of that tour
  const handleSelectTour = (tour: EmotionalTour | null) => {
    setActiveTour(tour);
    if (tour && tour.bandIds.length > 0) {
      const firstTourBand = bands.find((b) => b.id === tour.bandIds[0]);
      if (firstTourBand) {
        setActiveBand(firstTourBand);
      }
    }
  };

  // Current era bands
  const eraBands = bands.filter((b) => b.era === currentEra);

  // Handler for placing artist (from Classifier modal)
  const handlePlaceArtist = (newBand: BandNode, targetEra: Era) => {
    if (targetEra !== currentEra) {
      setCurrentEra(targetEra);
      setActiveTour(null);
    }

    setBands((prev) => {
      const filtered = prev.filter((b) => b.id !== newBand.id);
      return [...filtered, newBand];
    });

    setActiveBand(newBand);
    showToast(`¡${newBand.name} anclado en el espectro de los ${targetEra}!`);
  };

  // Handler for User Pin from quiz
  const handleAddUserPin = (pin: BandNode) => {
    setBands((prev) => [...prev.filter((b) => b.id !== pin.id), pin]);
    setActiveBand(pin);
    showToast(`¡${pin.name} fijado en tu atlas!`);
  };

  return (
    <div className="min-h-full flex flex-col bg-[#F4F1EA] text-[#1C1A17] font-sans selection:bg-[#06B6D4]/25 selection:text-[#0E7490]">
      {/* Top Header with Unified Decade Switcher */}
      <Header
        currentEra={currentEra}
        onSelectEra={handleEraChange}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenClassifier={() => setIsClassifierOpen(true)}
      />

      {/* Main Seamless Chart Experience */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 flex flex-col items-center gap-4">
        {/* Compact Exploration Strip (Search + Mixtapes) */}
        <ExplorationBar
          era={currentEra}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeTour={activeTour}
          onSelectTour={handleSelectTour}
        />

        {/* Seamless Diffuse Alignment Chart (No hard box border, diffuse gradients into paper) */}
        <AlignmentChart
          era={currentEra}
          bands={eraBands}
          selectedBand={activeBand}
          onSelectBand={(band) => setActiveBand(band)}
          filterQuery={searchQuery}
          activeTour={activeTour}
        />
      </main>

      {/* Persistent Editorial Music Player Dock */}
      <MusicPlayerDock
        currentBand={activeBand}
        onClose={() => setActiveBand(null)}
        onSelectBand={(band) => setActiveBand(band)}
        eraBands={eraBands}
        activeTourBandIds={activeTour?.bandIds}
      />

      {/* Artist Classifier Modal */}
      <ArtistClassifierModal
        isOpen={isClassifierOpen}
        onClose={() => setIsClassifierOpen(false)}
        currentEra={currentEra}
        onPlaceArtist={handlePlaceArtist}
      />

      {/* Taste Quiz Modal */}
      <TasteQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        currentEra={currentEra}
        onAddUserPin={handleAddUserPin}
      />

      {/* Original Meme About Modal */}
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      {/* Band Comparison Modal */}
      <BandComparisonModal
        isOpen={Boolean(comparisonBaseBand)}
        onClose={() => setComparisonBaseBand(null)}
        baseBand={comparisonBaseBand}
        allBands={eraBands}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-4 z-50 p-3 bg-[#1C1A17] border border-[#3D3A35] text-[#FAF8F3] text-xs font-mono rounded-xl shadow-xl flex items-center gap-2 animate-fade-in">
          <Sparkles className="w-4 h-4 text-[#38BDF8] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Clean Editorial Footer */}
      <Footer />
    </div>
  );
}
