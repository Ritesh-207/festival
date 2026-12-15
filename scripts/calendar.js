/* Calendar hover — shows the next upcoming date of a festival as a mini calendar.
 * Anything with a data-cal="<festival id>" attribute gets the popover on hover,
 * keyboard focus, or (on touch screens) a tap on its date chip. */
window.CAL = (function () {
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  function dayDiff(a, b) { return Math.round((a - b) / 86400000); }
  function key(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
  function short(d) { return d.getDate() + ' ' + MON[d.getMonth()]; }
  function withDow(d) { return DOW[d.getDay()] + ' ' + short(d); }

  /* ---------- data helpers ---------- */

  /* all occurrences of a festival that have not finished yet, soonest first */
  function upcoming(id) {
    var list = (window.FESTIVAL_DATES || {})[id] || [];
    var t = today();
    return list.map(function (raw) {
      var s = parse(raw.s), e = parse(raw.e || raw.s);
      return { raw: raw, s: s, e: e, ongoing: s <= t, away: Math.max(0, dayDiff(s, t)) };
    }).filter(function (o) { return o.e >= t; })
      .sort(function (a, b) { return a.s - b.s; });
  }
  function next(id) { return upcoming(id)[0] || null; }

  function countdown(o) {
    if (o.ongoing) return dayDiff(o.s, today()) === 0 ? 'Today' : 'Happening now';
    if (o.away === 1) return 'Tomorrow';
    if (o.away <= 60) return 'in ' + o.away + ' days';
    return 'in ' + Math.round(o.away / 30.44) + ' months';
  }

  function rangeText(o) {
    var s = o.s, e = o.e;
    if (o.raw.days && o.raw.days.length > 1 && !o.raw.tba) {
      var a = parse(o.raw.days[0]), z = parse(o.raw.days[o.raw.days.length - 1]);
      var sep = o.raw.days.length > 2 ? ' – ' : ' & ';
      var left = a.getMonth() === z.getMonth() ? String(a.getDate()) : short(a);
      return left + sep + short(z) + ' ' + z.getFullYear();
    }
    if (dayDiff(s, e) === 0) return withDow(s) + ' ' + s.getFullYear();
    if (s.getFullYear() !== e.getFullYear()) return short(s) + ' ' + s.getFullYear() + ' – ' + short(e) + ' ' + e.getFullYear();
    if (s.getMonth() === e.getMonth()) return DOW[s.getDay()] + ' ' + s.getDate() + ' – ' + DOW[e.getDay()] + ' ' + e.getDate() + ' ' + MON[s.getMonth()] + ' ' + s.getFullYear();
    return short(s) + ' – ' + short(e) + ' ' + s.getFullYear();
  }

  /* ---------- markup used by the cards ---------- */

  /* attribute that turns an element into a hover trigger (empty if no upcoming date) */
  function attr(f) { return next(f.id) ? ' data-cal="' + esc(f.id) + '"' : ''; }

  /* the little date chip: "📅 25 Dec · in 10 days" */
  function chip(f, extraAttrs) {
    var o = next(f.id);
    if (!o) return '';
    var txt, soon = false;
    if (o.raw.tba) {
      txt = o.raw.window;
    } else {
      txt = (o.raw.approx ? '~' : '') + short(o.ongoing ? today() : o.s) + ' · ' + countdown(o);
      soon = o.ongoing || o.away <= 30;
    }
    return '<span class="chip cal-chip' + (soon ? ' cal-soon' : '') + '"' + (extraAttrs || '') + '>📅 ' + esc(txt) + '</span>';
  }

  /* ---------- popover content ---------- */

  function gridHTML(o) {
    var t = today();
    var base = (o.ongoing && t > o.s) ? t : o.s;
    var y = base.getFullYear(), m = base.getMonth();
    var first = new Date(y, m, 1).getDay();
    var dim = new Date(y, m + 1, 0).getDate();

    var hit = {};
    if (o.raw.days) {
      o.raw.days.forEach(function (x) { hit[key(parse(x))] = true; });
    } else {
      for (var d = new Date(o.s); d <= o.e; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) hit[key(d)] = true;
    }

    var h = '<div class="cal-month">' + MONTHS[m] + ' ' + y + '</div><div class="cal-grid" aria-hidden="true">';
    DOW.forEach(function (n) { h += '<span class="cal-dow">' + n.charAt(0) + '</span>'; });
    for (var i = 0; i < first; i++) h += '<span></span>';
    for (var day = 1; day <= dim; day++) {
      var cell = new Date(y, m, day);
      var cls = 'cal-d';
      if (hit[key(cell)]) cls += o.raw.approx ? ' cal-on cal-approx' : ' cal-on';
      if (key(cell) === key(t)) cls += ' cal-today';
      h += '<span class="' + cls + '">' + day + '</span>';
    }
    h += '</div>';

    var lastShown = new Date(y, m, dim);
    if (o.e > lastShown) {
      var nm = new Date(y, m + 1, 1);
      h += '<div class="cal-cont">continues into ' + MONTHS[nm.getMonth()] + ' →</div>';
    }
    return h;
  }

  function build(f, ups) {
    var o = ups[0], city = window.CITIES[f.city] || {};
    var html = '<div class="cal-head"><div class="cal-name-mr">' + esc(f.nameMr) + '</div>' +
      '<div class="cal-name-en">' + esc(f.name) + ' · ' + esc(city.name || '') + '</div></div>';

    html += '<div class="cal-when">' +
      (o.raw.label ? '<span class="cal-label">' + esc(o.raw.label) + '</span>' : '') +
      '<b>' + esc(o.raw.tba ? 'Expected ' + o.raw.window : rangeText(o)) + '</b>' +
      (o.raw.tba ? '' : '<span class="cal-count">' + esc(countdown(o)) + '</span>') + '</div>';

    if (o.raw.tba) {
      html += '<div class="cal-tba"><span aria-hidden="true">🗓</span><p>Exact dates are announced closer to the time.</p></div>';
    } else {
      html += gridHTML(o);
    }

    var notes = [];
    if (o.raw.note) notes.push(o.raw.note);
    if (!o.raw.tba) {
      if (o.raw.approx) notes.push('Approximate — confirm closer to the date.');
      else if (!o.raw.fixed) notes.push('Follows the lunar calendar, so it may differ by a day locally.');
    }
    if (notes.length) html += '<p class="cal-note">' + notes.map(esc).join(' ') + '</p>';

    if (ups[1]) {
      var o2 = ups[1];
      html += '<div class="cal-also"><span>Then</span> ' +
        (o2.raw.label ? esc(o2.raw.label) + ' · ' : '') +
        esc(o2.raw.tba ? o2.raw.window : rangeText(o2)) + '</div>';
    }
    return html;
  }

  /* ---------- popover behaviour ---------- */

  var pop = null, cur = null, showT = null, hideT = null;

  function noHover() { return window.matchMedia && window.matchMedia('(hover: none)').matches; }

  function ensure() {
    if (pop) return pop;
    pop = document.createElement('div');
    pop.id = 'calPop';
    pop.className = 'cal-pop';
    pop.setAttribute('role', 'tooltip');
    document.body.appendChild(pop);
    return pop;
  }

  function hide() {
    clearTimeout(showT);
    if (pop) pop.classList.remove('show');
    if (cur) cur.removeAttribute('aria-describedby');
    cur = null;
  }

  function show(trigger) {
    var id = trigger.getAttribute('data-cal');
    var f = window.getFestival(id), ups = upcoming(id);
    if (!f || !ups.length) { hide(); return; }
    var el = ensure();
    if (cur && cur !== trigger) cur.removeAttribute('aria-describedby');
    el.style.setProperty('--c', (window.CITIES[f.city] || {}).accent || '#E85D04');
    el.innerHTML = build(f, ups);

    /* measure, then place below the trigger if it fits, otherwise above */
    el.style.visibility = 'hidden';
    el.classList.add('measure');
    var w = el.offsetWidth, h = el.offsetHeight;
    el.classList.remove('measure');
    el.style.visibility = '';

    var r = trigger.getBoundingClientRect();
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
    var top;
    var sideTop = Math.max(8, Math.min(vh - h - 8, r.top));
    if (r.bottom + 10 + h <= vh) top = r.bottom + 10;
    else if (r.top - 10 - h >= 0) top = r.top - 10 - h;
    else if (r.right + 10 + w <= vw) { left = r.right + 10; top = sideTop; }   /* beside the card */
    else if (r.left - 10 - w >= 0) { left = r.left - 10 - w; top = sideTop; }
    else top = Math.max(8, Math.min(vh - h - 8, r.bottom + 10));
    el.style.left = left + 'px';
    el.style.top = top + 'px';

    cur = trigger;
    trigger.setAttribute('aria-describedby', 'calPop');
    el.classList.add('show');
  }

  document.addEventListener('mouseover', function (e) {
    if (noHover() || !e.target.closest) return;
    var t = e.target.closest('[data-cal]');
    if (!t) return;
    clearTimeout(hideT);
    if (t === cur) return;
    clearTimeout(showT);
    showT = setTimeout(function () { show(t); }, 140);
  });

  document.addEventListener('mouseout', function (e) {
    if (noHover() || !e.target.closest) return;
    var t = e.target.closest('[data-cal]');
    if (!t || (e.relatedTarget && t.contains(e.relatedTarget))) return;
    clearTimeout(showT);
    hideT = setTimeout(hide, 60);
  });

  /* keyboard users */
  document.addEventListener('focusin', function (e) {
    var t = e.target.closest && e.target.closest('[data-cal]');
    if (t) show(t);
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.closest && e.target.closest('[data-cal]')) hide();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });

  /* touch screens: tap the date chip to open, tap anywhere else to close */
  document.addEventListener('click', function (e) {
    var chipEl = noHover() && e.target.closest ? e.target.closest('.cal-chip') : null;
    var host = chipEl && chipEl.closest('[data-cal]');
    if (host) {
      e.preventDefault();
      e.stopPropagation();
      if (cur === host && pop && pop.classList.contains('show')) hide(); else show(chipEl.hasAttribute('data-cal') ? chipEl : host);
      return;
    }
    hide();
  }, true);

  window.addEventListener('scroll', hide, { passive: true });
  window.addEventListener('resize', hide);
  window.addEventListener('hashchange', hide);

  return { attr: attr, chip: chip, next: next, upcoming: upcoming, countdown: countdown };
})();
