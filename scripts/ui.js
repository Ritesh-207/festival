/* UI renderers: landing, home + search, city pages, festival shell */
window.UI = (function () {

  var state = { query: '' };
  var cleanups = [];

  function addCleanup(fn) { if (typeof fn === 'function') cleanups.push(fn); }
  function runCleanups() {
    cleanups.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanups = [];
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* show the second name only when it differs from the first */
  function altName(f, sep) {
    if (!f.translit || f.translit.toLowerCase() === f.name.toLowerCase()) return '';
    return sep + esc(f.translit);
  }

  /* search box in the top bar on city and festival pages: jump to Home with the results */
  var showResults = false;
  function topSearchElsewhere(e) {
    var box = e.target;
    if (box.id !== 'topSearch' || document.getElementById('homeSearch')) return;
    if (e.isComposing) return; /* wait until Marathi keyboard input is complete */
    if (!box.value.trim()) return;
    state.query = box.value;
    showResults = true;
    location.hash = '#/home';
  }
  document.addEventListener('input', topSearchElsewhere);
  document.addEventListener('compositionend', topSearchElsewhere);

  /* ---------------- shared parts ---------------- */

  function topbar(opts) {
    opts = opts || {};
    return '<header class="topbar">' +
      '<a class="brand" href="#/home" aria-label="Home">' + SVG.brandMark() +
      '<span>महाराष्ट्र उत्सव<small>Maharashtra Festivals</small></span></a>' +
      '<div class="spacer"></div>' +
      (opts.search === false ? '' :
        '<label class="mini-search"><span aria-hidden="true">🔍</span>' +
        '<input type="search" id="topSearch" placeholder="Search festivals… (गणेश, holi, kite)" value="' + esc(state.query) + '" aria-label="Search festivals"></label>') +
      '<a class="cal-link' + (opts.calendar ? ' on' : '') + '" href="#/calendar" aria-label="Festival calendar">📅 <span>Calendar</span></a>' +
      (opts.home === false ? '' : '<a class="home-link" href="#/home">⌂ Home</a>') +
      '</header>';
  }

  function footer() {
    return '<footer class="footer">' +
      '<div class="mr">जय महाराष्ट्र · जय उत्सव</div>' +
      '<p>An interactive study of festivals across Pune, Mumbai, Satara, Kolhapur and Nagpur. ' +
      'Every city tells the same six facets of its festivals in its own way — a thali, a scroll, a passport, a stage, a road.</p>' +
      '</footer>';
  }

  function festivalCard(f) {
    var city = window.CITIES[f.city];
    var cal = window.CAL;
    return '<a class="fes-card" href="#/festival/' + f.city + '/' + f.id + '"' + (cal ? cal.attr(f) : '') + '>' +
      window.IMG.slot(f.id, f.name + ', ' + city.name) +
      '<span class="fes-city" style="--c:' + city.accent + '">' + esc(city.name) + '</span>' +
      '<h4 class="fes-name-mr">' + esc(f.nameMr) + '</h4>' +
      '<div class="fes-name-en">' + esc(f.name) + '</div>' +
      '<p class="fes-tag">' + esc(f.tagline) + '</p>' +
      '<div class="fes-meta"><span class="chip gold">' + esc(f.month) + '</span>' + (cal ? cal.chip(f) : '') + '</div>' +
      '<span class="fes-open">Open exhibit →</span>' +
      '</a>';
  }

  /* ---------------- landing ---------------- */

  function landing() {
    var sparks = '';
    for (var i = 0; i < 18; i++) {
      sparks += '<span class="spark" style="left:' + (i * 5.6 + (i % 3)) + '%;animation-duration:' + (6 + (i % 5) * 1.7) + 's;animation-delay:' + (i * 0.55) + 's"></span>';
    }
    var diyas = ['fd1', 'fd2', 'fd3', 'fd4', 'fd5', 'fd6'].map(function (c) {
      return '<div class="float-diya ' + c + '">' + SVG.diya() + '</div>';
    }).join('');

    var cityChips = Object.keys(window.CITIES).map(function (k) {
      var c = window.CITIES[k];
      return '<span class="chip"><b>' + esc(c.nameMr) + '</b> · ' + esc(c.name) + '</span>';
    }).join('');

    return '<main class="landing">' +
      '<div class="landing-mandala">' + SVG.mandala() + '</div>' +
      '<div class="landing-sparks">' + sparks + '</div>' +
      diyas +
      '<div class="landing-inner">' +
      '<p class="landing-kicker">॥ श्री गणेशाय नमः ॥ · स्वागत आहे</p>' +
      '<h1>महाराष्ट्र उत्सव</h1>' +
      '<div class="landing-sub">Maharashtra Festivals</div>' +
      '<p class="landing-tag">Five cities. Thirty festivals. Five completely different ways to meet them — ' +
      'a pooja thali in Pune, a Warli scroll in Mumbai, a passport in Satara, a theatre in Kolhapur, a road from Zero Mile in Nagpur.</p>' +
      '<div class="landing-cities">' + cityChips + '</div>' +
      '<button class="btn btn-primary enter-btn" id="enterBtn"><span class="diya-ic">🪔</span> प्रवेश करा · ENTER</button>' +
      '<p class="landing-note">click the lamp to begin the journey</p>' +
      '</div>' +
      '<div class="landing-warli-strip" style="background-image:' + SVG.warliStrip() + '"></div>' +
      '</main>';
  }

  function wireLanding() {
    var btn = document.getElementById('enterBtn');
    if (btn) btn.addEventListener('click', function () { location.hash = '#/home'; });
  }

  /* ---------------- home ---------------- */

  function home() {
    var cityCards = Object.keys(window.CITIES).map(function (k, idx) {
      var c = window.CITIES[k];
      var count = window.festivalsByCity(k).length;
      return '<a class="city-card card" href="#/city/' + c.id + '" style="--accent:' + c.accent + ';--i:' + idx + '">' +
        '<div class="city-emblem-wrap">' + SVG.cityIcon(c.id) + '</div>' +
        '<div class="city-info">' +
        '<h3><span class="city-mr">' + esc(c.nameMr) + '</span><span class="city-en">' + esc(c.name) + '</span></h3>' +
        '<p class="city-epithet">' + esc(c.epithet) + '</p>' +
        '<p class="city-tag">' + esc(c.tagline) + '</p>' +
        '<div class="city-foot"><span class="chip gold">' + count + ' festivals</span>' +
        '<span class="chip teal">' + esc(c.exhibit) + '</span></div>' +
        '</div><span class="city-arrow">→</span></a>';
    }).join('');

    return topbar() +
      '<main class="home">' +
      '<section class="home-hero">' +
      '<p class="home-kicker">॥ महाराष्ट्राचे उत्सव ॥</p>' +
      '<h1 class="home-title">Pick a city, <em>meet its festivals</em></h1>' +
      '<p class="home-sub">Search thirty festivals — or step into a city and discover how <b>it</b> chooses to tell the story.</p>' +
      '<div class="big-search">' +
      '<span class="bs-ic" aria-hidden="true">🔍</span>' +
      '<input type="search" id="homeSearch" autocomplete="off" value="' + esc(state.query) + '" ' +
      'placeholder="Try ‘गणेश’, ‘kite’, ‘Pola’, ‘sword’, ‘Warli’…" aria-label="Search festivals">' +
      '<span class="bs-count" id="searchCount"></span>' +
      '</div>' +
      '<div class="quick-tags">' +
      ['Ganeshotsav', 'Gudi Padwa', 'Pola', 'Navratri', 'Dasara', 'Kite'].map(function (t) {
        return '<button class="chip tag-btn" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('') +
      '</div>' +
      '</section>' +

      '<section class="home-cities">' +
      '<div class="section-head"><span class="mr">पाच शहरं, पाच शैली</span>' +
      '<span class="en">Five cities · five ways of telling</span><div class="rule"></div></div>' +
      '<div class="city-grid">' + cityCards + '</div>' +
      '</section>' +

      '<section class="home-all" id="allFestivals">' +
      '<div class="section-head"><span class="mr">सर्व उत्सव</span>' +
      '<span class="en">All festivals, sorted by city</span><div class="rule"></div></div>' +
      '<div id="festResults"></div>' +
      '</section>' +
      '</main>' +
      footer();
  }

  function renderResults() {
    var host = document.getElementById('festResults');
    if (!host) return;
    var q = state.query.trim().toLowerCase();
    var matches = window.searchFestivals(q);
    var countEl = document.getElementById('searchCount');
    if (countEl) countEl.textContent = q ? matches.length + ' found' : window.FESTIVALS.length + ' festivals';

    if (q) {
      if (!matches.length) {
        host.innerHTML = '<div class="empty-state"><span class="big">🪔</span>' +
          'Nothing matches “' + esc(state.query) + '”.<br>Try a city name, a month, or a festival like <b>Dasara</b>.</div>';
        return;
      }
      host.innerHTML = '<div class="fes-grid">' + matches.map(festivalCard).join('') + '</div>';
      window.IMG.hydrate(host);
      return;
    }

    host.innerHTML = Object.keys(window.CITIES).map(function (k) {
      var list = window.festivalsByCity(k);
      if (!list.length) return '';
      var c = window.CITIES[k];
      return '<div class="group">' +
        '<div class="group-head" style="--accent:' + c.accent + '">' +
        '<span class="group-emblem">' + SVG.cityIcon(k) + '</span>' +
        '<div><h3>' + esc(c.nameMr) + ' <small>' + esc(c.name) + '</small></h3>' +
        '<p>' + esc(c.blurb) + '</p></div>' +
        '<a class="btn btn-ghost group-btn" href="#/city/' + k + '">See all ' + list.length + ' →</a>' +
        '</div>' +
        '<div class="fes-grid">' + list.map(festivalCard).join('') + '</div>' +
        '</div>';
    }).join('');
    window.IMG.hydrate(host);
  }

  function wireHome() {
    renderResults();
    var input = document.getElementById('homeSearch');
    if (input) {
      input.addEventListener('input', function () {
        state.query = input.value;
        syncTopSearch();
        renderResults();
      });
    }
    var top = document.getElementById('topSearch');
    if (top) {
      top.addEventListener('input', function () {
        state.query = top.value;
        if (input) input.value = top.value;
        renderResults();
      });
      top.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var section = document.getElementById('allFestivals');
          if (section) section.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    if (showResults) {
      showResults = false;
      if (top) {
        top.value = state.query;
        top.focus({ preventScroll: true });
        top.setSelectionRange(top.value.length, top.value.length);
      }
      document.getElementById('allFestivals').scrollIntoView();
    }
    Array.prototype.forEach.call(document.querySelectorAll('.tag-btn'), function (b) {
      b.addEventListener('click', function () {
        state.query = b.dataset.tag;
        if (input) input.value = state.query;
        syncTopSearch();
        renderResults();
        document.getElementById('allFestivals').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function syncTopSearch() {
    var top = document.getElementById('topSearch');
    if (top && top.value !== state.query) top.value = state.query;
  }

  /* ---------------- city page ---------------- */

  function city(cityId) {
    var c = window.CITIES[cityId];
    if (!c) return '<main class="home"><div class="empty-state"><span class="big">?!?</span>Unknown city. <a href="#/home">Go home</a></div></main>';
    var list = window.festivalsByCity(cityId);
    var others = Object.keys(window.CITIES).filter(function (k) { return k !== cityId; });

    return topbar() +
      '<main class="city-page" style="--accent:' + c.accent + ';--accent2:' + c.accent2 + '">' +
      '<section class="city-hero">' +
      '<div class="city-hero-emblem">' + SVG.cityIcon(c.id) + '</div>' +
      '<p class="city-hero-kicker">' + esc(c.epithet) + '</p>' +
      '<h1><span>' + esc(c.nameMr) + '</span>' + esc(c.name) + '</h1>' +
      '<p class="city-hero-tag">' + esc(c.tagline) + '</p>' +
      '<div class="city-hero-meta">' +
      '<span class="chip gold">' + list.length + ' festivals</span>' +
      '<span class="chip teal">Story style: ' + esc(c.exhibit) + '</span>' +
      '<span class="chip">' + esc(c.landmarks) + '</span>' +
      '</div>' +
      '<p class="city-hint">🪔 ' + esc(c.exhibitHint) + '</p>' +
      '</section>' +

      '<div class="city-tabs">' +
      '<button class="city-tab" data-tab="festivals" aria-pressed="true">🪔 उत्सव · Festivals</button>' +
      '<button class="city-tab" data-tab="history" aria-pressed="false">🏰 इतिहास · History &amp; Places</button>' +
      '</div>' +

      '<section class="city-festivals" data-panel="festivals">' +
      '<div class="section-head"><span class="mr">' + esc(c.nameMr) + 'चे उत्सव</span>' +
      '<span class="en">Festivals of ' + esc(c.name) + '</span><div class="rule"></div></div>' +
      '<div class="city-fes-list">' + list.map(function (f, i) {
        return '<a class="city-fes-item" href="#/festival/' + f.city + '/' + f.id + '" style="--i:' + i + '">' +
          '<span class="cfi-num">' + (i + 1) + '</span>' +
          window.IMG.slot(f.id, f.name, { cls: 'cfi-img' }) +
          '<div class="cfi-body"><h3>' + esc(f.nameMr) + '</h3>' +
          '<div class="cfi-en">' + esc(f.name) + altName(f, ' · ') + '</div>' +
          '<p>' + esc(f.tagline) + '</p>' +
          '<div class="cfi-chips"><span class="chip gold">' + esc(f.month) + '</span></div></div>' +
          '<span class="cfi-go">' + SVG.facetIcon('flame') + '</span></a>';
      }).join('') + '</div>' +
      '</section>' +

      '<section data-panel="history" hidden>' +
      '<div class="section-head"><span class="mr">' + esc(c.nameMr) + 'चा इतिहास</span>' +
      '<span class="en">Forts and historical places</span><div class="rule"></div></div>' +
      '<div class="place-grid">' + (window.PLACES[cityId] || []).map(function (p, i) {
        return '<a class="place-card" href="#/place/' + cityId + '/' + i + '">' + window.IMG.slot(cityId + ':' + i, p[0]) + '<h3>' + esc(p[0]) + '</h3>' +
          '<div class="place-mr">' + esc(p[1]) + '</div><p>' + esc(p[4]) + '</p>' +
          '<span class="chip gold">' + esc(p[2]) + '</span><span class="chip">' + esc(p[3]) + '</span><span class="place-open">Open the chronicle →</span></a>';
      }).join('') + '</div>' +
      '</section>' +

      '<section class="city-others">' +
      '<div class="section-head"><span class="mr">इतर शहरं</span><span class="en">Explore other cities</span><div class="rule"></div></div>' +
      '<div class="other-chips">' + others.map(function (k) {
        var o = window.CITIES[k];
        return '<a class="other-chip" href="#/city/' + k + '" style="--c:' + o.accent + '">' +
          SVG.cityIcon(k) + '<span><b>' + esc(o.nameMr) + '</b><small>' + esc(o.name) + '</small></span></a>';
      }).join('') + '</div>' +
      '</section>' +
      '</main>' +
      footer();
  }

  function wireCity() {
    var tabs = document.querySelectorAll('.city-tab');
    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener('click', function () {
        Array.prototype.forEach.call(tabs, function (t) { t.setAttribute('aria-pressed', String(t === tab)); });
        Array.prototype.forEach.call(document.querySelectorAll('[data-panel]'), function (p) {
          p.hidden = p.dataset.panel !== tab.dataset.tab;
        });
      });
    });
  }

  /* ---------------- references block (scripture, history, literature, official records) ---------------- */

  var REF_KIND = {
    S: ['Scripture', 'शास्त्र'], H: ['History', 'इतिहास'], L: ['Literature', 'साहित्य'], O: ['Official record', 'अधिकृत']
  };

  /* link for one reference: a direct page from REF_LINKS if we have one, otherwise a search for the title */
  function refLink(r) {
    var direct = (window.REF_LINKS || {})[r[1]];
    var q = encodeURIComponent(r[1]);
    var url = direct || ((r[0] === 'H' || r[0] === 'L' ? 'https://www.google.com/search?tbm=bks&q=' : 'https://www.google.com/search?q=') + q);
    return '<a class="ref-link' + (direct ? ' ref-direct' : '') + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      (direct ? 'Open source' : 'Find online') + ' <span aria-hidden="true">↗</span></a>';
  }

  function refsBlock(list) {
    if (!list || !list.length) return '';
    return '<section class="refs">' +
      '<div class="section-head"><span class="mr">संदर्भ</span><span class="en">References</span><div class="rule"></div></div>' +
      '<ul class="ref-list">' + list.map(function (r) {
        var k = REF_KIND[r[0]] || REF_KIND.H;
        return '<li class="ref-item"><span class="ref-kind ref-' + esc(r[0]) + '" title="' + esc(k[1]) + '">' + esc(k[0]) + '</span>' +
          '<div class="ref-body"><b class="ref-src">' + esc(r[1]) + '</b>' +
          (r[2] ? '<span class="ref-loc">' + esc(r[2]) + '</span>' : '') +
          '<p>' + esc(r[3]) + (r[4] ? ' <em class="ref-par">Thematic parallel</em>' : '') + '</p>' + refLink(r) + '</div></li>';
      }).join('') + '</ul>' +
      '<p class="ref-note">Chapter and verse numbers follow common editions and can differ slightly between them. “Thematic parallel” marks a text that shares the idea but does not describe this festival or place by name. “Open source” goes straight to the text or official page; “Find online” opens a search for it.</p>' +
      '</section>';
  }

  /* ---------------- place page (same exhibit as the city's festivals) ---------------- */

  function place(cityId, i) {
    var c = window.CITIES[cityId], p = c && window.getPlace(cityId, Number(i));
    if (!p) return topbar() + '<main class="home"><div class="empty-state">That place could not be found. <a href="#/home">Back to home</a></div></main>';
    return topbar() +
      '<main class="fest-page" style="--accent:' + c.accent + ';--accent2:' + c.accent2 + '">' +
      '<section class="fest-hero"><div class="fest-crumbs"><a href="#/home">Home</a> <span>›</span> <a href="#/city/' + cityId + '/history">' + esc(c.name) + ' history</a> <span>›</span> <b>' + esc(p.name) + '</b></div>' +
      '<div class="fest-hero-grid"><div class="fest-title-block"><h1>' + esc(p.nameMr) + '</h1><div class="fest-name-en">' + esc(p.name) + '</div>' +
      '<div class="fest-meta"><span class="chip gold">' + esc(p.month) + '</span><span class="chip">' + esc(p.tagline) + '</span><span class="chip teal">बखर · Chronicle</span></div></div>' +
      '<div class="fest-hero-art" id="festHeroArt"></div></div></section>' +
      '<section class="fest-exhibit" id="exhibitHost" data-city="' + cityId + '" data-place="' + Number(i) + '"></section>' +
      refsBlock((window.REFS && window.REFS.place || {})[cityId + ':' + Number(i)]) +
      '<nav class="fest-siblings"><div class="other-chips">' + window.PLACES[cityId].map(function (o, j) {
        return j === Number(i) ? '' : '<a class="other-chip" style="--c:' + c.accent + '" href="#/place/' + cityId + '/' + j + '"><span><b>' + esc(o[1]) + '</b><small>' + esc(o[0]) + '</small></span></a>';
      }).join('') + '</div></nav></main>' + footer();
  }

  /* ---------------- festival page shell ---------------- */

  function festival(cityId, festId) {
    var c = window.CITIES[cityId];
    var f = window.getFestival(festId);
    if (!c || !f || f.city !== cityId) {
      return topbar() + '<main class="home"><div class="empty-state"><span class="big">🪔</span>' +
        'That festival could not be found. <a href="#/home"><b>Back to home</b></a></div></main>' + footer();
    }
    var sibList = window.festivalsByCity(cityId).filter(function (x) { return x.id !== f.id; });

    return topbar() +
      '<main class="fest-page" style="--accent:' + c.accent + ';--accent2:' + c.accent2 + '">' +
      '<section class="fest-hero">' +
      '<div class="fest-crumbs">' +
      '<a href="#/home">Home</a> <span>›</span> <a href="#/city/' + c.id + '">' + esc(c.name) + '</a> <span>›</span> <b>' + esc(f.name) + '</b>' +
      '</div>' +
      '<div class="fest-hero-grid">' +
      '<div class="fest-title-block">' +
      '<p class="fest-city-line" style="--c:' + c.accent + '">' + esc(c.nameMr) + ' · ' + esc(c.name) + '</p>' +
      '<h1>' + esc(f.nameMr) + '</h1>' +
      '<div class="fest-name-en">' + esc(f.name) + altName(f, ' — ') + '</div>' +
      '<p class="fest-tagline">' + esc(f.tagline) + '</p>' +
      '<div class="fest-meta">' +
      '<span class="chip gold">📅 ' + esc(f.month) + '</span>' +
      '<span class="chip">' + esc(f.monthMr) + '</span>' +
      (window.CAL ? window.CAL.chip(f, ' data-cal="' + esc(f.id) + '" tabindex="0"') : '') +
      '<span class="chip teal">' + esc(c.exhibit) + '</span>' +
      '</div></div>' +
      '<div class="fest-hero-art" id="festHeroArt"></div>' +
      '</div>' +
      '</section>' +

      '<section class="fest-exhibit" id="exhibitHost" data-city="' + c.id + '" data-fest="' + f.id + '"></section>' +
      refsBlock((window.REFS && window.REFS.fest || {})[f.id]) +

      '<nav class="fest-siblings">' +
      '<div class="section-head"><span class="mr">अजून ' + esc(c.nameMr) + ' मध्ये</span>' +
      '<span class="en">More from ' + esc(c.name) + '</span><div class="rule"></div></div>' +
      '<div class="fes-grid">' + sibList.map(festivalCard).join('') + '</div>' +
      '</nav>' +
      '</main>' +
      footer();
  }

  function mountExhibit() {
    var host = document.getElementById('exhibitHost');
    if (!host) return;
    var cityId = host.dataset.city;
    var f = host.dataset.place ? window.getPlace(cityId, Number(host.dataset.place)) : window.getFestival(host.dataset.fest);
    var own = f && window.SCENES[f.id];
    if (own) host.classList.add('has-scene');
    var ex = (window.EXHIBITS || {})[own ? 'scene' : f && f.isPlace ? 'bakhar' : cityId];
    if (ex && f) {
      addCleanup(ex.mount(host, f));
    } else {
      host.innerHTML = '<div class="empty-state">Exhibit missing.</div>';
    }
    /* hero art: city emblem watermark */
    var art = document.getElementById('festHeroArt');
    if (art) {
      art.innerHTML = SVG.cityIcon(cityId);
      var key = f && f.isPlace ? cityId + ':' + host.dataset.place : host.dataset.fest;
      window.IMG.get(key, function (res) {
        if (!res || !art.isConnected) return;
        art.insertAdjacentHTML('beforeend', window.IMG.slot(key, f.name, { big: true, credit: true }));
        art.classList.add('has-photo');
        window.IMG.hydrate(art);
      });
    }
  }

  return {
    state: state,
    esc: esc,
    addCleanup: addCleanup,
    runCleanups: runCleanups,
    topbar: topbar,
    footer: footer,
    festivalCard: festivalCard,
    landing: landing,
    wireLanding: wireLanding,
    home: home,
    wireHome: wireHome,
    city: city,
    wireCity: wireCity,
    place: place,
    festival: festival,
    mountExhibit: mountExhibit,
    calendarPage: function () { return topbar({ calendar: true }) + window.CALPAGE.html() + footer(); },
    wireCalendar: function () { window.CALPAGE.wire(); }
  };
})();
