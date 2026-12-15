/* Upcoming dates for every festival — read by scripts/calendar.js (the hover calendar + date chips).
 * Keys are festival ids. Each entry:
 *   s, e      first / last day, 'YYYY-MM-DD' (e optional)
 *   days      optional list of exact days to highlight (e.g. the Tuesdays of Shravan)
 *   approx    true  -> shown as "~" with a dashed highlight ("confirm closer to the date")
 *   fixed     true  -> Gregorian-fixed date (no "follows the lunar calendar" note)
 *   tba/window true -> only a season is known; chip shows the window text
 *   label, note   optional small label / extra note in the popover
 *   cal           optional short name shown on the full calendar page instead of the festival name
 * Lunar dates are for 2027 and can differ by a day locally. Refresh once a year:
 * entries that have finished disappear on their own. */
window.FESTIVAL_DATES = {
  /* ---------- Pune ---------- */
  'pune-ganeshotsav':   [{ s: '2027-09-04', e: '2027-09-14', note: 'Ganesh Chaturthi to Anant Chaturdashi (visarjan).' }],
  'pune-gudi-padwa':    [{ s: '2027-04-07' }],
  'pune-ashadhi-wari':  [{ s: '2027-06-27', e: '2027-07-14', approx: true, note: 'Palkhis leave Dehu and Alandi in late June and reach Pandharpur by Ashadhi Ekadashi.' }],
  'pune-jejuri-bhandara': [
    { s: '2027-04-20', approx: true, label: 'Chaitra' },
    { s: '2027-09-01', e: '2027-10-01', tba: true, window: 'Sep – Oct 2027', label: 'Bhadrapad' }
  ],
  'pune-mangala-gauri': [{ s: '2027-08-03', e: '2027-08-24', days: ['2027-08-03', '2027-08-10', '2027-08-17', '2027-08-24'], approx: true, note: 'Tuesdays of Shravan.' }],
  'pune-rang-panchami': [{ s: '2027-03-26', approx: true }],

  /* ---------- Mumbai ---------- */
  'mumbai-ganeshotsav':    [{ s: '2027-09-04', e: '2027-09-14', note: 'Ganesh Chaturthi to Anant Chaturdashi (visarjan).' }],
  'mumbai-gudi-padwa':     [{ s: '2027-04-07' }],
  'mumbai-kite-festival':  [{ s: '2027-01-14', e: '2027-01-15', fixed: true, note: 'Makar Sankranti falls on the same days every year.' }],
  'mumbai-navratri-garba': [{ s: '2027-10-01', e: '2027-10-09', note: 'Nine nights, ending with Dussehra on 9 Oct.' }],
  'mumbai-kala-ghoda':     [{ s: '2027-02-06', e: '2027-02-14', approx: true, note: 'Usually runs for nine days from late January to early February.' }],
  'mumbai-christmas': [
    { s: '2026-12-25', fixed: true, label: 'Christmas' },
    { s: '2027-09-12', e: '2027-09-19', approx: true, label: 'Bandra Fair', cal: 'Bandra Fair' },
    { s: '2027-12-25', fixed: true, label: 'Christmas' }
  ],

  /* ---------- Satara ---------- */
  'satara-dasara':       [{ s: '2027-10-01', e: '2027-10-09', note: 'Navratri to Dussehra (9 Oct).' }],
  'satara-yamai-yatra':  [{ s: '2027-01-21', e: '2027-01-22', approx: true, note: 'Paush Purnima.' }],
  'satara-bagad-yatra':  [{ s: '2027-02-25', approx: true }],
  'satara-ghoda-yatra':  [{ s: '2027-04-07', note: 'Chaitra Shuddha Pratipada (Gudi Padwa).' }],
  'satara-strawberry-festival': [{ s: '2027-04-01', e: '2027-05-31', tba: true, window: 'Apr – May 2027' }],
  'satara-kaas-festival': [{ s: '2027-09-01', e: '2027-09-30', tba: true, window: 'Sep 2027' }],

  /* ---------- Kolhapur ---------- */
  'kolhapur-navratri':     [{ s: '2027-10-01', e: '2027-10-10', note: 'Ten days at the Mahalaxmi (Ambabai) temple.' }],
  'kolhapur-dasara':       [{ s: '2027-10-09' }],
  'kolhapur-rathotsav':    [{ s: '2027-04-21', approx: true, note: 'Chaitra Vadya Pratipada.' }],
  'kolhapur-kirnotsav': [
    { s: '2027-01-31', e: '2027-02-02', fixed: true, label: 'Winter' },
    { s: '2027-11-09', e: '2027-11-11', fixed: true, label: 'Autumn' }
  ],
  'kolhapur-jyotiba-yatra': [{ s: '2027-04-19', e: '2027-04-20', approx: true, note: 'Chaitra Purnima.' }],
  'kolhapur-tulsi-vivah':   [{ s: '2027-11-11', e: '2027-11-14', note: 'Tulsi Vivah can be held any day from Prabodhini Ekadashi to Kartik Purnima.' }],

  /* ---------- Nagpur ---------- */
  'nagpur-dipotsav':       [{ s: '2027-05-20', note: 'Buddha Purnima (some calendars list 19 May).' }],
  'nagpur-pravartan-din':  [{ s: '2027-10-14', fixed: true, note: 'Dhammachakra Pravartan Din, at Deekshabhoomi.' }],
  'nagpur-ramnavami':      [{ s: '2027-04-15' }],
  'nagpur-durga-puja':     [{ s: '2027-10-05', e: '2027-10-09', approx: true, note: 'Shashthi to Dashami.' }],
  'nagpur-pola':           [{ s: '2027-08-31', e: '2027-09-01', days: ['2027-08-31', '2027-09-01'], note: 'Pola on Shravan Amavasya, Tanha Pola the next day.' }],
  'nagpur-holi':           [{ s: '2027-03-21', e: '2027-03-22', approx: true, note: 'Holika Dahan and Dhulivandan.' }]
};
