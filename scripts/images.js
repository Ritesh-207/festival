/* Photos for festivals and places.
   Fetches a thumbnail from the Wikipedia REST API in the browser (CORS is open), caches it in
   sessionStorage, and fills any <img data-img="KEY"> / [data-img-bg="KEY"] element on the page.
   If no photo is found the element is left as-is (the emblem / card without a photo). */
window.IMG = (function () {
  var mem = {};           /* key -> {src, page, title} or null */
  var pending = {};       /* key -> [callbacks] */
  var API = 'https://en.wikipedia.org/api/rest_v1/page/summary/';

  function titleFor(key) { return (window.IMG_TITLES || {})[key]; }

  function readCache(key) {
    try { var v = sessionStorage.getItem('img:' + key); return v ? JSON.parse(v) : undefined; } catch (e) { return undefined; }
  }
  function writeCache(key, val) {
    try { sessionStorage.setItem('img:' + key, JSON.stringify(val)); } catch (e) {}
  }

  function fetchTitle(title) {
    return fetch(API + encodeURIComponent(title.replace(/ /g, '_')), { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (d) {
        var src = (d.thumbnail && d.thumbnail.source) || null;
        if (!src) return null;
        /* ask for a bigger rendition than the default 320px thumbnail */
        src = src.replace(/\/(\d+)px-/, '/960px-'); /* Wikimedia only serves standard sizes: 500, 960, 1280... */
        return { src: src, thumb: d.thumbnail.source, title: d.title, page: (d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page) || ('https://en.wikipedia.org/wiki/' + encodeURIComponent(title)) };
      });
  }

  function get(key, cb) {
    if (key in mem) return cb(mem[key]);
    var c = readCache(key);
    if (c !== undefined) { mem[key] = c; return cb(c); }
    if (pending[key]) { pending[key].push(cb); return; }
    pending[key] = [cb];
    var t = titleFor(key);
    var p = t ? fetchTitle(t) : Promise.resolve(null);
    p.catch(function () { return null; }).then(function (res) {
      mem[key] = res;
      if (res) writeCache(key, res);
      var cbs = pending[key]; delete pending[key];
      cbs.forEach(function (f) { f(res); });
    });
  }

  /* fill every image slot inside root (default: whole page) */
  function hydrate(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-img]'), function (el) {
      if (el.dataset.imgDone) return;
      el.dataset.imgDone = '1';
      get(el.dataset.img, function (res) {
        if (!res || !el.isConnected) { el.classList.add('img-none'); return; }
        var big = el.dataset.imgSize === 'big';
        var tries = big ? [res.src, res.src.replace('/960px-', '/500px-'), res.thumb] : [res.thumb.replace(/\/(\d+)px-/, '/500px-'), res.thumb];
        var n = 0;
        var im = new Image();
        im.alt = el.dataset.imgAlt || '';
        im.decoding = 'async';
        im.referrerPolicy = 'no-referrer';
        im.onload = function () {
          el.classList.add('img-ready');
          if (el.dataset.imgCredit && !el.querySelector('.img-credit')) {
            var a = document.createElement('a');
            a.className = 'img-credit';
            a.href = res.page; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.textContent = 'Photo: Wikipedia';
            a.addEventListener('click', function (e) { e.stopPropagation(); });
            el.appendChild(a);
          }
        };
        im.onerror = function () {
          n++;
          if (n < tries.length) { im.src = tries[n]; return; }
          if (window.console) console.warn('[images] could not load photo for', el.dataset.img, tries);
          el.classList.add('img-none'); im.remove();
          if (el.parentNode && el.parentNode.classList) el.parentNode.classList.remove('has-photo');
        };
        im.src = tries[0];
        el.insertBefore(im, el.firstChild);
      });
    });
  }

  /* html for an image slot; key = festival id or "city:index" */
  function slot(key, alt, opts) {
    opts = opts || {};
    return '<span class="img-slot' + (opts.cls ? ' ' + opts.cls : '') + '" data-img="' + key + '" data-img-alt="' + String(alt).replace(/"/g, '&quot;') + '"' +
      (opts.big ? ' data-img-size="big"' : '') + (opts.credit ? ' data-img-credit="1"' : '') + '></span>';
  }

  return { get: get, hydrate: hydrate, slot: slot };
})();
