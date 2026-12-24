// Authoring source for the Ircon International (IRCON) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). CONSOLIDATED data.
// Part A (this file): chapters built on reported financials (Screener consolidated, after IRCON.patch.js; Annual Report FY26).
// Part B (IRCON.research.js + part2-6, shared IRCON.ctx.js / ctx1.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/IRCON.js  (runs IRCON.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IRCON', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'IRCON.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/IRCON.update-Q2FY27.js instead; initiation.json and the multiples (IRCON.val.js) are left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('IRCON: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./IRCON.val').syncMultiples().changed) { console.log('Inputs changed: run node src/model.js IRCON, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, AS = MOD.forecast.assumptions, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research', ar: 'Ircon AR FY26 (consolidated notes)' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], L7 = A.labels.slice(-7), SA7 = L7.map(l => SG.annual.find(a => a.fy === l));
const SAF = SG.annual.filter(a => a.clientFunds != null);
const B = CO.fy26.balance, FY = CO.fy26, OI = FY.otherIncomeBreakup, SAL = FY.standalone, CF = FY.cashflow;
const netOther = i => A.otherIncome[i] - A.interest[i];
const cagr = (a, z, n) => (Math.pow(z / a, 1 / n) - 1) * 100;
const TRE0 = A.cash[b] + A.investments[b] + AS.otherTreasury.base - A.borrowings[b];
const saM = l => SG.annual.find(a => a.fy === l).saOpm;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue fell 28% from its FY24 peak; profit fell faster, and interest now eats what the parent earns on cash',
  blocks: [
    { p: `Ircon's revenue rose from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY24')])} cr in FY24 (${n1(cagr(A.sales[ix('FY21')], A.sales[ix('FY24')], 3))}% a year), as large railway projects assigned before 2021 reached full execution. It then fell to ₹${n0(A.sales[ix('FY25')])} cr in FY25 and ₹${n0(A.sales[b])} cr in FY26, ${Math.round((1 - A.sales[b] / A.sales[ix('FY24')]) * 100)}% below the peak, because those projects were finishing and new work has to be won in open tenders. Consolidated EBITDA (before other income) was ${n1(A.ebitdaMargin[ix('FY24')])}% of revenue in FY24 and ${n1(A.ebitdaMargin[b])}% in FY26, but that figure mixes two very different businesses: the parent's contracting margin fell from ${saM('FY24')}% to ${saM('FY26')}% (${saM('FY20')}% in FY20), while the road and solar subsidiaries, with high margins and high debt, grew. Net profit fell from ₹${n0(A.pat[ix('FY24')])} cr (EPS ₹${A.eps[ix('FY24')].toFixed(2)}) to ₹${n0(A.pat[b])} cr (EPS ₹${A.eps[b].toFixed(2)}).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹12,514 cr in FY24, ₹9,071 cr in FY26', unit: 'Consolidated revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹930 cr in FY24, ₹592 cr in FY26', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { p: `**Other income and finance costs have changed places.** Other income on Screener's basis was ₹${n0(A.otherIncome[b])} cr in FY26: ₹${n0(FY.otherIncome)} cr of the group's own other income (of which ₹${n0(OI.exchangeGain + OI.exchangeReclass)} cr was exchange gains that we do not expect to recur) and ₹${n0(FY.jvShare)} cr of profit from joint ventures, almost all of it from Ircon-Soma Tollway, whose concession ended in May 2026. Finance costs rose from ₹${n0(A.interest[ix('FY21')])} cr in FY21 to ₹${n0(A.interest[b])} cr in FY26, because the subsidiaries borrowed to build hybrid-annuity roads and a 500 MW solar plant (borrowings ₹${n0(A.borrowings[ix('FY21')])} cr to ₹${n0(A.borrowings[b])} cr). Other income less finance costs was ₹${n0(netOther(ix('FY23')))} cr in FY23 and ₹${n0(netOther(b))} cr in FY26; on our numbers it turns negative in FY27E (₹{{F.otherIncome.0|num}} cr against ₹{{F.interest.0|num}} cr).` },
    { pair: [
      { type: 'line', title: 'Parent contracting margin: 9.2% (FY20) to 4.2% (FY26)', unit: 'Standalone core EBITDA margin (%)', x: SG.annual.map(a => a.fy), series: [{ name: 'Standalone margin', values: SG.annual.map(a => a.saOpm), fmt: 'pct' }, { name: 'Consolidated margin', values: SG.annual.map(a => a.opm), fmt: 'pct' }], labels: 'last', min: 0, max: 12, source: 'Company presentations and AR FY26 (standalone FY25-26); PL Capital (standalone FY20-24); Screener.in (consolidated)' },
      { type: 'stacked', title: 'Where profit before tax comes from', unit: '₹ crore', x: L7, series: [{ name: 'EBITDA less depreciation', values: L7.map(l => Math.round(A.ebitda[ix(l)] - A.dep[ix(l)])), fmt: 'num' }, { name: 'Other income less finance costs', values: L7.map(l => Math.round(netOther(ix(l)))), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated); other income includes the share of joint ventures\' profit' },
    ] },
    { callout: `**Our view:** the parent is a contractor that now wins its work in open tenders at a 4-5% margin; the group adds concessions that earn an operating margin but carry ₹${n0(B.borrowings)} cr of project debt. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}}, group EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} and EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E. FY27E EPS falls by more than a third: no Ircon-Soma profit, no exchange gains, a full year of interest on the solar plant and the roads. Q1FY27 (EPS ₹${CO.q1fy27.eps.toFixed(2)}) is consistent with that.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital allocation: ₹6,700 cr of profit in twelve years, negative operating cash, and the money went into concessions',
  blocks: [
    { p: `The parent contractor needs little plant. The group's capital went elsewhere: ₹${n0(sumR('capex', 'FY24', 'FY26'))} cr of capex in FY24-26, nearly all of it the 500 MW solar plant of Ircon Renewable Power (project cost ₹2,801 cr; capital work in progress ₹${n0(B.cwip)} cr still open at Mar-26), and hybrid-annuity roads, whose construction cost is booked as a receivable from the National Highways Authority rather than as capex: that asset rose from ₹${n0(B.hamAssetApr24)} cr (Apr-24) to ₹${n0(B.hamAsset)} cr (Mar-26). On our reading that is why operating cash flow was negative in FY23-26 (−₹${n0(-A.cfo[b])} cr in FY26, with ₹${n0(-CF.loansAndOtherAssets)} cr going into loans and other assets). Over FY15-26 the group made ₹${n0(A.cumulative.pat)} cr of net profit and ₹${n0(A.cumulative.cfo)} cr of operating cash on Screener's count.` },
    { pair: [
      { type: 'column', title: 'Operating cash: negative in six of the last eight years', unit: '₹ crore (consolidated)', x: A.labels.slice(-8), series: [{ name: 'Net profit', values: A.pat.slice(-8), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-8), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated cash flow)' },
      { type: 'line', title: 'ROCE: 16-18% in FY23-24, 9% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', source: 'Screener.in (consolidated; before tax)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      { hl: true, cells: ['**Left over after capex and dividends**', ...[['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
      ['Borrowings at the end of the period', n0(A.borrowings[ix('FY23')]), n0(A.borrowings[b]), ''],
    ], source: 'Screener.in cash flow, profit and loss and balance sheet (consolidated). The gap was filled by project loans in the subsidiaries' } },
    { callout: `**The capital question:** return on equity was ${n1(A.roe[ix('FY24')])}% in FY24 and ${n1(A.roe[b])}% in FY26, and is {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} on our forecasts, about half our ${n1(MOD.forecast.dcf.ke)}% cost of equity. The subsidiaries hold ₹${n0(FY.subsidiaries.sumEquity)} cr of Ircon's equity and lost ₹${n0(-FY.subsidiaries.sumPat)} cr after tax in FY26 (${FY.subsidiaries.lossMakers} of 11 lost money); management plans another ${CO.fy26.balance.furtherSpvEquityMgmt.replace('Rs', '₹')}. The dividend was ₹${FY.dividend.total.toFixed(2)} a share (${FY.dividend.payoutPctStandalone}% of standalone profit, ${FY.dividend.pctOfNetWorth}% of net worth), below the government's guideline of 4% of net worth. **An engine limit to note:** our model holds working capital at FY26's share of revenue (about ${Math.round(F.owcPct)}%, because Screener's working capital includes the annuity receivables and construction work in progress), so forecast free cash flow is negative (₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr); the valuation chapter shows what a lower ratio does to the DCF.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(A.cash[b])} cr of cash, but ₹${n0(B.clientsFund + B.projectFund)} cr of it is not Ircon's; ₹${n0(B.borrowings)} cr of project debt is`,
  blocks: [
    { p: `At 31-Mar-2026 the group had total assets of ₹${n0(B.totalAssets)} cr and net worth of ₹${n0(B.netWorth)} cr. **Cash is mostly other people's money.** Cash and bank balances were ₹${n0(B.cashAndBank)} cr. Of these, ₹${n0(B.clientsFund)} cr were clients' funds (interest on them is passed back to the clients) and ₹${n0(B.projectFund)} cr were project funds held against amounts owed to sub-contractors and suppliers (AR FY26, note 14). What is left, about ₹${n0(B.ownCash)} cr, is close to the ₹${n0(B.ownCashStandaloneMgmt)} cr of own cash management gives for the parent, plus cash in the subsidiaries. Against the cash, clients had paid ₹${n0(B.clientAdvances)} cr of advances and Ircon held ₹${n0(B.retentionHeld)} cr of sub-contractors' retention money.` },
    { p: `**The debt is real, and sits in the subsidiaries.** Borrowings were ₹${n0(B.borrowings)} cr (₹${n0(B.borrowingsApr24)} cr two years earlier; ₹${n0(A.borrowings[b])} cr on Screener, which adds ₹${n0(B.leases)} cr of leases): bank term loans ₹${n0(B.bankTermLoans)} cr for the hybrid-annuity roads and the solar plant, bill discounting ₹${n0(B.billDiscounting)} cr, and ₹${n0(B.ocd)} cr of optionally convertible debentures at ${B.ocdRate}% issued by the solar subsidiary to its 24% partner. The parent itself owes almost nothing (finance cost ₹${n1(SAL.financeCost)} cr), but it stands behind the subsidiaries: corporate guarantees of ₹${n0(B.corporateGuarantee)} cr (₹${n0(B.guaranteedLoansDrawn)} cr drawn) and ${B.sponsorSupport} sponsor-support undertakings. We therefore treat the debt as the shareholder's.` },
    { pair: [
      { type: 'column', title: 'Own cash: about ₹1,400-2,200 cr; the rest belongs to clients and suppliers', unit: '₹ crore at year end', x: SAF.map(a => a.fy), series: [{ name: 'Own cash (our count)', values: SAF.map(a => a.cash - a.clientFunds), fmt: 'num' }, { name: 'Clients\' and project funds', values: SAF.map(a => a.clientFunds), fmt: 'num' }], labels: 'none', source: 'Screener.in (cash); annual reports FY22, FY24, FY26 (clients\' funds; project funds disclosed from FY24 only, so earlier own cash is overstated)' },
      { type: 'column', title: 'Borrowings: ₹331 cr (FY21) to ₹5,726 cr (FY26)', unit: '₹ crore at year end', x: L7, series: [{ name: 'Borrowings', values: SA7.map(a => a.borrowings), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated; includes leases)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (subsidiaries\' project loans, leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      ['of which clients\' and project funds', ...L5.map(l => { const s = SG.annual.find(a => a.fy === l); return s.clientFunds != null ? n0(s.clientFunds) : '–'; }), '', ''],
      ['Investments (joint ventures at equity value, mutual funds)', ...L5.map(l => n0(A.investments[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      { hl: true, cells: ['**Net debt in our model** (negative = net debt)', '', '', '', '', `**${n0(TRE0)}**`, '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
    ], source: `Screener.in (consolidated); ${SRC.ar}; GAM estimates. Mar-26 = cash ₹${n0(A.cash[b])} cr − clients' and project funds ₹${n0(-AS.otherTreasury.base)} cr + investments ₹${n0(A.investments[b])} cr − borrowings ₹${n0(A.borrowings[b])} cr. FY22-23 clients' funds exclude project funds (not disclosed then)` } },
    { callout: `**Risks on the asset side:** (1) **Contingent liabilities** were ₹${n0(B.contingentTotal)} cr (₹${n0(B.contingentTotalPrev)} cr), including ₹${n0(B.contractClaims)} cr of contract claims against the group not acknowledged as debt. (2) **Claims Ircon has made:** Ircon PB Tollway has submitted a compensation claim of ₹${n0(B.pbTollClaimOnNhai)} cr to the National Highways Authority for traffic diverted from the Bikaner-Phalodi road by new roads; it is not in the accounts, and the road lost ₹37.6 cr in FY26. (3) A ₹${n1(B.oraiAwardProvided)} cr arbitration award against NHAI (Orai highway) was released against a bank guarantee and is held as a liability until the court decides. (4) The auditor's emphasis of matter: Ircon-Soma Tollway and IRSDC are accounted for on a liquidation basis, with no impairment seen; Ircon's share of Ircon-Soma's net worth was ₹${n1(CO.jvs.rows[0][1])} cr.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 65.17%; 10.8 lakh small shareholders most of the rest; institutions under 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold little: foreign investors 4.6%, domestic 1.8%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 6 lakh (Dec-23) to 12.5 lakh (Mar-25), 10.8 lakh now', unit: 'Number of shareholders (lakh)', x: MOD.shareholding.periods, series: [{ name: 'Shareholders', values: MOD.shareholding.rows['No. of Shareholders'].map(v => Math.round(v / 10000) / 10), fmt: 'n1' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs (subsidiaries\' project loans)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. share of joint ventures)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const P = require('./IRCON.research');
  const report = {
    symbol: 'IRCON', listing: 'NSE: IRCON · BSE: 541956', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Capital Goods & Construction',
    cover: P.cover,
    sections: P.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: P.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
