// Allied Blenders report, Part A (2): capital allocation and debt since the IPO, balance sheet & cash, ownership base,
// annotated statements.
const X = require('./ABDL.ctx');
const { C, F, A, n0, n1, pc, ix, FY26, DB, G, ND, GROSS, ndToEbitda, RAISE, MULT, price, b, YRS } = X;
const CP = C.capexProgramme, IPO = C.ipo, R = DB.receivables, M26 = DB.mar26;
const SRC = 'Allied Blenders annual reports and presentations; Screener.in (consolidated); GAM Research';
const yrs = ['FY24', 'FY25', 'FY26'], at = (k, fy) => A[k][ix(fy)], ndHist = DB.netDebtCompany;
const ndX = ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], ndV = [ndHist['Mar-24'], ndHist['Mar-25'], ndHist['Mar-26'], ndHist['Jun-26'], ...ND.slice(1).map(Math.round)];
const intX = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], intV = [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => at('interest', y)), ...F.interest];
const promoterDiv = FY26.dividendCr * G.promoterPctJun26 / 100;

const capital = {
  id: 'capital', nav: 'Capital allocation & debt', kicker: 'Capital allocation', title: `Capital allocation: ₹1,000 cr of IPO money went into receivables and old dues, not lasting debt reduction; net debt is ₹${n0(ndHist['Jun-26'])} cr and on our numbers passes ₹${n0(Math.floor(ND[1] / 100) * 100)} cr in FY27 as a ₹${n0(CP.total)} cr capex plan is built`,
  blocks: [
    { p: `**What the IPO did.** ABD raised ₹${n0(IPO.freshCr)} cr of new money in July 2024 (the promoters sold another ₹${IPO.ofsCr} cr) and said it used the proceeds to repay high-cost debt and statutory arrears. The interest bill did fall, from ₹${n0(at('interest', 'FY24'))} cr (FY24) to ₹${n0(at('interest', 'FY25'))} cr (FY25). But debt itself did not stay down: in the same year receivables rose by ~₹500 cr (Telangana's state corporation stopped paying on time), inventory by ₹150 cr and other liabilities, including old statutory dues, fell by ~₹250 cr, so cash from operations was **−₹${n0(-at('cfo', 'FY25'))} cr**. Net debt was ₹${n0(ndHist['Mar-24'])} cr before the IPO and ₹${n0(ndHist['Mar-25'])} cr a year after it. In effect the new equity financed working capital. In FY26 operations generated ₹${n0(at('cfo', 'FY26'))} cr (helped by ₹160 cr more supplier finance), but capex jumped to ₹${n0(at('capex', 'FY26'))} cr and a first dividend of ₹${n0(A.dividendsPaid[b])} cr was paid: net debt rose to ₹${n0(ndHist['Mar-26'])} cr (₹${n0(ndHist['Jun-26'])} cr at Jun-26, 1.7x EBITDA).` },
    { pair: [
      { type: 'column', title: `Net debt: ₹${n0(ndHist['Mar-24'])} cr before the IPO, ₹${n0(ndHist['Mar-26'])} cr at Mar-26; ~₹${n0(ND[2])} cr by Mar-28E on our numbers`, unit: '₹ crore; company figures to Jun-26 (Mar-24: Screener borrowings less cash); Mar-27E onwards = GAM model', x: ndX, series: [{ name: 'Net debt', values: ndV, fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations; Screener.in; GAM estimates' },
      { type: 'column', title: `Finance cost: ₹${n0(at('interest', 'FY24'))} cr (FY24) to ₹${n0(at('interest', 'FY25'))} cr after the IPO; back to ~₹${n0(F.interest[1])} cr by FY28E`, unit: '₹ crore; FY26 includes ₹19 cr of interest on earlier-year tax; FY27-29E = GAM (debt path × cost)', x: intX, series: [{ name: 'Finance cost', values: intV, fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 note 39; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', ...yrs, 'Note'], wide: [4], rows: [
      ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), 'FY25: receivables +₹507 cr, inventory +₹150 cr, old statutory dues paid'],
      ['Capex', ...yrs.map(y => n0(at('capex', y))), 'FY26: PET plant, malt distillery, Aurangabad expansion, Moradabad site'],
      ['Acquisitions', '–', '54', '–', 'Minakshi distillery and luxury brands (FY25)'],
      ['Interest paid', '172', '125', '135', 'Outside "cash from operations" in the company\'s presentation'],
      ['Dividends paid', '–', '–', n0(A.dividendsPaid[b]), `FY25 dividend ₹${FY26.dpsFY25} a share; FY26 dividend ₹${FY26.dps} (₹${n0(FY26.dividendCr)} cr) paid in FY27`],
      ['New equity', '–', '976', '–', 'IPO fresh issue, net of costs'],
      { hl: true, cells: ['**Net debt at March**', ...['Mar-24', 'Mar-25', 'Mar-26'].map(k => `**${n0(ndHist[k])}**`), '**Unchanged across the IPO year; +₹215 cr in FY26**'] },
    ], source: 'Screener.in cash flow; Q4FY26 presentation; AR FY26' } },
    { exhibit: { type: 'table', title: `The ₹${n0(CP.total)} cr backward-integration programme`, head: ['Project', 'Cost (₹ cr)', 'What it does', 'When'], wide: [2], rows: CP.projects.map(p => [p.name, n0(p.cost), X.rup(p.capacity), p.when]), source: 'Q1FY27 presentation (slides 22-24); Q4FY26 call; India Ratings (19-Aug-2026)' } },
    { callout: `**The capital question: something has to give.** Management promises to stay below 2x net debt/EBITDA and 0.75x net debt/equity through the capex phase and to fund it from "internal accruals and debt". On our forecasts (capex ₹${n0(F.capex[0])} cr and ₹${n0(F.capex[1])} cr, working capital at 42% of sales, a dividend of ~₹${n0(F.dividends[0])} cr) net debt reaches ~₹${n0(ND[1])} cr at Mar-27E, **${n1(ndToEbitda[1])}x EBITDA**, before easing to ${n1(ndToEbitda[2])}x and ${n1(ndToEbitda[3])}x. To keep its word ABD needs one of three things: Telangana to clear its ~₹${R.telanganaOverdue} cr of overdues, slower capex, or new equity. The board approved an issue of up to ₹1,000 cr of equity in May 2026 and put it to the July 2026 AGM (India Ratings notes it would cut leverage), and new shares would also help the promoters reach the 25% public float due by July 2027. A raise is not in our numbers; because debt costs ~10%, ₹${n0(RAISE.amount)} cr raised at ₹${RAISE.at} would add ${n1(RAISE.dilution)}% to the share count yet lift Sep-28E EPS to ~₹${n1(RAISE.epsSep)} (value ~₹${n0(RAISE.value)} at ${MULT.base}x). Meanwhile ABD pays a ₹${n0(FY26.dividendCr)} cr dividend (₹${n0(promoterDiv)} cr of it to the promoters) and ~₹${n0(G.rpt.interestToBinaChhabria)} cr of interest to its co-promoter while borrowing to build plants.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(R.mar26)} cr of receivables (${A.debtorDays[b]} days of net sales), 68% owed by state corporations; ₹${n0(M26.billDiscounting)} cr of them already discounted with banks and ₹${n0(DB.supplierFinance.mar26)} cr of payables financed by suppliers' banks`,
  blocks: [
    { p: `At Mar-26 ABD had equity of ₹${n0(A.netWorth[b])} cr and gross debt of ₹${n0(M26.gross)} cr: working-capital lines ₹${n0(M26.cashCredit)} cr, **bill discounting ₹${n0(M26.billDiscounting)} cr** (₹${n0(M26.billDiscountingTelangana)} cr against Telangana's corporation, ₹${n0(M26.billDiscountingRajasthanAP)} cr against Rajasthan's and Andhra Pradesh's), term loans ₹${n0(M26.termLoans)} cr (${X.rup(DB.termLoanRates)}) and **₹${n0(M26.promoterLoan)} cr from co-promoter Bina Chhabria**, unsecured, repayable on demand and costing ~11.6%. Cash was ₹${n0(M26.cash + M26.otherBank)} cr, of which ₹${n0(M26.otherBank)} cr sits in deposits that are mostly under lien. The asset side is mostly working capital: receivables ₹${n0(R.mar26)} cr (₹${n0(R.apr24)} cr two years earlier), of which ₹${n0(R.govtCorporations)} cr is due from government corporations on 45-60 day terms. India Ratings puts debtor days at ${R.debtorDaysOnGross.FY26} on gross revenue (${R.debtorDaysOnGross.FY24} in FY24) and blames Telangana, ${R.telanganaShareOfImflRevenue.replace(' (', ' of IMFL revenue (')}. Only ₹${n0(R.eclProvision)} cr is provided and ₹${n0(R.over6monthsGood)} cr of "good" receivables are more than six months past due. Inventory rose 30% to ₹${n0(DB.inventory.mar26)} cr (bulk Scotch bought ahead, luxury stock). Trade payables of ₹${n0(A.payables[b])} cr include ₹${n0(DB.supplierFinance.mar26)} cr that suppliers have discounted with banks (₹${n0(DB.supplierFinance.mar25)} cr a year earlier): not debt in the accounts, but the same banks' money. Contingent liabilities are ₹${n0(DB.contingentLiabilities)} cr and capital commitments ₹${n0(CP.capitalCommitments['Mar-26'])} cr.` },
    { pair: [
      { type: 'line', title: `Working capital: receivables ${A.debtorDays[b]} days of net sales (${A.debtorDays[ix('FY24')]} in FY24)`, unit: 'Days (Screener; inventory and payables on cost of goods)', x: 'A.labels', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'line', title: 'ROE: ~0% before FY25, 14% in FY26; ~20% by FY28E on our forecasts', unit: 'Return on average equity (%); FY27-29E = GAM', x: 'fin.labels', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 26, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Modelling notes.** (1) Net debt in the model is Screener's borrowings (including bill discounting, the promoter loan and ₹5 cr of leases) less cash: ₹${n0(ND[0])} cr at Mar-26 against the company's ₹${n0(ndHist['Mar-26'])} cr. (2) Supplier-financed payables stay in working capital, as in the accounts; unlike Radico's acceptances they carry no separate interest line. (3) Working capital is held at the FY26 level of ${n1(F.owcPct)}% of sales, so each ₹100 of growth ties up ₹42; a Telangana clean-up would release cash we do not assume. (4) Interest is built from the debt path (ABDL.val.js), not held flat. (5) The engine shows net debt as negative "treasury" in forecast years.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: `Ownership: the Chhabria family ${n1(G.promoterPctJun26)}% at June 2026 (${n1(G.promoterPctAfterSale)}% after a September sale) and must be at 75% by July 2027; institutions own under 9%`,
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions: foreign 3.2%, domestic 5.1% at Jun-2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 80.9% from listing to Jun-2026', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 85, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts (ABDL.patch.js applied: Screener\'s two stray standalone columns removed, so history starts at FY20; net profit is profit attributable to owners; FY25-26 dividend payout corrected). Revenue is net of excise and excludes other income; EBITDA is before other income (the company\'s own figures include it). Screener\'s "other income" line nets exceptional items. Quarters are as first reported. FY27-29E are GAM estimates (no exceptional items).' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Net revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (net of exceptional items, Screener)', flag: { type: 'pct', th: 80 } }, { key: 'interest', name: 'Finance cost', flag: { type: 'pct', th: 20 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable to owners)', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, as first reported)', rows: [
      { key: 'sales', name: 'Net revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (attributable)', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
