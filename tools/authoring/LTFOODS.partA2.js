// LT Foods report, Part A2: capital allocation, balance sheet (inventory-funded debt), ownership base, annotated statements,
// and the writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n } = require('./LTFOODS');
const ND = C.netDebt.rows, ND26 = ND.at(-1), ND25 = ND.at(-2), BS = C.bs.mar26, WC = C.workingCapital, INS = C.insurance, FC = C.financeCostNote.fy26;
const CF = [['FY24', 757, 203, 0, 35, 72, 57], ['FY25', 462, 239, 110, 104, 70, 83], ['FY26', 910, 360, 120, 104, 130, 123]]; // CFO, capex, acquisitions/minority buyouts, dividends, interest paid, lease payments (Screener cash flow; AR FY26 notes 56, 58)
const left = r => r[1] - r[2] - r[3] - r[4] - r[5] - r[6];
const modelF = () => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'LTFOODS.json'), 'utf8')).forecast.F; } catch (e) { return null; } };

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: modest capex, small bolt-on deals, a buyout of every minority, and a 17% payout; returns of ~20% on capital, but most new money goes into rice in stock',
  blocks: [
    { p: `LT Foods does not need much plant: it spent ₹203 cr, ₹239 cr and ₹360 cr on capex in FY24-26 (FY26 included the ₹35 cr Rotterdam organic plant and new ready-to-heat lines in Houston). Its acquisitions have been small and close to the core: 51% of Golden Star, the leading US jasmine brand, for US$8.16 mn in 2022 and the other 49% for US$15 mn (₹128.5 cr) in May-2025; the 17.5% of Nature Bio Foods it did not own for ₹110 cr in Dec-2024; 30% stakes in Leev (a Dutch organic brand) and Marius Brun (France). In Nov-2022 it swapped SALIC's ~30% of Daawat Foods into a 9.22% stake in the parent, raising ₹390 cr and paying ₹175.8 cr for the subsidiary stake. Every subsidiary is now 100% owned. The big use of capital is not any of these but inventory: rice is bought once a year and aged, so stock rose from ₹3,498 cr (FY24) to ₹${n(BS.inventories)} cr (FY26) as revenue grew. On the company's own measures return on capital employed was 21.0% in FY25 and 20.4% in FY26, and return on equity 16.8% and 14.9%: good for a commodity processor, ordinary for a consumer brand. The dividend was ₹3 a share for FY26 (₹104 cr, 17% of profit).` },
    { pair: [
      { type: 'column', title: 'Return on capital (Screener): 14% (FY21-22) to 21% (FY24), 18% in FY26', unit: 'ROCE (%), Screener definition', x: 'A.labels', from: 'FY19', series: [{ name: 'ROCE', ref: 'A.roce', fmt: 'pct0' }], labels: 'all', source: 'Screener.in ratios' },
      { type: 'column', title: 'Operating cash flow vs capex: cash flow swings with the paddy crop and stock', unit: '₹ crore; operating cash flow as reported', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statements' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...CF.map(r => r[0]), 'Comment'], wide: [4], rows: [
      ['Cash from operations', ...CF.map(r => n(r[1])), 'After working capital; FY25 hit by a ₹862 cr stock build'],
      ['Capex', ...CF.map(r => n(r[2])), 'Plants, silos, warehouses, RTH lines'],
      ['Acquisitions and minority buyouts', ...CF.map(r => (r[3] ? n(r[3]) : '–')), 'Nature Bio Foods 17.5% (FY25); Golden Star 49%, net of cash (FY26)'],
      ['Dividends', ...CF.map(r => n(r[4])), '₹3 a share in FY25 and FY26'],
      ['Interest paid', ...CF.map(r => n(r[5])), 'Rises with supplier funding and leases'],
      ['Lease payments', ...CF.map(r => n(r[6])), 'Warehouses and plants on lease (Golden Star added ₹60 cr of leases)'],
      { hl: true, cells: ['**Left over**', ...CF.map(r => `**${n(left(r))}**`), `Three-year total ₹${n(CF.reduce((t, r) => t + left(r), 0))} cr: growth ate almost all the cash`] },
    ], source: 'Screener.in cash-flow statements; AR FY26 notes 56 and 58' } },
    { callout: `**The capital question.** Rice has to be bought, dried and aged before it is sold, so every ₹100 of extra revenue needs roughly ₹35 of extra working capital at today's ratios. That is why a business with ~20% returns on capital has generated almost no free cash after growth, deals and dividends in three years. The engine holds working capital at ~35% of revenue; we model capex of ₹300 / 280 / 300 cr and a 17% payout, and net debt including leases falls from ₹${n(-(financialsTreasury(0)))} cr to ~₹${n(-(financialsTreasury(2)))} cr by FY29E only because growth slows to ~10%.` },
  ],
};
function financialsTreasury(i) { const F = modelF(); if (!F) return NaN; return i === 0 ? (C.bs.mar26.cash + C.bs.mar26.otherBank + C.bs.mar26.investments + C.bs.mar26.equityMethod - C.netDebt.rows.at(-1).borrowings - C.bs.mar26.leases) : F.treasury[i]; }

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt of ₹${n(ND26.companyNetDebt)} cr (0.6x EBITDA) funds ₹${n(BS.inventories)} cr of rice in stock; a ₹265 cr court deposit and a ₹134 cr insurance claim sit off to one side`,
  blocks: [
    { p: `At Mar-26 LT Foods had ₹${n(ND26.borrowings)} cr of borrowings, almost all short-term working-capital loans, against ₹${n(ND26.cash)} cr of cash: net debt of ₹${n(ND26.companyNetDebt)} cr on the company's definition (₹${n(ND25.companyNetDebt)} cr a year earlier), 0.60x company EBITDA and 0.16x equity of ₹${n(BS.equity)} cr; it fell to 0.48x by Jun-26 as stock was sold down. Add ₹${n(ND26.leases)} cr of lease liabilities and net off ₹${n(ND26.otherBank)} cr of other bank balances and ₹${n(ND26.investments)} cr of investments and the figure the model uses is ₹${n(ND26.companyNetDebt + ND26.leases - ND26.otherBank - ND26.investments)} cr. The debt is self-liquidating: inventory of ₹${n(BS.inventories)} cr (${WC.fy26.inventoryDays} days on the company's measure, ${WC.q1fy27.inventoryDays} days at Jun-26) and receivables of ₹${n(BS.receivables)} cr stand behind it, and CRISIL rates it AA/Stable (upgraded Feb-2026; bank lines ~28% used on average). Supplier-funding and bill-discounting arrangements, new in FY26 (₹${FC.billDiscounting} cr of charges), cut payable and receivable days and moved cost into interest. One item needs explaining: in Apr-2025 a subsidiary, Daawat Foods, received ₹${n(INS.received)} cr from an insurer under a court decree for a FY15 fire at its Mandideep plant, against a bank guarantee while the insurer's appeal is heard in the Madhya Pradesh High Court. LT holds the money in deposits (hence ₹21 cr of deposit interest in FY26) and shows it as a liability; separately it still carries a ₹${n(INS.assetCarried)} cr insurance-claim asset, on which the auditor adds an emphasis of matter.` },
    { pair: [
      { type: 'column', title: 'Net debt including leases: ₹684 cr (FY24) to ₹1,225 cr (FY26) as stock and leases grew', unit: '₹ crore: borrowings incl. leases − cash, bank balances and investments (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets' },
      { type: 'line', title: 'Working capital: ~250 days of stock, the defining feature of basmati', unit: 'Days (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Modelling note.** Leases are inside borrowings (Screener) and their interest inside finance cost, so the engine's net debt includes them; the insurance deposit and the matching liability both sit in working capital and cancel. If LT wins the appeal it books a gain of roughly ₹${n(INS.received - INS.assetCarried)} cr (plus interest since 2025); if it loses it repays ₹${n(INS.received)} cr from the deposits and writes off the ₹${n(INS.assetCarried)} cr asset (~₹${n(INS.assetCarried * 0.75 / 34.7253)} a share after tax). Neither outcome is in our numbers. Finance cost is built on the model's own debt path: ₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Arora family 51% (unpledged), SALIC 9.2%, Indian funds 10.8%, foreign funds 8.2%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding: 51% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Indian funds doubled their stake to 10.8%; foreign funds 8.2%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Net profit is profit attributable to owners (LTFOODS.patch.js replaces Screener\'s pre-minority line; FY26 is unchanged). Screener\'s "other income" includes the equity-accounted share of joint ventures and associates and any exceptional items. EBITDA is before other income. Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 80 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (incl. equity-accounted share)', flag: { type: 'pct', th: 40 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'LTFOODS.research.js')) ? require('./LTFOODS.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'LTFOODS', listing: 'NSE: LTFOODS · BSE: 532783', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
