/* Builds api/knowledge.txt — the compact fact sheet Grok is given about the site.
 * Run after editing any file in scripts/data/:   node tools/build-knowledge.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
global.window = {};
['data.js', 'data/pune.js', 'data/mumbai.js', 'data/satara.js', 'data/kolhapur.js', 'data/nagpur.js',
 'data/places.js', 'data/place-stories.js', 'data/festival-dates.js']
  .forEach(f => vm.runInThisContext(fs.readFileSync(path.join(root, 'scripts', f), 'utf8'), { filename: f }));
const W = global.window;

const first = (t, n) => {
  const s = (String(t || '').match(/[^.!?]+[.!?]+/g) || [String(t || '')]).slice(0, 1).join(' ').trim();
  return s.length > n ? s.slice(0, n - 1).trim() + '…' : s;
};
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = s => { const [y, m, d] = s.split('-'); return +d + ' ' + MON[+m - 1] + ' ' + y; };
const dates = id => (W.FESTIVAL_DATES[id] || []).map(o => {
  const lab = o.label ? o.label + ': ' : '';
  if (o.tba) return lab + 'expected ' + o.window;
  return lab + (o.approx ? 'about ' : '') + fmt(o.s) + (o.e && o.e !== o.s ? ' to ' + fmt(o.e) : '');
}).join('; ');

let out = '';
Object.keys(W.CITIES).forEach(cid => {
  const c = W.CITIES[cid];
  out += `\n## ${c.name} (${c.nameMr})\n### Festivals\n`;
  W.FESTIVALS.filter(f => f.city === cid).forEach(f => {
    out += `- ${f.name} (${f.nameMr}) — ${f.month}. ${f.tagline}\n` +
      `  Next dates: ${dates(f.id) || 'not listed'}\n` +
      `  Origin: ${first(f.facets.origin.body, 260)}\n` +
      `  Rituals: ${first(f.facets.rituals.body, 170)}\n` +
      `  Food: ${first(f.facets.food.body, 150)}\n` +
      `  Sounds: ${first(f.facets.sounds.body, 110)}\n` +
      `  Why it matters: ${first(f.facets.significance.body, 130)}\n` +
      `  Facts: ${(f.facets.facts.list || []).slice(0, 1).map(x => first(x, 130)).join(' | ')}\n`;
  });
  out += '### Historical places\n';
  (W.PLACES[cid] || []).forEach((_, i) => {
    const p = W.getPlace(cid, i);
    out += `- ${p.name} (${p.nameMr}) — ${p.tagline}, ${p.month}. ${first(p.facets.origin.body, 240)}\n` +
      `  Events: ${first(p.facets.rituals.body, 220)}\n` +
      `  Architecture: ${first(p.facets.food.body, 160)}\n` +
      `  To see: ${first(p.facets.sounds.body, 160)}\n`;
  });
});
fs.writeFileSync(path.join(root, 'api', 'knowledge.txt'), out.trim() + '\n');
console.log('api/knowledge.txt', out.length, 'chars');
