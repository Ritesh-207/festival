/* Hash router — landing → home → city → festival(exhibit) */
(function () {
  var app = document.getElementById('app');

  function parse() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (!parts.length) return { name: 'landing' };
    if (parts[0] === 'home') return { name: 'home' };
    if (parts[0] === 'calendar') return { name: 'calendar' };
    if (parts[0] === 'city' && parts[1]) return { name: 'city', city: parts[1], tab: parts[2] };
    if (parts[0] === 'place' && parts[1] && parts[2]) return { name: 'place', city: parts[1], id: parts[2] };
    if (parts[0] === 'festival' && parts[1] && parts[2]) return { name: 'festival', city: parts[1], id: parts[2] };
    return { name: 'home' };
  }

  function render() {
    UI.runCleanups();
    var r = parse();
    var html, after = null;

    if (r.name === 'landing') {
      html = UI.landing();
      after = UI.wireLanding;
      document.body.classList.add('on-landing');
    } else {
      document.body.classList.remove('on-landing');
      if (r.name === 'home') { html = UI.home(); after = UI.wireHome; }
      else if (r.name === 'calendar') { html = UI.calendarPage(); after = UI.wireCalendar; }
      else if (r.name === 'city') { html = UI.city(r.city); after = UI.wireCity; }
      else if (r.name === 'place') { html = UI.place(r.city, r.id); after = UI.mountExhibit; }
      else if (r.name === 'festival') { html = UI.festival(r.city, r.id); after = UI.mountExhibit; }
    }

    app.innerHTML = html;

    /* browser tab title follows the current page */
    var city = window.CITIES[r.city];
    var fest = r.name === 'festival' ? window.getFestival(r.id) : null;
    var spot = r.name === 'place' ? window.getPlace(r.city, Number(r.id)) : null;
    if (spot) fest = spot;
    var page = fest ? fest.name + ', ' + (city ? city.name : '') : (r.name === 'city' && city ? city.name : '');
    document.title = (r.name === 'calendar' ? 'Festival Calendar · ' : page ? page + ' · ' : '') + 'महाराष्ट्र उत्सव · Maharashtra Festivals';
    window.scrollTo(0, 0);
    if (after) after();
    if (window.IMG) window.IMG.hydrate(app);
    if (r.tab === 'history') { var t = document.querySelector('[data-tab="history"]'); if (t) t.click(); }

    /* generic reveal-on-scroll for .reveal elements */
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { io.observe(el); });
      UI.addCleanup(function () { io.disconnect(); });
    }
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('DOMContentLoaded', render);
  if (document.readyState !== 'loading') render();
})();
