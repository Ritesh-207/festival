/* EXHIBIT 2 · MUMBAI — Warli Scroll-Story */
window.EXHIBITS = window.EXHIBITS || {};
(function () {

  function esc(s) { return window.UI.esc(s); }

  /* --- Warli person: circle head + hourglass body + stick limbs --- */
  function fig(x, y, s, pose, cls) {
    var arms = {
      dance: 'M-8 10 L-14 0 M8 10 L14 2',
      armsUp: 'M-8 10 L-13 -2 M8 10 L13 -2',
      walk: 'M-8 10 L-15 18 M8 10 L14 4',
      work: 'M-8 10 L-16 20 M8 10 L16 20',
      carry: 'M-8 10 L-6 -6 M8 10 L6 -6'
    }[pose || 'dance'];
    return '<g class="' + (cls || '') + '" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<circle cx="0" cy="0" r="5.4" fill="none" stroke="#FFF6E6" stroke-width="2.6"/>' +
      '<path d="M-8 6 L8 6 L0 19 Z" fill="#FFF6E6"/>' +
      '<path d="M0 19 L-9 33 L9 33 Z" fill="#FFF6E6"/>' +
      '<path d="' + arms + '" stroke="#FFF6E6" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-5 33 L-9 46 M5 33 L10 45" stroke="#FFF6E6" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }

  function ground(y, w) {
    return '<path d="M0 ' + y + ' L' + (w || 720) + ' ' + y + '" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="12 9" opacity="0.8"/>';
  }

  /* --- header scene --- */
  function headerScene() {
    return '<svg class="warli-header-art" viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g class="sunspin" transform="translate(70 56)"><circle r="20" fill="none" stroke="#F7D486" stroke-width="3.4"/>' +
      '<path d="M0 -30 L0 -38 M0 30 L0 38 M-30 0 L-38 0 M30 0 L38 0 M-22 -22 L-27 -27 M22 -22 L27 -27 M-22 22 L-27 27 M22 22 L27 27" stroke="#F7D486" stroke-width="3.4" stroke-linecap="round"/></g>' +
      /* hut */
      '<g transform="translate(180 150)"><path d="M-52 0 L0 -58 L52 0 Z" fill="none" stroke="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-40 0 L-40 54 L40 54 L40 0" fill="none" stroke="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-14 54 L-14 26 L14 26 L14 54" fill="none" stroke="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-30 -8 L30 -8 M-30 8 L30 8" stroke="#FFF6E6" stroke-width="2" opacity="0.7"/></g>' +
      /* tarpa player */
      '<g class="tarpa" transform="translate(330 148)">' +
      '<circle cx="0" cy="-46" r="6" fill="none" stroke="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-9 -38 L9 -38 L0 -18 Z" fill="#FFF6E6"/><path d="M0 -18 L-10 0 L10 0 Z" fill="#FFF6E6"/>' +
      '<path d="M-6 0 L-8 16 M6 0 L9 15" stroke="#FFF6E6" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M7 -40 L34 -66" stroke="#FFF6E6" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M34 -66 Q 52 -78 58 -58 Q 50 -44 34 -52" fill="none" stroke="#FFF6E6" stroke-width="4"/>' +
      '<path d="M-7 -36 L-18 -26" stroke="#FFF6E6" stroke-width="3" stroke-linecap="round"/></g>' +
      /* dancers */
      fig(470, 150, 1.5, 'dance', 'tw') +
      fig(560, 150, 1.5, 'armsUp', 'tw tw2') +
      fig(650, 150, 1.4, 'dance', 'tw tw3') +
      /* animals */
      '<g transform="translate(95 214)" stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M0 0 L0 -18 Q 0 -28 12 -28 L26 -28 Q 36 -28 36 -18 L36 0 M0 -18 L-8 -10 M36 -10 L44 -2 M8 0 L8 -12 M28 0 L28 -12"/><circle cx="40" cy="-32" r="5"/></g>' +
      '<g transform="translate(688 220)" stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M0 0 Q 4 -14 18 -14 Q 30 -14 30 -4 L30 0 M30 -8 L38 -16 L44 -10 M0 -6 L-6 -12"/><circle cx="34" cy="-14" r="4"/></g>' +
      ground(232) +
      '</svg>';
  }

  /* --- small vignettes per chapter --- */
  var VIGNETTES = {
    origin:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g transform="translate(34 26)" stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M-26 0 L0 -26 L26 0 Z"/><path d="M-20 0 L-20 28 L20 28 L20 0"/></g>' +
      '<g transform="translate(128 34)"><circle r="14" fill="none" stroke="#F7D486" stroke-width="3"/><path d="M0 -22 L0 -28 M0 22 L0 28 M-22 0 L-28 0 M22 0 L28 0" stroke="#F7D486" stroke-width="3" stroke-linecap="round"/></g>' +
      fig(70, 76, 1.4, 'walk') + fig(140, 78, 1.3, 'armsUp', 'tw') +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>',
    rituals:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M40 40 q 10 -14 20 0 l -3 14 h -14 Z"/><path d="M120 40 q 10 -14 20 0 l -3 14 h -14 Z"/></g>' +
      fig(52, 74, 1.3, 'carry') + fig(132, 74, 1.3, 'carry') +
      '<path d="M84 60 a 16 16 0 1 1 0.1 0" fill="none" stroke="#FFF6E6" stroke-width="3" stroke-dasharray="6 5"/>' +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>',
    food:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M64 60 q 26 -12 52 0 l -7 30 q -19 9 -38 0 Z"/>' +
      '<path d="M76 46 q 4 -10 10 -14 M92 44 q 6 -8 12 -10" stroke-linecap="round"/>' +
      '<path d="M70 106 L110 106 M78 106 L86 92 M102 106 L94 94"/></g>' +
      fig(30, 74, 1.3, 'work') + fig(152, 76, 1.2, 'dance', 'tw') +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>',
    sounds:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g transform="translate(58 88)"><circle cx="0" cy="-38" r="6" fill="none" stroke="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-9 -30 L9 -30 L0 -12 Z" fill="#FFF6E6"/><path d="M0 -12 L-10 6 L10 6 Z" fill="#FFF6E6"/>' +
      '<path d="M-6 6 L-8 22 M6 6 L9 21" stroke="#FFF6E6" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M7 -32 L30 -54" stroke="#FFF6E6" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M30 -54 Q 46 -64 50 -48 Q 44 -36 30 -42" fill="none" stroke="#FFF6E6" stroke-width="4"/></g>' +
      fig(146, 80, 1.3, 'dance', 'tw') +
      '<g stroke="#F7D486" stroke-width="3" fill="none" stroke-linecap="round"><path d="M112 34 q 10 -8 18 0 M118 20 q 8 -6 14 0"/></g>' +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>',
    significance:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="#FFF6E6" stroke-width="3" fill="none"><path d="M90 128 L90 66"/>' +
      '<path d="M90 66 Q 64 66 60 44 Q 78 38 90 54 Q 102 38 120 44 Q 116 66 90 66 Z" fill="#FFF6E6" fill-opacity="0.16"/>' +
      '<path d="M90 92 Q 74 92 70 78 M90 104 Q 106 104 110 90"/></g>' +
      '<g stroke="#F7D486" stroke-width="3" fill="none"><path d="M46 40 q 6 -6 12 0 M124 34 q 6 -6 12 0"/></g>' +
      fig(34, 84, 1.2, 'armsUp') + fig(150, 84, 1.2, 'armsUp') +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>',
    facts:
      '<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="#FFF6E6" stroke-width="3" fill="none" transform="translate(18 96)">' +
      '<path d="M0 0 L0 -14 M28 0 L28 -16 Q 28 -26 40 -26 L58 -26 Q 68 -26 68 -16 L68 0 M0 -14 L-8 -6 M68 -8 L78 -16 M10 0 L10 -10 M52 0 L52 -10"/>' +
      '<circle cx="74" cy="-30" r="5"/><path d="M6 -30 L10 -46 L18 -30"/></g>' +
      fig(120, 66, 1.3, 'walk') +
      '<g stroke="#FFF6E6" stroke-width="3" fill="none" transform="translate(96 112)"><path d="M0 0 Q 4 -12 16 -12 Q 26 -12 26 -4 L26 0 M26 -6 L33 -13"/></g>' +
      '<path d="M0 128 L180 128" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></svg>'
  };

  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];

  function mount(root, f) {
    var c = window.CITIES[f.city];
    var chapters = ORDER.map(function (key, i) {
      var meta = window.FACET_META[key];
      var body;
      if (key === 'facts') {
        body = '<ul class="warli-facts">' + f.facets[key].list.map(function (x, j) {
          return '<li><span class="wf-dot">' + (j + 1) + '</span><span>' + esc(x) + '</span></li>';
        }).join('') + '</ul>';
      } else {
        body = '<div class="warli-vignette">' + VIGNETTES[key] + '</div><p>' + esc(f.facets[key].body) + '</p>';
      }
      return '<section class="warli-chapter reveal" data-idx="' + i + '">' +
        '<div class="warli-ch-head"><span class="warli-ch-num">' + (i + 1) + '</span>' +
        '<div class="warli-ch-title"><span class="mr">' + esc(meta.mr) + '</span>' +
        '<span class="en">' + esc(meta.en) + '</span></div></div>' +
        '<div class="warli-panel">' + body + '</div></section>';
    }).join('');

    var knots = ORDER.map(function (_, i) {
      return '<span class="knot" data-i="' + i + '" style="top:' + (i / (ORDER.length - 1)) * 100 + '%"></span>';
    }).join('');

    root.innerHTML = '<div class="warli-exhibit">' +
      '<div class="warli-scene">' +
      '<div class="warli-banner-mr">' + esc(c.nameMr) + 'ची उत्सव गोष्ट</div>' +
      '<div class="warli-banner-en">A Warli Scroll-Story of ' + esc(f.name) + '</div>' +
      '<p class="warli-legend">‘In the Warli way, everything is circles, triangles and lines — and every festival is a dance. Scroll down; the wall-painting tells itself.’</p>' +
      headerScene() +
      '</div>' +
      '<div class="warli-rail" aria-hidden="true"><span class="fill"></span>' + knots + '</div>' +
      chapters +
      '<div class="warli-end"><div class="mr">या गोष्टीचा शेवट · The End of the Scroll</div>' +
      '<p>Warli artists paint with rice paste on mud walls — this scroll follows their grammar. Explore the other cities for other grammars.</p>' +
      '</div></div>';

    var fill = root.querySelector('.warli-rail .fill');
    var knotEls = root.querySelectorAll('.warli-rail .knot');
    var exhibit = root.querySelector('.warli-exhibit');

    function onScroll() {
      if (!exhibit || !fill) return;
      var rect = exhibit.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var passed = -rect.top;
      var pct = total > 0 ? Math.min(Math.max(passed / total, 0), 1) * 100 : (rect.top < 0 ? 100 : 0);
      fill.style.height = pct + '%';
      Array.prototype.forEach.call(knotEls, function (k, i) {
        k.classList.toggle('on', pct >= (i / (knotEls.length - 1)) * 100 - 4);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return function () { window.removeEventListener('scroll', onScroll); };
  }

  EXHIBITS.mumbai = { mount: mount };
})();
