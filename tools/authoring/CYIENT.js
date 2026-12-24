// Authoring source for the Cyient initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in, consolidated). CYIENT.patch.js puts Net Profit on
// the attributable basis (after Cyient DLM minorities), restates FY26 EPS to the 10.47 cr post-buyback shares and sets the
// cover market value. Part B (CYIENT.research.js + part2-4b, shared CYIENT.ctx.js / CYIENT.mult.js / CYIENT.build.js) adds
// the research chapters. CYIENT.val.js first syncs the builds and the SOTP multiples into assumptions.json.
// Usage: node tools/authoring/CYIENT.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CYIENT', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CYIENT.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CYIENT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CYIENT.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to shareholders), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const F26 = C.fy26, CAP = C.capital;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Twelve years: revenue up 2.7x, mostly through acquisitions and DLM; margins peaked at 18% in FY24 and fell to 12% in FY26',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and attributable profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (₹${n0(F26.patNormalised)} cr before one-offs). Growth came in two bursts: FY22-24 (revenue +58% in two years with the Citec, Celfinet and Grit deals and the DLM ramp) and now FY27 (Kinetic, TAO). In between, the organic services business has barely grown: DET revenue was US$${C.det.fy25.usdM} mn in FY25 and US$${C.det.fy26.usdM} mn in FY26.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,736 cr (FY15) to ₹7,268 cr (FY26); acquisitions lift FY27E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹683 cr peak (FY24), ₹428 cr in FY26 after one-offs', unit: 'Net profit attributable (₹ crore, reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 12-15% for a decade, 17-18% in FY22-24, 12.4% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: ~50% of revenue in FY22-25, 56% in FY26 as DLM shrank', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 65, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the group margin is a mix effect as much as a DET story: DLM (~10% EBITDA) and the loss-making chip unit pull the group below DET\'s ~16%. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: DET recovering slowly and chip losses shrinking, not a return to FY24\'s 18%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~45-55% of profit paid out for years; in 2026 a ₹720 cr buyback and ~₹1,900 cr of acquisitions at once',
  blocks: [
    { p: `Cyient needs little capital for its own operations: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr, and it paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr of dividends (DPS ₹${CAP.dividends.FY22} / ${CAP.dividends.FY23} / ${CAP.dividends.FY24} / ${CAP.dividends.FY25} / ${CAP.dividends.FY26} for FY22-26; payout ~45-55%). The rest went into acquisitions (FY23: Citec, Celfinet and Grit). In Aug-2024 it raised ₹${n0(CAP.dlmSelldown.proceedsCr)} cr by selling 14.5% of Cyient DLM. In 2026 it did everything at once: a ₹${CAP.buyback.valueCr} cr buyback at ₹${n0(CAP.buyback.price)} (6.4 mn shares, 5.76%; promoters did not tender, no final dividend for FY26), Kinetic (US$85 mn) and TAO (US$130 mn upfront plus up to US$88 mn of earn-outs), the acquisitions funded mostly with debt. Investor Day policy: up to 50% of profit returned, with optional buybacks.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 20-24% in FY17-19 and FY22-24; 12% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      ['Cash and investments at year-end', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26. FY27: buyback ₹720 cr (Jul-2026), Kinetic ~₹670 cr net of FY26 notes, TAO ~₹1,235 cr upfront (Sep-2026).' } },
    { callout: '**The capital question:** a buyback at ₹1,125 and two debt-funded acquisitions in the same six months is an aggressive bet that the stock was cheap and the new businesses will grow. The stock has recovered from ₹785 in March to ₹1,101 on 30-Sep, still just below the buyback price; the acquisitions will be judged by FY28.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(v('cashAndInvestments', 'FY26'))} cr of cash and investments at Mar-26; net debt after the 2026 deals`,
  blocks: [
    { p: `At Mar-2026 Cyient held ₹${n0(F26.cash)} cr of cash and ₹${n0(F26.currentInvestments + F26.nonCurrentInvestments)} cr of investments against ₹${n0(F26.borrowings)} cr of borrowings and ₹${n0(F26.leases)} cr of lease liabilities; DET alone had net cash of ₹1,484 cr. By Jun-2026 long-term borrowings had risen to ₹${C.q1fy27.ltBorrowings} cr (the Kinetic loan) and goodwill to ₹${n0(C.q1fy27.goodwill)} cr; the July buyback (₹720 cr) and TAO (Sep-2026, mostly USD debt) followed. We estimate net debt of ~₹${n0(-M.forecast.F.treasury[0])} cr at Mar-27E after all borrowings and leases (gross debt ~₹2,070 cr). Receivables are ${RR('Debtor Days').at(-1)} days of sales (Screener), DSO 88 days (company).` },
    { pair: [
      { type: 'line', title: 'Debtor days: 59-71 for a decade', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments', unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (shareholders\' equity)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (incl. lease liabilities)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Goodwill (AR)', 'n.c.', '1,669', '1,804', n0(F26.goodwill)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26 note 4. Minority interest (₹481 cr at Mar-26) is in Screener\'s other liabilities. n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder family ~23% (24.7% after the buyback); mutual funds a third; foreign investors ~15%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions: domestic ~39%, foreign ~15% (Jun-2026)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (Bodanapu family): ~23% every quarter (22.2-23.5% at each March since 2017)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./CYIENT.partA2').statements;

if (require.main === module) {
  require('./CYIENT.val').syncMultiples();
  const B = require('./CYIENT.research');
  const report = { symbol: 'CYIENT', listing: 'NSE: CYIENT · BSE: 532175', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
