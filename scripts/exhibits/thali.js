/* EXHIBIT 1 · PUNE — Aarti Thali Explorer */
window.EXHIBITS = window.EXHIBITS || {};
(function () {

  var ITEM_ART = {
    origin:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><g class="flame"><ellipse cx="32" cy="17" rx="7" ry="12" fill="#FFD34D"/><ellipse cx="32" cy="19" rx="3.4" ry="7" fill="#FF7B00"/></g><path d="M12 34 Q 32 26 52 34 L 47 48 Q 32 56 17 48 Z" fill="#B5551F" stroke="#7B1E1E" stroke-width="2.5"/><path d="M12 34 Q 32 42 52 34" fill="none" stroke="#E85D04" stroke-width="3"/></svg>',
    rituals:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 C 30 24, 34 40, 32 56" stroke="#0B6E4F" stroke-width="3" fill="none"/><circle cx="32" cy="16" r="9" fill="#F59E0B" stroke="#C2410C" stroke-width="2"/><circle cx="32" cy="16" r="3.5" fill="#C2410C"/><circle cx="24" cy="30" r="8" fill="#F5A623" stroke="#C2410C" stroke-width="2"/><circle cx="40" cy="30" r="8" fill="#F5A623" stroke="#C2410C" stroke-width="2"/><circle cx="32" cy="44" r="9" fill="#FBBF24" stroke="#C2410C" stroke-width="2"/><circle cx="32" cy="44" r="3.5" fill="#C2410C"/></svg>',
    food:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 50 Q 32 46 46 50 Q 44 56 32 57 Q 20 56 18 50 Z" fill="#0B6E4F"/><path d="M32 10 C 40 22, 44 34, 40 44 Q 32 50 24 44 C 20 34, 24 22, 32 10 Z" fill="#FFE8B0" stroke="#C2410C" stroke-width="2.5"/><path d="M32 12 L32 47 M27 18 L25 44 M37 18 L39 44" stroke="#D9A741" stroke-width="2"/><circle cx="32" cy="9" r="3" fill="#F59E0B"/></svg>',
    sounds:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 C 20 6, 18 18, 18 30 L 14 44 L 50 44 L 46 30 C 46 18, 44 6, 32 6 Z" fill="#F0B429" stroke="#8A5A00" stroke-width="2.5"/><path d="M18 34 Q 32 42 46 34" fill="none" stroke="#8A5A00" stroke-width="2.5"/><path d="M27 44 A 5 5 0 0 0 37 44" fill="#8A5A00"/><circle cx="32" cy="5" r="3.4" fill="#8A5A00"/></svg>',
    significance:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M48 12 C 34 8, 20 16, 20 30 C 20 42, 34 48, 42 40 C 50 32, 42 26, 36 32" fill="#FFF6E6" stroke="#7B1E1E" stroke-width="3" stroke-linecap="round"/><path d="M48 12 L 52 52" stroke="#7B1E1E" stroke-width="4" stroke-linecap="round"/><path d="M26 22 Q 34 26 34 34" fill="none" stroke="#D9A741" stroke-width="2.4"/></svg>',
    facts:
      '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 40 Q 32 34 50 40 L 46 52 Q 32 58 18 52 Z" fill="#F0B429" stroke="#8A5A00" stroke-width="2.5"/><ellipse cx="32" cy="36" rx="15" ry="7" fill="#D42B1E"/><ellipse cx="27" cy="34" rx="3" ry="2" fill="#FFF6E6"/><ellipse cx="35" cy="37" rx="3" ry="2" fill="#FFF6E6"/><path d="M24 30 L 26 24 M32 29 L 32 22 M40 30 L 38 24" stroke="#FFF6E6" stroke-width="2.6" stroke-linecap="round"/></svg>'
  };

  var ORDER = [
    { key: 'origin', mr: 'दिवा', en: 'Diya · Flame' },
    { key: 'rituals', mr: 'फुलं', en: 'Flowers' },
    { key: 'food', mr: 'मोदक', en: 'Modak' },
    { key: 'sounds', mr: 'घंटा', en: 'Bell' },
    { key: 'significance', mr: 'शंख', en: 'Conch' },
    { key: 'facts', mr: 'कुंकू', en: 'Kumkum' }
  ];

  var audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function bellSound() {
    var ctx = ensureAudio();
    if (!ctx) return;
    [784, 1174.7, 1568, 2349.3].forEach(function (freq, i) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.18 / (i + 1), ctx.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.9 - i * 0.3);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + 2);
    });
  }
  function tickSound() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(660, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
    g.gain.setValueAtTime(0.09, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.16);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.2);
  }

  function esc(s) { return window.UI.esc(s); }

  function mount(root, f) {
    var selected = null;

    var items = ORDER.map(function (o, i) {
      var ang = (-90 + i * 60) * Math.PI / 180;
      var r = 37;
      var left = 50 + r * Math.cos(ang);
      var top = 50 + r * Math.sin(ang);
      return '<button class="thali-item" data-facet="' + o.key + '" style="left:' + left.toFixed(2) + '%;top:' + top.toFixed(2) + '%"' +
        ' aria-label="Open ' + esc(o.en) + '"><span class="ti-art">' + ITEM_ART[o.key] + '</span>' +
        '<span class="ti-label">' + esc(o.mr) + '</span></button>';
    }).join('');

    root.innerHTML =
      '<div class="thali-exhibit">' +
      '<div class="thali-side">' +
      '<p class="thali-caption">🪔 <b>Click an item on the thali</b> — each one opens a part of “' + esc(f.nameMr) + '”</p>' +
      '<div class="thali-plate">' +
      '<div class="thali-center"><div><div class="tcm">' + esc(f.nameMr) + '</div><div class="tcen">' + esc(f.name) + '</div></div></div>' +
      items +
      '</div></div>' +
      '<div class="thali-plaque" id="thaliPlaque">' +
      '<div class="plaque-head"><span class="ph-icon">' + window.SVG.facetIcon('conch') + '</span>' +
      '<div><div class="ph-mr">नमस्कार</div><h3>Choose an item</h3></div></div>' +
      '<div class="plaque-body"><p>The thali holds six offerings. Touch the <b>diya</b> for the origin story, the <b>flowers</b> for rituals, the <b>modak</b> for the feast, the <b>bell</b> for sounds, the <b>conch</b> for meaning and the <b>kumkum</b> for surprise facts about <b>' + esc(f.name) + '</b>.</p></div>' +
      '<div class="plaque-nav" id="thaliNav">' + ORDER.map(function (o) {
        return '<button data-facet="' + o.key + '">' + esc(o.mr) + ' · ' + esc(o.en) + '</button>';
      }).join('') + '</div>' +
      '<div class="plaque-hint">' + esc(window.CITIES[f.city].exhibitHint) + '</div>' +
      '</div></div>';

    var plaque = root.querySelector('#thaliPlaque');
    var nav = root.querySelector('#thaliNav');

    function select(key) {
      selected = key;
      var meta = window.FACET_META[key];
      var head = '<div class="plaque-head"><span class="ph-icon">' + window.SVG.facetIcon(meta.icon) + '</span>' +
        '<div><div class="ph-mr">' + esc(meta.mr) + '</div><h3>' + esc(meta.en) + '</h3></div></div>';
      var body = key === 'facts'
        ? '<ul class="fact-list">' + f.facets[key].list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
        : '<p>' + esc(f.facets[key].body) + '</p>';
      plaque.innerHTML = head +
        '<div class="plaque-body">' + body + '</div>' +
        '<div class="plaque-nav" id="thaliNav">' + ORDER.map(function (o) {
          return '<button data-facet="' + o.key + '" class="' + (o.key === key ? 'active' : '') + '">' + esc(o.mr) + '</button>';
        }).join('') + '</div>' +
        '<div class="plaque-hint">🪔 The thali remembers what you touched — click another item anytime.</div>';
      wireNav();
      Array.prototype.forEach.call(root.querySelectorAll('.thali-item'), function (b) {
        b.classList.toggle('active', b.dataset.facet === key);
      });
      if (key === 'sounds') bellSound(); else tickSound();
    }

    function wireNav() {
      var n = plaque.querySelector('#thaliNav');
      if (!n) return;
      Array.prototype.forEach.call(n.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function () { select(b.dataset.facet); });
      });
    }

    Array.prototype.forEach.call(root.querySelectorAll('.thali-item'), function (b) {
      b.addEventListener('click', function () { select(b.dataset.facet); });
    });
    wireNav();

    return function () {
      if (audioCtx && audioCtx.close) { audioCtx.close().catch(function () {}); audioCtx = null; }
    };
  }

  EXHIBITS.pune = { mount: mount };
})();
