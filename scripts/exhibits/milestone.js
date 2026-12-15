/* EXHIBIT 5 · NAGPUR — Zero Mile Journey */
window.EXHIBITS = window.EXHIBITS || {};
(function () {

  function esc(s) { return window.UI.esc(s); }
  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];
  var DEV = ['१', '२', '३', '४', '५', '६'];
  var ROAD_D = 'M150 30 C 55 115, 55 195, 150 265 C 245 335, 245 420, 150 495 C 55 570, 55 655, 150 730 C 245 805, 245 890, 150 965';

  function travelerArt() {
    return '<g class="ms-traveler" id="msTraveler">' +
      '<rect x="-17" y="-14" width="34" height="17" rx="5" fill="#F59E0B" stroke="#1B1B1B" stroke-width="2.6"/>' +
      '<path d="M-12 -14 L-12 -22 Q -12 -25 -8 -25 L 8 -25 Q 12 -25 12 -22 L 12 -14 Z" fill="#F59E0B" stroke="#1B1B1B" stroke-width="2.6"/>' +
      '<rect x="-8" y="-22" width="16" height="7" rx="2" fill="#CFFAFE"/>' +
      '<circle cx="-9" cy="4" r="5" fill="#1B1B1B"/><circle cx="9" cy="4" r="5" fill="#1B1B1B"/>' +
      '<circle cx="-9" cy="4" r="2" fill="#F9DCA2"/><circle cx="9" cy="4" r="2" fill="#F9DCA2"/>' +
      '<path d="M-17 -6 L-21 -6" stroke="#1B1B1B" stroke-width="2.4" stroke-linecap="round"/>' +
      '</g>';
  }

  function mount(root, f) {
    var c = window.CITIES[f.city];
    var idx = 0;

    var markersHTML = ORDER.map(function (k, i) {
      var m = window.FACET_META[k];
      return '<button class="ms-marker" data-i="' + i + '" aria-label="Milestone ' + (i + 1) + ': ' + esc(m.en) + '">' +
        '<span class="ms-stone"><span class="ms-top">' + esc(m.mr) + '</span>' +
        '<span class="ms-en">' + esc(m.en.split(' ')[0]) + '</span>' +
        '<span class="ms-bottom">' + i + ' KM</span></span></button>';
    }).join('');

    root.innerHTML = '<div class="ms-exhibit">' +
      '<div class="ms-head">' +
      '<div class="mh-mr">जीरो माइल प्रवास</div>' +
      '<div class="mh-en">The Zero Mile Journey · ' + esc(c.nameMr) + '</div>' +
      '<p class="mh-note">‘Nagpur sits at the geographic centre of India — the Zero Mile Stone. Travel this road from there: ' +
      'six milestones, six chapters of the festival. Click any stone or drive forward.’</p>' +
      '<span class="mh-fest">' + esc(f.nameMr) + ' · ' + esc(f.name) + '</span>' +
      '</div>' +
      '<div class="ms-grid">' +
      '<div class="ms-road-col" id="msRoadCol">' +
      '<span class="ms-start">◎ ZERO MILE · जीरो माइल</span>' +
      '<svg class="ms-road-svg" viewBox="0 0 300 1000" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="ms-road-base" id="msRoadBase" d="' + ROAD_D + '" vector-effect="non-scaling-stroke"/>' +
      '<path class="ms-road-progress" id="msRoadProgress" d="' + ROAD_D + '" vector-effect="non-scaling-stroke"/>' +
      '<path class="ms-road-dash" d="' + ROAD_D + '" vector-effect="non-scaling-stroke"/>' +
      travelerArt() +
      '</svg>' +
      markersHTML +
      '</div>' +
      '<div class="ms-panel">' +
      '<div class="ms-sign" id="msSign"></div>' +
      '<div class="ms-card" id="msCard" aria-live="polite"></div>' +
      '</div>' +
      '</div>' +
      '<p class="ms-hint">🛣️ ' + esc(c.exhibitHint) + '</p>' +
      '</div>';

    var col = root.querySelector('#msRoadCol');
    var basePath = root.querySelector('#msRoadBase');
    var progPath = root.querySelector('#msRoadProgress');
    var traveler = root.querySelector('#msTraveler');
    var markerEls = root.querySelectorAll('.ms-marker');
    var sign = root.querySelector('#msSign');
    var card = root.querySelector('#msCard');

    var total = basePath.getTotalLength();
    var points = ORDER.map(function (_, i) {
      var frac = 0.045 + i * (0.91 / (ORDER.length - 1));
      return { frac: frac, pt: basePath.getPointAtLength(total * frac) };
    });

    /* place markers at exact road coordinates */
    Array.prototype.forEach.call(markerEls, function (el, i) {
      var p = points[i].pt;
      el.style.left = (p.x / 300) * 100 + '%';
      el.style.top = (p.y / 1000) * 100 + '%';
    });

    progPath.style.strokeDasharray = total;
    progPath.style.strokeDashoffset = total;

    function updateRoad(animateTraveler) {
      var p = points[idx];
      progPath.style.strokeDashoffset = total * (1 - p.frac);
      var set = function () {
        traveler.setAttribute('transform', 'translate(' + p.pt.x + ' ' + p.pt.y + ')');
      };
      if (animateTraveler && traveler.animate) {
        traveler.animate(
          [{ opacity: 0.4, transform: traveler.getAttribute('transform') + ' scale(0.8)' },
           { opacity: 1, transform: 'translate(' + p.pt.x + ' ' + p.pt.y + ') scale(1)' }],
          { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
        ).onfinish = set;
      }
      set();
    }

    function renderPanel() {
      var key = ORDER[idx];
      var meta = window.FACET_META[key];
      sign.innerHTML =
        '<div class="ss-kick">Milestone ' + (idx + 1) + ' of ' + ORDER.length + ' · चॅप्टर ' + DEV[idx] + '</div>' +
        '<h3>' + esc(meta.mr) + '</h3><div class="ss-en">' + esc(meta.en) + '</div>' +
        '<span class="ss-you">📍 You are here — ' + (idx) + ' km from Zero Mile</span>';

      var body = key === 'facts'
        ? '<ul class="ms-facts">' + f.facets[key].list.map(function (x, i) {
            return '<li><b>' + (i + 1) + '</b><span>' + esc(x) + '</span></li>';
          }).join('') + '</ul>'
        : '<p>' + esc(f.facets[key].body) + '</p>';

      card.innerHTML = body +
        '<div class="ms-card-nav">' +
        '<button id="msPrev"' + (idx === 0 ? ' disabled' : '') + '>← Milestone ' + idx + '</button>' +
        '<div class="ms-progress-dots" id="msDots">' + ORDER.map(function (_, i) {
          return '<button data-i="' + i + '" class="' + (i === idx ? 'active' : (i < idx ? 'visited' : '')) + '" aria-label="Milestone ' + (i + 1) + '"></button>';
        }).join('') + '</div>' +
        '<button id="msNext"' + (idx === ORDER.length - 1 ? ' disabled' : '') + '>Milestone ' + (idx + 2) + ' →</button>' +
        '</div>';
      card.classList.remove('animate');
      void card.offsetWidth;
      card.classList.add('animate');

      card.querySelector('#msPrev').addEventListener('click', function () { go(idx - 1); });
      card.querySelector('#msNext').addEventListener('click', function () { go(idx + 1); });
      Array.prototype.forEach.call(card.querySelectorAll('#msDots button'), function (b) {
        b.addEventListener('click', function () { go(parseInt(b.dataset.i, 10)); });
      });

      Array.prototype.forEach.call(markerEls, function (el, i) {
        el.classList.toggle('active', i === idx);
        el.classList.toggle('visited', i < idx);
      });
    }

    function go(n) {
      if (n < 0 || n >= ORDER.length || n === idx) return;
      idx = n;
      renderPanel();
      updateRoad(true);
    }

    Array.prototype.forEach.call(markerEls, function (el) {
      el.addEventListener('click', function () { go(parseInt(el.dataset.i, 10)); });
    });

    renderPanel();
    updateRoad(false);
  }

  EXHIBITS.nagpur = { mount: mount };
})();
