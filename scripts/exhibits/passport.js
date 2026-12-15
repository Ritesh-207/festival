/* EXHIBIT 3 · SATARA — Festival Passport */
window.EXHIBITS = window.EXHIBITS || {};
(function () {

  function esc(s) { return window.UI.esc(s); }
  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];
  var INKS = ['#C2410C', '#0E7C7B', '#7B1E1E', '#1E3A8A', '#166534', '#6D28D9'];

  function stampSVG(key, cityMr, mrTitle) {
    var id = 'arc-' + key;
    var ink = INKS[ORDER.indexOf(key)] || '#C2410C';
    return '<svg class="pp-stamp" viewBox="0 0 132 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="66" cy="66" r="60" fill="none" stroke="' + ink + '" stroke-width="4" stroke-dasharray="10 6"/>' +
      '<circle cx="66" cy="66" r="48" fill="none" stroke="' + ink + '" stroke-width="2.5"/>' +
      '<path id="' + id + '" d="M 22 66 A 44 44 0 1 1 110 66" fill="none"/>' +
      '<text font-family="Mukta, sans-serif" font-size="14" font-weight="800" fill="' + ink + '" letter-spacing="2">' +
      '<textPath href="#' + id + '" startOffset="50%" text-anchor="middle">' + esc(cityMr) + ' · उत्सव</textPath></text>' +
      '<text x="66" y="62" text-anchor="middle" font-family="Yatra One, serif" font-size="20" fill="' + ink + '">' + esc(mrTitle) + '</text>' +
      '<text x="66" y="86" text-anchor="middle" font-family="Mukta, sans-serif" font-size="10" font-weight="800" fill="' + ink + '" letter-spacing="3">STAMPED</text>' +
      '<path d="M40 96 L92 96" stroke="' + ink + '" stroke-width="2.5"/>' +
      '</svg>';
  }

  function mount(root, f) {
    var c = window.CITIES[f.city];
    var idx = 0;
    var coverOpenTimer = null;

    root.innerHTML = '<div class="passport-exhibit">' +
      '<div class="pp-topbar">' +
      '<span class="pp-emblem">🛂</span>' +
      '<div><h3>Utsav Passport · उत्सव पासपोर्ट</h3>' +
      '<span style="font-size:0.78rem;opacity:0.85">Issued by the people of ' + esc(c.name) + '</span></div>' +
      '<div class="pp-hold">Festival<b>' + esc(f.nameMr) + '</b></div>' +
      '</div>' +
      '<div class="pp-stage" id="ppStage">' +
      '<button class="pp-cover" id="ppCover" aria-label="Open the passport">' +
      '<div><div class="ppc-mr">उत्सव पासपोर्ट</div>' +
      '<div class="ppc-en">Festival Passport</div>' +
      '<div class="ppc-note">“Every chapter you read earns a stamp.”<br>— tap to open</div>' +
      '<div class="ppc-seal">' + esc(c.nameMr) + '</div></div>' +
      '</button>' +
      '<div class="pp-book" id="ppBook" aria-live="polite"></div>' +
      '</div>' +
      '<div class="pp-nav">' +
      '<button id="ppPrev">← Previous</button>' +
      '<div class="pp-dots" id="ppDots"></div>' +
      '<button id="ppNext">Next →</button>' +
      '</div>' +
      '<div class="pp-page-label" id="ppLabel" style="text-align:center;margin-top:0.6rem"></div>' +
      '<div class="pp-hint">🛂 Use the buttons or your ← → arrow keys. Each chapter stamps the page.</div>' +
      '</div>';

    var cover = root.querySelector('#ppCover');
    var book = root.querySelector('#ppBook');
    var dotsHost = root.querySelector('#ppDots');
    var prevBtn = root.querySelector('#ppPrev');
    var nextBtn = root.querySelector('#ppNext');
    var label = root.querySelector('#ppLabel');
    var lastDir = 'next';

    function openCover() {
      cover.classList.add('open');
      if (coverOpenTimer) { clearTimeout(coverOpenTimer); coverOpenTimer = null; }
    }
    cover.addEventListener('click', openCover);
    coverOpenTimer = setTimeout(openCover, 1600);

    function pageHTML(key) {
      var meta = window.FACET_META[key];
      var i = ORDER.indexOf(key);
      var left =
        '<div class="pp-data">' +
        '<div class="ppd-kicker">Government of Festivals · उत्सव विभाग</div>' +
        '<div class="ppd-photo">' + window.SVG.cityIcon(f.city) + '</div>' +
        '<div class="pp-fields">' +
        '<div class="pp-field"><div class="lbl">Festival / उत्सव</div><div class="val">' + esc(f.nameMr) + '</div></div>' +
        '<div class="pp-field"><div class="lbl">City / शहर</div><div class="val">' + esc(c.nameMr) + ' (' + esc(c.name) + ')</div></div>' +
        '<div class="pp-field"><div class="lbl">Chapter / अध्याय</div><div class="val">' + esc(meta.mr) + ' — ' + esc(meta.en) + '</div></div>' +
        '<div class="pp-field"><div class="lbl">Season / हंगाम</div><div class="val">' + esc(f.month) + '</div></div>' +
        '<div class="pp-field"><div class="lbl">Validity / वैधता</div><div class="val">All years · सर्व वर्ष</div></div>' +
        '</div>' + stampSVG(key, c.nameMr, meta.mr) +
        '</div>';

      var right;
      if (key === 'facts') {
        right = '<div class="ppn-num">PAGE ' + (i + 1) + ' / ' + ORDER.length + '</div>' +
          '<h3>' + esc(meta.mr) + '</h3><div class="ppn-en">' + esc(meta.en) + '</div>' +
          '<div class="pp-visa-stack">' + f.facets[key].list.map(function (x, j) {
            return '<div class="pp-visa" style="--vi:' + j + '"><span class="pv-seal">' + (j + 1) + '</span><span>' + esc(x) + '</span></div>';
          }).join('') + '</div>';
      } else {
        right = '<div class="ppn-num">PAGE ' + (i + 1) + ' / ' + ORDER.length + '</div>' +
          '<h3>' + esc(meta.mr) + '</h3><div class="ppn-en">' + esc(meta.en) + '</div>' +
          '<p class="ppn-body">' + esc(f.facets[key].body) + '</p>';
      }
      return '<div class="pp-page ' + (lastDir === 'prev' ? 'turn-prev' : '') + '">' + left +
        '<div class="pp-notes">' + right + '</div></div>';
    }

    function renderDots() {
      dotsHost.innerHTML = ORDER.map(function (k, i) {
        return '<button data-i="' + i + '" class="' + (i === idx ? 'active' : '') + '" aria-label="Go to page ' + (i + 1) + '"></button>';
      }).join('');
      Array.prototype.forEach.call(dotsHost.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function () { go(parseInt(b.dataset.i, 10)); });
      });
    }

    function render() {
      book.innerHTML = pageHTML(ORDER[idx]);
      renderDots();
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === ORDER.length - 1;
      label.textContent = 'Page ' + (idx + 1) + ' of ' + ORDER.length + ' · ' + window.FACET_META[ORDER[idx]].en;
    }

    function go(n) {
      if (n < 0 || n >= ORDER.length || n === idx) return;
      lastDir = n > idx ? 'next' : 'prev';
      idx = n;
      openCover();
      render();
    }

    prevBtn.addEventListener('click', function () { go(idx - 1); });
    nextBtn.addEventListener('click', function () { go(idx + 1); });

    function onKey(e) {
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
    }
    document.addEventListener('keydown', onKey);

    render();

    return function () {
      document.removeEventListener('keydown', onKey);
      if (coverOpenTimer) clearTimeout(coverOpenTimer);
    };
  }

  EXHIBITS.satara = { mount: mount };
})();
