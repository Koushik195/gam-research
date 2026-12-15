// Authoring source for the DCM Shriram initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file):
// chapters built on reported financials (Screener consolidated; FY26 net profit to owners via DCMSHRIRAM.patch.js) and the
// writer. Part B (DCMSHRIRAM.research.js + part2-6, shared DCMSHRIRAM.ctx.js / ctx2.js) adds the research chapters, cover,
// rating and statement notes. Usage: node tools/authoring/DCMSHRIRAM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DCMSHRIRAM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), SG = rd('segments.json'), D = rd('deep.json');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'DCMSHRIRAM.json'), 'utf8'));
const A = M.annual, F = M.forecast.F;
const n = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const SRC = { co: 'DCM Shriram results presentations and annual reports; Screener.in; GAM Research', est: 'Company, Screener.in, GAM Research estimates' };
const L = A.labels, ix = fy => L.indexOf(fy), PH = SG.pbitHistory.rows;
const sum = (a, b) => a.slice(ix(b)).reduce((t, v) => t + (v || 0), 0);
const capex4 = sum(A.capex, 'FY23'), cfo4 = sum(A.cfo, 'FY23');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of round trips: EBITDA ₹1,796 cr in FY22, ₹991 cr in FY24, ₹1,497 cr in FY26; EPS from ₹68 to ₹29 and back to ₹41 before one-offs. We forecast a recovery to ~₹2,000 cr by FY29E',
  blocks: [
    { p: `Revenue rose from ₹${n(A.sales[ix('FY21')])} cr in FY21 to ₹${n(A.sales[ix('FY26')])} cr in FY26 (net of excise on country liquor), about 10% a year. Profit did not follow a line. Operating profit (EBITDA, before other income) was ₹1,152 cr in FY21, ₹1,796 cr at the FY22 caustic-soda peak, ₹1,606 cr, then ₹991 cr in FY24 when caustic prices halved and Chinese PVC flooded in, ₹1,330 cr and ₹1,497 cr in FY26. The chemicals segment explains almost all of it: its PBIT went ₹518 cr, ₹1,267 cr, ₹983 cr, ₹78 cr, ₹403 cr, ₹560 cr (FY21-FY26). EPS followed: ₹43.2, 68.5, 58.4, 28.7, 38.8 and ₹54.7 reported in FY26, of which ₹15.3 was a one-time deferred-tax credit (EPS before one-offs ₹40.6). Depreciation went from ₹${n(A.dep[ix('FY21')])} cr to ₹${n(A.dep[ix('FY26')])} cr and interest from ₹${n(A.interest[ix('FY23')])} cr to ₹${n(A.interest[ix('FY26')])} cr as ₹${n(capex4)} cr of capex since FY23 came on stream, so the same EBITDA now earns less.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹8,308 cr (FY21) to ₹13,538 cr (FY26); ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue net of excise on country liquor (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'column', title: 'EBITDA: a peak (FY22), a trough (FY24), a partial recovery; we model {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr', unit: 'EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'stacked', title: 'Chemicals & Vinyl PBIT drives the group: ₹1,267 cr (FY22) to ₹78 cr (FY24)', unit: 'Segment PBIT (₹ crore); old segment structure to FY24', x: PH.map(r => r.fy), series: [{ name: 'Chemicals & Vinyl', values: PH.map(r => r.cvPbit), fmt: 'num' }, { name: 'Sugar & ethanol', values: PH.map(r => r.sugarPbit), fmt: 'num' }, { name: 'Agri (SFS, fertiliser, Bioseed)', values: PH.map(r => r.sfsPbit + r.fertPbit + r.bioPbit), fmt: 'num' }, { name: 'Fenesta', values: PH.map(r => r.fenPbit), fmt: 'num', color: '#7a5c99' }], labels: 'none', source: 'Q4FY22, Q4FY23, Q4FY24 and Q4FY26 presentations' },
      { type: 'column', title: 'EPS: ₹68.5 (FY22) to ₹28.7 (FY24); FY26 ₹54.7 reported, ₹40.6 before the tax credit', unit: 'EPS (₹); FY27-29E = GAM, no one-offs', x: [...C.eps.rows.map(r => r.fy), ...F.years], series: [{ name: 'Reported', values: [...C.eps.rows.map(r => r.reported), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }, { name: 'Before one-offs', values: [...C.eps.rows.map(r => r.before), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; Q4FY26 presentation; GAM' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26 and our FY27-29E: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['EBITDA (before other income)', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA margin', '{{A.ebitdaMargin.9|pct}}', '{{A.ebitdaMargin.10|pct}}', '{{A.ebitdaMargin.11|pct}}', '{{F.ebitdaMargin.0|pct}}', '{{F.ebitdaMargin.1|pct}}', '{{F.ebitdaMargin.2|pct}}'],
      ['Other income (incl. exceptional items in history)', '{{A.otherIncome.9|num}}', '{{A.otherIncome.10|num}}', '{{A.otherIncome.11|num}}', '{{F.otherIncome.0|num}}', '{{F.otherIncome.1|num}}', '{{F.otherIncome.2|num}}'],
      ['Depreciation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', '{{F.dep.0|num}}', '{{F.dep.1|num}}', '{{F.dep.2|num}}'],
      ['Interest', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', '{{F.interest.0|num}}', '{{F.interest.1|num}}', '{{F.interest.2|num}}'],
      ['Net profit to owners', '{{A.pat.9|num}}', '{{A.pat.10|num}}', '{{A.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      ['EPS (₹)', '{{A.eps.9|n1}}', '{{A.eps.10|n1}}', '{{A.eps.11|n1}}', '{{F.eps.0|n1}}', '{{F.eps.1|n1}}', '{{F.eps.2|n1}}'],
    ], source: SRC.est } },
    { callout: '**Why FY27E EPS jumps even though EBITDA grows ~9%.** From FY27 the company pays tax under section 115BAA (25.17%) instead of the old 34.9% regime (FY23-25 effective rates 34-36%). On FY26 profit before tax that alone is worth ~₹10 of EPS. The FY27 reported number will be higher still, because Q1FY27 booked ₹474 cr of tax credits and a ₹79 cr gain; our forecasts leave all of those out.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: `Capital allocation: ₹${n(capex4)} cr of capex since FY23 plus ~₹450 cr of acquisitions, and EBITDA is still below FY22. ROCE fell from 27% to 13%; the payback has to come from FY27-29`,
  blocks: [
    { p: `Between FY23 and FY26 DCM Shriram spent ₹${n(capex4)} cr on capex against ₹${n(cfo4)} cr of operating cash flow: 850 TPD of caustic and a 120 MW coal power plant at Bharuch (2024), hydrogen peroxide (Aug-2024), epichlorohydrin (Oct-2025 / Apr-2026), sugar capacity at Loni, compressed biogas, Fenesta capacity. In FY26 it also bought Hindusthan Speciality Chemicals (epoxy, Aug-2025) and 53% of DNV Global (Fenesta hardware, May-2025), about ₹450 cr in all (CFO, Q1FY27 call). Net debt went from cash-positive at Mar-22 to ₹1,767 cr at Mar-26 (company basis; ₹1,933 cr on Screener's incl. leases). Return on capital employed (company definition, excluding CWIP) was 27.3% in FY23, 13.6% in FY24 and 12.7% at Mar-26; Q1FY27 13.6%. The projects are real and mostly running, but the cycle turned as they were built: chemicals PBIT is still less than half its FY22 level.` },
    { pair: [
      { type: 'column', title: `Capex: ₹${n(A.capex[ix('FY23')])} cr in FY23 at the peak; ~₹1,000 cr in FY27E, then lower`, unit: 'Capex (₹ crore); FY27-29E = GAM', x: [...L.slice(ix('FY19')), ...F.years], series: [{ name: 'Capex', values: [...A.capex.slice(ix('FY19')), ...F.capex], fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROCE (Screener): 24% in FY22, 9% in FY24, 12% in FY26', unit: 'Return on capital employed (%), Screener consolidated', x: L.slice(ix('FY17')), series: [{ name: 'ROCE', values: A.roce.slice(ix('FY17')), fmt: 'pct' }], labels: 'all', min: 0, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, FY23-FY26 (₹ crore)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Total'], rows: [
      ['Cash from operations', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n(A.cfo[ix(y)])), n(cfo4)],
      ['Capex', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n(A.capex[ix(y)])), n(capex4)],
      ['Free cash flow (Screener)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n(A.fcf[ix(y)])), n(sum(A.fcf, 'FY23'))],
      ['Borrowings at year-end', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n(A.borrowings[ix(y)])), ''],
      ['Cash and investments at year-end', ...['FY23', 'FY24', 'FY25', 'FY26'].map(y => n(A.cash[ix(y)] + A.investments[ix(y)])), ''],
    ], source: 'Screener.in cash flow and balance sheet' } },
    { callout: `**Our read.** Management says the big chemicals capex cycle is over (FY27 capex ~₹1,000 cr including maintenance, then lower) and that it will keep net debt below 1.5x EBITDA. We model free cash flow of ₹${n(F.fcf[0])} / ${n(F.fcf[1])} / ${n(F.fcf[2])} cr for FY27-29E and ROE of ${n1(F.roe[0])}-${n1(F.roe[2])}%: better, but still near a 12-13% cost of equity, not above it.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net debt ₹1,649 cr at Jun-26 (company), ~1.1x EBITDA, AA+ rated; working capital swings with sugar stock and the urea subsidy',
  blocks: [
    { p: `At 31-Mar-2026 borrowings were ₹${n(A.borrowings[ix('FY26')])} cr (Screener, incl. ₹111 cr of leases: long-term ₹1,601 cr, short-term ₹1,211 cr), cash ₹${n(A.cash[ix('FY26')])} cr and investments ₹${n(A.investments[ix('FY26')])} cr: net debt ₹1,933 cr on this basis, ₹1,767 cr as the company reports it. It was ₹1,649 cr at Jun-26 (₹1,481 cr a year earlier) after ~₹1,000 cr of capex and ₹450 cr of acquisitions in the year; the CFO put debt to EBITDA at ~1.1x and the internal ceiling at 1.5x; ICRA rates it AA+ (stable). Inventories (₹3,108 cr at Mar-26, mostly sugar) peak in March after the crushing season; urea subsidy receivable was ₹189 cr at Mar-26 and ₹292 cr at Jun-26 as gas prices rose. Contingent liabilities are small (₹78 cr, incl. a ₹40 cr ethanol export fee dispute); capital commitments ₹200 cr. The Q1FY27 tax order adds ₹98 cr of refunds receivable and ₹376 cr of MAT credit to be used against future tax.` },
    { pair: [
      { type: 'column', title: 'Net debt (Screener basis): net cash at Mar-22, ₹1,933 cr at Mar-26; we model {{F.treasury.0|num}} at Mar-27E', unit: '₹ crore: borrowings incl. leases − cash − investments (negative = net debt); FY27-29E = GAM', x: [...L.slice(ix('FY20')), ...F.years], series: [{ name: 'Net cash (+) / debt (−)', values: [...L.slice(ix('FY20')).map(y => Math.round(A.cash[ix(y)] + A.investments[ix(y)] - A.borrowings[ix(y)])), ...F.treasury.map(Math.round)], fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Working capital: inventory is the swing item', unit: 'Days of sales (Screener)', x: L.slice(ix('FY19')), series: [{ name: 'Inventory days', values: A.inventoryDays.slice(ix('FY19')), fmt: 'num' }, { name: 'Debtor days', values: A.debtorDays.slice(ix('FY19')), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Shriram family 66.5% through Sumant Investments, unchanged for seven years; foreign funds 3.9%, Indian institutions 8.5%; no pledge',
  blocks: [
    { p: `Promoters held ${D.ownership.promoters}% at Jun-2026: Sumant Investments Pvt Ltd, the family holding company and DCM Shriram's parent under Ind AS, owns 63.03%; Ajay, Vikram and Ajit Shriram, their HUFs and their children hold the rest in 0.02-0.38% slices (AR FY26 note 53). The stake has been 66.5% since FY19. Foreign investors held ${D.ownership.fiis}% and Indian institutions ${D.ownership.diis}% (LIC has a nominee director); ${n(D.ownership.shareholders)} shareholders. The promoter group's annual declaration for FY26 reported no encumbrance (secondary report of the exchange filing; we could not download the filing itself). With a 33.5% free float and thin institutional ownership, the stock is not widely owned: a reason for its discount, and for its volatility around results.` },
    { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Promoters', 'Foreign', 'Domestic institutions'], rows: D.ownership.trend.map(r => [r[0], n1(r[1]), n1(r[2]), n1(r[3])]), source: 'Screener.in (BSE shareholding filings) to Jun-2026' } },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Screener consolidated data, FY = April-March. Revenue is net of excise duty on country liquor. FY26 net profit is profit to owners (₹853.41 cr; DCMSHRIRAM.patch.js removes the ₹2.57 cr DNV minority so the share count is right). Screener\'s "other income" includes exceptional items. Forecast years (FY27-29E) are GAM estimates and carry no one-offs.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'DCMSHRIRAM.research.js')) ? require('./DCMSHRIRAM.research') : null;
  const p = { financials, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'DCMSHRIRAM', listing: 'NSE: DCMSHRIRAM · BSE: 523367', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Chemicals & Diversified',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { financials, capital, balance, ownershipBase, statements, write, C, SG, D, n, n1 };
if (require.main === module) write();
