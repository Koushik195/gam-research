// Oil India: write the build-derived segment path, the effective tax rate and the derived SOTP parts into assumptions.json.
// OIL.ctx.js runs the price x volume build and the NRL build, derives the core P/E (own forward P/E x the oil-and-gas sector move),
// values Indian Oil at the 30-Sep-2026 close less the §7c holding discount, NRL on the listed refiners' P/B less the same
// discount, Mozambique from the street's two values and the other unlisted holdings at cost. The tax rate depends on PBT,
// so run model -> this -> model until it reports "unchanged". Usage: node tools/authoring/OIL.val.js (also run by OIL.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'OIL', 'research', 'assumptions.json');

function syncParts() {
  for (const m of ['./OIL.ctx', './OIL.ctx2']) delete require.cache[require.resolve(m)];
  const X = require('./OIL.ctx');
  const { build, buildGrowth, F, T, SOTP, CM, DISC, ST, LSYM, stakeMv, CLOSE, coreSep, FM, sectorDr, PEM, k, n0, n1, NRLPB, NRLV, nrlBookSep27, NSTAKE, refPbLevel, refPbMove, MOZPS, MOZ, UNL, UC } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const r1 = v => Math.round(v * 100) / 100, r0 = v => Math.round(v);
  const seg = as.segments[0];
  const growth = buildGrowth.map(r1), margin = build.map(r => r1(r.margin));
  // effective tax: 25.17% on PBT less dividends (s.80M), PBT from the build and the model's depreciation
  const tax = build.map((r, i) => { const pbt = r.ebitda - F.dep[i] + as.otherIncome[i] - as.interest[i]; return r1((pbt - as.dividendIncome[i]) * T / pbt * 100); });
  const cases = ['base', 'bull', 'bear'], of = f => Object.fromEntries(cases.map(c => [c, r0(f(c))]));
  const sg = sectorDr >= 0 ? '+' : '−';
  const parts = [
    { name: 'Oil India standalone (core): P/E on Sep-28E core profit', adj: of(c => SOTP[c].core),
      metricLabel: `Sep-28E core profit (½ FY28E + ½ FY29E, before dividends from the holdings) ₹${n0(coreSep('base'))} cr × ${CM.base}x (bull ${CM.bull}x on ₹${n0(coreSep('bull'))} cr, bear ${CM.bear}x on ₹${n0(coreSep('bear'))} cr)`,
      note: `Oil India's own one-year-forward P/E on standalone EPS since Apr-2021 (median ${n1(FM.median)}x; bull 75th, bear 25th percentile), times the ${sg}${Math.abs(sectorDr).toFixed(1)}% oil-and-gas sector move at 30-Sep-2026.` },
    ...LSYM.map(s => ({ name: `Indian Oil: ${ST[s].pct}% stake at market`, adj: of(() => stakeMv[s]), metricLabel: `${ST[s].sharesCr.toFixed(2)} cr shares × ₹${CLOSE[s].toFixed(2)} (NSE close, 30-Sep-2026)`, note: 'Equity at fair value; AR FY26 note 6.' })),
    { name: 'Less: holding discount on Indian Oil', adj: of(c => -DISC[c] / 100 * stakeMv.IOC), metricLabel: `Base ${DISC.base}%, bull ${DISC.bull}%, bear ${DISC.bear}% of the stake`, note: 'House rule for listed stakes inside an operating company: 20% unless the street clearly differs (BOB 20%; MOSL, PL, HSIE 25%; Emkay 30%).' },
    { name: 'Numaligarh Refinery: 69.63% on price-to-book', adj: of(c => NRLV[c]),
      metricLabel: `Sep-27E NRL book ₹${n0(nrlBookSep27)} cr × 69.63% × ${NRLPB.base}x (bull ${NRLPB.bull}x, bear ${NRLPB.bear}x) less ${DISC.base}% (bear ${DISC.bear}%)`,
      note: `Listed refiners' five-year median P/B (Indian Oil, BPCL, MRPL, Chennai Petroleum: median ${refPbLevel.toFixed(2)}x) × their ${refPbMove.toFixed(1)}% move at 30-Sep-2026; bear = the lowest median (Indian Oil) × the move. Unlisted, so the same holding discount as Indian Oil.` },
    { name: 'Mozambique Area 1 (4% through BREML)', adj: of(c => MOZPS[c] * X.sh), metricLabel: `₹${MOZPS.base} a share: midpoint of BOB (at cost, ₹${MOZPS.bull}) and MOSL (0.5x equity invested, ₹${MOZPS.bear}); bull BOB, bear MOSL`, note: `Cost ₹${n0(MOZ.FY26)} cr (equity and preference shares); LNG from end-2028.` },
    { name: 'Other unlisted subsidiaries, JVs and associates at cost', adj: of(() => UNL), metricLabel: `Oil India International (Russia) ₹${n0(UC['Oil India International Pte (Russia: Vankor, Taas)'])} cr; gas-grid, pipeline, petrochemical and city-gas ventures ₹${n0(UNL - UC['Oil India International Pte (Russia: Vankor, Taas)'])} cr`, note: 'At Oil India\'s cost (AR FY26 note 6).' },
  ];
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const peWhy = `Oil India's own one-year-forward P/E on reported standalone EPS since Apr-2021: median ${n1(FM.median)}x (no trough years), times the ${sg}${Math.abs(sectorDr).toFixed(1)}% sector move: ${PEM.base}x. It prices the holdings only through their dividends.`;
  const before = JSON.stringify([seg.growth, seg.marginPct, as.taxRate, as.valuation.parts, pe.multiple, pe.why]);
  seg.growth = growth; seg.marginPct = margin; as.taxRate = tax; as.valuation.parts = parts; pe.multiple = { ...PEM }; pe.why = peWhy;
  const changed = before !== JSON.stringify([seg.growth, seg.marginPct, as.taxRate, as.valuation.parts, pe.multiple, pe.why]);
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`OIL.val: updated. growth ${growth}, margin ${margin}, tax ${tax}, CM ${JSON.stringify(CM)}, k ${k.toFixed(4)}. Re-run node src/model.js OIL.`); }
  else console.log(`OIL.val: unchanged. CM ${JSON.stringify(CM)}, PEM ${JSON.stringify(PEM)}`);
  return { changed };
}

module.exports = { syncParts };
if (require.main === module) syncParts();
