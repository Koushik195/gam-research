// Authoring source for the Adani Enterprises (ADANIENT) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, attributable profit and post-QIP
// share count via ADANIENT.patch.js). Part B (ADANIENT.research.js + part2-6, shared ADANIENT.ctx.js) adds the research
// chapters. ADANIENT.sync.js first writes the derived SOTP inputs into assumptions.json. Usage: node tools/authoring/ADANIENT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIENT', 'research');
const MF = path.join(__dirname, '..', '..', 'data', 'models', 'ADANIENT.json');
const EPS = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF, 'utf8')).forecast.F.eps.map(e => (Math.round(e * 10) / 10).toFixed(1)) : ['–', '–', '–'];
const SRC = { co: 'Company filings, Screener.in (consolidated; profit attributable to AEL shareholders; FY26 EPS pro forma on 135.37 cr post-QIP shares), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'EBITDA up 5.6x since FY21, but the profit came from selling assets',
  blocks: [
    { p: 'Revenue swings with imported-coal prices (IRM), so it says little: ₹39,537 cr in FY21, ₹1,27,540 cr at the FY23 coal peak, ₹1,00,469 cr in FY26 (Screener). EBITDA tells the real story: ₹2,506 cr in FY21 to ₹13,991 cr in FY26 (Screener basis, excluding other income) as airports, solar and wind manufacturing, mining services and roads were built. But depreciation rose from ₹537 cr to ₹6,135 cr and interest from ₹1,377 cr to ₹6,019 cr, so the businesses themselves earned little: profit before exceptional items was ₹4,309 cr in FY26 (company). Reported profit of ₹9,339 cr in FY26 and ₹7,112 cr in FY25 leaned on ₹9,215 cr and ₹3,946 cr of one-off gains from selling Adani Wilmar and the cement units. Q4FY26 and Q1FY27 were losses to owners (the latter after the ₹2,644 cr OFAC settlement).' },
    { pair: [
      { type: 'column', title: 'Revenue follows coal prices: ₹1.0 lakh cr in FY26, more with copper from FY27E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin (Screener basis): from 5-6% to 14% as trading gave way to infrastructure', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${EPS[0]} / ₹${EPS[1]} / ₹${EPS[2]} in FY27-29E, below FY25-26 because those held one-off gains`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co + '. FY25 includes ₹3,286 cr and FY26 ₹6,819 cr of after-tax exceptional gains.' },
      { type: 'column', title: 'ROE stays in single digits: the capital base grows as fast as the profit', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** AEL has done what an incubator promises: it has built EBITDA. What it has not yet done is turn that EBITDA into profit or cash for shareholders. Until Navi Mumbai, copper, the Ganga Expressway and the 10 GW solar lines run full, depreciation and interest absorb most of the operating profit, and every year so far has needed fresh equity or an asset sale.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & cash', kicker: 'Capital allocation', title: 'Capex of ₹36-40K cr a year against operating cash flow of ₹2-5K cr',
  blocks: [
    { p: 'AEL spent ₹35,900 cr in FY26 (segment note: airports ₹13,059 cr, PVC and other businesses ₹9,371 cr, roads ₹6,604 cr, ANIL ₹2,962 cr, mining services ₹2,857 cr) and guides to ~₹40,000 cr in FY27. Cash from operations was only ₹4,513 cr in FY25 and ₹2,357 cr in FY26 (Screener) because working capital grew with copper, so free cash flow was −₹25,002 cr and −₹30,993 cr. The gap was filled by the AWL sale (~₹15,700 cr), the rights issue (₹24,930 cr), the QIP (₹15,000 cr, Jul-2026), the airport raise (₹9,825 cr, signed Sep-2026) and debt. ROE {{fin.roe.0|pct}} / {{fin.roe.1|pct}} / {{fin.roe.2|pct}} in FY27-29E on our numbers.' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: the gap is funded by equity and debt', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Forecast cash flow from the engine; our SOTP net debt comes from our own bridge (ADANIENT.sync.js).' },
      { type: 'column', title: 'FY26 capex by segment: airports first', unit: '₹ crore', x: ['Airports', 'Others incl. PVC', 'Roads', 'ANIL', 'Mining services', 'Commercial mining', 'Copper'], series: [{ name: 'FY26 capex', values: [13059, 9371, 6604, 2962, 2857, 950, 96], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 47 (capital expenditure incurred during the year)' },
    ] },
    { callout: '**The capital question:** the incubator model only works if mature businesses are sold or listed at a premium to what they cost. AEL\'s record (Ports, Power, Transmission, Green, Total Gas, Wilmar) is strong, but each new round needs more capital: ₹39,930 cr of new equity in eight months (rights issue Dec-2025, QIP Jul-2026), the QIP coming ten weeks after management told the April call it had no plan for equity issuance. Dividends are token (₹1.30 a share).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net external debt ₹74,000 cr at Jun-26 (~4x EBITDA), plus ₹13,640 cr of shareholder loans and ₹19,920 cr of leases',
  blocks: [
    { p: 'At Mar-2026 gross debt was ₹86,702 cr: ₹75,860 cr external and ₹10,842 cr of "shareholder loans" that the company leaves out of its net debt. Less ₹11,809 cr of cash and bank balances, net external debt was ₹64,051 cr; by Jun-2026 it was ₹73,998 cr (plus ₹13,640 cr of shareholder loans), before the ₹15,000 cr QIP in July. Screener\'s borrowings (₹1,06,622 cr) also include ₹19,920 cr of lease liabilities. Debt sits mostly where the assets are: airports ₹32,843 cr, roads ₹18,024 cr, copper ₹10,542 cr, the Australian mine ₹10,290 cr and PVC ₹8,692 cr (Jun-26). Ratings: ICRA AA- (Stable), affirmed after the OFAC settlement.' },
    { exhibit: { type: 'table', title: 'Debt by business (₹ crore, company presentation)', head: ['Business', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], rows: '__DEBT__', source: 'Q4FY26 presentation (p.29); Q1FY27 presentation (p.25)' } },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener basis)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments (incl. JVs)', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Screener\'s borrowings include leases; its investments include ₹6,706 cr of equity-accounted JVs (mainly AdaniConneX).' } },
    { callout: '**In the model:** the engine\'s forecast net cash starts from Screener borrowings and has no line for the QIP, the airport raise, the Jaiprakash payment or the OFAC penalty. The SOTP and our DCF take net debt from our own bridge (company EBITDA less cash tax, interest, capex, dividends and working capital, plus the equity raised): net debt including shareholder loans of ~₹93,000 cr at Mar-27E and ~₹1.12 lakh cr at Mar-28E, before leases.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Adani family 72% after the QIP; foreign funds have been selling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds cut, Indian institutions added', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding ~74-75% until the QIP', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (attributable profit; FY27-29E tax line includes minorities)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./ADANIENT.sync').syncAll();
  const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
  balance.blocks[1].exhibit.rows = C.debt.rows.map(r => [r[0], ...r.slice(1).map(v => v.toLocaleString('en-IN'))]);
  const B = fs.existsSync(path.join(__dirname, 'ADANIENT.research.js')) ? require('./ADANIENT.research') : null;
  const report = {
    symbol: 'ADANIENT', listing: 'NSE: ADANIENT · BSE: 512599', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals, Mining & Diversified',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
