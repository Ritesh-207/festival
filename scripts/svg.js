/* Shared SVG artwork — all drawn in code, no external images needed */
window.SVG = (function () {

  function uri(svg) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27') + '")';
  }

  /* --- decorative mandala (landing background) --- */
  function mandala() {
    var petals = '';
    var i, a;
    for (i = 0; i < 24; i++) {
      a = i * 15;
      petals += '<path d="M300 60 C 318 108, 318 108, 300 156 C 282 108, 282 108, 300 60 Z" transform="rotate(' + a + ' 300 300)" fill="none" stroke="#F9DCA2" stroke-width="3"/>';
    }
    for (i = 0; i < 12; i++) {
      a = i * 30;
      petals += '<circle cx="300" cy="150" r="13" fill="none" stroke="#F0B429" stroke-width="3" transform="rotate(' + a + ' 300 300)"/>';
    }
    return '<svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<circle cx="300" cy="300" r="290" fill="none" stroke="#F9DCA2" stroke-width="4"/>' +
      '<circle cx="300" cy="300" r="262" fill="none" stroke="#F0B429" stroke-width="2"/>' +
      '<circle cx="300" cy="300" r="196" fill="none" stroke="#F9DCA2" stroke-width="3" stroke-dasharray="14 10"/>' +
      '<circle cx="300" cy="300" r="132" fill="none" stroke="#F0B429" stroke-width="3"/>' +
      petals +
      '<g transform="translate(300 300)">' +
      '<path d="M-46 20 Q 0 -66 46 20 Q 0 60 -46 20 Z" fill="none" stroke="#F9DCA2" stroke-width="4"/>' +
      '<circle cx="0" cy="4" r="12" fill="none" stroke="#F0B429" stroke-width="4"/>' +
      '</g></svg>';
  }

  /* --- diya (oil lamp) with flickering flame --- */
  function diya(withFlame) {
    return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g class="' + (withFlame === false ? '' : 'flame') + '">' +
      '<ellipse cx="32" cy="17" rx="7" ry="12" fill="#FFD34D"/>' +
      '<ellipse cx="32" cy="19" rx="3.4" ry="7" fill="#FF7B00"/>' +
      '</g>' +
      '<path d="M12 34 Q 32 26 52 34 L 47 48 Q 32 56 17 48 Z" fill="#B5551F" stroke="#7B1E1E" stroke-width="2.5"/>' +
      '<path d="M12 34 Q 32 42 52 34" fill="none" stroke="#E85D04" stroke-width="3"/>' +
      '<path d="M30 30 Q 32 26 34 30" stroke="#5C2B0F" stroke-width="3" fill="none"/>' +
      '</svg>';
  }

  /* --- Warli border strip (people dancing in a row) --- */
  function warliStrip() {
    var fig = function (x, flip) {
      var s = flip ? -1 : 1;
      return '<g transform="translate(' + x + ' 12) scale(' + s + ' 1)">' +
        '<circle cx="0" cy="0" r="6" fill="none" stroke="#FFF6E6" stroke-width="2.5"/>' +
        '<path d="M0 7 L 0 30 M0 12 L -12 22 M0 12 L 12 20 M0 30 L -10 46 M0 30 L 10 46" ' +
        'stroke="#FFF6E6" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M-9 8 L 9 8 L 0 30 Z" fill="#FFF6E6" opacity="0.9"/>' +
        '</g>';
    };
    var body = '';
    for (var i = 0; i < 9; i++) body += fig(40 + i * 78, i % 2 === 1);
    /* tarpa player + sun + hut sprinkled in */
    var extras =
      '<g transform="translate(18 6)"><circle cx="0" cy="0" r="8" fill="none" stroke="#F0B429" stroke-width="2.5"/>' +
      '<path d="M0 -14 L0 -18 M0 14 L0 18 M-14 0 L-18 0 M14 0 L18 0 M-10 -10 L-13 -13 M10 -10 L13 -13 M-10 10 L-13 13 M10 10 L13 13" stroke="#F0B429" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<path d="M690 60 L710 34 L730 60 Z M694 60 L726 60 L726 74 L694 74 Z" fill="none" stroke="#FFF6E6" stroke-width="2.5"/>';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="90" viewBox="0 0 760 90">' +
      '<g opacity="0.95">' + extras + body +
      '<path d="M0 84 L760 84" stroke="#FFF6E6" stroke-width="2.5" stroke-dasharray="10 8"/></g></svg>';
    return uri(svg);
  }

  /* --- simple city emblems --- */
  function cityIcon(city) {
    var open = '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="city-emblem">';
    var body = {
      pune: '<path d="M8 54 L8 30 L14 22 L20 30 L20 24 L26 16 L32 24 L38 16 L44 24 L44 30 L50 22 L56 30 L56 54 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M32 16 L32 6 L44 9 L32 12" fill="currentColor"/><rect x="27" y="40" width="10" height="14" fill="none" stroke="currentColor" stroke-width="3"/>',
      mumbai: '<path d="M6 54 L6 30 Q 6 12 24 12 Q 42 12 42 30 L42 54" fill="none" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M16 54 L16 34 Q 24 26 32 34 L32 54" fill="none" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M46 46 q 4 -5 8 0 t 8 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M46 54 q 4 -5 8 0 t 8 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
      satara: '<path d="M4 52 L16 30 L24 42 L34 18 L44 40 L52 28 L60 52 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="46" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M20 52 L20 46 M34 52 L34 44" stroke="currentColor" stroke-width="2.6"/>',
      kolhapur: '<path d="M32 6 L36 14 L44 14 L38 20 L40 28 L32 24 L24 28 L26 20 L20 14 L28 14 Z" fill="currentColor"/>' +
        '<rect x="16" y="30" width="32" height="6" fill="none" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M20 56 L20 36 M32 56 L32 36 M44 56 L44 36 M14 56 L50 56" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
      nagpur: '<path d="M10 46 Q 10 18 32 18 Q 54 18 54 46 Z" fill="none" stroke="currentColor" stroke-width="3"/>' +
        '<path d="M6 52 L58 52 M32 18 L32 8 M28 8 L36 8" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="32" cy="34" r="6" fill="none" stroke="currentColor" stroke-width="2.6"/>'
    }[city] || '';
    return open + body + '</svg>';
  }

  /* --- facet icons (used by all exhibits) --- */
  function facetIcon(kind) {
    var c = '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    var paths = {
      flame: '<path d="M20 4 C 26 12, 30 16, 30 23 A 10 10 0 0 1 10 23 C 10 16, 14 12, 20 4 Z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M20 16 C 23 20, 24 22, 24 25 A 4 4 0 0 1 16 25 C 16 22, 17 20, 20 16 Z" fill="currentColor"/>',
      hands: '<path d="M8 30 C 8 20, 13 14, 20 14 C 27 14, 32 20, 32 30" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M20 6 L20 16 M12 9 L15 17 M28 9 L25 17" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="24" r="4" fill="currentColor"/>',
      sweet: '<path d="M6 30 L 12 14 L 20 30 L 28 14 L 34 30 Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 30 L34 30" stroke="currentColor" stroke-width="2.6"/><circle cx="20" cy="9" r="3" fill="currentColor"/>',
      bell: '<path d="M20 6 C 13 6, 12 14, 12 22 L 10 30 L 30 30 L 28 22 C 28 14, 27 6, 20 6 Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 30 A 3 3 0 0 0 23 30" fill="currentColor"/><circle cx="20" cy="5" r="2.4" fill="currentColor"/>',
      conch: '<path d="M30 10 C 18 8, 8 16, 10 26 C 12 34, 24 34, 28 28 C 32 22, 26 20, 22 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M30 10 L 34 34" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
      star: '<path d="M20 4 L 24 15 L 36 15 L 26 22 L 30 34 L 20 27 L 10 34 L 14 22 L 4 15 L 16 15 Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>'
    };
    return c + (paths[kind] || paths.star) + '</svg>';
  }

  /* --- small brand mark (diya inside a ring) --- */
  function brandMark() {
    return '<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="brand-mark">' +
      '<circle cx="22" cy="22" r="20" fill="#FFF3D4" stroke="#F0B429" stroke-width="3"/>' +
      '<ellipse cx="22" cy="14" rx="4" ry="7" fill="#FF7B00"/>' +
      '<ellipse cx="22" cy="15" rx="1.8" ry="4" fill="#FFD34D"/>' +
      '<path d="M9 25 Q 22 20 35 25 L 32 33 Q 22 38 12 33 Z" fill="#B5551F"/>' +
      '</svg>';
  }

  return { uri: uri, mandala: mandala, diya: diya, warliStrip: warliStrip, cityIcon: cityIcon, facetIcon: facetIcon, brandMark: brandMark };
})();
