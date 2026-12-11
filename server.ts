import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent as required by skill guidelines
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback classifier dictionary for quick matches and offline resilience
const CURATED_ARTISTS_FALLBACK: Record<string, any> = {
  'the strokes': {
    name: 'The Strokes',
    era: '00s',
    primaryDecade: '2000s',
    x: -35,
    y: 45,
    inSarcasmBelt: false,
    sarcasmScore: 42,
    quadrant: 'Horny-Happy',
    vibeDescription: 'Cool NYC swagger, garage rock chic, late-night bar cigarettes and effortless bedroom charisma.',
    signatureSong: 'Last Nite',
    definingLyricsOrVibe: 'Last nite, she said: Oh baby I feel so down...',
    keyGenres: ['Indie Rock', 'Garage Rock Revival', 'Post-Punk Revival'],
    suggestedCardinalsReasoning: {
      happySad: 'Catchy, danceable guitar riffs and carefree rhythm leans slightly happy (-35).',
      angryHorny: 'Lofi seduction, velvet blazer allure, and basement party tension leans horny (+45).',
      sarcasm: 'Cool nonchalance, but more genuine garage swagger than pure parody.',
    },
  },
  'system of a down': {
    name: 'System of a Down',
    era: '00s',
    primaryDecade: '2000s',
    x: -20,
    y: -85,
    inSarcasmBelt: false,
    sarcasmScore: 68,
    quadrant: 'Angry-Happy',
    vibeDescription: 'Pure chaotic fury against imperialism mixed with circus polka breakdown hysteria.',
    signatureSong: 'Chop Suey!',
    definingLyricsOrVibe: 'WAKE UP! Grab a brush and put a little make-up!',
    keyGenres: ['Nu Metal', 'Alt Metal', 'Progressive Metal'],
    suggestedCardinalsReasoning: {
      happySad: 'Absurdist vocal humor keeps it slightly away from pure grim darkness (-20).',
      angryHorny: 'Unadulterated blistering political rage and blastbeats (-85).',
      sarcasm: 'Highly satirical lyrics about war, but raw anger overpowers pure cynicism.',
    },
  },
  'gorillaz': {
    name: 'Gorillaz',
    era: '00s',
    primaryDecade: '2000s',
    x: 0,
    y: 0,
    inSarcasmBelt: true,
    sarcasmScore: 92,
    quadrant: 'Center',
    vibeDescription: 'Postmodern animated primate satire of celebrity culture cruising through dystopian dub-pop.',
    signatureSong: 'Feel Good Inc.',
    definingLyricsOrVibe: 'Windmill, windmill for the land, turn forever hand in hand...',
    keyGenres: ['Alternative Rock', 'Trip Hop', 'Art Pop'],
    suggestedCardinalsReasoning: {
      happySad: 'Balanced melancholy and infectious groovy headbanging (0).',
      angryHorny: 'Cynical media critique without raw screaming (-5).',
      sarcasm: 'Literal cartoon avatar band created to mock MTV and commercial pop stardom — prime Sarcasm Belt!',
    },
  },
};

