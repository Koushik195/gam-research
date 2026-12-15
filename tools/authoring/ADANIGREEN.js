// Authoring source for the Adani Green Energy initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ADANIGREEN.patch.js puts profit on
// the owners' basis). Part B (ADANIGREEN.research.js + part2-6, shared ADANIGREEN.ctx.js) adds the research chapters.
// ADANIGREEN.val.js first writes the derived valuation inputs into assumptions.json.
// Templates: ADANIPOWER / NTPC (EV/EBITDA as a one-part SOTP less net debt) for structure, MARUTI for depth.
// Usage: node tools/authoring/ADANIGREEN.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIGREEN', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ADANIGREEN.json'), 'utf8'));
const MOD = MODEL.annual, FT = MODEL.forecast.F.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && p >= 'Mar 2019');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], at = (k, f) => MOD[k][ix(f)];
const nd26 = at('borrowings', 'FY26') - at('cash', 'FY26') - at('investments', 'FY26');
const use26 = Math.round((at('interest', 'FY26') + at('dep', 'FY26')) / at('ebitda', 'FY26') * 100);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up almost five times since FY21; interest and depreciation take most of it, so profit stays thin',
  blocks: [
    { p: `Operating capacity went from 3,470 MW (FY21) to 19,294 MW (FY26), revenue from ₹${n0(at('sales', 'FY21'))} cr to ₹${n0(at('sales', 'FY26'))} cr and operating EBITDA (Screener, before other income) from ₹${n0(at('ebitda', 'FY21'))} cr to ₹${n0(at('ebitda', 'FY26'))} cr: growth every single year. Margins are utility-like but higher: solar and wind plants have no fuel bill, so 90%+ of power revenue becomes EBITDA; Screener's margin (${Math.round(at('ebitdaMargin', 'FY26'))}% in FY26) is lower because it includes low-margin equipment sales to group projects. The catch is below EBITDA: in FY26 finance cost (₹${n0(at('interest', 'FY26'))} cr) and depreciation (₹${n0(at('dep', 'FY26'))} cr) took ${use26}% of EBITDA, leaving profit to owners of ₹${n0(at('pat', 'FY26'))} cr (EPS ₹${at('eps', 'FY26')}) after ₹335 cr to minority holders (mainly TotalEnergies).` },
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹2,241 cr (FY21) to ₹10,785 cr (FY26); our ₹24,100 cr in FY29E', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E GAM estimates.' },
      { type: 'stacked', title: 'Where EBITDA goes: interest and depreciation take 80-90%', unit: '₹ crore', x: yrs, series: [{ name: 'Finance cost', values: yrs.map(f => at('interest', f)), fmt: 'num' }, { name: 'Depreciation', values: yrs.map(f => at('dep', f)), fmt: 'num' }, { name: 'Profit before tax', values: yrs.map(f => at('pbt', f)), fmt: 'num' }], labels: 'none', source: 'Screener.in (PBT after other income and exceptional items)' },
    ] },
    { pair: [
      { type: 'column', title: 'Profit to owners: ₹489 cr (FY22) to ₹1,652 cr (FY26)', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E carry no exceptional, FX or derivative items.' },
      { type: 'line', title: 'EBITDA margin (Screener basis)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: SRC.co + '. FY23 was diluted by equipment sales; company power-supply margin 92-94%.' },
    ] },
    { callout: '**Our view:** the operating engine is excellent: every new gigawatt arrives with a 25-year contract or a group buyer, and the plants run at 95-99.5% availability. What shareholders keep is another matter. Each new plant is ~70-75% debt-funded and is depreciated from day one, so profit grows much more slowly than EBITDA while capacity is being added. Equity value here is a bet on the plants\' cash flows long after construction, not on today\'s EPS.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & funding', kicker: 'Capital allocation', title: '₹1.4 lakh cr of capex in six years, funded by debt, the promoters and TotalEnergies; FY27 alone ~₹42,000 cr',
  blocks: [
    { p: `Over FY24-FY26 AGEL generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex (Screener cash flow); over FY21-FY23 ₹${n0(cash.cfo1)} cr against ₹${n0(cash.cx1)} cr, plus ₹5,621 cr in FY22 for the SB Energy portfolio. The gap was filled by borrowing (₹24,209 cr in Mar-21 to ₹${n0(at('borrowings', 'FY26'))} cr in Mar-26), by a ₹3,898 cr preferential issue in FY23, by the promoters' ₹9,350 cr warrants (25% paid in FY24, the rest in FY26) and by TotalEnergies' capital in three 50:50 platforms (minorities ₹9,914 cr at Mar-26). No dividend has ever been paid. FY27 capex is guided at ~₹42,000 cr, one-third more than FY26. Returns on capital are low while so much is under construction: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex is 2.5-3x operating cash', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 7-10%, held down by capital still under construction', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Gap before acquisitions and interest**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Equity raised (preferential issue FY23; warrants FY24 and FY26)', '3,898', '9,350', '13,248'],
      ['Memo: borrowings at the end', `${n0(at('borrowings', 'FY23'))} (Mar-23)`, `${n0(at('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 (warrants). Acquisition of SB Energy FY22 ₹5,621 cr.' } },
    { callout: '**The capital question:** a gigawatt of solar costs ~₹4,000-5,000 cr and earns ~₹600-700 cr of EBITDA a year for 25 years: a pre-tax return on capital of ~13-14%, before interest at ~8-9% on the 70-75% that is borrowed. It is a sound utility return, but not a high one, and almost every rupee of it is being reinvested. The faster AGEL grows, the more debt it carries and the longer the equity waits for cash.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(nd26)} cr at Mar-26 (Screener basis), 9x FY26 EBITDA; we see ~₹2 lakh cr by FY29E`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(at('borrowings', 'FY26'))} cr (including ₹3,067 cr of leases and unsecured loans from group companies at 10%) against ₹${n0(at('cash', 'FY26'))} cr of cash and ₹${n0(at('investments', 'FY26'))} cr of investments: net debt ₹${n0(nd26)} cr on Screener's basis, ₹91,252 cr on the company's (which also nets ₹8,912 cr of cash and bank balances held as deposits and margin money). The company measures leverage against run-rate EBITDA (5.6x at Mar-26, 5.1x a year earlier, 4.0x in FY24); against reported FY26 EBITDA it is ~9x. About US$3.4 bn is in investment-grade restricted-group bonds; all foreign-currency principal is hedged. Two further claims rank ahead of shareholders: promoter-held perpetual securities (₹675 cr at Mar-26, ₹1,424 cr before) and minorities (₹9,914 cr). Receivables are short: debtor days ${RR('Debtor Days').slice(-5).join(' / ')} in FY22-FY26 (Screener); at Jun-2026 only ₹107 cr was overdue.` },
    { pair: [
      { type: 'column', title: 'Net debt: rising with every gigawatt', unit: 'Net debt (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => at('borrowings', f) - at('cash', f) - at('investments', f)), ...FT], fmt: 'num' }], labels: 'all', source: 'Screener.in basis (borrowings less cash and investments); GAM model for FY27-29E' },
      { type: 'line', title: 'Debtor days: 129 (FY22) → 60 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners, incl. perpetual securities)', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Perpetual securities inside net worth', '1,424', '1,424', '1,424', '675'],
      ['Minorities (TotalEnergies JVs)', '46', '7,614', '10,436', '9,914'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}'],
      ['Investments', '{{A.investments.7|num}}', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}'],
    ], source: SRC.co + '. Perpetual securities (AR notes 16) are equity in the accounts; we treat them as debt-like in EV. Minorities from Screener\'s schedule.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 62.43%, TotalEnergies ~17%, foreign funds 11.8%: a free float of ~20% at most',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds halved their weight since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (incl. TotalEnergies)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 8 lakh shareholders, down from ~10 lakh in 2025', unit: 'Number of shareholders', x: MODEL.shareholding.periods, series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. associates and exceptional items)' },
      { key: 'interest', name: 'Finance cost (incl. FX and derivatives)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (excl. associates)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ADANIGREEN.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'ADANIGREEN.research.js')) ? require('./ADANIGREEN.research') : null;
  const report = {
    symbol: 'ADANIGREEN', listing: 'NSE: ADANIGREEN · BSE: 541450', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
