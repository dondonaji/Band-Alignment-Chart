export type Era = '90s' | '00s' | '10s' | '20s';

export type QuadrantType =
  | 'Angry-Happy'
  | 'Angry-Sad'
  | 'Horny-Happy'
  | 'Horny-Sad'
  | 'Center';

export interface BandNode {
  id: string;
  name: string;
  era: Era;
  // Normalized coordinates from -100 to 100
  // x: -100 (Max Happy) to +100 (Max Sad)
  // y: -100 (Max Angry) to +100 (Max Horny)
  x: number;
  y: number;
  inSarcasmBelt?: boolean;
  signatureSong?: string;
  iconicAlbum?: string;
  vibeDescription: string;
  sarcasmScore?: number; // 0-100
  quadrant: QuadrantType;
  youtubeVideoId?: string;
  isUserAdded?: boolean;
  customReasoning?: {
    happySad?: string;
    angryHorny?: string;
    sarcasm?: string;
  };
}

export interface EraMeta {
  era: Era;
  displayTitle: string;
  cardinalSub: string;
  tagline: string;
  sarcasmBeltDescription: string;
  summary: string;
  dominantGenres: string[];
  highlightTrack: string;
}
