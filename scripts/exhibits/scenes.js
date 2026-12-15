/* Four hand-built interactive scenes. Each uses a different mechanic:
   Ganeshotsav = drive the procession · Gudi Padwa = drag and drop · Shaniwar Wada = walk the plan · Sinhagad = climb the cliff.
   Register another id in SCENES with a builder(shell, f) that calls shell.unlock(i) to give it its own interface. */
(function () {
  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'], NS = 'http://www.w3.org/2000/svg';
  var SCENES = {};

  function shell(root, f, o) {
    var meta = f.isPlace ? window.PLACE_META : window.FACET_META, esc = window.UI.esc, got = {};
    root.innerHTML = '<div class="sc"><h2>' + o.title + '</h2><p class="sc-hint">' + o.hint + '</p><div class="sc-grid"><div>' +
      '<svg viewBox="0 0 600 400" role="img" aria-label="' + o.title + '">' + o.svg + '</svg>' + (o.controls || '') + '</div>' +
      '<div><div class="sc-chips">' + ORDER.map(function (k, i) { return '<button disabled data-c="' + i + '">' + meta[k].mr + '</button>'; }).join('') + '</div>' +
      '<div class="sc-text" aria-live="polite"><p>' + o.start + '</p></div></div></div></div>';
    var box = root.querySelector('.sc'), text = root.querySelector('.sc-text'), svg = root.querySelector('svg');
    function show(i) {
      var k = ORDER[i], n = Object.keys(got).length;
      text.innerHTML = '<h3>' + meta[k].mr + ' · ' + meta[k].en + '</h3>' + (k === 'facts' ? '<ul>' + f.facets[k].list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<p>' + esc(f.facets[k].body) + '</p>') +
        '<b>' + (n === 6 ? o.done : n + ' of 6 discovered') + '</b>';
      Array.prototype.forEach.call(root.querySelectorAll('.sc-chips button'), function (b, j) { b.classList.toggle('now', j === i); });
    }
    Array.prototype.forEach.call(root.querySelectorAll('.sc-chips button'), function (b) { b.addEventListener('click', function () { show(Number(b.dataset.c)); }); });
    return {
      root: root, svg: svg, box: box,
      unlock: function (i) {
        var fresh = !got[i]; got[i] = true;
        var b = root.querySelector('.sc-chips [data-c="' + i + '"]'); b.disabled = false; b.classList.add('seen');
        show(i);
        if (Object.keys(got).length === 6) box.classList.add('complete');
        return fresh;
      },
      has: function (i) { return !!got[i]; },
      pt: function (e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
    };
  }

  /* ---------- 1. GANESHOTSAV: drive the procession ---------- */
  SCENES['pune-ganeshotsav'] = function (root, f) {
    var stops = [70, 162, 254, 346, 438, 530], flags = '', arches = '', crowd = '', i;
    for (i = 0; i < 24; i++) flags += '<path d="M' + (i * 26 + 4) + ' ' + (22 + 14 * Math.sin(i / 3.8)) + 'l9 0l-4.5 16z" fill="' + ['#f0b429', '#e8423a', '#2e9d5f', '#fff'][i % 4] + '"/>';
    stops.forEach(function (x, k) {
      arches += '<g class="arch" data-k="' + k + '"><path d="M' + (x - 30) + ' 300V150q30-50 60 0V300" fill="none" stroke="#f0b429" stroke-width="7"/><path d="M' + (x - 30) + ' 160q30 40 60 0" fill="none" stroke="#ff9f1c" stroke-width="5" stroke-dasharray="3 6"/><circle cx="' + x + '" cy="130" r="14" fill="#7a1f12" stroke="#f0b429" stroke-width="3"/><text x="' + x + '" y="136" text-anchor="middle" fill="#fff" font-size="15">' + ['१', '२', '३', '४', '५', '६'][k] + '</text></g>';
    });
    for (i = 0; i < 40; i++) crowd += '<g fill="#1c0b10" opacity=".85"><circle cx="' + (i * 15 + 6) + '" cy="' + (296 + (i * 7) % 9) + '" r="6"/><rect x="' + (i * 15) + '" y="' + (302 + (i * 7) % 9) + '" width="12" height="22" rx="5"/></g>';
    var s = shell(root, f, {
      title: 'Ride the visarjan procession', hint: 'Drag the slider (or the idol) to move the ganpati cart. Each pandal arch you pass opens a story.', start: 'Slide right to start the procession. Dhol-tasha is already playing.',
      done: 'गणपती बाप्पा मोरया! The idol reaches the river.',
      controls: '<label class="sc-range">🥁 Procession <input type="range" min="0" max="100" value="0" aria-label="Move the procession"></label>',
      svg: '<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0a2e"/><stop offset=".6" stop-color="#b4321b"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><rect width="600" height="400" fill="url(#gsky)"/>' +
        '<g opacity=".9">' + flags + '</g><rect x="0" y="322" width="600" height="78" fill="#2e2018"/><path d="M0 360H600" stroke="#c99a3b" stroke-dasharray="22 16" stroke-width="3"/><rect x="545" y="322" width="55" height="78" fill="#1e6fa8"/><path d="M548 340q12-8 24 0t24 0M548 365q12-8 24 0t24 0" fill="none" stroke="#bfe3f5" stroke-width="2"/>' +
        arches + crowd + '<g id="cart"><g class="bob">' +
        '<g transform="translate(-95 0)"><circle cx="0" cy="268" r="7" fill="#f0c9a0"/><rect x="-9" y="276" width="18" height="30" rx="6" fill="#e8423a"/><ellipse cx="14" cy="296" rx="12" ry="9" fill="#8a5a2b" stroke="#3b200c" stroke-width="2"/><path d="M-6 282L14 292" stroke="#f0c9a0" stroke-width="5" class="stick"/></g>' +
        '<rect x="-70" y="296" width="140" height="18" rx="4" fill="#8a1f1f" stroke="#f0b429" stroke-width="3"/><circle cx="-45" cy="320" r="13" fill="#2b1a10" stroke="#c99a3b" stroke-width="3"/><circle cx="45" cy="320" r="13" fill="#2b1a10" stroke="#c99a3b" stroke-width="3"/>' +
        '<circle cx="0" cy="226" r="62" fill="#f0b429" opacity=".25"/><path d="M-40 296q40-30 80 0z" fill="#ec6aa5"/><ellipse cx="0" cy="258" rx="38" ry="38" fill="#f08a4b"/><ellipse cx="0" cy="262" rx="26" ry="26" fill="#f7a065"/><path d="M-30 240q-48-6-38 22q22 0 40-8M30 240q48-6 38 22q-22 0-40-8" fill="#f08a4b" stroke="#c4561e" stroke-width="2"/>' +
        '<ellipse cx="-30" cy="218" rx="20" ry="26" fill="#f7a065" stroke="#c4561e" stroke-width="2"/><ellipse cx="30" cy="218" rx="20" ry="26" fill="#f7a065" stroke="#c4561e" stroke-width="2"/><circle cx="0" cy="214" r="26" fill="#f7a065" stroke="#c4561e" stroke-width="2"/><path d="M-24 196l24-34l24 34z" fill="#f0b429" stroke="#9a6a00" stroke-width="2"/><circle cx="0" cy="186" r="4" fill="#e8423a"/>' +
        '<path d="M0 218q-7 36 14 42q14-2 8-14" fill="none" stroke="#f08a4b" stroke-width="12" stroke-linecap="round"/><circle cx="-9" cy="208" r="3"/><circle cx="9" cy="208" r="3"/><path d="M-6 198h12" stroke="#e8423a" stroke-width="3"/><path d="M-18 232q18 30 36 0" fill="none" stroke="#ff4d8d" stroke-width="5" stroke-dasharray="2 5"/>' +
        '<path d="M-60 282q-12-14 10-24" stroke="#f08a4b" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-72 270h14l-7 14z" fill="#fff0c4" stroke="#b5651d"/><ellipse cx="62" cy="290" rx="10" ry="7" fill="#7a7a7a"/><circle cx="72" cy="287" r="4" fill="#7a7a7a"/></g><g class="burst" fill="none" stroke-width="5" stroke-linecap="round"><path d="M-30 150l-14-24M0 140V112M30 150l14-24" stroke="#ff2d7a"/><path d="M-50 170l-24-6M50 170l24-6" stroke="#2e9d5f"/></g></g>'
    });
    var cart = s.svg.querySelector('#cart'), range = root.querySelector('input'), down = false;
    function place(v) {
      var x = 60 + v * 4.6; cart.style.transform = 'translate(' + x + 'px,0)';
      stops.forEach(function (sx, k) { if (sx <= x + 28 && !s.has(k)) { s.unlock(k); s.svg.querySelectorAll('.arch')[k].classList.add('lit'); cart.classList.remove('puff'); void cart.getBoundingClientRect(); cart.classList.add('puff'); } });
      s.box.classList.toggle('sink', v > 97);
    }
    range.addEventListener('input', function () { place(Number(range.value)); });
    s.svg.addEventListener('pointerdown', function (e) { down = true; });
    function mv(e) { if (!down) return; var p = s.pt(e).x; range.value = Math.max(0, Math.min(100, (p - 60) / 4.6)); place(Number(range.value)); }
    function up() { down = false; }
    s.svg.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    place(0);
    return function () { window.removeEventListener('pointerup', up); };
  };

  /* ---------- 2. GUDI PADWA: drag the pieces onto the pole ---------- */
  SCENES['pune-gudi-padwa'] = function (root, f) {
    var P = [
      { n: 'Bamboo pole', t: [430, 245], g: '<rect x="-6" y="-135" width="12" height="270" rx="3" fill="#c79a3a"/><path d="M-6-90h12M-6-20h12M-6 55h12M-6 110h12" stroke="#7a5a14" stroke-width="3"/>' },
      { n: 'Silk cloth', t: [430, 140], g: '<path d="M-6-18q60-14 92 0l-14 38l14 38q-46 14-92 0z" fill="#d81b60" stroke="#f0b429" stroke-width="5"/><path d="M6-4q30-6 60 0M6 22q30-6 60 0M6 48q30-6 60 0" stroke="#f0b429" stroke-width="2" fill="none"/>' },
      { n: 'Neem and mango leaves', t: [430, 112], g: '<g fill="#2e7d32" stroke="#14501a"><path d="M0 0q-30-26-50-4q22 14 50 4z"/><path d="M0 0q-26-6-40 18q22 4 40-18z"/><path d="M0 0q30-26 50-4q-22 14-50 4z"/><path d="M0 0q26-6 40 18q-22 4-40-18z"/></g><circle r="5" fill="#f0b429"/>' },
      { n: 'Sugar garland', t: [430, 205], g: '<g fill="#fff" stroke="#c9a46a"><circle cx="-30" cy="-8" r="9"/><circle cx="-14" cy="2" r="9"/><circle cx="0" cy="6" r="9"/><circle cx="14" cy="2" r="9"/><circle cx="30" cy="-8" r="9"/></g><g fill="#f0b429"><circle cx="-22" cy="-3" r="3"/><circle cx="22" cy="-3" r="3"/></g>' },
      { n: 'Copper kalash', t: [430, 76], g: '<path d="M-26-16h52l-8 18q22 30-18 40q-40-10-18-40z" fill="#c9702b" stroke="#6b3410" stroke-width="3"/><path d="M-18 8q18 8 36 0" stroke="#f0b429" stroke-width="3" fill="none"/>' },
      { n: 'Rangoli', t: [430, 392], g: '<ellipse rx="90" ry="20" fill="#fff" opacity=".9"/><ellipse rx="64" ry="14" fill="#e91e63"/><ellipse rx="40" ry="9" fill="#ffc107"/><ellipse rx="18" ry="4" fill="#3f51b5"/>' }
    ], homes = [[70, 120], [150, 96], [70, 218], [150, 218], [70, 326], [150, 340]], scale = [.36, .5, .8, .8, .8, .5];
    function T(a, k) { return 'translate(' + a[0] + 'px,' + a[1] + 'px) scale(' + k + ')'; }
    var items = P.map(function (p, i) { return '<g class="drag" tabindex="0" role="button" aria-label="' + p.n + '" data-i="' + i + '" style="transform:' + T(homes[i], scale[i]) + '">' + p.g + '</g>'; }).join('');
    var s = shell(root, f, {
      title: 'Raise the gudi', hint: 'Drag each item from the wooden board onto its dotted spot by the door. (Keyboard: Tab to an item and press Enter.)', start: 'Pick something from the board and place it.',
      done: 'नवीन वर्षाच्या शुभेच्छा! The gudi stands tall.',
      svg: '<rect width="600" height="400" fill="#bfe6f5"/><circle cx="520" cy="60" r="34" fill="#ffd54a"/><rect y="300" width="600" height="100" fill="#c58a5a"/><rect x="230" y="90" width="150" height="210" fill="#f2e3c6"/><rect x="262" y="150" width="86" height="150" fill="#6b3d1e"/><path d="M262 150q43-40 86 0" fill="#6b3d1e"/><path d="M258 146q47-50 94 0" fill="none" stroke="#f0b429" stroke-width="6" stroke-dasharray="4 7"/>' +
        '<rect x="14" y="40" width="190" height="340" rx="12" fill="#8a5a2b" stroke="#4a2c10" stroke-width="5"/><text x="109" y="30" text-anchor="middle" font-size="14" fill="#4a2c10">साहित्य · items</text>' +
        '<g class="spots" fill="none" stroke="#7a1f12" stroke-width="3" stroke-dasharray="4 6">' + P.map(function (p) { return '<circle cx="' + p.t[0] + '" cy="' + p.t[1] + '" r="26"/>'; }).join('') + '</g>' +
        '<g id="built"></g>' + items
    });
    var drag = null, off = [0, 0], built = s.svg.querySelector('#built');
    function snap(el) {
      var i = Number(el.dataset.i); el.classList.remove('drag'); el.classList.add('placed'); el.removeAttribute('tabindex');
      el.style.transform = T(P[i].t, 1); s.svg.querySelectorAll('.spots circle')[i].setAttribute('opacity', '0'); s.unlock(i);
    }
    function home(el) { var i = Number(el.dataset.i); el.style.transform = T(homes[i], scale[i]); }
    s.svg.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('.drag'); if (!el) return;
      var i = Number(el.dataset.i), p = s.pt(e); drag = el; el.classList.add('held'); el.setPointerCapture(e.pointerId);
      el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) scale(1)';
    });
    s.svg.addEventListener('pointermove', function (e) { if (!drag) return; var p = s.pt(e); drag.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) scale(1)'; });
    s.svg.addEventListener('pointerup', function (e) {
      if (!drag) return; var el = drag, i = Number(el.dataset.i), p = s.pt(e); drag = null; el.classList.remove('held');
      if (Math.hypot(p.x - P[i].t[0], p.y - P[i].t[1]) < 60) snap(el); else home(el);
    });
    s.svg.addEventListener('keydown', function (e) { var el = e.target.closest && e.target.closest('.drag'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); snap(el); } });
  };

  /* ---------- 3. SHANIWAR WADA: walk the plan ---------- */
  SCENES['pune-place-0'] = function (root, f) {
    var L = [['Delhi Darwaza', 300, 52], ['Mastani Darwaza', 530, 150], ['Khidki Darwaza', 70, 150], ['Ganesh Darwaza', 450, 350], ['Narayan Darwaza', 150, 350], ['Hazari Karanje', 300, 210]], petals = '', k;
    for (k = 0; k < 16; k++) petals += '<ellipse cx="300" cy="190" rx="6" ry="17" fill="#8cc8e8" stroke="#2f80b5" transform="rotate(' + k * 22.5 + ' 300 210)"/>';
    var marks = L.map(function (l, i) { return '<g class="lm" data-i="' + i + '"><circle cx="' + l[1] + '" cy="' + l[2] + '" r="20" fill="#f0b429" opacity=".25"/><circle cx="' + l[1] + '" cy="' + l[2] + '" r="7" fill="#7a1f12"/><text x="' + l[1] + '" y="' + (l[2] + (l[2] < 100 ? 34 : -14)) + '" text-anchor="middle" font-size="13" fill="#2b1d12">' + l[0] + '</text></g>'; }).join('');
    var s = shell(root, f, {
      title: 'Walk through Shaniwar Wada', hint: 'Click anywhere in the courtyard to walk there, or use the arrow keys / WASD. Reach the five gates and the fountain to uncover the story.', start: 'You stand inside the courtyard. Start walking.', done: 'You have walked the whole wada.',
      svg: '<rect width="600" height="400" fill="#d9b77c"/><g stroke="#c4a063" stroke-width="2" opacity=".6">' + [60, 120, 180, 240, 300, 360].map(function (y) { return '<path d="M30 ' + y + 'H570"/>'; }).join('') + '</g>' +
        '<rect x="38" y="28" width="524" height="346" fill="none" stroke="#6e655a" stroke-width="16"/><rect x="38" y="28" width="524" height="346" fill="none" stroke="#a89d8c" stroke-width="5" stroke-dasharray="10 6"/>' +
        '<g fill="#8d8478" stroke="#4e4840" stroke-width="3"><circle cx="38" cy="28" r="20"/><circle cx="562" cy="28" r="20"/><circle cx="38" cy="374" r="20"/><circle cx="562" cy="374" r="20"/></g>' +
        '<rect x="90" y="85" width="120" height="70" fill="#b98a5a" stroke="#6b4a2a" stroke-width="3"/><rect x="390" y="85" width="120" height="70" fill="#b98a5a" stroke="#6b4a2a" stroke-width="3"/><rect x="90" y="265" width="120" height="70" fill="#b98a5a" stroke="#6b4a2a" stroke-width="3"/><rect x="390" y="265" width="120" height="70" fill="#b98a5a" stroke="#6b4a2a" stroke-width="3"/>' +
        '<rect x="236" y="170" width="128" height="84" rx="10" fill="#6fb36b" opacity=".55"/><ellipse cx="300" cy="210" rx="46" ry="30" fill="#a8d8f0" stroke="#2f80b5" stroke-width="3"/>' + petals + marks +
        '<g id="me"><ellipse cx="0" cy="12" rx="10" ry="4" fill="#0004"/><rect x="-7" y="-4" width="14" height="18" rx="5" fill="#2e5d9f"/><circle cy="-10" r="8" fill="#f0c9a0"/><path d="M-9-12q9-14 18 0z" fill="#e8423a"/></g>'
    });
    var me = s.svg.querySelector('#me'), pos = [300, 320], goal = null, keys = {}, last = 0, raf;
    function draw() { me.style.transform = 'translate(' + pos[0] + 'px,' + pos[1] + 'px)'; }
    s.svg.addEventListener('pointerdown', function (e) { var p = s.pt(e); goal = [Math.max(52, Math.min(548, p.x)), Math.max(48, Math.min(358, p.y))]; });
    function kd(e) { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; var k = e.key.toLowerCase(); if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].indexOf(k) > -1) { keys[k] = true; goal = null; e.preventDefault(); } }
    function ku(e) { delete keys[e.key.toLowerCase()]; }
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    function tick(t) {
      var dt = Math.min(.05, (t - last) / 1000 || 0), dx = 0, dy = 0; last = t;
      if (keys.arrowleft || keys.a) dx -= 1; if (keys.arrowright || keys.d) dx += 1; if (keys.arrowup || keys.w) dy -= 1; if (keys.arrowdown || keys.s) dy += 1;
      if (goal && !dx && !dy) { var gx = goal[0] - pos[0], gy = goal[1] - pos[1], d = Math.hypot(gx, gy); if (d < 4) goal = null; else { dx = gx / d; dy = gy / d; } }
      if (dx || dy) { var m = Math.hypot(dx, dy); pos[0] = Math.max(52, Math.min(548, pos[0] + dx / m * 150 * dt)); pos[1] = Math.max(48, Math.min(358, pos[1] + dy / m * 150 * dt)); draw(); }
      L.forEach(function (l, i) { if (!s.has(i) && Math.hypot(pos[0] - l[1], pos[1] - l[2]) < 30) { s.unlock(i); s.svg.querySelectorAll('.lm')[i].classList.add('seen'); goal = null; } });
      raf = requestAnimationFrame(tick);
    }
    draw(); raf = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  };

  /* ---------- 4. SINHAGAD: climb the cliff hand over hand ---------- */
  SCENES['pune-place-1'] = function (root, f) {
    var stars = '', ledges = '', i;
    for (i = 0; i < 40; i++) stars += '<circle cx="' + ((i * 97) % 600) + '" cy="' + ((i * 53) % 170) + '" r="' + (1 + (i % 3) * .5) + '" fill="#fff" opacity=".8"/>';
    function yAt(h) { return 350 - h * 2.9; }
    for (i = 0; i < 6; i++) ledges += '<g class="ledge" data-i="' + i + '"><path d="M255 ' + (yAt((i + 1) * 16.67) + 12) + 'h90" stroke="#cdb98a" stroke-width="6" stroke-linecap="round"/><path d="M345 ' + yAt((i + 1) * 16.67) + 'v-18" stroke="#8a5c2e" stroke-width="4"/><path class="fl" d="M345 ' + (yAt((i + 1) * 16.67) - 18) + 'q12-14 0-26q-12 12 0 26" fill="#ff8f00"/></g>';
    var s = shell(root, f, {
      title: 'Tanaji’s climb', hint: 'Climb the rope hand over hand: tap Left, Right, Left, Right (or use ← →). Pressing the same hand twice makes you slip. Every ledge reached lights a torch and opens a story.', start: 'Grip the rope and start climbing.', done: 'गड आला, पण सिंह गेला — the fort is won.',
      controls: '<div class="sc-hands"><button data-h="L">✋ Left hand (←)</button><button data-h="R">Right hand (→) ✋</button></div><div class="sc-meter"><i></i></div>',
      svg: '<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1f"/><stop offset="1" stop-color="#27325e"/></linearGradient></defs><rect width="600" height="400" fill="url(#nsky)"/>' + stars + '<circle cx="90" cy="70" r="28" fill="#f4ecc4"/><circle cx="102" cy="64" r="26" fill="#050a1f" opacity=".12"/>' +
        '<path d="M0 400V250L90 210L170 260L250 200V400z" fill="#171d36"/><path d="M600 400V230L520 190L450 250L400 180V400z" fill="#171d36"/>' +
        '<path d="M230 400L245 300L232 220L260 150L255 70H345V150L372 230L360 310L375 400z" fill="#4a3d31" stroke="#2c241c" stroke-width="3"/><g stroke="#2c241c" stroke-width="2" opacity=".6" fill="none"><path d="M240 330q60-14 120 0M236 270q64-14 128 0M246 205q56-10 108 0M258 140q40-8 80 0"/></g>' +
        '<path d="M236 70v-20h14v10h14V50h14v10h14V50h14v10h14V50h14v10h14V50h14v20" fill="#6b5b49" stroke="#2c241c" stroke-width="2"/><rect x="262" y="26" width="26" height="26" fill="#6b5b49" stroke="#2c241c" stroke-width="2"/><g id="flag"><path d="M275 26V-4" stroke="#ddd" stroke-width="3"/><path d="M275-4l40 10l-40 12z" fill="#ff7b00"/></g>' +
        '<path d="M300 60V380" stroke="#d8c39a" stroke-width="5" stroke-dasharray="3 5"/>' + ledges +
        '<g id="climber"><circle cy="-22" r="9" fill="#e8c39a"/><path d="M-9-28q9-12 18 0z" fill="#e8423a"/><rect x="-9" y="-14" width="18" height="26" rx="6" fill="#2e5d9f"/><path d="M-9-10l-10-14M9-10l10-14" stroke="#e8c39a" stroke-width="5" stroke-linecap="round"/><path d="M-5 12l-4 14M5 12l4 14" stroke="#1d3d6b" stroke-width="6" stroke-linecap="round"/></g>'
    });
    var h = 0, last = '', bar = root.querySelector('.sc-meter i'), man = s.svg.querySelector('#climber'), flag = s.svg.querySelector('#flag'), shown = 0;
    function render() {
      man.style.transform = 'translate(' + (300 + (last === 'L' ? -6 : 6)) + 'px,' + yAt(h) + 'px)'; bar.style.width = h + '%';
      while (shown < 6 && h >= (shown + 1) * 16.67 - .1) { s.svg.querySelectorAll('.ledge')[shown].classList.add('lit'); s.unlock(shown); shown++; }
      flag.style.transform = 'translateY(' + (h >= 100 ? 0 : 34) + 'px)';
    }
    function grip(hand) {
      if (h >= 100) return;
      if (hand === last) { h = Math.max(0, h - 2); s.box.classList.remove('slip'); void s.box.offsetWidth; s.box.classList.add('slip'); }
      else h = Math.min(100, h + 3.4);
      last = hand; render();
    }
    Array.prototype.forEach.call(root.querySelectorAll('[data-h]'), function (b) { b.addEventListener('click', function () { grip(b.dataset.h); }); });
    function kd(e) { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowLeft') { grip('L'); e.preventDefault(); } if (e.key === 'ArrowRight') { grip('R'); e.preventDefault(); } }
    window.addEventListener('keydown', kd); render();
    return function () { window.removeEventListener('keydown', kd); };
  };

  window.SCENES = SCENES;
  window.EXHIBITS.scene = { mount: function (root, f) { return SCENES[f.id](root, f); } };
})();
