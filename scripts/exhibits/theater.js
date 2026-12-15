/* EXHIBIT 4 · KOLHAPUR — Tamasha Theater */
window.EXHIBITS = window.EXHIBITS || {};
(function () {

  function esc(s) { return window.UI.esc(s); }
  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];
  var DEV = ['१', '२', '३', '४', '५', '६'];

  var audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function dholHit() {
    var ctx = ensureAudio();
    if (!ctx) return;
    var len = Math.floor(ctx.sampleRate * 0.3);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    var src = ctx.createBufferSource(); src.buffer = buf;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
    var g = ctx.createGain(); g.gain.value = 0.55;
    src.connect(lp); lp.connect(g); g.connect(ctx.destination);
    src.start();
    var o = ctx.createOscillator(), og = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(90, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(46, ctx.currentTime + 0.28);
    og.gain.setValueAtTime(0.5, ctx.currentTime);
    og.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.32);
    o.connect(og); og.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.34);
  }

  function boardHTML(f, key) {
    var meta = window.FACET_META[key];
    var i = ORDER.indexOf(key);
    var head =
      '<div class="tb-act">अंक ' + DEV[i] + ' · Act ' + (i + 1) + ' of ' + ORDER.length + '</div>' +
      '<h3>' + esc(meta.mr) + '</h3><div class="tb-en">' + esc(meta.en) + '</div>';
    var body;
    if (key === 'facts') {
      body = '<div>' + f.facets[key].list.map(function (x) {
        return '<div class="tb-line">' + esc(x) + '</div>';
      }).join('') + '</div>';
    } else {
      body = '<p class="tb-body">' + esc(f.facets[key].body) + '</p>';
    }
    return head + body +
      '<div class="tb-note"><b>Director’s note:</b> ' + esc(f.tagline) + '</div>';
  }

  function mount(root, f) {
    var c = window.CITIES[f.city];
    var idx = 0;
    var timers = [];
    var busy = false;

    root.innerHTML = '<div class="theater-exhibit">' +
      '<div class="th-poster">' +
      '<div class="tp-mr">तमाशा मंच</div>' +
      '<div class="tp-en">Tamasha Theater presents</div>' +
      '<div class="tp-name"><b>' + esc(f.nameMr) + '</b> — ' + esc(f.name) + ' · ' + esc(c.nameMr) + '</div>' +
      '</div>' +
      '<div class="th-stage" id="thStage">' +
      '<div class="th-spot"></div>' +
      '<div class="th-board" id="thBoard"></div>' +
      '<div class="th-valance"></div>' +
      '<div class="th-curtain left"></div>' +
      '<div class="th-curtain right"></div>' +
      '<div class="th-footlights">' + Array(14).join('x').split('x').map(function () { return '<span></span>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="th-audience" aria-hidden="true"></div>' +
      '<div class="th-acts" id="thActs">' + ORDER.map(function (k, i) {
        var m = window.FACET_META[k];
        return '<button class="th-act-btn' + (i === 0 ? ' active' : '') + '" data-i="' + i + '">' +
          '<span class="an">' + DEV[i] + '</span>' + esc(m.mr) + '</button>';
      }).join('') + '</div>' +
      '<p class="th-hint">🎪 ' + esc(c.exhibitHint) + ' The curtain closes and opens on every act.</p>' +
      '</div>';

    var stage = root.querySelector('#thStage');
    var board = root.querySelector('#thBoard');
    var acts = root.querySelector('#thActs');
    var btns = acts.querySelectorAll('.th-act-btn');

    function paint(key) {
      board.innerHTML = boardHTML(f, key);
      board.classList.remove('animate');
      void board.offsetWidth;
      board.classList.add('animate');
      Array.prototype.forEach.call(btns, function (b, i) {
        b.classList.toggle('active', ORDER[i] === key);
      });
    }

    function play(n) {
      if (busy || n < 0 || n >= ORDER.length || n === idx) return;
      idx = n;
      busy = true;
      Array.prototype.forEach.call(btns, function (b) { b.disabled = true; });
      stage.classList.add('closing');
      dholHit();
      timers.push(setTimeout(function () {
        paint(ORDER[idx]);
        stage.classList.remove('closing');
        timers.push(setTimeout(function () {
          busy = false;
          Array.prototype.forEach.call(btns, function (b) { b.disabled = false; });
        }, 620));
      }, 570));
    }

    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () { play(parseInt(b.dataset.i, 10)); });
    });

    /* opening act */
    paint(ORDER[0]);

    return function () {
      timers.forEach(clearTimeout);
      if (audioCtx && audioCtx.close) { audioCtx.close().catch(function () {}); audioCtx = null; }
    };
  }

  EXHIBITS.kolhapur = { mount: mount };
})();
