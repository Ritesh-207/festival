/* HISTORY EXHIBIT — Bakhar: an old chronicle scroll, used by every historical place */
window.EXHIBITS = window.EXHIBITS || {};
(function () {
  var ORDER = ['origin', 'rituals', 'food', 'sounds', 'significance', 'facts'];
  var NUM = ['१', '२', '३', '४', '५', '६'];
  /* ink drawing of a rampart with two bastions and a gate */
  var FORT = '<svg class="bk-fort" viewBox="0 0 600 90" aria-hidden="true"><path d="M0 88H40V34H50V22H62V34H74V22H86V34H98V22H110V34H120V52H140V42H155V52H170V42H185V52H200V42H215V52H250V30H265V18H280V30H320V18H335V30H350V52H385V42H400V52H415V42H430V52H445V42H460V52H480V34H490V22H502V34H514V22H526V34H538V22H550V34H560V88H600M278 88V64Q300 36 322 64V88M300 18V2L324 8L300 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';

  function mount(root, f) {
    var esc = window.UI.esc, meta = window.PLACE_META, idx = 0;
    root.innerHTML = '<div class="bk">' +
      '<div class="bk-line">' + ORDER.map(function (k, i) {
        return '<button class="bk-seal" data-i="' + i + '"><i>' + NUM[i] + '</i><span>' + meta[k].mr + '</span><small>' + meta[k].en + '</small></button>';
      }).join('') + '</div>' +
      '<div class="bk-rod"></div><article class="bk-folio" aria-live="polite"></article><div class="bk-rod"></div>' +
      '<div class="bk-nav"><button data-step="-1">← Earlier leaf</button><span></span><button data-step="1">Next leaf →</button></div></div>';

    var folio = root.querySelector('.bk-folio');
    var seals = root.querySelectorAll('.bk-seal');
    var steps = root.querySelectorAll('[data-step]');
    var count = root.querySelector('.bk-nav span');

    function paint() {
      var k = ORDER[idx];
      var body = k === 'facts'
        ? '<ol>' + f.facets[k].list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>'
        : '<p>' + esc(f.facets[k].body) + '</p>';
      folio.innerHTML = '<div class="bk-leaf"><header><span>' + esc(f.nameMr) + '</span><span>' + esc(f.month) + '</span></header>' +
        '<h3>' + meta[k].mr + '<small>' + meta[k].en + '</small></h3>' + body + FORT + '</div>';
      Array.prototype.forEach.call(seals, function (s, i) {
        s.classList.toggle('read', i < idx);
        s.setAttribute('aria-pressed', String(i === idx));
      });
      steps[0].disabled = idx === 0;
      steps[1].disabled = idx === ORDER.length - 1;
      count.textContent = 'पान ' + NUM[idx] + ' / ६';
    }
    function go(n) { if (n >= 0 && n < ORDER.length && n !== idx) { idx = n; paint(); } }

    Array.prototype.forEach.call(seals, function (s) { s.addEventListener('click', function () { go(Number(s.dataset.i)); }); });
    Array.prototype.forEach.call(steps, function (b) { b.addEventListener('click', function () { go(idx + Number(b.dataset.step)); }); });
    function onKey(e) {
      if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
    }
    document.addEventListener('keydown', onKey);
    paint();
    return function () { document.removeEventListener('keydown', onKey); };
  }

  window.EXHIBITS.bakhar = { mount: mount };
})();
