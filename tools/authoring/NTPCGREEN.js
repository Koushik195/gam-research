// Authoring source for the NTPC Green Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; NTPCGREEN.patch.js puts profit on
// the owners' basis and EPS on the 842.63 cr shares in issue). Part B (NTPCGREEN.research.js + part2-6, shared
// NTPCGREEN.ctx.js / ctx2.js) adds the research chapters. NTPCGREEN.val.js first writes the derived valuation inputs.
// Templates: ADANIGREEN (renewables, EV/EBITDA less net debt), NTPC / POWERGRID for structure, MARUTI for depth.
// Usage: node tools/authoring/NTPCGREEN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NTPCGREEN', 'research');
// As-of guard (TCS.js precedent): once a results update moves assumptions.asOf past the initiation, initiation.json stays as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NTPCGREEN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NTPCGREEN.json'), 'utf8'));
const MOD = MODEL.annual, F = MODEL.forecast.F, FT = F.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const at = (k, f) => MOD[k][ix(f)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const yrs = ['FY24', 'FY25', 'FY26'];
const CC = { FY25: 3420, FY26: 4937 };
const nd = f => at('borrowings', f) - at('cash', f) - at('investments', f);
const use26 = Math.round((at('interest', 'FY26') + at('dep', 'FY26')) / at('ebitda', 'FY26') * 100);
const cfo3 = sum('cfo', 'FY24', 'FY26'), cx3 = sum('capex', 'FY24', 'FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up 41% in two years to ₹2,461 cr; interest and depreciation take 81% of it, so profit is ₹523 cr on ₹19,000 cr of equity',
  blocks: [
    { p: `NGEL took over NTPC's renewable plants in FY23 (Business Transfer Agreement of 8-Jul-2022), so FY24 is the first full year. Since then revenue went from ₹${n0(at('sales', 'FY24'))} cr to ₹${n0(at('sales', 'FY26'))} cr and operating EBITDA (Screener, before other income) from ₹${n0(at('ebitda', 'FY24'))} cr to ₹${n0(at('ebitda', 'FY26'))} cr: slower than capacity, because most of FY26's additions came in its last week (2,760 MW declared commercial on 25-31 Mar-2026). Margins are 86-89%: no fuel bill, only O&M, land leases and insurance. The catch is below EBITDA: in FY26 finance cost (₹${n0(at('interest', 'FY26'))} cr, after capitalising another ₹826 cr into projects) and depreciation (₹${n0(at('dep', 'FY26'))} cr) took ${use26}% of EBITDA, leaving profit to owners of ₹${n0(at('pat', 'FY26'))} cr (EPS ₹0.62), including ₹89 cr of interest on IPO money that is now spent. ROE was ${Math.round(at('roe', 'FY26') * 10) / 10}%.` },
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹1,745 cr (FY24) to ₹2,461 cr (FY26); our ₹8,591 cr in FY29E', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E GAM estimates.' },
      { type: 'stacked', title: 'Where EBITDA goes: interest and depreciation take ~75-80%', unit: '₹ crore', x: yrs, series: [{ name: 'Finance cost', values: yrs.map(f => at('interest', f)), fmt: 'num' }, { name: 'Depreciation', values: yrs.map(f => at('dep', f)), fmt: 'num' }, { name: 'Profit before tax', values: yrs.map(f => at('pbt', f)), fmt: 'num' }], labels: 'none', source: 'Screener.in (PBT after other income and the JV share)' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit to owners: ₹343 cr (FY24) to ₹523 cr (FY26); our ₹1,109 cr in FY29E', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25-26 include ₹165 cr / ₹89 cr of interest on IPO money; FY27-29E none.' },
      { type: 'line', title: 'EBITDA margin (Screener basis): 86-89%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 70, max: 100, source: SRC.co + '. FY26 includes a ₹44 cr tariff-cut reversal (₹30 cr for earlier years).' },
    ] },
    { callout: '**Our view:** the plants are fine: 25-year fixed tariffs with central agencies and discoms, 100% of FY26 dues collected, 86-89% margins. The problem is arithmetic. A new solar plant costs ~₹4.5 cr per MW and earns ~₹0.45 cr of EBITDA a year; depreciation (~₹0.18 cr) and interest on the 80% that is borrowed (~₹0.25 cr) take almost all of it in the early years. So profit grows far more slowly than capacity while NGEL is building, and that is the whole of the next decade on the 60 GW plan.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & funding', kicker: 'Capital allocation', title: '₹36,900 cr of capex in three years against ₹6,050 cr of operating cash; the IPO money is spent, FY27 needs ~₹25,000 cr more',
  blocks: [
    { p: `Over FY24-FY26 NGEL generated ₹${n0(cfo3)} cr of operating cash and spent ₹${n0(cx3)} cr on capex (Screener cash flow), plus ₹3,201 cr in FY25 for its half of ONGPL, which bought Ayana Renewable Power (w.e.f. 27-Mar-2025). The gap was filled by NTPC's equity (₹5,083 cr in FY23, ₹1,000 cr in FY24, ₹1,780 cr before the IPO), by the IPO (₹10,000 cr fresh issue at ₹108; ₹7,500 cr went to repay NREL's loans) and by debt: borrowings rose from ₹${n0(at('borrowings', 'FY23'))} cr (Mar-23) to ₹${n0(at('borrowings', 'FY26'))} cr (Mar-26) and ₹32,353 cr at Jun-26. No dividend has been paid. Management's capex plan is ₹35,800 / 46,000 / 48,000 cr for FY27-29 at 80:20 debt to equity; we take ₹25,000 / 30,000 / 32,000 cr for a slower build. ROCE ${RR('ROCE %').slice(1).join('% / ')}% in FY24-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex is ~6x operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY24', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 8% → 4%, held down by capital still under construction', unit: 'Return on capital employed (%), Screener basis', x: RL.slice(1), series: [{ name: 'ROCE', values: RR('ROCE %').slice(1), fmt: 'pct0' }], labels: 'all', min: 0, max: 12, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went, FY24-FY26 (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', ...yrs.map(f => n0(at('cfo', f))), n0(cfo3)],
      ['Capex (fixed assets purchased)', ...yrs.map(f => n0(at('capex', f))), n0(cx3)],
      { hl: true, cells: ['**Gap before investments in JVs**', ...yrs.map(f => `**${n0(at('cfo', f) - at('capex', f))}**`), `**${n0(cfo3 - cx3)}**`] },
      ['Equity raised (NTPC; FY25 incl. the ₹10,000 cr IPO)', '1,000', '11,780', '0', '12,780'],
      ['Investment in JVs (mainly ONGPL for Ayana)', '–', '3,201', '~320', '~3,520'],
      ['Memo: borrowings at year-end', ...yrs.map(f => n0(at('borrowings', f))), ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 notes 7 and 60 (JV investments, IPO). FY23 (part year): NTPC equity ₹5,083 cr.' } },
    { callout: '**The funding question:** at our pace NGEL borrows ~₹22,000-26,000 cr a year and its debt passes ₹1 lakh cr by FY29E, with debt to equity near 5x against 1.5x today, well beyond the 80:20 that each project is financed at. Something has to give: NTPC equity (the government raised NTPC\'s limit for its renewable subsidiaries to ₹20,000 cr; terms not announced), a QIP or NTPC sell-down (NTPC still owns 89.01% and the 25% public-float rule applies), or slower growth. We assume none of them; each is a dilution or a growth risk for today\'s shareholders.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(nd('FY26') + CC.FY26)} cr at Mar-26 incl. capital creditors, 13x FY26 EBITDA but ~8x Q1FY27's run-rate`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr: ₹27,069 cr of unsecured rupee term loans at 6.24-8.25% floating (repaid over 5-15 years after a 3-7 year moratorium), ₹1,500 cr of 7.01% ten-year NCDs (Nov-2025), ₹703 cr secured and ₹2,458 cr of leases. Against them: ₹${n0(at('cash', 'FY26'))} cr of cash (₹3,517 cr a year earlier, before the IPO money was spent) and ₹${n0(at('investments', 'FY26'))} cr of equity in JVs. Contractors were owed another ₹4,937 cr for capex (₹3,420 cr at Mar-25), which we count as debt. Net debt on that basis was ₹${n0(nd('FY26') + CC.FY26)} cr: 13x FY26 EBITDA, but ~8x the Q1FY27 run-rate (₹989 cr a quarter), as the plants commissioned in March start earning. CRISIL (AAA/Stable, 2-Jun-2026) puts adjusted gearing at 1.5x and interest cover at 3.0x, and notches NGEL up for NTPC's support. Debtor days ${RR('Debtor Days').slice(1).join(' / ')} in FY24-FY26 (Screener); CRISIL's ~91 days include unbilled revenue.` },
    { pair: [
      { type: 'column', title: 'Net debt incl. capital creditors: ₹16,100 cr (FY25) to ~₹1.05 lakh cr (FY29E)', unit: 'Net debt (₹ crore)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [nd('FY25') + CC.FY25, nd('FY26') + CC.FY26, ...FT], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases, less cash and JV equity) plus capital creditors (AR FY26); GAM model for FY27-29E (no new equity assumed)' },
      { type: 'line', title: 'Debtor days: 131 (FY24) → 78 (FY26)', unit: 'Days', x: RL.slice(1), series: [{ name: 'Debtor days', values: RR('Debtor Days').slice(1), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Minorities', '0', '0', '92', '224'],
      ['Borrowings (incl. leases)', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}'],
      ['Capital creditors (AR)', 'n.d.', 'n.d.', '3,420', '4,937'],
      ['Cash and bank balances', '{{A.cash.0|num}}', '{{A.cash.1|num}}', '{{A.cash.2|num}}', '{{A.cash.3|num}}'],
      ['Investments (equity in JVs)', '{{A.investments.0|num}}', '{{A.investments.1|num}}', '{{A.investments.2|num}}', '{{A.investments.3|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}'],
      ['Capital work in progress', '{{A.cwip.0|num}}', '{{A.cwip.1|num}}', '{{A.cwip.2|num}}', '{{A.cwip.3|num}}'],
    ], source: SRC.co + '. Debt to equity 1.54x at Mar-26 and 1.68x at Jun-26 (company); DSCR 1.58x, interest cover 2.83x (AR FY26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: NTPC 89.01%, institutions under 7%, 12 lakh retail holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Free float of 11%: FIIs drifted from 2.2% to 1.7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 14.1 lakh (Mar-25) to 12.3 lakh (Jun-26)', unit: 'Number of shareholders', x: MODEL.shareholding.periods, series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of JV profit)' },
      { key: 'interest', name: 'Finance cost (expensed)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, 842.63 cr shares from FY25)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. JV share)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./NTPCGREEN.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'NTPCGREEN.research.js')) ? require('./NTPCGREEN.research') : null;
  const report = {
    symbol: 'NTPCGREEN', listing: 'NSE: NTPCGREEN · BSE: 544289', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