// POST /api/classify-artist
app.post('/api/classify-artist', async (req, res) => {
  const { artistName, requestedEra } = req.body;

  if (!artistName || typeof artistName !== 'string' || !artistName.trim()) {
    return res.status(400).json({ error: 'Debes ingresar el nombre de un artista o banda.' });
  }

  const cleanName = artistName.trim();
  const lowerKey = cleanName.toLowerCase();

  // Check instant fallback first if present
  if (CURATED_ARTISTS_FALLBACK[lowerKey]) {
    const cached = CURATED_ARTISTS_FALLBACK[lowerKey];
    if (requestedEra && ['90s', '00s', '10s', '20s'].includes(requestedEra)) {
      return res.json({ ...cached, era: requestedEra });
    }
    return res.json(cached);
  }

  // If Gemini is available, run prompt with structured JSON schema with a 3.5s timeout race
  if (ai) {
    try {
      const prompt = `You are an expert music critic analyzing a band/artist for an Alignment Chart meme with four cardinal axes:
- Horizontal Axis (X): HAPPY (-100) to SAD (+100). (e.g. -100 = ecstatic pop/punk sunshine, +100 = heartbreaking existential doom)
- Vertical Axis (Y): ANGRY (-100) to HORNY (+100). (e.g. -100 = screaming anti-establishment fury, +100 = sensual, libidinous, sleazy or seductive)
- Center Orbit: "SARCASM BELT" — bands that sit at an orbital radius ~25 to 55 from center AND exhibit heavy irony, deadpan sarcasm, cynicism, camp, or meta-commentary (like Cake, Hole, The Offspring, Blur, Weezer, LCD Soundsystem, Wet Leg, Father John Misty).

Target Artist/Band: "${cleanName}"
${requestedEra ? `User requested era constraint: ${requestedEra}` : ''}

Classify which primary era they most iconically represent:
- '90s' (1990-1999)
- '00s' (2000-2009)
- '10s' (2010-2019)
- '20s' (2020-2029)

Output X between -90 and 90, Y between -90 and 90.
Determine if inSarcasmBelt is true/false based on their vibe and radius.
Provide a funny, accurate, culturally perceptive 1-2 sentence vibe quote (in Spanish or bilingual Spanish/English) and explanation.`;

      const aiCallPromise = ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          systemInstruction:
            'You are a witty, music-encyclopedia curator for the ultimate Band Alignment Chart. Deliver humorous yet musically accurate cardinal classifications.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              era: { type: Type.STRING, description: 'One of: 90s, 00s, 10s, 20s' },
              primaryDecade: { type: Type.STRING },
              x: { type: Type.NUMBER, description: '-90 to 90 (negative=Happy, positive=Sad)' },
              y: { type: Type.NUMBER, description: '-90 to 90 (negative=Angry, positive=Horny)' },
              inSarcasmBelt: { type: Type.BOOLEAN },
              sarcasmScore: { type: Type.NUMBER, description: '0 to 100' },
              quadrant: {
                type: Type.STRING,
                description: 'One of: Angry-Happy, Angry-Sad, Horny-Happy, Horny-Sad, Center',
              },
              vibeDescription: { type: Type.STRING, description: 'Witty, insightful quip in Spanish' },
              signatureSong: { type: Type.STRING },
              definingLyricsOrVibe: { type: Type.STRING },
              keyGenres: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              suggestedCardinalsReasoning: {
                type: Type.OBJECT,
                properties: {
                  happySad: { type: Type.STRING },
                  angryHorny: { type: Type.STRING },
                  sarcasm: { type: Type.STRING },
                },
                required: ['happySad', 'angryHorny', 'sarcasm'],
              },
            },
            required: [
              'name',
              'era',
              'primaryDecade',
              'x',
              'y',
              'inSarcasmBelt',
              'sarcasmScore',
              'quadrant',
              'vibeDescription',
              'signatureSong',
              'definingLyricsOrVibe',
              'keyGenres',
              'suggestedCardinalsReasoning',
            ],
          },
        },
      });

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('AI request timeout')), 3500)
      );

      const response: any = await Promise.race([aiCallPromise, timeoutPromise]);

      if (response && response.text) {
        const parsed = JSON.parse(response.text);
        let validEra = parsed.era;
        if (!['90s', '00s', '10s', '20s'].includes(validEra)) {
          validEra = requestedEra || '00s';
        }
        parsed.era = validEra;
        return res.json(parsed);
      }
    } catch (err: any) {
      console.warn('Gemini classification fallback triggered:', err?.message || err);
      // Fall through to algorithmic calculation below
    }
  }

  // Heuristic algorithmic fallback if API is unreachable or limits hit
  const hash = cleanName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const normalizedX = ((hash % 140) - 70); // -70 to +70
  const normalizedY = (((hash * 7) % 140) - 70); // -70 to +70
  const dist = Math.hypot(normalizedX, normalizedY);
  const inBelt = dist >= 25 && dist <= 55 && (hash % 2 === 0);

  const eraAssigned = requestedEra || (hash % 4 === 0 ? '90s' : hash % 4 === 1 ? '00s' : hash % 4 === 2 ? '10s' : '20s');

  let quad = 'Center';
  if (normalizedY < -15 && normalizedX < -15) quad = 'Angry-Happy';
  else if (normalizedY < -15 && normalizedX > 15) quad = 'Angry-Sad';
  else if (normalizedY > 15 && normalizedX < -15) quad = 'Horny-Happy';
  else if (normalizedY > 15 && normalizedX > 15) quad = 'Horny-Sad';

  return res.json({
    name: cleanName,
    era: eraAssigned,
    primaryDecade: eraAssigned === '90s' ? '1990s' : eraAssigned === '00s' ? '2000s' : eraAssigned === '10s' ? '2010s' : '2020s',
    x: normalizedX,
    y: normalizedY,
    inSarcasmBelt: inBelt,
    sarcasmScore: inBelt ? 85 : 35,
    quadrant: quad,
    vibeDescription: `Posicionamiento calculado para ${cleanName}: coordenadas sonoras en el espectro ${quad}.`,
    signatureSong: 'Pista insignia',
    definingLyricsOrVibe: 'Riffs icónicos y estética generacional.',
    keyGenres: ['Alternative', 'Rock', 'Pop'],
    suggestedCardinalsReasoning: {
      happySad: normalizedX < 0 ? 'Tonalidad con energía optimista y enérgica' : 'Texturas sombrías y reflexivas',
      angryHorny: normalizedY < 0 ? 'Distorsión y urgencia vocal combativa' : 'Groove envolvente y sensualidad rítmica',
      sarcasm: inBelt ? 'Encaja dentro de la órbita del Sarcasm Belt por su tono irónico.' : 'Directo y sin filtro irónico.',
    },
  });
});

// Vite middleware in dev or static serve in prod
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

app.listen(PORT, () => {
  console.log(`Band Alignment Server running on http://0.0.0.0:${PORT}`);
});
