// Authoring source for the Aditya Birla Fashion and Retail (ABFRL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, CONSOLIDATED; two years on today's perimeter, FY25-FY26,
// because the Madura lifestyle brands were demerged into ABLBL on 1-May-2025; ABFRL.patch.js puts both years on the company's
// continuing-operations lines). Part B (ABFRL.research.js + part2-6, shared ABFRL.ctx.js) adds the research chapters.
// ABFRL.val.js first syncs the derived cross-check multiple and the TMRW loss deduction into assumptions.json.
// Usage: node tools/authoring/ABFRL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ABFRL', 'research');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABFRL.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = M.annual, F = M.forecast.F;
const SRC = { co: 'AR FY26 (consolidated; FY25 = continuing operations), Screener.in, GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1).replace('-', '−');
const BS = C.balanceMar26, B25 = C.balanceMar25, CF = C.cashflow, LS = C.leasesFY26, Y26 = C.fy26, Y25 = C.fy25;
const s25 = SG.annual.find(r => r.fy === 'FY25'), s26 = SG.annual.find(r => r.fy === 'FY26');
const fcfL = y => CF[y].cfo - CF[y].capex + CF[y].capexProceeds - CF[y].leasePrincipal - CF[y].leaseInterest - CF[y].interestPaid;
const ndInc = bs => bs.grossDebt + bs.leaseTotal - bs.cashAndLiquid;
const gr = (a, c) => n1((a / c - 1) * 100);
const SEGN = [['pant', 'Pantaloons'], ['eth', 'Ethnic'], ['tmrw', 'TMRW'], ['oth', 'Luxury & others']];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Two years on today's perimeter: revenue +${gr(A.sales[1], A.sales[0])}% to ₹${n0(A.sales[1])} cr, EBITDA ₹${n0(A.ebitda[1])} cr, and a loss of ₹${n0(-Y26.pat)} cr because depreciation and interest are 2.7 times EBITDA`,
  blocks: [
    { p: `Only FY25 and FY26 describe the company as it is today: the Madura lifestyle brands left on 1-May-2025, and the FY25 accounts were restated to show them as a discontinued operation. Earlier years are the combined company and are not in our model. On continuing operations, revenue rose from ₹${n0(Y25.revenue)} cr to ₹${n0(Y26.revenue)} cr (+${gr(Y26.revenue, Y25.revenue)}%). EBITDA after Ind AS 116 and before other income was ₹${n0(Y25.operatingProfit)} cr and ₹${n0(Y26.operatingProfit)} cr: the margin fell from ${n1(Y25.operatingProfit / Y25.revenue * 100)}% to ${n1(Y26.operatingProfit / Y26.revenue * 100)}%. The company's own EBITDA (₹${n0(Y26.ebitdaCo)} cr) adds other income, the share of an associate and a ~₹${n0(Y26.revaluationGain)} cr derivative gain; before that gain it was ₹${n0(Y26.ebitdaCoBeforeGain)} cr against a comparable ₹${n0(Y25.ebitdaCoComparable)} cr (+23%).` },
    { p: `Below EBITDA the business does not cover its costs. FY26 depreciation was ₹${n0(Y26.dep)} cr (₹${n0(C.depFY26.rou)} cr of it on leased stores) and finance cost ₹${n0(Y26.financeCost)} cr (₹${n0(C.financeCostFY26.leases)} cr on leases). The loss before tax was ₹${n0(-Y26.pbt)} cr and the loss after tax ₹${n0(-Y26.pat)} cr, of which ₹${n0(-Y26.patOwners)} cr fell on ABFRL's shareholders (₹${n1(Y26.epsBasic)} a share).` },
    { pair: [
      { type: 'column', title: 'Revenue by segment: ethnic and TMRW grew fastest in FY26', unit: '₹ crore', x: SEGN.map(s => s[1]), series: [{ name: 'FY25', values: SEGN.map(s => s25[s[0] + 'Rev']), fmt: 'num' }, { name: 'FY26', values: SEGN.map(s => s26[s[0] + 'Rev']), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation, slide 12 (before inter-segment elimination)' },
      { type: 'column', title: 'Where FY26 EBITDA went (₹ crore)', unit: '₹ crore', x: ['EBITDA', 'Depreciation', 'Finance cost', 'Other income', 'One-off and associate', 'Tax credit', 'Net loss'], series: [{ name: 'FY26', values: [Y26.operatingProfit, -Y26.dep, -Y26.financeCost, Y26.otherIncome, Y26.exceptional + Y26.associateShare, -Y26.tax, Y26.pat].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated statement of profit and loss' },
    ] },
    { callout: `**Our view:** EBITDA after Ind AS 116 flatters a retailer, because rent on leased stores (₹${n0(LS.payments)} cr of lease payments in FY26) is below the line. Management says pre-Ind AS EBITDA excluding TMRW was a loss of ₹33 cr in FY26; with TMRW the gap is larger. The margin gains in ethnic wear (${n1(s25.ethEbitda / s25.ethRev * 100)}% to ${n1(s26.ethEbitda / s26.ethRev * 100)}%) were real, but Pantaloons' margin slipped (${n1(s25.pantEbitda / s25.pantRev * 100)}% to ${n1(s26.pantEbitda / s26.pantRev * 100)}%) and TMRW lost ₹${n0(-s26.tmrwEbitda)} cr again.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `The business consumed ~₹${n0(-fcfL('FY26'))} cr after capex, lease payments and interest in FY26; equity raised in 2025 is paying for it`,
  blocks: [
    { p: `Operating cash flow was ₹${n0(CF.FY26.cfo)} cr in FY26, before store rent on capitalised leases. The group spent ₹${n0(CF.FY26.capex)} cr on capex, paid ₹${n0(CF.FY26.leasePrincipal)} cr of lease principal, ₹${n0(CF.FY26.leaseInterest)} cr of lease interest and ₹${n0(CF.FY26.interestPaid)} cr of other interest. The gap was met from cash (down from ₹${n0(B25.cashAndLiquid)} cr to ₹${n0(BS.cashAndLiquid)} cr), ₹${n0(CF.FY26.ccpsProceeds)} cr of preference shares issued by TMRW to ServiceNow Ventures, and more borrowing. The cash came from ₹${n0(C.capitalRaise.qip.amount + C.capitalRaise.preferential.amount)} cr of equity raised in early 2025.` },
    { exhibit: { type: 'table', title: 'Cash after leases (₹ crore, consolidated)', head: ['', 'FY25 (incl. Madura)', 'FY26'], rows: [
      ['Cash from operations (before lease payments)', n1(CF.FY25.cfo), n1(CF.FY26.cfo)],
      ['Capex, net of disposals', n1(-CF.FY25.capex + CF.FY25.capexProceeds), n1(-CF.FY26.capex + CF.FY26.capexProceeds)],
      ['Lease principal + interest', n1(-CF.FY25.leasePrincipal - CF.FY25.leaseInterest), n1(-CF.FY26.leasePrincipal - CF.FY26.leaseInterest)],
      ['Other interest paid', n1(-CF.FY25.interestPaid), n1(-CF.FY26.interestPaid)],
      { hl: true, cells: ['**Free cash after leases and interest**', `**${n1(fcfL('FY25'))}**`, `**${n1(fcfL('FY26'))}**`] },
      ['Memo: equity and preference shares raised', n1(CF.FY25.equityRaised), n1(CF.FY26.ccpsProceeds)],
      ['Memo: new lease liabilities taken on', n1(LS.additionsFY25), n1(LS.additions)],
    ], source: 'AR FY26 consolidated statement of cash flows and note 4b. FY25 cash flows include the Madura business that was demerged, so the two columns are not like for like.' } },
    { callout: `**The capital question:** management says the standalone business needs ₹500-550 cr of cash a year, that standalone cash (~₹1,000 cr at Jun-2026) covers two years, and that the business turns free-cash-flow positive 'by FY 2029 and '30' (Q1FY27 call). On our numbers net debt including leases rises from ₹${n0(-F.treasury[0])} cr at Mar-27E to ₹${n0(-F.treasury[2])} cr at Mar-29E, and net worth falls from ₹${n0(A.netWorth[1])} cr to ₹${n0(F.netWorth[2])} cr. Return on equity is negative throughout. No dividend is paid or forecast.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Net debt incl. leases ₹${n0(ndInc(BS))} cr at Mar-26 (₹${n0(ndInc(B25))} cr a year earlier); goodwill and brands are ${Math.round((BS.goodwill + BS.otherIntangibles) / BS.equityOwners * 100)}% of net worth`,
  blocks: [
    { p: `At Mar-26 the group owed ₹${n0(BS.grossDebt)} cr to lenders and ₹${n0(BS.leaseTotal)} cr on store leases, and held ₹${n0(BS.cashAndLiquid)} cr of cash and liquid investments: net debt of ₹${n0(BS.netDebtExLeasesCo)} cr before leases (net cash of ₹${n0(-B25.netDebtExLeasesCo)} cr a year earlier) and ₹${n0(ndInc(BS))} cr with them. Two other claims sit outside net debt: put options that let partners (chiefly the founder of Sabyasachi, over his 49%) sell their stakes to ABFRL, carried at ₹${n0(BS.nciPutLiability)} cr, and ₹${n0(BS.nci)} cr of non-controlling interests, almost all ServiceNow's preference shares in TMRW.` },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', n0(B25.equityOwners), n0(BS.equityOwners)],
      ['Borrowings', n0(B25.grossDebt), n0(BS.grossDebt)],
      ['Lease liabilities', n0(B25.leaseTotal), n0(BS.leaseTotal)],
      ['Cash and liquid investments', n0(B25.cashAndLiquid), n0(BS.cashAndLiquid)],
      { hl: true, cells: ['**Net debt incl. leases**', `**${n0(ndInc(B25))}**`, `**${n0(ndInc(BS))}**`] },
      ['Put options over partners\' stakes (liability)', n0(B25.nciPutLiability), n0(BS.nciPutLiability)],
      ['Non-controlling interests', n0(B25.nci), n0(BS.nci)],
      ['Goodwill + brands and other intangibles', '–', n0(BS.goodwill + BS.otherIntangibles)],
      ['Inventories', n0(B25.inventories), n0(BS.inventories)],
    ], source: `${SRC.co}. Our model's net debt at Mar-26 is ₹${n0(A.borrowings[1] - A.cash[1] - A.investments[1])} cr: Screener counts the ₹144 cr stake in Wrogn and ₹32 cr of other investments as investments. In forecasts the "treasury" line is cash and investments less all borrowings incl. leases; new leases are in capex, so it tracks net debt incl. leases.` } },
    { callout: `**So what:** the balance sheet is not stressed today (CRISIL AA+/Stable, reaffirmed in FY26), but it is being used up. Inventory rose ₹${n0(BS.inventories - B25.inventories)} cr in FY26. Goodwill and acquired brands of ₹${n0(BS.goodwill + BS.otherIntangibles)} cr are ${Math.round((BS.goodwill + BS.otherIntangibles) / BS.equityOwners * 100)}% of net worth, and the auditor lists their impairment testing as a key audit matter. The MD's own words: 'we will have a capital structure with a significantly larger net debt, which might be slightly risky in a retail business' (Q4FY26 call).` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Birla group 46.6%; institutions down from 29.8% to 18.6% in a year, the public up to 34.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions\' share fell, the public\'s rose', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter holding: diluted by share issues to Mar-2025, flat since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY25–FY29E (consolidated, continuing operations)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (net of one-offs and associate)', flag: { type: 'pct', th: 60 } },
      { key: 'interest', name: 'Finance cost', fn: "i < g('A.labels').length ? g('A.interest')[i] : g('F.interest')[i - g('A.labels').length]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts incl. new leases)' },
    ], source: SRC.co } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ], source: 'Company, Screener.in (consolidated quarterly results; continuing operations), GAM Research' } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./ABFRL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'ABFRL.research.js')) ? require('./ABFRL.research') : null;
  const report = {
    symbol: 'ABFRL', listing: 'NSE: ABFRL · BSE: 535755', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer services (retail)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
