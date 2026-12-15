/* Core data layer — cities, facet definitions, helpers */
window.FESTIVALS = [];

window.CITIES = {
  pune: {
    id: 'pune',
    name: 'Pune',
    nameMr: 'पुणे',
    epithet: 'पेशव्यांची राजधानी',
    tagline: 'The cultural capital — Peshwa heritage, vasti processions and the home of Ganpati Bappa.',
    exhibit: 'Aarti Thali Explorer',
    exhibitMr: 'आरती थाळी',
    exhibitHint: 'Click the items on the aarti thali to uncover the festival.',
    accent: '#E85D04',
    accent2: '#F0B429',
    landmarks: 'Shaniwar Wada · Dagdusheth · Alandi',
    blurb: 'Pune celebrates with processions, tamasha and devotion — every lane keeps a tradition alive.'
  },
  mumbai: {
    id: 'mumbai',
    name: 'Mumbai',
    nameMr: 'मुंबई',
    epithet: 'आंबी सागरीचा शहर',
    tagline: 'The city that never sleeps — from Lalbaugcha Raja to the lanes of Kala Ghoda.',
    exhibit: 'Warli Scroll-Story',
    exhibitMr: 'वारली गोष्ट',
    exhibitHint: 'Scroll down and let the story of the festival unfold, Warli style.',
    accent: '#0E7C7B',
    accent2: '#F0B429',
    landmarks: 'Lalbaug · Shivaji Park · Girgaon Chowpatty',
    blurb: 'A coastal city of seven islands where festivals are equal parts devotion, art and spectacle.'
  },
  satara: {
    id: 'satara',
    name: 'Satara',
    nameMr: 'सातारा',
    epithet: 'सात ताऱ्यांचे शहर',
    tagline: 'Seat of the Marathas — royal sword processions, hill yatras and strawberry fields.',
    exhibit: 'Festival Passport',
    exhibitMr: 'उत्सव पासपोर्ट',
    exhibitHint: 'Open your passport and collect a stamped page for every chapter.',
    accent: '#7B1E1E',
    accent2: '#D4A017',
    landmarks: 'Jalmandir · Aundh · Kaas Pathar',
    blurb: 'Named after the seven hills around it, Satara keeps the kingdom’s calendar through the year.'
  },
  kolhapur: {
    id: 'kolhapur',
    name: 'Kolhapur',
    nameMr: 'कोल्हापूर',
    epithet: 'करवीर निवासिनीचे शहर',
    tagline: 'Land of Ambabai — night-long jagrans, royal Dasara and the festival of sun-rays.',
    exhibit: 'Tamasha Theater',
    exhibitMr: 'तमाशा मंच',
    exhibitHint: 'Raise the curtain — each act of the play reveals a facet of the festival.',
    accent: '#9E2B0E',
    accent2: '#F0B429',
    landmarks: 'Mahalaxmi Temple · Dasara Chowk · Panchaganga',
    blurb: 'Kolhapur performs its festivals like theatre — drums, processions and a goddess who never sleeps.'
  },
  nagpur: {
    id: 'nagpur',
    name: 'Nagpur',
    nameMr: 'नागपूर',
    epithet: 'संत्रीचे शहर · जीरो माइल',
    tagline: 'The geographic heart of India — stupa lights, puja pandals and Vidarbha’s bullock Pola.',
    exhibit: 'Zero Mile Journey',
    exhibitMr: 'जीरो माइल प्रवास',
    exhibitHint: 'Travel the road from Zero Mile — each milestone marker unlocks a chapter.',
    accent: '#E85D04',
    accent2: '#0E7C7B',
    landmarks: 'Deekshabhoomi · Sitabuldi · Zero Mile',
    blurb: 'From the Deekshabhoomi stupa to orange orchards, Nagpur celebrates at the centre of the map.'
  }
};

/* The six facets every festival has — each city's exhibit displays them differently */
window.FACET_ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];

window.FACET_META = {
  origin:      { en: 'Origin Story',    mr: 'उगम',        icon: 'flame' },
  rituals:     { en: 'Rituals & Customs', mr: 'विधी',      icon: 'hands' },
  food:        { en: 'The Feast',       mr: 'अन्न',        icon: 'sweet' },
  sounds:      { en: 'Sounds of the Festival', mr: 'संगीत', icon: 'bell' },
  significance:{ en: 'Why It Matters',  mr: 'महत्त्व',      icon: 'conch' },
  facts:       { en: 'Surprise Facts',  mr: 'आश्चर्य',      icon: 'star' }
};

window.getFestival = function (id) {
  return window.FESTIVALS.find(function (f) { return f.id === id; }) || null;
};

window.festivalsByCity = function (cityId) {
  return window.FESTIVALS.filter(function (f) { return f.city === cityId; });
};

window.searchFestivals = function (query) {
  var q = (query || '').trim().toLowerCase();
  if (!q) return window.FESTIVALS.slice();
  return window.FESTIVALS.filter(function (f) {
    var hay = [
      f.name, f.nameMr, f.translit || '', f.month || '', f.monthMr || '',
      (window.CITIES[f.city] || {}).name || '',
      (window.CITIES[f.city] || {}).nameMr || '',
      (f.keywords || []).join(' ')
    ].join(' ').toLowerCase();
    return hay.indexOf(q) !== -1;
  });
};
