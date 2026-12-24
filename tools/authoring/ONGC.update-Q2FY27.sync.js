// ONGC Q2FY27 results update (6-Nov-2026): sync the build-derived segment path, tax and SOTP parts into assumptions.json
// WITHOUT re-deriving the core multiple (kept at the initiation's 3.5x / 5.5x / 2.5x) and with the listed stakes at the
// 6-Nov-2026 closes (Screener daily series). Mirrors ONGC.val.js otherwise. Run: model -> this -> model until "unchanged".
// The driver revisions themselves (with _q2Why notes) are written by hand in assumptions.json.
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'ONGC', 'research', 'assumptions.json');
const DATE = '2026-11-06', DATE_TXT = '6-Nov-2026';
const CLOSE_NOV6 = { HINDPETRO: 387.15, MRPL: 175.67, IOC: 146.25, GAIL: 185.79, PETRONET: 317.0 }; // Screener daily closes
const CM = { base: 3.5, bull: 5.5, bear: 2.5 }; // initiation core P/E, unchanged
const DISC = { base: 20, bull: 20, bear: 25 };

delete require.cache[require.resolve('./ONGC.ctx')];
const X = require('./ONGC.ctx');
const { build, buildGrowth, F, T, ST, LSYM, OVLPS, OVL, UNL, OPAL, n0 } = X;
const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
if (as.asOf !== DATE) throw new Error('set assumptions.asOf to ' + DATE);
const r1 = v => Math.round(v * 100) / 100, r0 = v => Math.round(v);
const seg = as.segments[0];
const growth = buildGrowth.map(r1), margin = build.map(r => r1(r.margin));
const tax = build.map((r, i) => { const pbt = r.ebitda - F.dep[i] + as.otherIncome[i] - as.interest[i]; return r1((pbt - as.dividendIncome[i]) * T / pbt * 100); });
// core profit per case from the (already synced) segment path in assumptions and the model's depreciation
const DIV = as.dividendIncome, cases = ['base', 'bull', 'bear'];
const corePath = c => { const d = as.scenarios[c]?.segments?.ep || {}; let r = seg.base; return as.years.map((y, i) => { r *= 1 + (seg.growth[i] + (d.growthDelta || 0)) / 100; const e = r * (seg.marginPct[i] + (d.marginDelta || 0)) / 100; const pbt = e - F.dep[i] + as.otherIncome[i] - as.interest[i]; return (pbt - DIV[i]) * (1 - T); }); };
const coreSep = c => { const p = corePath(c); return (p[1] + p[2]) / 2; };
const stakeMv = Object.fromEntries(LSYM.map(s => [s, ST[s].sharesCr * CLOSE_NOV6[s]]));
const listed = LSYM.reduce((t, s) => t + stakeMv[s], 0);
const of = f => Object.fromEntries(cases.map(c => [c, r0(f(c))]));
const NAMES = { HINDPETRO: 'HPCL', MRPL: 'MRPL', IOC: 'Indian Oil', GAIL: 'GAIL', PETRONET: 'Petronet LNG' };
const parts = [
  { name: 'ONGC standalone (core): P/E on Sep-28E core profit', adj: of(c => coreSep(c) * CM[c]),
    metricLabel: `Sep-28E core profit (½ FY28E + ½ FY29E, before dividends from the stakes) ₹${n0(coreSep('base'))} cr × ${CM.base}x (bull ${CM.bull}x on ₹${n0(coreSep('bull'))} cr, bear ${CM.bear}x on ₹${n0(coreSep('bear'))} cr)`,
    note: 'Core multiple unchanged from the 30-Sep-2026 initiation (ONGC\'s own implied forward core P/E since Apr-2021, median 3.3x, times the +2.2% oil-and-gas sector move).' },
  ...LSYM.map(s => ({ name: `${NAMES[s]}: ${ST[s].pct}% stake at market`, adj: of(() => stakeMv[s]), metricLabel: `${ST[s].sharesCr.toFixed(2)} cr shares × ₹${CLOSE_NOV6[s].toFixed(2)} (NSE close, ${DATE_TXT})`, note: `${ST[s].type}; AR FY26 note 11.1.` })),
  { name: 'Less: holding discount on the listed stakes', adj: of(c => -listed * DISC[c] / 100), metricLabel: `Base ${DISC.base}%, bull ${DISC.bull}%, bear ${DISC.bear}% of the listed stakes`, note: 'House rule for listed stakes inside an operating company: 20% unless the street clearly differs (JM and BOB 20%, MOSL and PL 25%, Geojit 50%).' },
  { name: 'ONGC Videsh (100%)', adj: of(c => OVL[c]), metricLabel: `₹${OVLPS.base} a share: midpoint of JM (7x FY28E EPS, ₹${OVLPS.bear}) and MOSL (0.5x FY25 book, ₹${OVLPS.bull}); bull MOSL, bear JM`, note: 'Overseas E&P; Sakhalin-1 restored from Jan-2026; ONGC cost ₹15,000 cr.' },
  { name: 'Other unlisted subsidiaries, JVs and associates at cost', adj: of(c => UNL[c]), metricLabel: `OPaL ₹${n0(OPAL)} cr, ONGC Green ₹4,700 cr, others ₹${n0(UNL.base - OPAL - 4700)} cr (bear: OPaL at zero)`, note: 'At ONGC\'s cost (AR FY26 note 11.1).' },
];
const before = JSON.stringify([seg.growth, seg.marginPct, as.taxRate, as.valuation.parts]);
seg.growth = growth; seg.marginPct = margin; as.taxRate = tax; as.valuation.parts = parts;
const changed = before !== JSON.stringify([seg.growth, seg.marginPct, as.taxRate, as.valuation.parts]);
if (changed) fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
console.log(`ONGC.update sync: ${changed ? 'updated' : 'unchanged'}. growth ${growth}, margin ${margin}, tax ${tax}, coreSep base ${r0(coreSep('base'))}, listed ${r0(listed)}, rev ${build.map(r => r0(r.rev))}, ebitda ${build.map(r => r0(r.ebitda))}`);
