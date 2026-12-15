/* Full calendar page (#/calendar) — every festival on one month-by-month calendar.
 * Reads window.FESTIVAL_DATES / FESTIVALS / CITIES. Filter by city, click a day to see what is on. */
window.CALPAGE = (function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  /* one clearly different colour per city, so the grid is readable */
  var COLORS = { pune: '#E85D04', mumbai: '#0E7C7B', satara: '#7B1E1E', kolhapur: '#B7791F', nagpur: '#2F5DA8' };

  var st = { y: 0, m: 0, city: 'all', day: null };
  var events = [];

  function esc(s) { return window.UI ? UI.esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function short(d) { return d.getDate() + ' ' + MON[d.getMonth()]; }
  function color(f) { return COLORS[f.city] || '#E85D04'; }

  /* flatten FESTIVAL_DATES into one list of events, each with a set of highlighted days */
  function build() {
    events = [];
    var t = today();
    (window.FESTIVALS || []).forEach(function (f) {
      ((window.FESTIVAL_DATES || {})[f.id] || []).forEach(function (raw) {
        var s = parse(raw.s), e = parse(raw.e || raw.s);
        if (e < t) return;
        var ev = { f: f, raw: raw, s: s, e: e, days: {} };
        if (!raw.tba) {
          if (raw.days) raw.days.forEach(function (x) { ev.days[x] = true; });
          else for (var d = new Date(s); d <= e; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) ev.days[ymd(d)] = true;
        }
        events.push(ev);
      });
    });
    events.sort(function (a, b) { return a.s - b.s; });
  }

  function visible(ev) { return st.city === 'all' || ev.f.city === st.city; }

  function rangeText(ev) {
    var r = ev.raw;
    if (r.tba) return 'Expected ' + r.window;
    var days = r.days;
    if (days && days.length > 1) {
      var a = parse(days[0]), z = parse(days[days.length - 1]);
      return (days.length > 2 ? 'Every Tuesday · ' : '') + short(a) + (days.length > 2 ? ' – ' : ' & ') + short(z) + ' ' + z.getFullYear();
    }
    var s = ev.s, e = ev.e, yr = ' ' + e.getFullYear();
    if (ymd(s) === ymd(e)) return DOW[s.getDay()] + ' ' + short(s) + yr;
    return short(s) + ' – ' + short(e) + yr;
  }

  function monthBounds() {
    var lo = null, hi = null;
    events.forEach(function (ev) {
      if (!lo || ev.s < lo) lo = ev.s;
      if (!hi || ev.e > hi) hi = ev.e;
    });
    var t = today();
    if (!lo || lo < t) lo = t;
    if (!hi) hi = t;
    return { lo: lo.getFullYear() * 12 + lo.getMonth(), hi: hi.getFullYear() * 12 + hi.getMonth() };
  }

  function eventsOn(key) {
    return events.filter(function (ev) { return visible(ev) && ev.days[key]; });
  }

  function overlapsMonth(ev) {
    var first = new Date(st.y, st.m, 1), last = new Date(st.y, st.m + 1, 0);
    return ev.s <= last && ev.e >= first;
  }

  /* ---------- markup ---------- */

  function item(ev) {
    var f = ev.f, c = window.CITIES[f.city] || {}, r = ev.raw;
    var tags = '';
    if (r.label) tags += '<span class="cp-tag">' + esc(r.label) + '</span>';
    if (r.approx) tags += '<span class="cp-tag cp-approx">approx.</span>';
    if (r.tba) tags += '<span class="cp-tag cp-approx">date TBA</span>';
    return '<a class="cp-item" style="--c:' + color(f) + '" href="#/festival/' + esc(f.city) + '/' + esc(f.id) + '">' +
      '<span class="cp-item-main"><b class="cp-mr">' + esc(f.nameMr) + '</b>' +
      '<span class="cp-en">' + esc(f.name) + ' · ' + esc(c.name || '') + '</span></span>' +
      '<span class="cp-item-when">' + esc(rangeText(ev)) + tags + '</span></a>';
  }

  function filters() {
    var h = '<button type="button" class="cp-filter' + (st.city === 'all' ? ' on' : '') + '" data-city="all">All cities</button>';
    Object.keys(window.CITIES).forEach(function (k) {
      var c = window.CITIES[k];
      h += '<button type="button" class="cp-filter' + (st.city === k ? ' on' : '') + '" data-city="' + k + '" style="--c:' + (COLORS[k] || c.accent) + '">' +
        '<i></i>' + esc(c.nameMr) + ' · ' + esc(c.name) + '</button>';
    });
    return h;
  }

  function grid() {
    var y = st.y, m = st.m, t = today();
    var first = new Date(y, m, 1).getDay(), dim = new Date(y, m + 1, 0).getDate();
    var h = '<div class="cp-grid" role="grid">';
    DOW.forEach(function (d) { h += '<div class="cp-dow" role="columnheader">' + d + '</div>'; });
    for (var i = 0; i < first; i++) h += '<div class="cp-cell cp-empty"></div>';
    for (var day = 1; day <= dim; day++) {
      var key = y + '-' + pad(m + 1) + '-' + pad(day);
      var evs = eventsOn(key);
      var cls = 'cp-cell' + (evs.length ? ' has' : '') + (key === st.day ? ' sel' : '') + (key === ymd(t) ? ' today' : '');
      var dots = '', names = '';
      evs.slice(0, 3).forEach(function (ev) {
        dots += '<i style="background:' + color(ev.f) + '"></i>';
        names += '<span class="cp-ev" style="--c:' + color(ev.f) + '">' + esc(ev.raw.cal || ev.f.name) + '</span>';
      });
      if (evs.length > 3) names += '<span class="cp-more">+' + (evs.length - 3) + ' more</span>';
      var label = day + (evs.length ? ', ' + evs.map(function (e) { return e.raw.cal || e.f.name; }).join(', ') : '');
      h += '<button type="button" class="' + cls + '" data-day="' + key + '" aria-label="' + esc(label) + '">' +
        '<span class="cp-num">' + day + '</span><span class="cp-dots">' + dots + '</span><span class="cp-names">' + names + '</span></button>';
    }
    return h + '</div>';
  }

  function detail() {
    var inMonth = events.filter(function (ev) { return visible(ev) && overlapsMonth(ev); });
    var scheduled = inMonth.filter(function (ev) { return !ev.raw.tba; });
    var tba = inMonth.filter(function (ev) { return ev.raw.tba; });
    var h = '';
    if (st.day) {
      var d = parse(st.day), evs = eventsOn(st.day);
      h += '<div class="cp-panel-head"><h3>' + DOW[d.getDay()] + ', ' + short(d) + ' ' + d.getFullYear() + '</h3>' +
        '<button type="button" class="cp-clear" data-clear="1">Show whole month</button></div>';
      h += evs.length ? evs.map(item).join('') : '<p class="cp-none">No festival on this day.</p>';
    } else {
      h += '<div class="cp-panel-head"><h3>In ' + MONTHS[st.m] + ' ' + st.y + '</h3></div>';
      h += scheduled.length ? scheduled.map(item).join('') : '<p class="cp-none">No festival dates in this month' + (st.city === 'all' ? '' : ' for this city') + '.</p>';
    }
    if (tba.length) h += '<div class="cp-panel-head cp-sub"><h3>Dates to be announced</h3></div>' + tba.map(item).join('');
    return h;
  }

  function paint() {
    var b = monthBounds(), idx = st.y * 12 + st.m;
    document.getElementById('cpTitle').textContent = MONTHS[st.m] + ' ' + st.y;
    document.getElementById('cpPrev').disabled = idx <= b.lo;
    document.getElementById('cpNext').disabled = idx >= b.hi;
    document.getElementById('cpFilters').innerHTML = filters();
    document.getElementById('cpGrid').innerHTML = grid();
    document.getElementById('cpDetail').innerHTML = detail();
  }

  function html() {
    build();
    var t = today(), b = monthBounds();
    if (!st.y || st.y * 12 + st.m < b.lo || st.y * 12 + st.m > b.hi) {
      var i = Math.min(Math.max(t.getFullYear() * 12 + t.getMonth(), b.lo), b.hi);
      st.y = Math.floor(i / 12); st.m = i % 12; st.day = null;
    }
    return '<main class="calpage">' +
      '<section class="cp-hero"><p class="cp-kicker">॥ उत्सव दिनदर्शिका ॥</p>' +
      '<h1>Festival Calendar</h1>' +
      '<p class="cp-sub-hero">Every upcoming festival across Pune, Mumbai, Satara, Kolhapur and Nagpur. Tap a day to see what is on.</p></section>' +
      '<div class="cp-filters" id="cpFilters"></div>' +
      '<div class="cp-layout">' +
      '<section class="cp-cal"><div class="cp-bar">' +
      '<button type="button" class="cp-nav" id="cpPrev" aria-label="Previous month">‹</button>' +
      '<h2 id="cpTitle"></h2>' +
      '<button type="button" class="cp-nav" id="cpNext" aria-label="Next month">›</button>' +
      '<button type="button" class="cp-today" id="cpToday">Today</button></div>' +
      '<div id="cpGrid"></div>' +
      '<p class="cp-legend">Lunar-calendar dates can differ by a day locally; “approx.” dates are confirmed closer to the time.</p></section>' +
      '<aside class="cp-panel" id="cpDetail" aria-live="polite"></aside>' +
      '</div></main>';
  }

  function wire() {
    var root = document.querySelector('.calpage');
    if (!root) return;
    paint();
    function shift(n) {
      var i = st.y * 12 + st.m + n;
      st.y = Math.floor(i / 12); st.m = i % 12; st.day = null; paint();
    }
    document.getElementById('cpPrev').addEventListener('click', function () { shift(-1); });
    document.getElementById('cpNext').addEventListener('click', function () { shift(1); });
    document.getElementById('cpToday').addEventListener('click', function () {
      var t = today(), b = monthBounds();
      var i = Math.min(Math.max(t.getFullYear() * 12 + t.getMonth(), b.lo), b.hi);
      st.y = Math.floor(i / 12); st.m = i % 12; st.day = null; paint();
    });
    root.addEventListener('click', function (e) {
      var f = e.target.closest('[data-city]');
      if (f) { st.city = f.getAttribute('data-city'); paint(); return; }
      var c = e.target.closest('[data-day]');
      if (c) { var k = c.getAttribute('data-day'); st.day = st.day === k ? null : k; paint(); return; }
      if (e.target.closest('[data-clear]')) { st.day = null; paint(); }
    });
  }

  return { html: html, wire: wire };
})();
