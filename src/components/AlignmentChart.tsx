import React, { useRef, useState, useMemo } from 'react';
import { BandNode, Era } from '../types/chart';
import { EmotionalTour } from '../data/toursData';
import { sound } from '../utils/audioVibes';
import { BandHoverCard } from './BandHoverCard';
import { Compass, Sparkles } from 'lucide-react';

interface AlignmentChartProps {
  era: Era;
  bands: BandNode[];
  selectedBand: BandNode | null;
  onSelectBand: (band: BandNode) => void;
  filterQuery: string;
  activeTour: EmotionalTour | null;
}

export const AlignmentChart: React.FC<AlignmentChartProps> = ({
  era,
  bands,
  selectedBand,
  onSelectBand,
  filterQuery,
  activeTour,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Hover Popover State
  const [hoveredBand, setHoveredBand] = useState<BandNode | null>(null);
  const [hoverPosition, setHoverPosition] = useState<{ x: number; y: number } | null>(null);
  const hoverTimeoutRef = useRef<any>(null);

  // SVG coordinate bounds: virtual canvas from -500 to 500
  const CHART_SIZE = 1000;
  const HALF_SIZE = CHART_SIZE / 2; // 500

  // Filter bands according to search query
  const queryLower = filterQuery.trim().toLowerCase();

  // Convert -100..100 normalized coordinate to SVG canvas coordinate (-420..420)
  const toSvgCoords = (nx: number, ny: number) => {
    const scale = 4.15; // Max radius ~415 within 500
    return {
      x: nx * scale,
      y: ny * scale,
    };
  };

  // Build SVG path string for active tour constellation
  const tourPathD = useMemo(() => {
    if (!activeTour || activeTour.bandIds.length < 2) return '';
    const points = activeTour.bandIds
      .map((id) => bands.find((b) => b.id === id))
      .filter((b): b is BandNode => Boolean(b))
      .map((b) => toSvgCoords(b.x, b.y));

    if (points.length < 2) return '';
    return points.reduce((acc, pt, idx) => {
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      return `${acc} L ${pt.x} ${pt.y}`;
    }, '');
  }, [activeTour, bands]);

  // Hover Popover Management
  const handleBandMouseEnter = (band: BandNode) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (!containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const { x: svgX, y: svgY } = toSvgCoords(band.x, band.y);

    const scale = containerRect.width / CHART_SIZE;
    const centerX = containerRect.width / 2;
    const centerY = containerRect.height / 2;

    const pixelX = centerX + svgX * scale;
    const pixelY = centerY + svgY * scale;

    const clampedX = Math.max(165, Math.min(containerRect.width - 165, pixelX));
    const showBelow = pixelY < 230;
    const clampedY = showBelow
      ? Math.min(containerRect.height - 30, pixelY + 280)
      : Math.max(10, pixelY - 10);

    setHoveredBand(band);
    setHoverPosition({ x: clampedX, y: clampedY });
  };

  const handleBandMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredBand(null);
    }, 350);
  };

  const handleCardMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleCardMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredBand(null);
    }, 250);
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      {/* 
        Seamless Chart Surface:
        No hard JPEG box border! The emotional gradients diffuse smoothly 
        into the background flat paper (#F4F1EA).
      */}
      <div
        ref={containerRef}
        className="w-full max-w-3xl aspect-square relative select-none touch-pan-y overflow-visible"
      >
        <svg
          ref={svgRef}
          viewBox={`-${HALF_SIZE} -${HALF_SIZE} ${CHART_SIZE} ${CHART_SIZE}`}
          className="w-full h-full block overflow-visible"
        >
          <defs>
            {/* 
              Diffuse Emotional Color Gradients:
              Radiating from poles and softly bleeding into the #F4F1EA paper substrate
            */}
            {/* Top: ANGRY (Vermilion / Crimson mist) */}
            <radialGradient id="diffuse-angry" cx="50%" cy="8%" r="62%">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#FB7185" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0" />
            </radialGradient>

            {/* Bottom: HORNY (Chartreuse / Electric Lime mist) */}
            <radialGradient id="diffuse-horny" cx="50%" cy="92%" r="62%">
              <stop offset="0%" stopColor="#84CC16" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#A3E635" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0" />
            </radialGradient>

            {/* Left: HAPPY (Sunburst Amber / Honey Gold mist) */}
            <radialGradient id="diffuse-happy" cx="8%" cy="50%" r="62%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0" />
            </radialGradient>

            {/* Right: SAD (Twilight Indigo / Midnight Violet mist) */}
            <radialGradient id="diffuse-sad" cx="92%" cy="50%" r="62%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#818CF8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0" />
            </radialGradient>

            {/* Sarcasm Belt Glow Filter */}
            <filter id="belt-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Base Diffuse Emotional Atmosphere blending into paper */}
          <rect x={-HALF_SIZE} y={-HALF_SIZE} width={CHART_SIZE} height={CHART_SIZE} fill="#F4F1EA" />
          <rect x={-HALF_SIZE} y={-HALF_SIZE} width={CHART_SIZE} height={CHART_SIZE} fill="url(#diffuse-angry)" />
          <rect x={-HALF_SIZE} y={-HALF_SIZE} width={CHART_SIZE} height={CHART_SIZE} fill="url(#diffuse-horny)" />
          <rect x={-HALF_SIZE} y={-HALF_SIZE} width={CHART_SIZE} height={CHART_SIZE} fill="url(#diffuse-happy)" />
          <rect x={-HALF_SIZE} y={-HALF_SIZE} width={CHART_SIZE} height={CHART_SIZE} fill="url(#diffuse-sad)" />

          {/* 2. Soft Cartographic Axis Dividers (Hairline, zero box frame) */}
          <line
            x1={-HALF_SIZE + 60}
            y1={0}
            x2={HALF_SIZE - 60}
            y2={0}
            stroke="#1C1A17"
            strokeWidth="0.8"
            strokeDasharray="4 8"
            strokeOpacity="0.22"
          />
          <line
            x1={0}
            y1={-HALF_SIZE + 60}
            x2={0}
            y2={HALF_SIZE - 60}
            stroke="#1C1A17"
            strokeWidth="0.8"
            strokeDasharray="4 8"
            strokeOpacity="0.22"
          />

          {/* Delicate concentric range guides */}
          <circle cx="0" cy="0" r="140" fill="none" stroke="#1C1A17" strokeWidth="0.6" strokeDasharray="3 8" strokeOpacity="0.12" />
          <circle cx="0" cy="0" r="390" fill="none" stroke="#1C1A17" strokeWidth="0.6" strokeDasharray="4 10" strokeOpacity="0.1" />

          {/* 3. Integrated Clean Decade Watermark Emblem */}
          <g transform="translate(0, 8)" opacity="0.16">
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#1C1A17"
              fontSize="120"
              fontFamily="Fraunces, serif"
              fontWeight="900"
              letterSpacing="-0.04em"
            >
              {era}
            </text>
          </g>

          {/* 4. PERMANENT SARCASM BELT (Curated celestial orbital ring) */}
          <ellipse
            cx="0"
            cy="0"
            rx="275"
            ry="245"
            fill="none"
            stroke="#06B6D4"
            strokeWidth="32"
            strokeOpacity="0.28"
            filter="url(#belt-glow)"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="275"
            ry="245"
            fill="none"
            stroke="#0891B2"
            strokeWidth="1.5"
            strokeDasharray="6 4"
            strokeOpacity="0.6"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="250"
            ry="222"
            fill="none"
            stroke="#0E7490"
            strokeWidth="0.6"
            strokeDasharray="2 6"
            strokeOpacity="0.3"
          />

          {/* Permanent Sarcasm Belt Tilted Callout */}
          <g transform="translate(-230, 240) rotate(-42)">
            <text
              x="0"
              y="0"
              fill="#0891B2"
              fontSize="20"
              fontFamily="Fraunces, serif"
              fontStyle="italic"
              fontWeight="700"
              letterSpacing="0.06em"
              opacity="0.85"
            >
              sarcasm belt
            </text>
          </g>

          {/* 5. Cardinal Axes Lettering (Clean, spaced, zero relief effect) */}
          {/* Top: ANGRY */}
          <text
            x="0"
            y={-HALF_SIZE + 45}
            textAnchor="middle"
            fill="#E11D48"
            fontSize="28"
            fontFamily="Fraunces, serif"
            fontWeight="900"
            letterSpacing="0.18em"
          >
            ANGRY
          </text>

          {/* Bottom: HORNY */}
          <text
            x="0"
            y={HALF_SIZE - 25}
            textAnchor="middle"
            fill="#4D7C0F"
            fontSize="28"
            fontFamily="Fraunces, serif"
            fontWeight="900"
            letterSpacing="0.18em"
          >
            HORNY
          </text>

          {/* Left: HAPPY */}
          <g transform={`translate(${-HALF_SIZE + 40}, 0) rotate(-90)`}>
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#D97706"
              fontSize="28"
              fontFamily="Fraunces, serif"
              fontWeight="900"
              letterSpacing="0.18em"
            >
              HAPPY
            </text>
          </g>

          {/* Right: SAD */}
          <g transform={`translate(${HALF_SIZE - 40}, 0) rotate(90)`}>
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#4338CA"
              fontSize="28"
              fontFamily="Fraunces, serif"
              fontWeight="900"
              letterSpacing="0.18em"
            >
              SAD
            </text>
          </g>

          {/* 6. Active Tour Constellation Path */}
          {tourPathD && (
            <path
              d={tourPathD}
              fill="none"
              stroke="#0E7490"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeOpacity="0.85"
              className="animate-pulse-subtle"
            />
          )}

          {/* 7. Bands (Clean crisp flat typography, NO tacky emboss / relief shadow) */}
          {bands.map((band) => {
            const { x: svgX, y: svgY } = toSvgCoords(band.x, band.y);
            const isSelected = selectedBand?.id === band.id;
            const isHovered = hoveredBand?.id === band.id;
            const isBeltBand = Boolean(band.inSarcasmBelt);

            // Tour constellation member logic
            const isTourMember = activeTour ? activeTour.bandIds.includes(band.id) : true;
            const tourIndex = activeTour ? activeTour.bandIds.indexOf(band.id) : -1;

            // Search query matching
            const isMatchedByQuery = queryLower
              ? band.name.toLowerCase().includes(queryLower) ||
                band.signatureSong?.toLowerCase().includes(queryLower)
              : true;

            const nodeOpacity = isMatchedByQuery && isTourMember ? 1 : 0.28;

            const words = band.name.split(' ');
            const shouldSplit = words.length > 1 && band.name.length > 9;
            const line1 = shouldSplit ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : band.name;
            const line2 = shouldSplit ? words.slice(Math.ceil(words.length / 2)).join(' ') : null;

            return (
              <g
                key={band.id}
                transform={`translate(${svgX}, ${svgY})`}
                opacity={nodeOpacity}
                onMouseEnter={() => handleBandMouseEnter(band)}
                onMouseLeave={handleBandMouseLeave}
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playQuadrantChord(band.quadrant);
                  onSelectBand(band);
                  setHoveredBand(null);
                }}
                className={`cursor-pointer transition-transform duration-150 ${
                  isSelected || isHovered ? 'scale-110' : 'hover:scale-105'
                }`}
              >
                {/* Touch Hitbox */}
                <circle cx="0" cy="0" r="32" fill="transparent" />

                {/* Tour sequence step counter badge */}
                {tourIndex >= 0 && (
                  <g transform="translate(-16, -18)">
                    <circle cx="0" cy="0" r="8.5" fill="#0E7490" />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="#FAF8F3"
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      {tourIndex + 1}
                    </text>
                  </g>
                )}

                {/* Selection & Search Halo */}
                {(isSelected || isHovered) && (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r="34"
                      fill="none"
                      stroke="#06B6D4"
                      strokeWidth="2"
                      strokeOpacity="0.75"
                      className="animate-ping"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="28"
                      fill="#06B6D4"
                      fillOpacity="0.18"
                      stroke="#0891B2"
                      strokeWidth="1.5"
                    />
                  </>
                )}

                {/* Anchor Pin Dot (Crisp, flat cartographic dot) */}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? "4" : "3"}
                  fill={isSelected ? "#0891B2" : band.isUserAdded ? "#B45309" : "#1C1A17"}
                />

                {/* User added badge icon */}
                {band.isUserAdded && (
                  <circle
                    cx="12"
                    cy="-12"
                    r="4.5"
                    fill="#D97706"
                  />
                )}

                {/* Sarcasm Belt orbital halo */}
                {isBeltBand && (
                  <circle
                    cx="0"
                    cy="0"
                    r="22"
                    fill="none"
                    stroke="#0891B2"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    opacity="0.5"
                    className="animate-spin-slow"
                  />
                )}

                {/* 
                  Clean Flat Band Typography:
                  Pure ink, zero drop shadow / relief effect!
                */}
                {line2 ? (
                  <text
                    x="0"
                    y="-7"
                    textAnchor="middle"
                    fill={isSelected || isHovered ? '#0891B2' : band.isUserAdded ? '#92400E' : '#1C1A17'}
                    fontSize={isSelected ? '20' : '18.5'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight={isSelected ? '800' : '700'}
                    className="select-none pointer-events-none"
                  >
                    <tspan x="0" dy="0">{line1}</tspan>
                    <tspan x="0" dy="18">{line2}</tspan>
                  </text>
                ) : (
                  <text
                    x="0"
                    y="13"
                    textAnchor="middle"
                    fill={isSelected || isHovered ? '#0891B2' : band.isUserAdded ? '#92400E' : '#1C1A17'}
                    fontSize={isSelected ? '20' : '18.5'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight={isSelected ? '800' : '700'}
                    className="select-none pointer-events-none"
                  >
                    {band.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Embedded YouTube & Spotify Hover Popover Window */}
        {hoveredBand && hoverPosition && (
          <BandHoverCard
            band={hoveredBand}
            position={hoverPosition}
            onClose={() => setHoveredBand(null)}
            onOpenDetails={() => {
              onSelectBand(hoveredBand);
              setHoveredBand(null);
            }}
            onMouseEnter={handleCardMouseEnter}
            onMouseLeave={handleCardMouseLeave}
          />
        )}
      </div>

      {/* Seamless Editorial Sarcasm Belt Explanation & Pole Guides */}
      <div className="w-full max-w-2xl mt-4 px-2 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#78716C] gap-3 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#0891B2] shrink-0" />
          <span className="text-[11px] leading-relaxed text-[#57534E]">
            <strong className="text-[#0E7490]">Sarcasm Belt:</strong> La órbita central donde convergen la autoironía, el desapego slacker y el cinismo lírico.
          </span>
        </div>
        <div className="text-[11px] text-[#8A847A] shrink-0 font-medium">
          Toca cualquier banda para escuchar
        </div>
      </div>
    </div>
  );
};
