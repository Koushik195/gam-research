// Authoring source for the Siemens Energy India initiating-coverage report (as of 30-Sep-2026, Q3FY26 basis; September years).
// Part A (this file): chapters built on reported financials (Screener, standalone: the company has no subsidiaries; history
// patched in ENRIN.patch.js so the engine starts at FY25, the first twelve-month year of the company). Pre-demerger history of
// the business = Siemens Ltd's Energy segment (segments.json energyHistory), always labelled as such.
// Part B (ENRIN.research.js + part2-6, shared ENRIN.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ENRIN.js  (runs ENRIN.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ENRIN', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ENRIN.json');
// As-of guard (added at the Q4FY26 update, TCS.js pattern): once the model moves past the 30-Sep-2026 initiation, the
// initiation text is frozen; tools/publish.js still calls this script, so it must exit without touching initiation.json.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ENRIN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ENRIN.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ENRIN, then this script again.'); process.exit(0); }
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, Q = MOD.quarterly, b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research', sl: 'Siemens Ltd annual reports (Energy segment, September years, FY19 restated in AR20); ENRIN AR FY25' };
const EH = SG.energyHistory, F25 = CO.fy25, H1 = CO.h1fy26;
const ehX = [...EH.map(e => (e.fy === 'FY25' ? 'FY25' : `${e.fy} (SL)`)), ...F.years];
const ehRev = [...EH.map(e => e.rev), ...F.sales], ehMargin = EH.map(e => Math.round(e.result / e.rev * 1000) / 10);
const q9 = Q.sales.slice(-3).reduce((s, x) => s + x, 0), q9p = Q.sales.slice(0, 3).reduce((s, x) => s + x, 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'One year as a company, seven as a Siemens segment: revenue nearly doubled since FY20 and the operating margin went from 10% to 18%',
  blocks: [
    { p: `The company has only one full audited year of its own: FY25 (Oct-2024 to Sep-2025), revenue ₹${n0(A.sales[b])} cr, EBITDA ₹${n0(A.ebitda[b])} cr (${n1(A.ebitdaMargin[b])}%, Screener basis), profit ₹${n0(A.pat[b])} cr, EPS ₹${A.eps[b].toFixed(2)}. Before the demerger the same business was Siemens Ltd's Energy segment, whose revenue went from ₹${n0(EH[1].rev)} cr in FY20 (a COVID year) to ₹${n0(EH[5].rev)} cr in FY24, and whose segment result (operating profit after depreciation) went from ${n1(ehMargin[1])}% to ${n1(ehMargin[5])}% of revenue; as a company it earned ${n1(ehMargin[6])}% in FY25 (profit from operations). The segment figures are a different legal entity with changing definitions, so we use them for direction only. In the first nine months of FY26 revenue rose ${Math.round((q9 / q9p - 1) * 100)}% to ₹${n0(q9)} cr and the EBITDA margin was ${n1(Q.ebitda.slice(-3).reduce((s, x) => s + x, 0) / q9 * 100)}%.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,053 cr (FY20) to ₹7,827 cr (FY25); FY26-28E = GAM', unit: 'Revenue (₹ crore); FY19-24 = Siemens Ltd Energy segment (SL)', x: ehX, series: [{ name: 'Revenue', values: ehRev, fmt: 'num' }], labels: 'all', source: `${SRC.sl}; GAM estimates` },
      { type: 'line', title: 'Operating margin: from ~10% (FY20) to 18% (FY25)', unit: 'Segment result / revenue (%); FY25 = company profit from operations', x: EH.map(e => (e.fy === 'FY25' ? 'FY25' : `${e.fy} (SL)`)), series: [{ name: 'Operating margin', values: ehMargin, fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.sl },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹1,100 cr in FY25; GAM sees ₹2,400 cr+ by FY28E', unit: 'Net profit (₹ crore); FY26-28E = GAM', x: 'fin.labels', from: 'FY25', to: 'FY28E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Quarterly EBITDA margin: 18-24%, higher since Q1FY26', unit: 'EBITDA margin (%, Screener basis)', x: Q.labels, series: [{ name: 'EBITDA margin', values: Q.ebitda.map((e, i) => Math.round(e / Q.sales[i] * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Screener.in (standalone quarters)' },
    ] },
    { callout: `**Our view:** the history says this business earned a 10-14% operating margin through FY20-FY23 and moved up only as transformer and switchgear capacity tightened and exports grew. Management's own "underlying" 9M FY26 margin (profit from operations, excluding ~₹110 cr of FX/commodity gains and one-offs) is 19.6%, not the reported 21.2%. We forecast EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY26-28E: high by the business's own history, with no further expansion assumed beyond operating leverage.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capital needed so far; ~₹2,800 cr of expansion committed for FY26-32; ROE ~30%',
  blocks: [
    { p: `Net fixed assets were ₹${n0(A.fixedAssets[b])} cr at Sep-2025 against ₹${n0(A.sales[b])} cr of revenue, and FY25 capex was only ₹${n0(A.capex[b])} cr (₹${n0(H1.capex)} cr in H1FY26). That is changing: the company is doubling its Kalwa transformer plant to 30,000 MVA and expanding switchgear at Chhatrapati Sambhajinagar (₹740 cr together, ready ~mid-2027) and in Feb-2026 approved a ₹2,060 cr greenfield 30,000 MVA transformer factory for 2030-32 (site not chosen by Sep-2026); in all ">US$300 m" of committed manufacturing capex. ROE was ${Math.round(A.roe[b])}% in FY25 on year-end equity (the AR reports 29% on its own equity base); on our numbers it is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY26-28E as cash builds.` },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY25', 'H1FY26', 'Note'], rows: [
      ['Cash from operations (reported)', n0(F25.cfo), n0(H1.cfo), 'FY25 includes ₹2,548 cr of cash transferred from Siemens Ltd with the business'],
      ['  of which cash from Siemens Ltd (demerger)', n0(F25.cashFromSiemens), '–', 'One-off: not operating cash'],
      ['  underlying operating cash flow', n0(F25.cfoUnderlying), n0(H1.cfo), 'H1FY26: receivables +₹614 cr, inventories +₹226 cr'],
      ['Capex', n0(-F25.capex), n0(-H1.capex), 'Expansions ramp from H2 FY26'],
      ['Dividends paid', '0', n0(-H1.dividendPaid), '₹4/share for FY25, paid Feb-2026'],
      { hl: true, cells: ['**Cash and bank deposits at period end**', `**${n0(F25.cash + F25.bankDeposits)}**`, `**${n0(H1.cashMar26 + H1.depositsMar26)}**`, 'No borrowings; leases ₹148 cr / ₹216 cr'] },
    ], source: 'AR FY25 (cash flow, notes); Q2FY26 results (H1 cash flow and balance sheet, 14-May-2026)' } },
    { callout: `**The capital question:** the FY25 payout was only 13% (₹4 a share) and ~₹3,300 cr of cash sits in bank deposits earning ~6%. Committed capex (~₹2,800 cr over FY26-32) can be paid from cash and operating flow. A clearer dividend policy would help minority holders; we assume 13% until the company says otherwise.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt and ~₹3,300 cr of cash; working capital rose in H1FY26 as revenue grew',
  blocks: [
    { p: `At Sep-2025 the company had ₹${n0(F25.cash)} cr of cash and ₹${n0(F25.bankDeposits)} cr of bank deposits (₹${n0(A.cash[b])} cr in Screener's cash line), no borrowings and ₹${n0(F25.leases)} cr of lease liabilities. Most of the cash came with the business: Siemens Ltd transferred ₹2,548 cr under the scheme. Customers fund part of the work: contract liabilities (advances and billing ahead of work) were ₹${n0(F25.contractLiabilities)} cr against contract assets of ₹${n0(F25.contractAssets)} cr. By Mar-2026 receivables had risen to ₹${n0(H1.receivablesMar26)} cr (from ₹${n0(F25.receivables)} cr) and inventories to ₹${n0(H1.inventoriesMar26)} cr (from ₹${n0(F25.inventories)} cr), so H1FY26 operating cash flow was only ₹${n0(H1.cfo)} cr and cash fell to ₹${n0(H1.cashMar26 + H1.depositsMar26)} cr after the dividend.` },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Sep-25', 'Mar-26', 'Sep-26E', 'Sep-27E', 'Sep-28E'], rows: [
      ['Net worth', n0(A.netWorth[b]), n0(H1.equityMar26), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}', '{{F.netWorth.2|num}}'],
      ['Cash and bank deposits', n0(F25.cash + F25.bankDeposits), n0(H1.cashMar26 + H1.depositsMar26), '', '', ''],
      ['Lease liabilities (no borrowings)', n0(F25.leases), n0(H1.leasesMar26), '', '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net treasury)**', `**${n0(F25.cash + F25.bankDeposits - F25.leases)}**`, `**${n0(H1.cashMar26 + H1.depositsMar26 - H1.leasesMar26)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**', '**{{F.treasury.2|num}}**'] },
      ['Trade receivables', n0(F25.receivables), n0(H1.receivablesMar26), '', '', ''],
      ['Inventories', n0(F25.inventories), n0(H1.inventoriesMar26), '', '', ''],
    ], source: 'AR FY25 balance sheet; Q2FY26 results (31-Mar-2026); GAM estimates (Sep-26E is our estimate: the FY26 balance sheet was not published by 30-Sep-2026)' } },
    { callout: `**Two balance-sheet points:** (1) our model holds operating working capital at FY25's ${F.owcPct.toFixed(1)}% of revenue; FY25's year-end position was unusually favourable (receivables fell and payables rose around the demerger), and H1FY26 showed working capital rebuilding, so our Sep-26E net cash ({{F.treasury.0|num}} cr) could be several hundred crore too high; every ₹500 cr is ~₹14 a share. (2) Warranty provisions were ₹${n0(F25.warrantyProvision)} cr at Sep-2025 (7.5% of revenue), a reminder that turbines, transformers and turnkey HVDC/FACTS carry long performance obligations.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: 75% promoter (Siemens AG 69%, Siemens Energy 6%); foreign funds up, domestic funds down since listing',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs up from 4.8% to 7.7%; DIIs down from 9.1% to 6.4%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 75% since listing', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./ENRIN.partA2'));

if (require.main === module) {
  const B = require('./ENRIN.research');
  const report = {
    symbol: 'ENRIN', listing: 'NSE: ENRIN · BSE: 544390', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
