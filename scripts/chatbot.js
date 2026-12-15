/* ===== उत्सव मित्र · Utsav Mitra — the festival guide chatbot =====
   Runs entirely in the browser: no server, no API key. It answers from the
   same data the pages use (FESTIVALS, CITIES, PLACES), so whatever you add to
   the data files is automatically something the bot can talk about.
   Understands English and Marathi (Devanagari) questions. */
(function () {
  'use strict';

  var esc = window.UI.esc;
  var STORE_KEY = 'utsavMitra.v1';
  var MR = false; /* true while answering a question typed in Marathi */

  /* ------------------------------------------------------------------ *
   * Text helpers
   * ------------------------------------------------------------------ */

  /* spelling variants people commonly use → one canonical form */
  var SYN = [
    [/\b(dussehra|dusshera|dashera|dasera|dusera)\b/g, 'dasara'],
    [/\b(navaratri|navratra|navarathri)\b/g, 'navratri'],
    [/\b(ganeshotsava|ganeshutsav|ganesh utsav|ganesha utsav|ganeshutsava)\b/g, 'ganeshotsav'],
    [/\b(ashadi)\b/g, 'ashadhi'],
    [/\b(sept)\b/g, 'september']
  ];

  function norm(s) {
    s = String(s == null ? '' : s).toLowerCase()
      .replace(/[’‘`´]/g, "'")
      .replace(/'s\b/g, '')
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9\u0900-\u097f]+/g, ' ')
      .replace(/\s+/g, ' ').trim();
    SYN.forEach(function (r) { s = s.replace(r[0], r[1]); });
    return s;
  }

  var reCache = {};
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* does the (already normalised) text q contain the (normalised) term as a whole word/phrase? */
  function hasTerm(q, t) {
    if (!t) return false;
    if (/[\u0900-\u097f]/.test(t)) return q.indexOf(t) !== -1;
    var re = reCache[t] || (reCache[t] = new RegExp('(^| )' + escRe(t) + '(s|es)?( |$)'));
    return re.test(q);
  }
  function hasAny(q, list) {
    for (var i = 0; i < list.length; i++) if (hasTerm(q, norm(list[i]))) return true;
    return false;
  }

  function firstSentence(text) {
    var m = String(text).match(/^.*?[.!?](?=\s|$)/);
    return m ? m[0] : text;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  /* ------------------------------------------------------------------ *
   * Knowledge index: every festival and every historical place
   * ------------------------------------------------------------------ */

  var STOP_SUB = {};
  ('festival festivals mahotsav yatra puja devi arts fair fort palace caves wada shivaji maharaj chhatrapati ' +
   'temple stone tanha motha with the and for from near').split(' ').forEach(function (w) { STOP_SUB[w] = 1; });
  var JOINERS = { in: 1, at: 1, and: 1, of: 1, the: 1, to: 1 };

  var INDEX = [];
  var BY_KEY = {};

  function addTerm(list, raw, bonus) {
    var n = norm(raw);
    if (!n || n.length < 3) return;
    list.push({ t: n, w: n.length + (bonus || 0), nm: (bonus || 0) >= 10 });
  }
  /* city names must never identify a single festival ("Satara Dasara" ≠ "Satara") */
  var CITY_WORDS = {};
  Object.keys(window.CITIES).forEach(function (id) { CITY_WORDS[norm(window.CITIES[id].name)] = 1; });

  function addNameParts(list, raw, minLen) {
    var ws = norm(raw).split(' ');
    ws.forEach(function (w, i) {
      if (w.length >= minLen && !STOP_SUB[w] && !CITY_WORDS[w]) addTerm(list, w, 0);
      var nx = ws[i + 1];
      if (nx && !JOINERS[w] && !JOINERS[nx] && !CITY_WORDS[w] && !CITY_WORDS[nx]) addTerm(list, w + ' ' + nx, 0);
    });
  }

  var PLACE_ALIASES = {
    'Chhatrapati Shivaji Maharaj Terminus': ['cst', 'csmt', 'vt', 'victoria terminus'],
    'Zero Mile Stone': ['zero mile', 'zero miles', 'zero mile stone'],
    'Aga Khan Palace': ['aga khan'],
    'Sinhagad': ['sinhgad', 'kondhana', 'tanaji malusare'],
    'Shivneri Fort': ['shivneri', 'shivneri fort'],
    'Pratapgad': ['afzal khan', 'afzalkhan'],
    'Vishalgad': ['pavan khind', 'pavankhind', 'baji prabhu'],
    'Panhala Fort': ['panhalgad', 'panhala'],
    'Elephanta Caves': ['gharapuri', 'elephanta'],
    'Deekshabhoomi': ['dikshabhoomi', 'deeksha bhoomi'],
    'Gateway of India': ['gateway'],
    'Shaniwar Wada': ['shaniwarwada', 'shaniwar'],
    'Ramtek': ['ramtek']
  };

  function buildIndex() {
    window.FESTIVALS.forEach(function (f) {
      var terms = [];
      addTerm(terms, f.name, 10);
      addTerm(terms, f.translit, 10);
      addTerm(terms, f.nameMr, 10);
      addNameParts(terms, f.name, 4);
      addNameParts(terms, f.translit || '', 4);
      (f.keywords || []).forEach(function (k) { addTerm(terms, k, 0); });
      var e = { kind: 'festival', key: 'festival:' + f.id, ref: f, city: f.city, name: f.name, nameMr: f.nameMr,
        url: '#/festival/' + f.city + '/' + f.id, terms: terms };
      INDEX.push(e); BY_KEY[e.key] = e;
    });
    Object.keys(window.PLACES).forEach(function (cityId) {
      window.PLACES[cityId].forEach(function (_, i) {
        var p = window.getPlace(cityId, i);
        if (!p) return;
        var terms = [];
        addTerm(terms, p.name, 10);
        addTerm(terms, p.nameMr, 10);
        addNameParts(terms, p.name, 5);
        (PLACE_ALIASES[p.name] || []).forEach(function (a) { addTerm(terms, a, 5); });
        var e = { kind: 'place', key: 'place:' + cityId + ':' + i, ref: p, city: cityId, name: p.name, nameMr: p.nameMr,
          url: '#/place/' + cityId + '/' + i, terms: terms };
        INDEX.push(e); BY_KEY[e.key] = e;
      });
    });
    /* pre-normalised text for the fallback search */
    INDEX.forEach(function (e) {
      var r = e.ref, t = { facets: {} };
      t.name = norm(r.name + ' ' + (r.translit || '') + ' ' + (r.nameMr || ''));
      t.keywords = norm((r.keywords || []).join(' '));
      t.tagline = norm(r.tagline);
      window.FACET_ORDER.forEach(function (k) {
        var fc = r.facets[k] || {};
        t.facets[k] = norm(fc.body || (fc.list || []).join(' '));
      });
      e.text = t;
    });
  }

  var CITY_TERMS = [];
  function buildCityTerms() {
    Object.keys(window.CITIES).forEach(function (id) {
      var c = window.CITIES[id];
      CITY_TERMS.push({ id: id, terms: [norm(c.name), norm(c.nameMr)] });
    });
  }
  function cityMentions(q) {
    var out = [];
    CITY_TERMS.forEach(function (c) {
      for (var i = 0; i < c.terms.length; i++) if (hasTerm(q, c.terms[i])) { out.push(c.id); break; }
    });
    return out;
  }

  var bestIsName = false; /* did the best match come from a real name, not a loose keyword? */
  function findEntities(q) {
    var best = 0, hits = [];
    bestIsName = false;
    INDEX.forEach(function (e) {
      var m = 0, nm = false;
      for (var i = 0; i < e.terms.length; i++) {
        var t = e.terms[i];
        if (t.w > m && hasTerm(q, t.t)) { m = t.w; nm = t.nm; }
      }
      if (m) { hits.push({ e: e, w: m }); if (m > best) { best = m; bestIsName = nm; } }
    });
    return hits.filter(function (h) { return h.w === best; }).map(function (h) { return h.e; });
  }

  /* ------------------------------------------------------------------ *
   * Facet (topic) detection
   * ------------------------------------------------------------------ */

  var FACET_WORDS = {
    origin: ['origin', 'origins', 'history', 'historical', 'story', 'began', 'begin', 'start', 'started', 'legend', 'myth', 'founded', 'उगम', 'इतिहास', 'कथा', 'सुरुवात'],
    rituals: ['ritual', 'rituals', 'custom', 'customs', 'tradition', 'traditions', 'puja', 'pooja', 'worship', 'celebrate', 'celebrated', 'celebration', 'observe', 'विधी', 'पूजा', 'परंपरा', 'प्रथा'],
    food: ['food', 'eat', 'eats', 'eaten', 'eating', 'dish', 'dishes', 'sweet', 'sweets', 'feast', 'prasad', 'menu', 'cuisine', 'taste', 'snack', 'snacks', 'drink', 'अन्न', 'खाद्य', 'प्रसाद', 'जेवण', 'पदार्थ', 'गोड', 'खाणे'],
    sounds: ['sound', 'sounds', 'music', 'musical', 'song', 'songs', 'drum', 'drums', 'dhol', 'dance', 'dancing', 'instrument', 'instruments', 'chant', 'chants', 'noise', 'संगीत', 'वाद्य', 'गाणी', 'नृत्य', 'ढोल'],
    significance: ['significance', 'matter', 'matters', 'meaning', 'important', 'importance', 'महत्त्व', 'महत्व', 'अर्थ'],
    facts: ['fact', 'facts', 'trivia', 'surprise', 'surprising', 'interesting', 'fun', 'did you know', 'आश्चर्य', 'मजेदार']
  };
  var PLACE_WORDS = {
    origin: ['origin', 'origins', 'history', 'historical', 'story', 'began', 'founded', 'legend', 'who built', 'उगम', 'इतिहास'],
    rituals: ['event', 'events', 'happened', 'happen', 'battle', 'siege', 'war', 'fought', 'घटना', 'लढाई'],
    food: ['architecture', 'design', 'designed', 'style', 'structure', 'built', 'construction', 'look like', 'बांधणी', 'स्थापत्य'],
    sounds: ['see', 'visit', 'visiting', 'sights', 'sight', 'attraction', 'attractions', 'tourist', 'explore', 'highlights', 'पाहा', 'पाहण्यासारखे'],
    significance: ['significance', 'matter', 'matters', 'meaning', 'important', 'importance', 'legacy', 'महत्त्व', 'महत्व'],
    facts: ['fact', 'facts', 'trivia', 'surprise', 'surprising', 'interesting', 'fun', 'did you know', 'आश्चर्य', 'मजेदार']
  };
  var WHEN_WORDS = ['when', 'month', 'date', 'dates', 'season', 'time of year', 'कधी', 'महिना', 'तारीख'];
  var PLACE_WHEN_WORDS = ['when', 'period', 'date', 'year', 'कधी'];

  function detectFacets(q, kind) {
    var words = kind === 'place' ? PLACE_WORDS : FACET_WORDS;
    var scores = {}, best = 0;
    window.FACET_ORDER.forEach(function (k) {
      var s = 0;
      (words[k] || []).forEach(function (w) { if (hasTerm(q, norm(w))) s++; });
      scores[k] = s;
      if (s > best) best = s;
    });
    var picked = best ? window.FACET_ORDER.filter(function (k) { return scores[k] === best; }).slice(0, 2) : [];
    if (/(^| )when (did|was|were)( |$)/.test(q)) {
      if (picked.indexOf('origin') === -1) picked.unshift('origin');
    } else if (hasAny(q, kind === 'place' ? PLACE_WHEN_WORDS : WHEN_WORDS)) {
      picked = ['when'].concat(picked).slice(0, 2);
    }
    return picked;
  }

  /* ------------------------------------------------------------------ *
   * Little HTML builders
   * ------------------------------------------------------------------ */

  var EMO_F = { origin: '🔥', rituals: '🙏', food: '🍬', sounds: '🥁', significance: '🐚', facts: '⭐', when: '📅' };
  var EMO_P = { origin: '🏰', rituals: '⚔️', food: '🧱', sounds: '👀', significance: '📜', facts: '⭐', when: '📅' };

  function metaFor(e, key) { return (e.kind === 'place' ? window.PLACE_META : window.FACET_META)[key]; }
  function emoFor(e, key) { return (e.kind === 'place' ? EMO_P : EMO_F)[key] || '🪔'; }
  function cityName(id) { return window.CITIES[id].name; }
  function bi(en, mr) { return MR ? mr + ' · ' + en : en; }

  function chip(label, data) {
    var a = '';
    for (var k in data) if (data[k] != null && data[k] !== '') a += ' data-' + k + '="' + esc(data[k]) + '"';
    return '<button type="button" class="cb-chip"' + a + '>' + esc(label) + '</button>';
  }
  function chips(list) { return list.length ? '<div class="cb-chips">' + list.join('') + '</div>' : ''; }
  function link(href, text) { return '<a class="cb-link" href="' + esc(href) + '">' + esc(text) + '</a>'; }
  function para(t) { return '<p>' + esc(t) + '</p>'; }

  function shortMonth(s) { return String(s || '').replace(/\s*\([^)]*\)/g, ''); }

  function titleOf(e) {
    return '<div class="cb-title">' + esc(e.nameMr) + ' <span>' + esc(e.name) + ' · ' + esc(cityName(e.city)) + '</span></div>';
  }

  function item(e) {
    var sub = e.kind === 'place'
      ? cityName(e.city) + ' · ' + e.ref.tagline + ' · ' + e.ref.month
      : cityName(e.city) + ' · ' + shortMonth(e.ref.month);
    return '<a class="cb-item" href="' + esc(e.url) + '"><span class="cb-item-t">' + esc(e.nameMr) +
      ' · ' + esc(e.name) + '</span><span class="cb-item-s">' + esc(sub) + '</span></a>';
  }

  function facetBlock(e, key) {
    if (key === 'when') return whenBlock(e);
    var m = metaFor(e, key), f = e.ref.facets[key] || {};
    var body = f.list
      ? '<ul>' + f.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      : para(f.body || '');
    return '<div class="cb-fh">' + emoFor(e, key) + ' ' + esc(m.mr) + ' · ' + esc(m.en) + '</div>' + body;
  }

  function whenBlock(e) {
    var r = e.ref;
    if (e.kind === 'place') return '<div class="cb-fh">📅 ' + bi('Period', 'काळ') + '</div>' + para(r.month + ' — ' + r.tagline);
    var out = '<div class="cb-fh">📅 ' + bi('When', 'केव्हा') + '</div>' + para(r.month);
    if (r.monthMr) out += '<p class="cb-note">' + esc('मराठी पंचांग: ' + r.monthMr) + '</p>';
    return out;
  }

  function entityOpenLink(e) {
    return link(e.url, e.kind === 'place' ? 'Open the full chronicle →' : 'Open the full exhibit →');
  }

  function facetChips(e, exclude) {
    var out = [];
    window.FACET_ORDER.forEach(function (k) {
      if (exclude.indexOf(k) !== -1) return;
      out.push(chip(emoFor(e, k) + ' ' + metaFor(e, k).en, { ent: e.key, facets: k }));
    });
    return out;
  }

  function overview(e) {
    var r = e.ref, out = titleOf(e);
    if (e.kind === 'place') {
      out += '<p class="cb-note">' + esc(r.tagline + ' · ' + r.month) + '</p>' + para(r.facets.origin.body);
    } else {
      out += '<p><i>' + esc(r.tagline) + '</i></p>' +
        '<p>📅 ' + esc(shortMonth(r.month)) + '</p>' +
        para(firstSentence(r.facets.origin.body));
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Conversation state
   * ------------------------------------------------------------------ */

  var ctx = { entity: null, lastFacet: null, pageCity: null };
  var page = { type: null };

  function answerEntity(e, facets, note) {
    ctx.entity = e;
    var out = note ? '<p class="cb-note">' + esc(note) + '</p>' : '';
    if (!facets.length) {
      out += overview(e);
      ctx.lastFacet = null;
      out += '<p class="cb-ask">' + esc('What would you like to know?') + '</p>' + chips(facetChips(e, [])) + entityOpenLink(e);
    } else {
      out += titleOf(e) + facets.map(function (k) { return facetBlock(e, k); }).join('');
      ctx.lastFacet = facets[facets.length - 1] === 'when' ? ctx.lastFacet : facets[facets.length - 1];
      out += chips(facetChips(e, facets)) + entityOpenLink(e);
    }
    return out;
  }

  function chooser(cands, facets, origQ) {
    var sameName = cands.every(function (c) { return c.name === cands[0].name; });
    var out = sameName
      ? '<p><b>' + esc(cands[0].name) + '</b> is celebrated in more than one city — which one do you mean?</p>'
      : '<p>I found a few matches — which one do you mean?</p>';
    out += chips(cands.map(function (e) {
      return chip((e.kind === 'place' ? '🏰 ' : '🪔 ') + e.name + ' · ' + cityName(e.city), { ent: e.key, facets: facets.join(',') });
    }));
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Month / season questions
   * ------------------------------------------------------------------ */

  var MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function monthsOfFestival(f) {
    var n = norm(f.month), out = [];
    MONTHS.forEach(function (m, i) { if (hasTerm(n, m)) out.push(i); });
    return out;
  }

  function monthIntent(q) {
    var cur = new Date().getMonth(), months = [], label = '';
    MONTHS.forEach(function (m, i) {
      var hit = m === 'may'
        ? (q === 'may' || /(^| )(in|during|around|for|of|this|next|early|late|mid|on) may( |$)/.test(q) || /(^| )may (festival|festivals|events)( |$)/.test(q))
        : hasTerm(q, m);
      if (hit) months.push(i);
    });
    if (months.length) {
      label = months.map(function (i) { return cap(MONTHS[i]); }).join(' & ');
      return { months: months, label: label };
    }
    if (/(^| )next month( |$)/.test(q)) {
      var n = (cur + 1) % 12;
      return { months: [n], label: 'next month (' + cap(MONTHS[n]) + ')' };
    }
    if (/(^| )(upcoming|soon|coming up|these days)( |$)/.test(q)) {
      return { months: [cur, (cur + 1) % 12], label: 'the coming weeks (' + cap(MONTHS[cur]) + ' – ' + cap(MONTHS[(cur + 1) % 12]) + ')' };
    }
    if (/(^| )(this month|right now|currently|today|this week|now)( |$)/.test(q)) {
      return { months: [cur], label: 'this month (' + cap(MONTHS[cur]) + ')' };
    }
    if (hasAny(q, ['monsoon', 'rainy', 'rains', 'rain'])) return { months: [5, 6, 7, 8], label: 'the monsoon (June – September)' };
    if (hasAny(q, ['winter'])) return { months: [10, 11, 0, 1], label: 'winter (November – February)' };
    if (hasAny(q, ['summer'])) return { months: [2, 3, 4], label: 'summer (March – May)' };
    return null;
  }

  function festivalsInMonths(months, cityIds) {
    return INDEX.filter(function (e) {
      if (e.kind !== 'festival') return false;
      if (cityIds.length && cityIds.indexOf(e.city) === -1) return false;
      var fm = monthsOfFestival(e.ref);
      return fm.some(function (m) { return months.indexOf(m) !== -1; });
    });
  }

  function monthAnswer(mi, cityIds) {
    var list = festivalsInMonths(mi.months, cityIds);
    var where = cityIds.length ? ' in ' + cityIds.map(cityName).join(' & ') : '';
    var out = '';
    if (!list.length) {
      out = para('I don’t have any festival listed for ' + mi.label + where + '.');
      for (var s = 1; s < 12; s++) {
        var m = (mi.months[0] + s) % 12, next = festivalsInMonths([m], cityIds);
        if (next.length) {
          out += para('The next ones come in ' + cap(MONTHS[m]) + ':') + next.slice(0, 6).map(item).join('');
          break;
        }
      }
      return out;
    }
    var shown = list.slice(0, 12);
    out = '<div class="cb-title">' + esc(cap(mi.label) + where) + ' <span>' + list.length + (list.length === 1 ? ' festival' : ' festivals') + '</span></div>' +
      shown.map(item).join('');
    if (list.length > shown.length) out += '<p class="cb-note">' + esc('Showing ' + shown.length + ' of ' + list.length + '. Add a city to narrow it down:') + '</p>';
    if (!cityIds.length && list.length > 3) {
      var cities = {};
      list.forEach(function (e) { cities[e.city] = 1; });
      out += chips(Object.keys(cities).map(function (id) {
        return chip(cityName(id), { q: 'festivals in ' + mi.label.replace(/ \(.*$/, '') + ' in ' + cityName(id) });
      }));
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   * City questions
   * ------------------------------------------------------------------ */

  function cityFestivals(id) {
    var c = window.CITIES[id], list = window.festivalsByCity(id).map(function (f) { return BY_KEY['festival:' + f.id]; });
    return '<div class="cb-title">' + esc(c.nameMr) + ' <span>' + esc(c.name) + ' · ' + list.length + ' festivals</span></div>' +
      list.map(item).join('');
  }
  function cityPlaces(id) {
    var c = window.CITIES[id], list = INDEX.filter(function (e) { return e.kind === 'place' && e.city === id; });
    return '<div class="cb-title">' + esc(c.nameMr) + ' <span>' + esc(c.name) + ' · forts &amp; historic places</span></div>' +
      list.map(item).join('');
  }
  function cityOverview(id) {
    var c = window.CITIES[id];
    return '<div class="cb-title">' + esc(c.nameMr) + ' <span>' + esc(c.name) + '</span></div>' +
      '<p><i>' + esc(c.epithet) + '</i></p>' + para(c.tagline) + para(c.blurb) +
      '<p class="cb-note">' + esc('Story style: ' + c.exhibit + ' · ' + c.landmarks) + '</p>' +
      chips([chip('🪔 Festivals of ' + c.name, { q: 'festivals in ' + c.name }),
             chip('🏰 History & places', { q: 'historic places in ' + c.name })]) +
      link('#/city/' + id, 'Open the ' + c.name + ' page →');
  }

  function cityAnswer(cityIds, q, facets) {
    var places = hasAny(q, ['history', 'historic', 'historical', 'fort', 'forts', 'place', 'places', 'monument', 'monuments', 'castle', 'heritage', 'sightseeing', 'इतिहास', 'किल्ला', 'किल्ले']);
    var fests = hasAny(q, ['festival', 'festivals', 'celebration', 'celebrations', 'celebrate', 'उत्सव', 'सण']);
    ctx.entity = null;

    if (facets.length && facets[0] !== 'when' && !places) {
      var k = facets[0], id = cityIds[0], c = window.CITIES[id], meta = window.FACET_META[k];
      return para('Which ' + c.name + ' festival should I tell you about? (' + meta.en + ')') +
        chips(window.festivalsByCity(id).map(function (f) {
          return chip(f.name, { ent: 'festival:' + f.id, facets: k });
        }));
    }
    var parts = cityIds.map(function (id) {
      return places ? cityPlaces(id) : fests ? cityFestivals(id) : cityOverview(id);
    });
    return parts.join('<hr class="cb-hr">');
  }

  /* ------------------------------------------------------------------ *
   * Facts, help, small talk, fallback search
   * ------------------------------------------------------------------ */

  var ALL_FACTS = null;
  function randomFact() {
    if (!ALL_FACTS) {
      ALL_FACTS = [];
      INDEX.forEach(function (e) {
        ((e.ref.facets.facts || {}).list || []).forEach(function (t) { ALL_FACTS.push({ e: e, t: t }); });
      });
    }
    var f = pick(ALL_FACTS);
    ctx.entity = f.e;
    return '<div class="cb-fh">⭐ ' + bi('Did you know?', 'माहीत आहे का?') + '</div>' + para(f.t) +
      '<p class="cb-note">' + esc(f.e.name + ' · ' + cityName(f.e.city)) + '</p>' +
      chips([chip('⭐ Another one', { q: 'surprise me' }), chip('Tell me more about ' + f.e.name, { ent: f.e.key })]) +
      entityOpenLink(f.e);
  }

  function totals() {
    var nF = window.FESTIVALS.length, nP = INDEX.filter(function (e) { return e.kind === 'place'; }).length;
    var nC = Object.keys(window.CITIES).length;
    return '<p>' + esc('I know ' + nF + ' festivals and ' + nP + ' forts and historic places across ' + nC + ' cities. Pick a city to see them all:') + '</p>' +
      chips(Object.keys(window.CITIES).map(function (id) {
        return chip(window.CITIES[id].nameMr + ' · ' + window.CITIES[id].name, { q: 'festivals in ' + window.CITIES[id].name });
      }));
  }

  function helpAnswer() {
    return para('Ask me about any festival, fort or city on this site — in English or मराठी. For example:') +
      '<ul><li>“Where did Ganeshotsav in Pune begin?”</li><li>“What do they eat at Pola?”</li>' +
      '<li>“Which festivals happen in March?”</li><li>“Tell me about Panhala Fort”</li><li>“कोल्हापूरचे उत्सव”</li></ul>' +
      chips([chip('What’s on this month?', { q: 'what festivals are on this month' }), chip('Surprise me', { q: 'surprise me' }),
             chip('Tell me about Kolhapur', { q: 'tell me about Kolhapur' })]);
  }

  function greeting() {
    return para((MR ? 'नमस्कार! 🙏 ' : 'Namaskar! 🙏 ') + 'I’m Utsav Mitra. Ask me about the festivals and forts of Pune, Mumbai, Satara, Kolhapur and Nagpur.') +
      chips([chip('What’s on this month?', { q: 'what festivals are on this month' }), chip('Surprise me', { q: 'surprise me' }),
             chip('What can you do?', { q: 'help' })]);
  }

  function noMatch() {
    return para('Hmm, I couldn’t find that in my collection of Maharashtra festivals and forts. Try a festival name, a city, or a month.') +
      chips([chip('What’s on this month?', { q: 'what festivals are on this month' }), chip('Festivals in Pune', { q: 'festivals in Pune' }),
             chip('Forts of Satara', { q: 'historic places in Satara' }), chip('Surprise me', { q: 'surprise me' })]);
  }

  var STOPW = {};
  ('the and for are was were what which who whom whose where when how does did has have had can could would should you your tell show give ' +
   'about with from that this these those there their them they any some please much many more most very best famous popular tradition ' +
   'also into than then too own same just like want know need see let get got will its it is in on at of to a an or as be by do me my we our us i ' +
   'festival festivals place places city cities').split(' ').forEach(function (w) { STOPW[w] = 1; });

  function sentencesOf(text) { return String(text).match(/[^.!?]+[.!?]?/g) || [text]; }

  function searchAnswer(q, raw, facets) {
    var cityWords = {};
    CITY_TERMS.forEach(function (c) { c.terms.forEach(function (t) { cityWords[t] = 1; }); });
    var facetWords = {};
    [FACET_WORDS, PLACE_WORDS].forEach(function (set) {
      Object.keys(set).forEach(function (k) { set[k].forEach(function (w) { facetWords[norm(w)] = 1; }); });
    });
    var toks = q.split(' ').filter(function (t) {
      var dev = /[\u0900-\u097f]/.test(t);
      return (dev ? t.length >= 2 : t.length >= 3) && !STOPW[t] && !cityWords[t] && !facetWords[t];
    }).map(function (t) { return !/[\u0900-\u097f]/.test(t) && t.length > 4 && /s$/.test(t) ? t.slice(0, -1) : t; });

    if (!toks.length) {
      if (facets.length && facets[0] !== 'when') {
        return para('I can tell you about ' + window.FACET_META[facets[0]].en.toLowerCase() + ' for any festival — which one? Name a festival or pick a city.') +
          chips(Object.keys(window.CITIES).map(function (id) { return chip(cityName(id), { q: 'festivals in ' + cityName(id) }); }));
      }
      return null;
    }

    function pre(text, tok) {
      if (/[\u0900-\u097f]/.test(tok)) return text.indexOf(tok) !== -1;
      return new RegExp('(^| )' + escRe(tok)).test(text);
    }
    var scored = [];
    INDEX.forEach(function (e) {
      var s = 0, t = e.text;
      toks.forEach(function (tok) {
        if (pre(t.name, tok)) s += 6;
        if (pre(t.keywords, tok)) s += 4;
        if (pre(t.tagline, tok)) s += 2;
        window.FACET_ORDER.forEach(function (k) { if (pre(t.facets[k], tok)) s += 1; });
      });
      if (s) scored.push({ e: e, s: s });
    });
    var need = toks.length > 1 ? 2 : 1;
    scored = scored.filter(function (x) { return x.s >= need; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
    if (!scored.length) return null;

    var out = para('Here’s what I found for “' + raw.trim() + '”:');
    scored.forEach(function (x) {
      var e = x.e, snippet = '';
      outer:
      for (var i = 0; i < window.FACET_ORDER.length; i++) {
        var fc = e.ref.facets[window.FACET_ORDER[i]] || {};
        var parts = fc.list ? fc.list : sentencesOf(fc.body || '');
        for (var j = 0; j < parts.length; j++) {
          var n = norm(parts[j]);
          if (toks.some(function (tok) { return pre(n, tok); })) { snippet = parts[j].trim(); break outer; }
        }
      }
      if (snippet.length > 230) snippet = snippet.slice(0, 227).replace(/\s+\S*$/, '') + '…';
      out += '<a class="cb-item" href="' + esc(e.url) + '"><span class="cb-item-t">' + esc(e.nameMr) + ' · ' + esc(e.name) +
        '</span><span class="cb-item-s">' + esc(cityName(e.city)) + '</span>' +
        (snippet ? '<span class="cb-item-x">' + esc(snippet) + '</span>' : '') + '</a>';
    });
    out += chips([chip('Tell me about ' + scored[0].e.name, { ent: scored[0].e.key })]);
    return out;
  }

  /* ------------------------------------------------------------------ *
   * The brain: one question in, one HTML answer out
   * ------------------------------------------------------------------ */

  function answer(raw) {
    MR = /[\u0900-\u097f]/.test(raw);
    var q = norm(raw);
    if (!q) return null;
    var words = q.split(' ');

    if (/^(thanks|thank you|thx|ty|dhanyavad|धन्यवाद|आभार)( |$)/.test(q)) {
      return para(MR ? 'आनंद आहे! 🙏 अजून काही विचारायचं असेल तर सांगा.' : 'You’re welcome! 🙏 Ask me anything else about the festivals whenever you like.');
    }
    if (words.length <= 4 && /^(hi|hii+|hello|hey|namaste|namaskar|good morning|good evening|good afternoon|jai maharashtra|नमस्कार|नमस्ते|जय महाराष्ट्र)( |$)/.test(q)) {
      return greeting();
    }
    if (/^(help|what can you do|what do you do|who are you|how do you work|menu|options)( |$)/.test(q) || /(what|how) can (you|i)/.test(q) && words.length <= 6) {
      return helpAnswer();
    }

    var cityHits = cityMentions(q);

    /* 1. a specific festival or place */
    var cands = findEntities(q);
    if (cands.length) {
      var note = '';
      if (cityHits.length) {
        var byCity = cands.filter(function (c) { return cityHits.indexOf(c.city) !== -1; });
        if (byCity.length) cands = byCity;
        else if (!bestIsName) cands = []; /* a loose keyword hit + another city named: not what they meant */
        else if (cands.length === 1) note = 'I don’t have ' + cands[0].name + ' under ' + cityName(cityHits[0]) + ', but here is ' + cityName(cands[0].city) + '’s.';
      } else if (cands.length > 1 && ctx.pageCity) {
        var onPage = cands.filter(function (c) { return c.city === ctx.pageCity; });
        if (onPage.length) cands = onPage;
      }
      if (cands.length && cands.length <= 4) {
        var kind = cands.some(function (c) { return c.kind === 'festival'; }) ? 'festival' : 'place';
        if (cands.length === 1) return answerEntity(cands[0], detectFacets(q, cands[0].kind), note);
        return chooser(cands, detectFacets(q, kind), raw);
      }
      /* too many equal matches → fall through to search */
    }

    /* 2. surprise me */
    if (hasAny(q, ['surprise me', 'random', 'another fact', 'one more fact', 'something interesting', 'tell me something', 'fun fact', 'fun facts', 'did you know', 'चकित'])
        && !(ctx.entity && /(^| )(about|of) /.test(q))) {
      if (!(ctx.entity && hasAny(q, ['fun fact', 'fun facts', 'facts']) && !hasAny(q, ['random', 'surprise me', 'another', 'something']))) {
        return randomFact();
      }
    }

    /* 3. months and seasons */
    var mi = monthIntent(q);
    if (mi) return monthAnswer(mi, cityHits);

    /* 4. follow-ups about the festival we were just discussing */
    var follow = ctx.entity && (!cityHits.length || cityHits.indexOf(ctx.entity.city) !== -1);
    if (follow) {
      if (/^(more|next|continue|go on|tell me more|what else|and|then|अजून|पुढे)( |$)/.test(q)) {
        var order = window.FACET_ORDER, i = ctx.lastFacet ? order.indexOf(ctx.lastFacet) : -1;
        return answerEntity(ctx.entity, [order[(i + 1) % order.length]]);
      }
      var ff = detectFacets(q, ctx.entity.kind);
      if (ff.length) return answerEntity(ctx.entity, ff);
    }

    /* 5. a city */
    if (cityHits.length) return cityAnswer(cityHits, q, detectFacets(q, 'festival'));

    /* 6. "how many / list all" */
    if (hasAny(q, ['how many', 'list', 'all', 'every', 'what festivals', 'which festivals', 'what all']) &&
        hasAny(q, ['festival', 'festivals', 'place', 'places', 'fort', 'forts'])) {
      return totals();
    }

    /* 7. free-text search over everything I know */
    var found = searchAnswer(q, raw, detectFacets(q, 'festival'));
    if (found) return found;

    return noMatch();
  }

  /* ------------------------------------------------------------------ *
   * UI
   * ------------------------------------------------------------------ */

  var root, panel, launcher, log, form, input, suggestBox;
  var msgs = [];
  var busy = false;

  function build() {
    root = document.createElement('div');
    root.className = 'cb-root';
    root.innerHTML =
      '<button type="button" class="cb-launcher" id="cbLauncher" aria-haspopup="dialog" aria-expanded="false" aria-controls="cbPanel">' +
        '<span class="cb-l-ic" aria-hidden="true">🪔</span>' +
        '<span class="cb-l-tx"><b>उत्सव मित्र</b><small>Ask me anything</small></span>' +
      '</button>' +
      '<section class="cb-panel" id="cbPanel" role="dialog" aria-label="Utsav Mitra, the festival guide chatbot" hidden>' +
        '<header class="cb-head">' +
          '<span class="cb-avatar" aria-hidden="true">🪔</span>' +
          '<div class="cb-head-t"><b>उत्सव मित्र</b><small>Utsav Mitra · festival &amp; fort guide</small></div>' +
          '<button type="button" class="cb-icon-btn" id="cbReset" title="Start over" aria-label="Start a new chat">↺</button>' +
          '<button type="button" class="cb-icon-btn" id="cbClose" title="Close" aria-label="Close chat">✕</button>' +
        '</header>' +
        '<div class="cb-log" id="cbLog" role="log" aria-live="polite"></div>' +
        '<div class="cb-suggest" id="cbSuggest" aria-label="Suggested questions"></div>' +
        '<form class="cb-form" id="cbForm" autocomplete="off">' +
          '<input type="text" id="cbInput" class="cb-input" placeholder="Ask about a festival, fort or city… (मराठी चालेल)" aria-label="Your question" maxlength="200">' +
          '<button type="submit" class="cb-send" aria-label="Send">➤</button>' +
        '</form>' +
      '</section>';
    document.body.appendChild(root);
    panel = root.querySelector('#cbPanel');
    launcher = root.querySelector('#cbLauncher');
    log = root.querySelector('#cbLog');
    form = root.querySelector('#cbForm');
    input = root.querySelector('#cbInput');
    suggestBox = root.querySelector('#cbSuggest');
  }

  function save() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify({ msgs: msgs.slice(-40), open: !panel.hidden })); } catch (e) {}
  }
  function load() {
    try { return JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null'); } catch (e) { return null; }
  }

  function scrollLog(el) {
    if (el && el.offsetHeight > log.clientHeight - 24) log.scrollTop = Math.max(0, el.offsetTop - 10);
    else log.scrollTop = log.scrollHeight;
  }

  function addMsg(role, html, isText) {
    var d = document.createElement('div');
    d.className = 'cb-msg ' + (role === 'u' ? 'cb-user' : 'cb-bot');
    if (isText) d.textContent = html; else d.innerHTML = html;
    log.appendChild(d);
    scrollLog(d);
    return d;
  }

  function record(role, html) { msgs.push({ r: role, h: html }); save(); }

  function reply(html) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var wait = reduce ? 0 : 380 + Math.min(html.length / 6, 420);
    var typing = document.createElement('div');
    typing.className = 'cb-msg cb-bot cb-typing';
    typing.setAttribute('aria-label', 'Utsav Mitra is typing');
    typing.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    busy = true;
    setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      var el = addMsg('b', html);
      record('b', html);
      busy = false;
    }, wait);
  }

  /* ---------------- Grok (xAI) via the /api/chat serverless function ----------------
     The built-in guide answers what it can instantly. When it has no answer, or the visitor taps
     "Ask Grok", the question goes to /api/chat, which holds the API key server-side. If the function
     is not deployed or has no key (404/503), Grok quietly switches itself off and the guide carries on. */
  var GROK = { ok: null, hist: [] };

  function plain(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 700);
  }

  function grokHtml(text) {
    var out = '', list = false;
    String(text).split(/\n+/).forEach(function (ln) {
      ln = ln.trim();
      if (!ln) return;
      var li = /^[-•*]\s+/.test(ln);
      var t = esc(ln.replace(/^[-•*]\s+/, '')).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
      if (li && !list) { out += '<ul>'; list = true; }
      if (!li && list) { out += '</ul>'; list = false; }
      out += li ? '<li>' + t + '</li>' : '<p>' + t + '</p>';
    });
    if (list) out += '</ul>';
    return out + '<div class="cb-grok-tag">✨ Answered by Grok</div>';
  }

  function grokFocus() {
    var e = page && page.e;
    if (e) return e.name + ' (' + (e.kind === 'place' ? 'historical place' : 'festival') + ', ' + cityName(e.city) + ')';
    if (page && page.city) return 'the ' + cityName(page.city) + ' page';
    return '';
  }

  function askGrok(question) {
    var typing = document.createElement('div');
    typing.className = 'cb-msg cb-bot cb-typing';
    typing.setAttribute('aria-label', 'Grok is thinking');
    typing.innerHTML = '<span></span><span></span><span></span>';
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    busy = true;
    GROK.hist.push({ role: 'user', content: question });
    GROK.hist = GROK.hist.slice(-8);

    function done(html, ok) {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      addMsg('b', html);
      record('b', html);
      if (ok === 'grok') GROK.hist.push({ role: 'assistant', content: plain(html).replace('✨ Answered by Grok', '').trim() });
      busy = false;
    }

    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: GROK.hist, focus: grokFocus() })
    }).then(function (r) {
      if (r.status === 404 || r.status === 503 || r.status === 405) GROK.ok = false;
      return r.ok ? r.json() : Promise.reject(r.status);
    }).then(function (j) {
      GROK.ok = true;
      done(grokHtml(j.reply), 'grok');
    }).catch(function (err) {
      var busyMsg = err === 429
        ? para('I’m getting a lot of questions right now. Please try again in a few minutes. 🙏')
        : null;
      done(busyMsg || noMatch(), 'local');
    });
  }

  function ask(text, label) {
    text = String(text || '').trim();
    if (!text) return;
    addMsg('u', label || text, true);
    record('u', label || text);
    var html;
    try { html = answer(text); } catch (err) { html = null; if (window.console) console.error(err); }
    if (!html && GROK.ok !== false) { askGrok(text); return; }
    if (html) GROK.hist.push({ role: 'user', content: text }), GROK.hist.push({ role: 'assistant', content: plain(html) });
    GROK.hist = GROK.hist.slice(-8);
    var more = html && GROK.ok !== false && text.split(/\s+/).length > 2
      ? '<div class="cb-chips">' + chip('✨ Ask Grok', { grok: text }) + '</div>' : '';
    reply((html || noMatch()) + more);
  }

  function askEntity(key, facetsCsv, label) {
    var e = BY_KEY[key];
    if (!e) return;
    addMsg('u', label, true);
    record('u', label);
    MR = false;
    var facets = facetsCsv ? facetsCsv.split(',').filter(Boolean) : [];
    reply(answerEntity(e, facets));
  }

  function resetChat() {
    msgs = []; log.innerHTML = '';
    ctx.entity = null; ctx.lastFacet = null;
    syncPage();
    var w = welcome();
    addMsg('b', w); record('b', w);
  }

  function welcome() {
    return para('नमस्कार! 🙏 I’m Utsav Mitra, your guide to the festivals and forts of Pune, Mumbai, Satara, Kolhapur and Nagpur.') +
      para('Ask me about a festival’s origin, rituals, food or music, or about a city, a month, a fort. मराठीत विचारलं तरी चालेल.') +
      chips([chip('What’s on this month?', { q: 'what festivals are on this month' }),
             chip('Kite festival food', { q: 'what do they eat at the kite festival' }),
             chip('Surprise me', { q: 'surprise me' }),
             chip('कोल्हापूरचे उत्सव', { q: 'कोल्हापूरचे उत्सव' })]);
  }

  function openPanel() {
    panel.hidden = false;
    root.classList.add('cb-open');
    launcher.setAttribute('aria-expanded', 'true');
    save();
    setTimeout(function () { input.focus({ preventScroll: true }); log.scrollTop = log.scrollHeight; }, 30);
  }
  function closePanel() {
    panel.hidden = true;
    root.classList.remove('cb-open');
    launcher.setAttribute('aria-expanded', 'false');
    save();
    launcher.focus({ preventScroll: true });
  }

  /* suggestions row follows whichever page the visitor is on */
  function renderSuggest() {
    var list = [];
    if (page.type === 'festival' || page.type === 'place') {
      var e = page.e;
      list = e.kind === 'place'
        ? [chip('⚔️ What happened here?', { ent: e.key, facets: 'rituals' }), chip('👀 What to see?', { ent: e.key, facets: 'sounds' }), chip('⭐ Fun facts', { ent: e.key, facets: 'facts' })]
        : [chip('🔥 Origin', { ent: e.key, facets: 'origin' }), chip('🍬 What do they eat?', { ent: e.key, facets: 'food' }), chip('🥁 Sounds', { ent: e.key, facets: 'sounds' }), chip('⭐ Fun facts', { ent: e.key, facets: 'facts' })];
    } else if (page.type === 'city') {
      var n = cityName(page.city);
      list = [chip('🪔 Festivals of ' + n, { q: 'festivals in ' + n }), chip('🏰 History of ' + n, { q: 'historic places in ' + n }), chip('📅 What’s on this month?', { q: 'what festivals are on this month' })];
    } else {
      list = [chip('📅 This month', { q: 'what festivals are on this month' }), chip('⭐ Surprise me', { q: 'surprise me' }), chip('🏰 Forts of Satara', { q: 'historic places in Satara' }), chip('🪔 Festivals in Nagpur', { q: 'festivals in Nagpur' })];
    }
    suggestBox.innerHTML = list.join('');
  }

  function syncPage() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('/').filter(Boolean), e;
    page = { type: null };
    if (h[0] === 'festival' && h[2] && (e = BY_KEY['festival:' + h[2]])) { page = { type: 'festival', e: e }; ctx.entity = e; ctx.lastFacet = null; }
    else if (h[0] === 'place' && h[1] && h[2] && (e = BY_KEY['place:' + h[1] + ':' + h[2]])) { page = { type: 'place', e: e }; ctx.entity = e; ctx.lastFacet = null; }
    else if (h[0] === 'city' && h[1] && window.CITIES[h[1]]) { page = { type: 'city', city: h[1] }; }
    ctx.pageCity = page.e ? page.e.city : (page.city || null);
    if (suggestBox) renderSuggest();
  }

  function wire() {
    launcher.addEventListener('click', openPanel);
    root.querySelector('#cbClose').addEventListener('click', closePanel);
    root.querySelector('#cbReset').addEventListener('click', resetChat);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = input.value;
      input.value = '';
      ask(v);
    });

    root.addEventListener('click', function (ev) {
      var chipEl = ev.target.closest ? ev.target.closest('.cb-chip') : null;
      if (chipEl) {
        if (chipEl.dataset.grok) { if (!busy) askGrok(chipEl.dataset.grok); return; }
        if (chipEl.dataset.ent) askEntity(chipEl.dataset.ent, chipEl.dataset.facets, chipEl.textContent.replace(/^[^\wऀ-ॿ]+\s*/, ''));
        else if (chipEl.dataset.q) ask(chipEl.dataset.q, chipEl.textContent.replace(/^[^\wऀ-ॿ]+\s*/, ''));
        return;
      }
      /* following a link inside a bubble on a phone: get the panel out of the way */
      var a = ev.target.closest ? ev.target.closest('.cb-msg a') : null;
      if (a && window.matchMedia && window.matchMedia('(max-width: 720px)').matches) closePanel();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !panel.hidden) closePanel();
    });
    window.addEventListener('hashchange', syncPage);
  }

  function init() {
    if (!window.FESTIVALS || !window.FESTIVALS.length || !window.getPlace) return;
    buildIndex();
    buildCityTerms();
    build();
    wire();
    syncPage();

    var saved = load();
    if (saved && saved.msgs && saved.msgs.length) {
      msgs = saved.msgs;
      msgs.forEach(function (m) { addMsg(m.r, m.h, m.r === 'u'); });
      if (saved.open) openPanel();
    } else {
      var w = welcome();
      addMsg('b', w); record('b', w);
    }
  }

  window.UtsavMitra = { ask: ask, answer: answer, open: openPanel, close: closePanel };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
