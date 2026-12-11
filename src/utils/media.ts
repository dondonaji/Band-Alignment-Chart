import { BandNode } from '../types/chart';

// Curated high-quality official YouTube video IDs for instant zero-latency loading
export const ICONIC_YOUTUBE_IDS: Record<string, string> = {
  // 90s
  '90s-ratm': 'bWXazVhlyxQ', // Killing in the Name
  '90s-nirvana': 'hTWKbfoikeg', // Smells Like Teen Spirit
  '90s-radiohead': '1uYWYWPc9HU', // Karma Police
  '90s-cake': '0pDA3396Wvp', // The Distance
  '90s-hole': 'O3dWBLoU--E', // Celebrity Skin
  '90s-offspring': 'altmbfpnh00', // Pretty Fly
  '90s-cranberries': '6Ejga4kJUts', // Zombie
  '90s-blur': 'SSbBvKaM6sk', // Song 2
  '90s-weezer': 'ENXvZ9YRjbo', // Say It Ain't So
  '90s-deftones': 'XOzs1FehYOA', // My Own Summer
  '90s-tool': 'nspxAG12Cpc', // Sober
  '90s-alice-in-chains': 'Nco_kh8xJjc', // Would?
  '90s-smashing-pumpkins': '4aeETEoNfOg', // 1979
  '90s-green-day': 'NUTGr5t3Mo8', // Basket Case
  '90s-blink-182': 'K7l5ZeVVoCA', // What's My Age Again?
  '90s-rhcp': 'Mr_uHJPUlO8', // Give It Away
  '90s-sublime': 'AEYN5w4T_aM', // Santeria
  '90s-bloodhound-gang': 'xat1GVnl8-k', // The Bad Touch
  '90s-oasis': '6hzrDeceEKc', // Wonderwall
  '90s-foo-fighters': 'eBG7P-K-r1Y', // Everlong
  '90s-pearl-jam': 'qM0zINtulhM', // Alive
  '90s-soundgarden': '3mbBbFH9fAg', // Black Hole Sun
  '90s-rem': 'xwtdhWltSIg', // Losing My Religion
  '90s-nin': 'PTFwQP86BRs', // Closer
  '90s-the-cure': 'mGgMZpGYtF8', // Friday I'm In Love
  '90s-mazzy-star': 'ImKY6TZEyrI', // Fade Into You
  '90s-portishead': '4qQyG852LkAz', // Glory Box
  '90s-garbage': 'GpBFOJ3R0M4', // Only Happy When It Rains
  '90s-bad-religion': '12kCP36660s', // 21st Century
  '90s-no-doubt': 'TR3Vdo5etCQ', // Don't Speak
  '90s-pulp': 'yuTMWgOduFM', // Common People
  '90s-eels': 'V2yy141q8HQ', // Novocaine for the Soul
  '90s-stp': 'V5UOC0C0W8Q', // Plush
  '90s-bush': 'pU6KhFWvKPM', // Glycerine

  // 00s
  '00s-strokes': 'TOypSnKFHrE', // Last Nite
  '00s-soad': 'CSvFpBOe8eY', // Chop Suey!
  '00s-gorillaz': 'HyHNuVaZJ-k', // Feel Good Inc.
  '00s-killers': 'gGdGFtwCNBE', // Mr. Brightside
  '00s-mcr': 'RRkIQfGQ77g', // Welcome to the Black Parade
  '00s-white-stripes': '0J2QdDbelmY', // Seven Nation Army
  '00s-franz-ferdinand': 'Ijk4j-r7qPA', // Take Me Out
  '00s-interpol': 'eoU17Yd_t2o', // Evil
  '00s-coldplay': 'yKNxeF4KMsY', // Yellow
  '00s-linkin-park': 'eVTXPUF4Oz4', // In The End
  '00s-slipknot': '6fVE8k5wl33', // Duality
  '00s-qotsa': 's88r_q7oufE', // No One Knows
  '00s-yeah-yeah-yeahs': 'oIIxlgcuQRU', // Maps
  '00s-arctic-monkeys-early': 'pK7egZaT3hs', // I Bet You Look Good on the Dancefloor
  '00s-the-hives': 'MCQ7VLoY7bQ', // Hate To Say I Told You So
  '00s-lcd-soundsystem': '6xG4oFny2Pk', // Losing My Edge
  '00s-outkast': 'PWgvGjAhvIw', // Hey Ya!
  '00s-evanescence': '3YxaaGgTQYM', // Bring Me To Life
  '00s-muse': 'G_sBOsh-vyI', // Knights of Cydonia
  '00s-death-cab': 'j6XZau70Ap4', // I Will Follow You into the Dark

  // 10s
  '10s-arctic-monkeys-am': 'bpOSxM0xfN8', // Do I Wanna Know?
  '10s-tame-impala': 'sBzrzS1Ag_g', // The Less I Know The Better
  '10s-idles': 'QkF_G-RFvv0', // Danny Nedelko
  '10s-lana-del-rey': 'cE6wxJpnukU', // Video Games
  '10s-mitski': 'qooWnw5rEcI', // Nobody
  '10s-foster-the-people': 'SDTZ7iX4vTQ', // Pumped Up Kicks
  '10s-1975': '1K93ioGu6OB', // Somebody Else
  '10s-glass-animals': 'mRD0-GxqHVo', // Heat Waves
  '10s-cigarettes-after-sex': 'sElE_BfQ67s', // Apocalypse
  '10s-death-grips': 'Orlbo9Wk82E', // Guillotine
  '10s-vampire-weekend': '_m4b45_MIdU', // A-Punk
  '10s-two-door': 'bJDCMth8poM', // What You Know
  '10s-twenty-one-pilots': 'pXRviuL6v_8', // Stressed Out
  '10s-father-john-misty': 'KtOToiIDNwo', // Chateau Lobby #4

  // 20s
  '20s-turnstile': '2V_f6l5Fh_k', // BLACKOUT
  '20s-wet-leg': 'Zd9jeJUVETQ', // Chaise Longue
  '20s-chappell-roan': '1RKqOmSkGgM', // Good Luck, Babe!
  '20s-maneskin': 'id6lTqJp85o', // Beggin'
  '20s-last-dinner-party': 'j23U_H_7r4o', // Nothing Matters
  '20s-olivia-rodrigo': 'Dj9q84UPpDc', // bad idea right?
  '20s-boygenius': 'bWGIg8pZ_Y4', // Not Strong Enough
  '20s-fontaines-dc': 'c1Vl0tO9fS8', // Starburster
  '20s-phoebe-bridgers': 'Tw0zYd0eU6k', // Kyoto
  '20s-amyl-and-the-sniffers': '8Y6qF8E_qgE', // Guided by Angels
  '20s-magdalena-bay': 'rL3Z74797Gg', // Image
  '20s-sleep-token': 'wJNbtYdQ-ss', // The Summoning
};

export function getYoutubeEmbedUrl(band: BandNode): string {
  if (band.youtubeVideoId) {
    return `https://www.youtube-nocookie.com/embed/${band.youtubeVideoId}?rel=0&modestbranding=1`;
  }
  if (ICONIC_YOUTUBE_IDS[band.id]) {
    return `https://www.youtube-nocookie.com/embed/${ICONIC_YOUTUBE_IDS[band.id]}?rel=0&modestbranding=1`;
  }
  // Universal search embed fallback
  const query = `${band.name} ${band.signatureSong || 'official video'}`;
  return `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(query)}&rel=0&modestbranding=1`;
}

export function getSpotifySearchUrl(band: BandNode): string {
  const query = `${band.name} ${band.signatureSong || ''}`.trim();
  return `https://open.spotify.com/search/${encodeURIComponent(query)}`;
}
