// SUNTV: write the derived multiples and franchise values into assumptions.json. SUNTV.ctx.js derives the core EV/EBITDA multiple
// (own one-year-forward EV/EBITDA median since 1-Apr-2021 x the media set's five-year EV/EBITDA move, nearest half-turn; bull / bear
// = own 75th / 25th percentile x the move), the whole-company P/E cross-check multiple, and the Sunrisers Hyderabad value (Rajasthan
// Royals sale value less 20%; bull = no discount; bear = Motilal Oswal's 7x revenue). Our forecasts do not depend on the multiples,
// so one pass converges. Usage: node tools/authoring/SUNTV.val.js (also run by SUNTV.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'SUNTV', 'research', 'assumptions.json');

function syncMultiples() {
  delete require.cache[require.resolve('./SUNTV.ctx')];
  delete require.cache[require.resolve('./SUNTV.ctx2')];
  const X = require('./SUNTV.ctx');
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const parts = as.valuation.parts, tv = parts.find(p => p.seg === 'tv'), mo = parts.find(p => p.seg === 'movies'), srh = parts.find(p => /Hyderabad/.test(p.name)), leeds = parts.find(p => /Leeds/.test(p.name));
  const pe = as.valuation.blend.methods.find(m => m.key === 'pe');
  const want = { tv: X.MULT, mo: X.MULT, pe: X.peMULT, srh: { base: X.SRH.base, bull: X.SRH.bull, bear: X.SRH.mofsl }, leeds: { base: X.LEEDS.base, bull: X.LEEDS.base, bear: X.LEEDS.bear } };
  const same = (a, c) => ['base', 'bull', 'bear'].every(k => a?.[k] === c[k]);
  const changed = !same(tv.multiple, want.tv) || !same(mo.multiple, want.mo) || !same(pe.multiple, want.pe) || !same(srh.adj, want.srh) || !same(leeds.adj, want.leeds);
  if (changed) {
    tv.multiple = { ...want.tv }; mo.multiple = { ...want.mo }; pe.multiple = { ...want.pe }; srh.adj = { ...want.srh }; leeds.adj = { ...want.leeds };
    fs.writeFileSync(FILE, JSON.stringify(as, null, 1));
    console.log(`SUNTV.val: updated. Core EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}, SRH ${JSON.stringify(want.srh)}. Re-run node src/model.js SUNTV, then node tools/authoring/SUNTV.js.`);
  } else console.log(`SUNTV.val: unchanged. Core EV/EBITDA ${JSON.stringify(X.MULT)}, P/E ${JSON.stringify(X.peMULT)}`);
  return { changed };
}

module.exports = { syncMultiples };
if (require.main === module) syncMultiples();
