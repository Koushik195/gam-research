// IREDA: write the derived valuation inputs into assumptions.json. IREDA.mult.js derives the P/B multiple (own one-year-
// forward P/B median since 1-Mar-2024 × the government financiers' P/B move over the same window (GAM Research decision, 21-Dec-2026); bull/bear = 75th/25th percentile ×
// the same move; nearest 0.05x) and the P/E cross-check (own forward P/E median since 1-Mar-2024 × the same-window P/E move,
// nearest half-turn). The multiples depend on forward book/EPS, which do not depend on the multiples, so after a driver
// change run: node src/model.js IREDA -> node tools/authoring/IREDA.val.js -> node src/model.js IREDA.
// Usage: node tools/authoring/IREDA.val.js (also run by IREDA.js)
const fs = require('fs');
const path = require('path');
const FILE = path.join(__dirname, '..', '..', 'data', 'raw', 'IREDA', 'research', 'assumptions.json');

function syncVal() {
  delete require.cache[require.resolve('./IREDA.mult')];
  const X = require('./IREDA.mult');
  const { OWN, OWNPE, FAC, MULT, PEMULT } = X;
  const as = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  const before = JSON.stringify(as.valuation.blend);
  const f2 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(2)}%`, n2 = v => v.toFixed(2), n1 = v => v.toFixed(1);
  const v = as.valuation, ke = v.rf + v.beta * v.erp, jpb = (v.sustainableRoe - v.g) / (ke - v.g);
  as.valuation.blend = { round: 10, methods: [
    { key: 'pb', name: 'P/B', method: 'pb', role: 'primary', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: { ...MULT },
      why: `The street's method: both brokers that disclose one value IREDA on P/B of FY28E book (ICICI Securities ~2.3x, 4-Aug-2026; HDFC Securities 2.2x adjusted book, 12-Feb-2026). Multiple: IREDA's own one-year-forward P/B since 1-Mar-2024 (listed 29-Nov-2023; the three post-listing months skipped; every weekly close + the 30-Sep close, next full year's book): median ${n2(OWN.FROM.med)}x (${OWN.FROM.n} points; 25th-75th percentile ${n2(OWN.FROM.p25)}-${n2(OWN.FROM.p75)}x) × the government financiers' (PFC, REC, IRFC, HUDCO) P/B move against their own medians over the same window (${f2(FAC.gov_pbW)}) = ${n2(OWN.FROM.med * (1 + FAC.gov_pbW / 100))}x → ${MULT.base}x Sep-28E book (bull ${MULT.bull}x, bear ${MULT.bear}x = percentiles × the same move). Factor set: the government financiers rather than the house ten-lender set, because IREDA's own window sits almost entirely inside the 2024 re-rating of government-owned stocks, which the ten private lenders did not share. Sensitivity rows: ten lenders' same-window move (${f2(FAC.ten_pbW)}) ≈ ${n2(OWN.FROM.med * (1 + FAC.ten_pbW / 100))}x; post-break window (from 2-Jul-2025) ${n2(OWN.BREAK.med)}x × ${f2(FAC.gov_pbB)} ≈ ${n2(OWN.BREAK.med * (1 + FAC.gov_pbB / 100))}x.` },
    { key: 'jpb', name: 'Justified P/B', method: 'jpb', role: 'cross-check', year: 'Sep-27E', roll: ['FY27E', 'FY28E', 0.5],
      why: `(ROE − g) ÷ (Ke − g) = (${v.sustainableRoe} − ${v.g}) ÷ (${n1(ke)} − ${v.g}) = ${n2(jpb)}x book at the 12-month target date (Sep-27E). Long-run ROE 14% = ROA ~2.0% × ~7x assets/equity.` },
    { key: 'ri', name: 'Residual income', method: 'ri', role: 'cross-check',
      why: `Book plus the present value of profit above the ${n1(ke)}% cost of equity, ROE fading from our FY29E to ${v.sustainableRoe}% over ${v.fadeYears} years, payout rising to ${v.payoutTo}%, ${v.terminalGrowth}% terminal growth.` },
    { key: 'pe', name: 'P/E', method: 'pe', role: 'cross-check', year: 'Sep-28E', roll: ['FY28E', 'FY29E', 0.5], multiple: { ...PEMULT },
      why: `Cross-check only, derived the same way: own one-year-forward P/E since 1-Mar-2024, median ${n1(OWNPE.FROM.med)}x (25th-75th ${n1(OWNPE.FROM.p25)}-${n1(OWNPE.FROM.p75)}x) × the government financiers' same-window P/E move (${f2(FAC.gov_peW)}) = ${n1(OWNPE.FROM.med * (1 + FAC.gov_peW / 100))}x → ${PEMULT.base}x Sep-28E EPS (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x).` },
  ] };
  const changed = JSON.stringify(as.valuation.blend) !== before;
  if (changed) { fs.writeFileSync(FILE, JSON.stringify(as, null, 1)); console.log(`IREDA.val: updated. P/B ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}. Re-run node src/model.js IREDA.`); }
  else console.log(`IREDA.val: unchanged. P/B ${JSON.stringify(MULT)}, P/E ${JSON.stringify(PEMULT)}`);
  return { changed };
}

module.exports = { syncVal };
if (require.main === module) syncVal();
