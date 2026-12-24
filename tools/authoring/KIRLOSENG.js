// Authoring source for the Kirloskar Oil Engines initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, STANDALONE: the B2B engines business; B2C pumps in KOEL
// Fluid Dynamics and the NBFC in Arka are valued as separate SOTP parts; no minorities, no patch). Part B
// (KIRLOSENG.research.js + part2-6, shared KIRLOSENG.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/KIRLOSENG.js  (runs KIRLOSENG.sotp.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KIRLOSENG', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'KIRLOSENG.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KIRLOSENG: model is past the initiation as-of; initiation.json and the SOTP multiples left unchanged (frozen text; the update script sets the multiples).'); process.exit(0); }
if (require.main === module && require('./KIRLOSENG.sotp').syncSotp().changed) { console.log('Multiples changed: run node src/model.js KIRLOSENG, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const SUB = CO.structure.investmentsAtCostMar26, S26 = CO.fy26.standalone;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Standalone revenue doubled in five years and the margin rose from 8% to 13%; profit grew faster, from a low base',
  blocks: [
    { p: `**Read the history with care.** Standalone KOEL included the B2C pumps business until it moved to KOEL Fluid Dynamics on 11-Oct-2025; FY25 and FY26 (as now reported) show only the B2B engines business, while FY24 and earlier include B2C. That is why revenue appears to fall 7% in FY25 (₹${n0(A.sales[ix('FY24')])} cr to ₹${n0(A.sales[ix('FY25')])} cr). On a like-for-like basis B2B revenue grew 25% in FY26 to ₹${n0(A.sales[b])} cr (net sales ₹${n0(S26.netSales)} cr) and 26% in the consolidated B2B segment (₹${n0(CO.fy26.segments.b2bRev)} cr).` },
    { p: `Revenue was ₹2,500-3,200 cr for a decade to FY21 and has since roughly doubled. The EBITDA margin (Screener basis, excluding other income) was 8-11% until FY22, then rose to ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24, ${n1(A.ebitdaMargin[ix('FY25')])}% in FY25 and ${n1(A.ebitdaMargin[b])}% in FY26, helped by CPCB IV+ pricing, a richer high-horsepower mix and aftermarket growth; Q1FY27 fell back to 11.2%. Net profit rose from ₹${n0(A.pat[ix('FY21')])} cr (FY21) to ₹${n0(A.pat[b])} cr (FY26; EPS ₹${n1(A.eps[ix('FY21')])} to ₹${n1(A.eps[b])}), including ₹19.5 cr from the discontinued B2C business in FY26. These are good numbers, but they are not Cummins India's: the EBITDA margin is about 8 points lower (13.0% against Cummins India's 21.4% in FY26).` },
    { pair: [
      { type: 'column', title: 'Standalone revenue: flat to FY21, then up; FY25 restated ex-B2C', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 8% in FY22, 13% in FY25-26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: 2.7x since FY21', unit: 'Net profit (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Material cost at ~65% of revenue: little gross-margin gain', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', min: 55, max: 75, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the margin gain since FY22 came mostly from operating leverage on overheads, not from gross margin (material cost has stayed near 65% of revenue). That makes it more fragile: Q1FY27 showed that a 40% jump in employee cost and a commodity spike can take 2 points off the margin in one quarter.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'From capital-light to a ₹2,100 cr build-out, with ₹1,053 cr already tied up in an NBFC earning 2-5%',
  blocks: [
    { p: `For most of its history KOEL spent ₹60-130 cr a year on capex and paid out 30-50% of profit. That is changing. Capex rose to ₹${n0(A.capex[ix('FY24')])} cr in FY24 and ₹${n0(A.capex[b])} cr in FY26, and management has committed ₹700 cr for 50,000 more engines at Kagal (online by April 2027) plus ₹1,400 cr over FY27-28 for 20,000 high-horsepower engines and a new building (Q4FY26 call). Together that is ~₹2,100 cr against a gross block of ₹${n0(A.grossBlock[b])} cr at Mar-2026: the asset base roughly doubles. Management talks of an asset turn of ~4x on the new HHP capacity (₹5,000-6,000 cr of revenue potential) but has no orders yet to fill it beyond HyperNext.` },
    { p: `**The other use of capital is Arka.** KOEL has invested ₹${n0(SUB.afhpl)} cr in Arka Financial Holdings (AR FY26 note 3): about a third of standalone net worth. Arka earned ₹${n0(CO.arka.fy26.pat)} cr in FY26 (possibly including a one-off gain) and ₹${n1(CO.arka.q1fy27.pat)} cr in Q1FY27, a return of 2-5% on that capital. Management says hiving Arka off is 'the long-term plan', to be done 'in a stepwise manner' (Q1FY27 call). The dividend is modest: ₹${CO.fy26.standalone.dps.toFixed(2)} a share for FY26 (${Math.round(CO.fy26.standalone.dps / A.eps[b] * 100)}% of EPS).` },
    { pair: [
      { type: 'column', title: 'Capex stepping up; much more to come', unit: '₹ crore; FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 10-12% to FY22, 16-19% since FY24', unit: 'Return on capital employed (%)', x: RL, from: 'FY19', series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in (standalone; capital includes the Arka and KFD investments)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (standalone). Much of what was left over went into Arka (investing cash flow), not into treasury.' } },
    { callout: '**So what:** the next three years are the first real test of KOEL\'s capital allocation. If the new capacity fills, returns rise; if HyperNext stays a one-off, KOEL will carry twice the asset base on modestly higher revenue. Arka remains a low-return use of a third of the equity until it is separated.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Standalone net cash ~₹${n0(S26.netCash)} cr; most of the 'investments' line is subsidiaries`,
  blocks: [
    { p: `At Mar-2026 standalone KOEL had ₹${n0(A.borrowings[b])} cr of borrowings and net cash (including treasury investments) of ₹${n0(S26.netCash)} cr, ₹${n0(CO.q1fy27.standalone.netCash)} cr at Jun-2026 (Q4FY26 and Q1FY27 calls). Screener's investments line (₹${n0(A.investments[b])} cr) is mostly subsidiaries at cost: ₹${n0(SUB.afhpl)} cr in Arka Financial Holdings, ₹${n0(SUB.kfdEquity + SUB.kfdPref)} cr in KOEL Fluid Dynamics and ₹${n0(SUB.kac)} cr in Kirloskar Americas (AR FY26 note 3). Our engine's 'net cash' therefore includes the subsidiaries at cost; in the SOTP we value KFD and Arka separately and do not add them twice. Receivable days rose from ${SCR.rows['Debtor Days'][RL.indexOf('FY23')]} (FY23) to ${SCR.rows['Debtor Days'].at(-1)} (FY26) as large and institutional orders grew.` },
    { pair: [
      { type: 'column', title: 'Working capital grew with revenue', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules, standalone)' },
      { type: 'line', title: 'Cash conversion cycle: from ~0 to 30+ days', unit: 'Days (of revenue)', x: RL, from: 'FY19', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['Investments (mostly subsidiaries at cost)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments less borrowings (forecasts: engine net treasury)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
    ], source: 'Screener.in (standalone); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: `The capex plan absorbs most of the free cash flow: on our numbers the engine's net treasury (subsidiaries included at cost) moves from ₹${n0(A.cashAndInvestments[b] - A.borrowings[b])} cr to ₹{{F.treasury.1|num}} cr by Mar-2028, so the liquid cash is roughly used up by the build-out. KOEL would need to borrow if Arka needed more equity before it is separated.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Kirloskar family 41%, domestic institutions 26%, foreign funds 11%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions hold more than twice the foreign share', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at ~41%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./KIRLOSENG.partA2'));

if (require.main === module) {
  const B = require('./KIRLOSENG.research');
  const report = {
    symbol: 'KIRLOSENG', listing: 'NSE: KIRLOSENG · BSE: 533293', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
