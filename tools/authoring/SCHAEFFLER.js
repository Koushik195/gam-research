// Authoring source for the Schaeffler India initiating-coverage report (as of 30-Sep-2026, Q2CY26 basis; December year-end).
// Part A (this file): chapters built on reported financials (Screener consolidated from CY22; standalone "(S)" before, when there
// was no subsidiary; SCHAEFFLER.patch.js strips the label suffix and re-aligns Tax %/payout). Part B (SCHAEFFLER.research.js +
// part2-6, shared SCHAEFFLER.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/SCHAEFFLER.js  (runs SCHAEFFLER.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SCHAEFFLER', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'SCHAEFFLER.json');
// The initiation text and multiples are frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is
// written by tools/authoring/SCHAEFFLER.update-Q3CY26.js, and initiation.json and the valuation multiples are left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SCHAEFFLER: model is past the initiation as-of; initiation.json left unchanged (frozen text and multiples).'); process.exit(0); }
if (require.main === module && require('./SCHAEFFLER.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js SCHAEFFLER, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'CY' + p.match(/\d{4}/)[0].slice(2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated from CY22; standalone before), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['CY21', 'CY22', 'CY23', 'CY24', 'CY25'];
const CY = CO.cy25, RP = CO.relatedParty, OI = CY.otherIncomeSA;
const roce = SCR.rows['ROCE %'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue up ${Math.round(cg('sales', 'CY20', 'CY25'))}% a year since CY20; the margin has sat at 18-19% for four years`,
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('CY20')])} cr in CY20 (a COVID year) to ₹${n0(A.sales[b])} cr in CY25, ${Math.round(cg('sales', 'CY20', 'CY25'))}% a year; over CY22-25, after the rebound, it grew ${n1(cg('sales', 'CY22', 'CY25'))}% a year. The EBITDA margin (Screener basis, excluding other income) jumped from ${n1(A.ebitdaMargin[ix('CY20')])}% in CY20 to ${n1(A.ebitdaMargin[ix('CY22')])}% in CY22 on operating leverage and localisation, and has held at ${n1(A.ebitdaMargin[ix('CY24')])}-${n1(A.ebitdaMargin[ix('CY22')])}% since: higher wages, a growing share of lower-margin intercompany exports and the loss-making Koovers platform (from CY23) offset scale gains. EPS rose from ₹${n1(A.eps[ix('CY20')])} to ₹${n1(A.eps[ix('CY22')])} in two years, then only ${n1(cg('eps', 'CY22', 'CY24'))}% a year in CY23-24 as depreciation climbed with capex, before a ${Math.round((A.eps[b] / A.eps[b - 1] - 1) * 100)}% jump to ₹${n1(A.eps[b])} in CY25 on 18% revenue growth.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('CY18')])} cr in CY18, ₹${n0(A.sales[b])} cr in CY25`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'CY18', to: 'CY25', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 14% in CY20, 18-19% since CY22', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'CY18', to: 'CY25', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: doubled in CY21-22, flat-ish in CY23-24, +23% in CY25', unit: 'EPS (₹; ₹2 face value)', x: 'fin.labels', from: 'CY18', to: 'CY25', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Depreciation has risen with five years of capex', unit: 'Depreciation (₹ crore)', x: 'fin.labels', from: 'CY18', to: 'CY25', series: [{ name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a steady compounder, not a margin story. The step-up came in CY21-22; since then profit has grown roughly with revenue. Our forecasts keep the margin at 18.2-18.6% and let revenue growth (11-15%) do the work.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & the parent', kicker: 'Capital allocation', title: 'Capital allocation: steady capacity spending, rising dividends, and a parent that earns on both sides of the P&L',
  blocks: [
    { p: `Capex has run at ₹${n0(A.capex[ix('CY22')])}-${n0(A.capex[ix('CY24')])} cr a year since CY22 (5-9% of revenue; ₹${n0(A.capex[b])} cr in CY25 on Screener's cash flow, ₹${n1(CY.capexSA)} cr standalone per the MD's letter) for capacity at Savli, Talegaon and Hosur, a fifth plant at Shoolagiri (Aug-2025) and an e-axle line at Talegaon. The only acquisition was Koovers in 2023 (₹142.4 cr). The dividend rose from ₹${CY.dpsCY22} a share for CY22 to ₹${CY.dps} for CY25 (₹${n1(CY.divTot || CY.dividendTotal)} cr, about 47% of profit; policy 30-50% of standalone profit), of which roughly three-quarters goes to the Schaeffler group.` },
    { p: `**The parent's share of the economics.** In CY25 Schaeffler India paid Schaeffler Technologies a royalty of ₹${n1(RP.royalty)} cr (₹${n1(RP.royaltyCY24)} cr in CY24), ${RP.royaltyPctSales}% of revenue, plus ₹${n1(RP.itCharges)} cr of IT charges and ₹${n1(RP.supportFees)} cr of support fees (₹${n1(RP.supportFeesCY24)} cr in CY24). It bought ₹${n0(RP.purchasesFG + RP.purchasesRM)} cr of goods from group companies (₹${n0(RP.purchasesFG)} cr finished goods it resells, ₹${n0(RP.purchasesRM)} cr materials and components; ${Math.round((RP.purchasesFG + RP.purchasesRM) / CY.revenueSA * 100)}% of revenue) and ₹${n0(RP.purchasesPPE)} cr of machinery, and sold ₹${n0(RP.salesToGroup)} cr to them (${Math.round(RP.salesToGroup / CY.revenueSA * 100)}%) (AR 2025 note 38). Fees to the group grew faster than revenue in CY25 (+${Math.round(((RP.royalty + RP.itCharges + RP.supportFees) / (RP.royaltyCY24 + RP.itChargesCY24 + RP.supportFeesCY24) - 1) * 100)}% against +16%).` },
    { pair: [
      { type: 'column', title: 'Capex and cash from operations', unit: '₹ crore', x: 'A.labels', from: 'CY18', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 25-27% since CY22', unit: 'Return on capital employed (%)', x: RL.slice(RL.indexOf('CY18')), series: [{ name: 'ROCE', values: roce.slice(RL.indexOf('CY18')), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in (standalone to CY21)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'CY21-22', 'CY23-25', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'CY21', 'CY22')), n0(sumR('cfo', 'CY23', 'CY25')), n0(sumR('cfo', 'CY21', 'CY25'))],
      ['Net profit', n0(sumR('pat', 'CY21', 'CY22')), n0(sumR('pat', 'CY23', 'CY25')), n0(sumR('pat', 'CY21', 'CY25'))],
      ['Capex', n0(sumR('capex', 'CY21', 'CY22')), n0(sumR('capex', 'CY23', 'CY25')), n0(sumR('capex', 'CY21', 'CY25'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'CY21', 'CY22')), n0(sumR('dividendsPaid', 'CY23', 'CY25')), n0(sumR('dividendsPaid', 'CY21', 'CY25'))],
      { hl: true, cells: ['**Left over**', ...[['CY21', 'CY22'], ['CY23', 'CY25'], ['CY21', 'CY25']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated from CY22). CY23 also paid ₹142.4 cr for Koovers (investing cash flow).' } },
    { callout: '**So what:** the business funds its capex and a ~47% payout and still adds cash every year. The question for minorities is not leverage but how much of the value the parent takes through fees and transfer prices.' },
  ],
};

module.exports = { financials, capital, RD, SRC, L5, roce, RL, SCR, MOD, CO, ix, n0, n1 };
Object.assign(module.exports, require('./SCHAEFFLER.partA2'));

if (require.main === module) {
  const B = require('./SCHAEFFLER.research');
  const X = module.exports;
  const report = {
    symbol: 'SCHAEFFLER', listing: 'NSE: SCHAEFFLER · BSE: 505790', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Auto Components & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance: X.balance, ownershipBase: X.ownershipBase, statements: X.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
