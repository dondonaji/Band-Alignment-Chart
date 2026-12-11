import { Era } from '../types/chart';

export interface EmotionalTour {
  id: string;
  era: Era;
  title: string;
  subtitle: string;
  description: string;
  bandIds: string[];
}

export const ERA_TOURS: Record<Era, EmotionalTour[]> = {
  '90s': [
    {
      id: 'tour-sarcasm-90s',
      era: '90s',
      title: 'Órbita del Sarcasmo',
      subtitle: 'Cinismo Slacker & Meta-ironía',
      description: 'El legendario cinturón: del deadpan con trompetas de Cake al desencanto pop de Blur y Nirvana.',
      bandIds: ['90s-cake', '90s-hole', '90s-offspring', '90s-cranberries', '90s-blur', '90s-nirvana', '90s-eels'],
    },
    {
      id: 'tour-fury-to-catharsis-90s',
      era: '90s',
      title: 'Furia & Catarsis',
      subtitle: 'De la Rabia Política al Grunge Sagrado',
      description: 'Un recorrido vertical desde la trinchera combativa de RATM pasando por Soundgarden hasta la oscuridad de Alice in Chains.',
      bandIds: ['90s-ratm', '90s-bad-religion', '90s-deftones', '90s-tool', '90s-alice-in-chains', '90s-soundgarden'],
    },
    {
      id: 'tour-hedonism-90s',
      era: '90s',
      title: 'Hedonismo Subterráneo',
      subtitle: 'Slap de Bajo, Playa & Descaro',
      description: 'De la energía traviesa de Blink-182 y RHCP al ska veraniego de Sublime y la irreverencia de Bloodhound Gang.',
      bandIds: ['90s-blink-182', '90s-rhcp', '90s-weezer', '90s-sublime', '90s-bloodhound-gang', '90s-morphine'],
    },
    {
      id: 'tour-melancholy-90s',
      era: '90s',
      title: 'Lluvia & Nocturnidad',
      subtitle: 'El Lado Este: Melancolía Pura',
      description: 'Atmósferas lentas y cinematográficas: Mazzy Star, Portishead, Garbage, The Cure e industrial con NIN.',
      bandIds: ['90s-mazzy-star', '90s-portishead', '90s-garbage', '90s-the-cure', '90s-nin'],
    },
  ],
  '00s': [
    {
      id: 'tour-nyc-garage-00s',
      era: '00s',
      title: 'Revolución Garage & Dance-Punk',
      subtitle: 'Chaquetas de Cuero & Noches en Manhattan',
      description: 'La arrogancia cool de The Strokes cruzada con la pista de baile de Franz Ferdinand, LCD y The White Stripes.',
      bandIds: ['00s-strokes', '00s-white-stripes', '00s-franz-ferdinand', '00s-lcd-soundsystem', '00s-yeah-yeah-yeahs', '00s-the-hives'],
    },
    {
      id: 'tour-angst-drama-00s',
      era: '00s',
      title: 'Catarsis Emo & Nu-Metal',
      subtitle: 'Delineador, Angustia & Coros Teatrales',
      description: 'La furia caótica de SOAD y Slipknot fusionada con el drama operístico de My Chemical Romance y Muse.',
      bandIds: ['00s-soad', '00s-slipknot', '00s-linkin-park', '00s-mcr', '00s-evanescence', '00s-muse'],
    },
    {
      id: 'tour-indie-heartbreak-00s',
      era: '00s',
      title: 'Lágrimas Indie & Acústica',
      subtitle: 'Separaciones en Otoño',
      description: 'Guitarras íntimas y pianos que marcaron una época: Death Cab for Cutie, Bright Eyes, Coldplay e Interpol.',
      bandIds: ['00s-coldplay', '00s-death-cab', '00s-bright-eyes', '00s-interpol'],
    },
  ],
  '10s': [
    {
      id: 'tour-psych-groove-10s',
      era: '10s',
      title: 'Psicodelia & Líbido Nocturna',
      subtitle: 'Sintetizadores, Gomina & Pista de Baile',
      description: 'El bajo sensual de Kevin Parker en Tame Impala, el glamour de Arctic Monkeys AM y el pop hipnótico de Glass Animals.',
      bandIds: ['10s-tame-impala', '10s-arctic-monkeys-am', '10s-glass-animals', '10s-1975', '10s-mac-demarco'],
    },
    {
      id: 'tour-post-punk-rage-10s',
      era: '10s',
      title: 'Post-Punk & Conmoción',
      subtitle: 'Furia Directa al Mentón',
      description: 'El rugido obrero y empático de IDLES, el ruido visceral de Royal Blood y la anarquía digital de Death Grips.',
      bandIds: ['10s-idles', '10s-royal-blood', '10s-death-grips', '10s-pup'],
    },
    {
      id: 'tour-sad-girl-10s',
      era: '10s',
      title: 'Cámara Lenta & Melancolía',
      subtitle: 'Nostalgia Cinematográfica',
      description: 'El dolor bailable de Mitski, la poesía retro de Lana Del Rey y el susurro acústico de Sufjan Stevens y CAS.',
      bandIds: ['10s-mitski', '10s-lana-del-rey', '10s-cigarettes-after-sex', '10s-sufjan-stevens'],
    },
  ],
  '20s': [
    {
      id: 'tour-deadpan-sarcasm-20s',
      era: '20s',
      title: 'Sarcasmo Británico & Post-Punk',
      subtitle: 'Tumbonas, Monólogos & Groove Seco',
      description: 'De las frases legendarias de Wet Leg a la sátira social mordaz de Yard Act y English Teacher.',
      bandIds: ['20s-wet-leg', '20s-yard-act', '20s-english-teacher', '20s-dry-cleaning', '20s-kneecap'],
    },
    {
      id: 'tour-sweat-energy-20s',
      era: '20s',
      title: 'Mosh Pits de Color & Furor',
      subtitle: 'Renacimiento Hardcore & Glamour',
      description: 'La energía arrolladora de Turnstile con Amyl and the Sniffers y la catarsis sexual rockera de Måneskin.',
      bandIds: ['20s-turnstile', '20s-amyl-and-the-sniffers', '20s-maneskin', '20s-knocked-loose'],
    },
    {
      id: 'tour-sad-supergroups-20s',
      era: '20s',
      title: 'Tristeza Generacional & Belleza',
      subtitle: 'Supergrupos & Desgarro Poético',
      description: 'La colisión armónica de boygenius, el pop-punk catártico de Olivia Rodrigo y el luto de Phoebe Bridgers.',
      bandIds: ['20s-boygenius', '20s-olivia-rodrigo', '20s-phoebe-bridgers', '20s-chappell-roan', '20s-last-dinner-party'],
    },
  ],
};
