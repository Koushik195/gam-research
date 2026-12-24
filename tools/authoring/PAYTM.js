// Authoring source for the Paytm (One 97 Communications) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY19 onward, see PAYTM.patch.js). Part B
// (PAYTM.research.js + part2-6, shared PAYTM.ctx.js) adds the research chapters. PAYTM.val.js first syncs the derived multiples
// into assumptions.json.
// Usage: node tools/authoring/PAYTM.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PAYTM', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PAYTM: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PAYTM.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const BS = C.balanceMar26, FY26 = C.fy26, J = C.jun26;
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const neg = v => (v < 0 ? `−₹${n0(-v)}` : `₹${n0(v)}`);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `From a ${neg(A.ebitda[ix('FY22')])} cr EBITDA loss (FY22) to ₹${n0(A.ebitda[ix('FY26')])} cr of EBITDA and ₹${n0(A.pat[ix('FY26')])} cr of profit (FY26)`,
  blocks: [
    { p: `Paytm's revenue rose from ₹${n0(A.sales[ix('FY22')])} cr in FY22 to ₹${n0(A.sales[ix('FY24')])} cr in FY24, fell to ₹${n0(A.sales[ix('FY25')])} cr in FY25 after the RBI shut its associate Payments Bank (wallets, FASTag and the UPI handle had to move to other banks, and lenders paused loan distribution), and recovered to ₹${n0(A.sales[ix('FY26')])} cr in FY26 (+22%). EBITDA (reported, after the ESOP charge, before other income) went from ${neg(A.ebitda[ix('FY22')])} cr in FY22 to ${neg(A.ebitda[ix('FY25')])} cr in FY25 and ₹${n0(A.ebitda[ix('FY26')])} cr in FY26, the first positive year. Part of the swing is stock pay: ESOP cost was ₹1,466 cr in FY24 and ₹174 cr in FY26. FY25's net loss (${neg(A.pat[ix('FY25')])} cr) included a ₹1,345 cr gain on selling the ticketing business to Zomato; FY26's profit (₹${n0(A.pat[ix('FY26')])} cr) is after a ₹190 cr write-off of a loan to the First Games JV.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY24')])} cr (FY24), ₹${n0(A.sales[ix('FY25')])} cr after the bank shutdown, ₹${n0(A.sales[ix('FY26')])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => A.sales[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: `EBITDA: positive for the first time in FY26 (₹${n0(A.ebitda[ix('FY26')])} cr)`, unit: 'EBITDA (₹ crore, after ESOP charge)', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: `Net profit: first full year in the black in FY26 (₹${n0(A.pat[ix('FY26')])} cr)`, unit: 'Net profit (₹ crore)', x: FYS, series: [{ name: 'Net profit', values: FYS.map(y => A.pat[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income (mostly interest on cash) was larger than EBITDA in FY26', unit: '₹ crore', x: FYS, series: [{ name: 'EBITDA', values: FYS.map(y => A.ebitda[ix(y)]), fmt: 'num' }, { name: 'Other income (Screener, net of exceptional items)', values: FYS.map(y => A.otherIncome[ix(y)]), fmt: 'num' }], labels: 'all', source: `${SRC.co}. FY25 other income includes the ₹1,345 cr ticketing-sale gain; FY26 is after the ₹186 cr exceptional charge (company other income ₹${n0(FY26.otherIncome)} cr).` },
    ] },
    { callout: `**Our view:** the operating turnaround is real: indirect costs fell from ₹${n0(FY26.indirectFY25)} cr (FY25) to ₹${n0(FY26.indirect)} cr (FY26) while contribution profit rose 32%, and Q1FY27 EBITDA was ₹203 cr (8.3% of revenue). But FY26 profit still leaned on interest income. We forecast EBITDA of ₹{{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr for FY27-29E ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}) and net profit of ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: `Cash: ₹${n0(BS.companyCash)} cr of own cash (Mar-26), no debt, no dividend; ROE ${n1(A.roe[ix('FY26')])}% in FY26`,
  blocks: [
    { p: `Paytm issued 3.86 cr new shares in its Nov-2021 IPO at ₹2,150 a share (₹8,300 cr; net proceeds ₹8,113 cr, AR FY26) and has never paid a dividend. It bought back 1.56 cr shares in FY23. Its own cash ("cash balance") rose from ₹8,311 cr at Mar-24 to ₹${n0(BS.companyCashMar25)} cr at Mar-25 (after selling the ticketing business and its PayPay rights), ₹${n0(BS.companyCash)} cr at Mar-26 and ₹${n0(J.companyCashBalance)} cr at Jun-26. Screener's operating cash flow (${neg(A.cfo[ix('FY26')])} cr in FY26) swings with money owed to and by merchants and is not a good guide to the business's cash generation; the company's own cash balance rose ₹506 cr in FY26 after capex of ₹${n0(A.capex[ix('FY26')])} cr, with a ₹255 cr currency gain in reserves.` },
    { pair: [
      { type: 'column', title: 'Company cash balance: ₹8,311 cr (Mar-24) to ₹13,529 cr (Jun-26)', unit: '₹ crore', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Cash balance', values: [J.history.Mar24, J.history.Mar25, J.history.Mar26, J.history.Jun26], fmt: 'num' }], labels: 'all', source: 'Paytm earnings releases (Q4FY25 p.15; Q1FY27 p.14): excludes customers\' and escrow money' },
      { type: 'line', title: `Return on equity: ${n1(A.roe[ix('FY26')])}% in FY26; {{F.roe.2|pct}} in FY29E`, unit: 'Return on equity (%)', x: FYS, series: [{ name: 'ROE', values: FYS.map(l => Math.round(A.roe[ix(l)] * 10) / 10), fmt: 'pct' }], labels: 'last', source: 'Screener.in; GAM calculation (ROE on average equity)' },
    ] },
    { callout: `**The capital question:** equity of ₹${n0(BS.equityOwners)} cr includes ₹${n0(BS.companyCash)} cr of cash earning ~5.5%, so ROE stays low even as margins rise. Management says it "will not deploy capital simply because we have it" and points to MTF (margin-trade funding), AI, capex and selective acquisitions. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E with no payout; a buyback or dividend would lift it.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `₹${n0(BS.screenerCashInv)} cr of cash and investments on the balance sheet; ₹${n0(BS.companyCash)} cr of it is Paytm's own`,
  blocks: [
    { p: `At Mar-26 the consolidated balance sheet held ₹${n0(BS.cashAndEquivalents)} cr of cash, ₹${n0(BS.bankBalancesOther)} cr of other bank balances (of which ₹${n0(BS.bankBalancesOtherDetail.restrictedEscrowForMerchantSettlement)} cr is restricted escrow for merchant settlement) and ₹${n0(BS.otherInvestmentsCurrent + BS.otherInvestmentsNonCurrent)} cr of investments. Against the escrow money sit ₹${n0(BS.payableToMerchants)} cr payable to merchants. The company's "cash balance" (₹${n0(BS.companyCash)} cr) excludes Paytm Money's customer funds and escrow/nodal balances but includes ₹700 cr that the payment-aggregator subsidiary pre-funded into escrow. There are no borrowings; lease liabilities are ₹${n0(BS.leaseLiabilities.nonCurrent + BS.leaseLiabilities.current)} cr. Contingent liabilities are small (₹${n0(BS.contingentLiabilities.total)} cr). Paytm also carries unrecognised deferred tax assets on ₹${n0(BS.unrecognisedDTA_taxLosses.value)} cr of tax losses, which keep its tax rate low for a few years.` },
    { pair: [
      { type: 'column', title: 'Cash on the balance sheet vs Paytm\'s own (Mar-26)', unit: '₹ crore', x: ['Cash + investments (Screener)', 'Customers\' and escrow money', 'Company cash balance', 'Own net of leases'], series: [{ name: '₹ crore', values: [BS.screenerCashInv, -BS.otherTreasury, BS.companyCash, BS.companyCash - 172], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated balance sheet and notes 9, 12; Q4FY26 earnings release p.10; GAM definition' },
      { type: 'line', title: 'Net worth: ₹14,152 cr after the IPO, ₹16,026 cr at Mar-26', unit: '₹ crore', x: FYS, series: [{ name: 'Net worth', values: FYS.map(l => A.netWorth[ix(l)]), fmt: 'num' }], labels: 'last', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...[3, 4, 5, 6, 7].map(i => `{{A.netWorth.${i}|num}}`)],
      ['Borrowings incl. leases', ...[3, 4, 5, 6, 7].map(i => `{{A.borrowings.${i}|num}}`)],
      ['Cash and investments (Screener, incl. customers\' money)', ...[3, 4, 5, 6, 7].map(i => `{{A.cashAndInvestments.${i}|num}}`)],
      ['Net fixed assets', ...[3, 4, 5, 6, 7].map(i => `{{A.fixedAssets.${i}|num}}`)],
      ['Trade receivables', ...[3, 4, 5, 6, 7].map(i => `{{A.receivables.${i}|num}}`)],
    ], source: SRC.co + `. In forecasts the model's treasury is the company's cash balance (customers' money, ₹${n0(-BS.otherTreasury)} cr at Mar-26, taken out) net of leases.` } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; foreign holders selling, domestic funds buying; the founder owns ~19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 6% (Dec-23) to 25% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (incl. founder)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'hbar', title: 'Holders above 5% at 31-Mar-2026', unit: '% of shares', x: C.holdersMar26.map(h => h.name), series: [{ name: 'Stake', values: C.holdersMar26.map(h => h.pct), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 10(a)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after ESOP charge)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./PAYTM.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PAYTM.research.js')) ? require('./PAYTM.research') : null;
  const report = {
    symbol: 'PAYTM', listing: 'NSE: PAYTM · BSE: 543396', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial platforms',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
