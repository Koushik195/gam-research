// Authoring source for the Hindalco Industries (HINDALCO) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; EPS on 221.98 cr shares net of
// treasury shares via HINDALCO.patch.js). Part B (HINDALCO.research.js + part2-6, shared HINDALCO.ctx.js) adds the
// research chapters. HINDALCO.val.js first syncs the builds and the derived SOTP inputs into assumptions.json.
// Usage: node tools/authoring/HINDALCO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDALCO', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research estimates FY27-29E' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow the metal: EBITDA ₹23-35K cr in FY22-26, a war-driven ~₹50K cr in FY27E',
  blocks: [
    { p: 'Hindalco\'s revenue doubled from ₹1.32 lakh cr in FY21 to ₹2.75 lakh cr in FY26, but most of that is metal prices passing through: Novelis and the copper business sell metal at LME plus a conversion margin. Profit is driven by three things: the LME aluminium price against India\'s cost of making it (upstream EBITDA/t swung from US$1,294 in FY22 to US$792 in FY23 and back to US$1,583 in FY26), Novelis\' conversion margin (US$462-530/t across FY22-26), and one-offs (Novelis\' Sierre flood in FY25 and two Oswego fires in FY26 cost ₹879 cr and ₹7,357 cr of exceptional items). In Q1FY27 the Iran war pushed LME aluminium to ~US$3,577/t and Hindalco earned a record ₹13,932 cr of operating profit in one quarter (Screener basis), against ₹34,880 cr in all of FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: metal prices and Novelis volumes, ₹2.75 lakh cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin (Screener basis): 10-15% through the cycle, ~14% in FY27E', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Segment EBITDA, FY22-FY26 (₹ crore; company definition)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Novelis (US GAAP adjusted)', '15,229', '14,543', '15,507', '15,242', '14,546'],
      ['Aluminium Upstream', '12,496', '8,402', '9,161', '16,262', '18,884'],
      ['Aluminium Downstream', '382', '627', '545', '633', '978'],
      ['Copper', '1,390', '2,253', '2,616', '3,025', '2,809'],
      { hl: true, cells: ['**Business segment EBITDA**', '**29,497**', '**25,825**', '**27,829**', '**35,162**', '**37,217**'] },
      ['Screener operating profit (model basis)', '28,347', '22,666', '23,872', '31,805', '34,880'],
      ['Exceptional items', '164', '41', '21', '(879)', '(6,963)'],
      ['Net profit', '13,730', '10,097', '10,155', '16,002', '13,391'],
    ], source: 'Q4 earnings presentations FY23-FY26 (FY24 downstream restated); Screener.in. Screener operating profit excludes other income and Novelis\' US GAAP-to-Ind AS adjustments differ from the segment figures.' } },
    { callout: '**Our view:** read Hindalco as two businesses with very different cycles. Novelis has been a steady ~₹15K cr of EBITDA (a conversion business with weak pricing power, hit by accidents in FY25-26); India upstream swings with LME and Indian coal costs and earned more than Novelis in FY25-26. Our FY27E (₹{{F.ebitda.0|num}} cr) is a windfall year; FY28E (₹{{F.ebitda.1|num}} cr) assumes LME eases to ~US$3,000.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Peak spending: Bay Minette (~US$5 bn) and a ₹50,000 cr India plan keep free cash flow thin until FY28',
  blocks: [
    { p: 'Hindalco spent ₹29,758 cr on capex in FY26 (Novelis ₹20,280 cr, two-thirds of it Bay Minette) and guides ~₹33K cr for FY27 (Novelis US$2.1-2.4 bn, India ~₹12,000 cr). Bay Minette, a 600 kt rolling and recycling mill in Alabama announced at US$2.5 bn in 2022, now costs "in the order of US$5 bn" (US$3.8 bn spent by Jun-2026) and ships from Q1FY28. In India the next wave is upstream: the Aditya smelter (+374 kt in two phases, Dec-2027 and Dec-2028), an 850 kt alumina refinery, three captive coal mines and a 300 kt copper smelter expansion by FY29, about ₹50,000 cr over three to four years. We model capex of ₹33,500 / ₹25,500 / ₹23,500 cr in FY27-29E. ROE was 10.3% in FY26 (after the Oswego write-offs); we forecast {{fin.roe.12|pct}} / {{fin.roe.13|pct}} / {{fin.roe.14|pct}} on high metal prices.' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: FY26 capex was three times operating cash flow', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. FY26 operating cash flow was cut by ₹14,237 cr of working capital (Oswego, metal prices).' },
      { type: 'column', title: 'ROE: 10-14% in normal years; ~15-19% in FY27-29E on high LME', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**The capital question:** Bay Minette at US$5 bn needs ~US$600 m of EBITDA (600 kt × "north of US$1,000/t") to earn ~12% before tax, and only once it is full in FY29-30; management concedes it covers the cost of capital "despite the higher cost". The India upstream projects buy volume at what one analyst called a "very steep" cost per tonne. Shareholders get a ₹5 dividend (~8% payout). This is a reinvestment story whose returns are not yet visible.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt doubled in a year to ₹77.5K cr (Jun-2026); Novelis carries most of it at 4.5x',
  blocks: [
    { p: 'Company-basis net debt rose from ₹35,332 cr (Mar-2025) to ₹64,841 cr (Mar-2026) and ₹77,495 cr (Jun-2026): the Oswego fires (US$1.4 bn of cash so far, net of US$300 m of insurance), Bay Minette and higher working capital as metal prices rose. Net debt/EBITDA went from 1.0x to 1.95x; Novelis alone is at 4.5x (US$7.9 bn adjusted net debt), while India is in net cash. Management expects group net debt to peak at ₹80,000-90,000 cr and Novelis\' leverage to fall below 4x after September as the fires\' working capital and insurance unwind and free cash flow turns positive in Q4FY27. Novelis has US$2.1 bn of liquidity, a new US$500 m term loan (Jul-2026) and a larger US$3 bn asset-backed line. Screener\'s net debt is lower than the company\'s because its "investments" include ₹11,396 cr of group-company shares.' },
    { exhibit: { type: 'table', title: 'Net debt by quarter (₹ crore, company definition)', head: ['', 'Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], rows: [['Gross debt', '61,932', '63,330', '72,670', '85,639', '96,659', '1,03,515'], ['Treasury', '26,600', '29,074', '31,255', '26,178', '31,818', '26,020'], { hl: true, cells: ['**Net debt**', '**35,332**', '**34,257**', '**41,415**', '**59,461**', '**64,841**', '**77,495**'] }, ['Net debt / TTM EBITDA', '1.06x', '1.02x', '1.23x', '1.73x', '1.83x', '1.95x']], source: 'Q4FY26 and Q1FY27 earnings presentations' } },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener basis)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (incl. group shares)', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Goodwill ₹29,553 cr (~99% Novelis) is inside fixed assets; CWIP ₹47,569 cr at Mar-26, of which Novelis ₹40,253 cr.' } },
    { callout: '**In the model:** the engine carries net debt on Screener\'s basis (borrowings incl. leases less cash and all investments): ₹{{A.netDebt.11|num}} cr at Mar-26. Our forecasts have it near ₹61K cr at Mar-27E and falling after, because we assume Novelis\' working capital and the remaining Oswego insurance (~US$0.8 bn) come back in H2FY27. Management\'s ₹80-90K cr peak (company basis, ~₹10K cr more than ours) is the risk: each ₹10K cr of extra net debt is ~₹45 a share.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Birla family 34.7%, foreign funds 31%, Indian institutions 20%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought (28% to 31%) as Indian institutions sold (25% to 20%)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding flat at 34.7% for a decade', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹, 221.98 cr shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const VAL = require('./HINDALCO.val'); VAL.syncBuilds(); VAL.syncVal();
  const B = fs.existsSync(path.join(__dirname, 'HINDALCO.research.js')) ? require('./HINDALCO.research') : null;
  const report = {
    symbol: 'HINDALCO', listing: 'NSE: HINDALCO · BSE: 500440', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
