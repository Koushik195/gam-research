// Authoring source for the Coforge (COFORGE) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit attributable and FY26
// EPS pro forma on 44.25 cr post-Encora shares via COFORGE.patch.js). Part B (COFORGE.research.js + part2-4b, shared
// COFORGE.ctx.js/ctx2.js) adds the research chapters. Usage: node tools/authoring/COFORGE.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'COFORGE', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('COFORGE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'COFORGE.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; Net Profit attributable to owners), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.5x in five years, mostly bought since FY24; margins finally broke out in FY26',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY26')])} cr in FY26, ${cagr(A.sales[ix('FY21')], A.sales[ix('FY26')], 5).toFixed(1)}% a year, and attributable profit from ₹${n0(A.pat[ix('FY21')])} cr to ₹${n0(A.pat[ix('FY26')])} cr (${cagr(A.pat[ix('FY21')], A.pat[ix('FY26')], 5).toFixed(1)}% a year). Two different engines did this. Until FY24 it was organic: US dollar revenue rose from US$628 m (FY21) to US$1,119 m (FY24) on travel, insurance and banking deals. From FY25 acquisitions took over: Cigniti (US$219 m, consolidated from the Sep-2024 quarter), Rythmos and TMLabs (Apr-2025), and now Encora (US$600 m, from 1-May-2026), which takes FY27E revenue to ~₹25,000 cr.` },
    { p: 'Margins went the other way first. Screener-basis EBITDA margin (after FX) slipped from 17.1% in FY22 to 14.0% in FY25 as Coforge paid for Cigniti\'s integration, ESOP grants (₹174-198 cr a year) and a one-time bonus, then jumped to 17.9% in FY26 (reported EBITDA 18.6%, EBIT 14.4%, +370 bp) as the Sabre deal ramped and Cigniti\'s costs were cut. Q1FY27 reported EBITDA was 20.3%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,663 cr to ₹16,403 cr in five years; ~₹25,000 cr with Encora', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Profit: flat in FY24-25 while Cigniti was digested, then almost doubled', unit: 'Net profit attributable (₹ crore, reported)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 14% in FY25, ~20% from FY27E', unit: 'EBITDA margin (%), Screener basis (after FX)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 24, source: SRC.co },
      { type: 'line', title: 'Employee cost fell to 56% of revenue as subcontracting rose', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY20', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in (subcontractor cost ₹1,787 cr in FY26 vs ₹1,109 cr in FY25, fsQ4FY26)' },
    ] },
    { callout: '**Our view:** FY26 proved Coforge can run at an 18-20% EBITDA margin while growing fast. But from FY25 most of the growth was bought, and each deal paid for in shares or debt dilutes the per-share gain. FY26 EPS on today\'s 44.25 cr shares is only ₹35.2 (reported ₹46.4 on ~33.5 cr), so FY27E EPS of ~₹60 is less of a leap than it looks: about +37% on FY26 EPS before one-offs (₹43.9).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ₹3,400 cr spent on acquisitions in cash and ₹11,450 cr in shares in two years; dividends held at ~₹16 a share',
  blocks: [
    { p: `Coforge generated ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr of operating cash over FY22-26 and spent ₹${n0(sum('capex', 'FY22', 'FY26'))} cr on capex, ₹${n0(sum('acquisitions', 'FY22', 'FY26'))} cr on acquisitions (SLK, Cigniti's 54%, Rythmos, TMLabs) and ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr on dividends. Equity funded the rest: a QIP in Oct-2024 for Cigniti, 1.27 cr shares to Cigniti's minorities (May-2026) and 9.38 cr shares to Encora's sellers (Apr-2026, valued at ₹11,449 cr at the ₹1,220.60 closing-date price). Encora's own debt was refinanced with a US$550 m three-year loan at 4.6% instead of a planned QIP.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex and acquisitions', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Acquisitions', ref: 'A.acquisitions', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 32% in FY22, ~24% in FY26, lower after Encora', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(A.cfo[ix(l)])), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(A.capex[ix(l)])), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions (cash)', ...Y5.map(l => n0(A.acquisitions[ix(l)])), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(A.dividendsPaid[ix(l)])), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Cash from operations ÷ net profit**', ...Y5.map(l => `**${Math.round(A.cfo[ix(l)] / A.pat[ix(l)] * 100)}%**`), `**${Math.round(sum('cfo', 'FY22', 'FY26') / sum('pat', 'FY22', 'FY26') * 100)}%**`] },
    ], source: 'Screener.in cash flow (consolidated). FY25 acquisitions include the Cigniti stake and open offer (₹1,042 cr paid, AR FY26).' } },
    { callout: '**The capital question:** the per-share math of Encora works only if the 9.38 cr shares were issued cheaply. At signing they were priced at ₹1,815.91 (8.5% above the market); by closing the stock had fallen and the accounting value was ₹1,220.60, which lowered goodwill but not the dilution: Coforge gave away ~21% of the company for ~25% of the revenue and ~28% of pro forma profit. FY27-29E free cash flow (~₹8,000-9,000 cr cumulative on our numbers) goes first to repaying the US$550 m loan, so buybacks are off the table until FY29.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From net cash to ~₹3,600 cr of net debt (ex leases) in one quarter; goodwill now ~₹16,400 cr',
  blocks: [
    { p: 'At Mar-26 Coforge had ₹1,158 cr of cash and bank balances against ₹400 cr of borrowings and ₹328 cr of leases (Screener shows ₹728 cr of "borrowings", leases included). Encora changed this: at Jun-26 borrowings were ₹5,380 cr (the US$550 m loan, repayable ~US$59 m / 209 m / 258 m / 75 m in FY27 / FY28 / FY29 / Q1FY30 incl. interest), cash ₹1,791 cr, leases ₹397 cr and earn-outs still owed on earlier deals ₹252 cr. Net worth rose to ₹21,877 cr with the share issue; goodwill rose to ~₹16,370 cr (₹12,089 cr from Encora) and acquired intangibles to ~₹5,690 cr.' },
    { pair: [
      { type: 'line', title: 'Debtor days: 73 to 88 in FY26 (102 incl. unbilled and contract assets at Jun-26)', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in; fsQ1FY27 (billed 63 + unbilled 24 + contract assets 15 days)' },
      { type: 'column', title: 'Net worth: ₹2,467 cr (FY21) to ₹9,537 cr (FY26); ₹21,877 cr at Jun-26', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26 (company)'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`), '21,877'],
      ['Borrowings incl. leases', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`), '5,777'],
      ['Cash and investments', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`), '1,791'],
      ['Net fixed assets (incl. goodwill and intangibles)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`), '~23,000'],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`), 'n.a.'],
    ], source: SRC.co + '; Jun-26 from the Q1FY27 fact sheet (borrowings ₹5,380 cr + leases ₹397 cr; fixed assets approximate: goodwill ~₹16,370 cr + intangibles ~₹5,690 cr + PPE/ROU).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; mutual funds and foreign investors own most of it, and Encora\'s sellers now hold ~21%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 24.3%, DIIs 42.6% at Jun-26 (diluted by the Encora issue)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: '"Public" jumped to 33% in Jun-26: the Encora sellers\' block sits here', unit: 'Public and others (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (FY26 EPS pro forma on 44.25 cr post-Encora shares)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after FX)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (after exceptional items in actuals)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after FX)' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' }, { key: 'dep', name: 'Depreciation and amortisation' }, { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./COFORGE.research');
  const report = {
    symbol: 'COFORGE', listing: 'NSE: COFORGE · BSE: 532541', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
