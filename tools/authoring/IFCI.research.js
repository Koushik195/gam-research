// IFCI report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in IFCI.ctx.js (multiple
// derivation in IFCI.mult.js). Forecast and valuation figures are live tokens ({{...}}). As of 30-Sep-2026.
const X = require('./IFCI.ctx');
const { F, V, SG, SH, K26, QS, QC, n0, n1, n2, pc, price, pbMult, bvSep28, OWN, FAC, fwdPb, fwdPbNow, trailPb, rating, navPs, pNav, lookNse, shares, hi52, pxPeak, GOV, P, shortName, mv } = X;
const P2 = require('./IFCI.part2'), P3 = require('./IFCI.part3'), P4 = require('./IFCI.part4'), P5 = require('./IFCI.part5'), P6 = require('./IFCI.part6');

const cover = {
  headline: 'A dead lender wrapped around an NSE stake: the stake is now listed and already in book, and the stock still trades at 1.6x it',
  lead: `IFCI, India's first development financier, stopped lending in FY22. Its own loans are 95.7% bad, its capital ratio is −17.6%, and the government, which owns 72.6%, has put in another ₹1,000 cr of equity since Apr-2024. The value is one level down: 52.86% of StockHolding (SHCIL), India's largest custodian, which owned ~4.44% of NSE. NSE listed on 24-Sep-2026 at ₹1,800; at its 30-Sep close (₹1,763) IFCI's look-through share of the stake is worth ~₹${n0(lookNse)} cr after tax, ₹${n0(lookNse / shares)} a share. Marking it to market lifts our FY27E book to ₹{{F.bvps.0|n1}}. No broker covers IFCI, so we use the market's yardstick, **price to book**, in its rule form: own forward P/B since Apr-2024 (the turnaround window) ${OWN.med.toFixed(2)}x × the government financiers' ${pc(FAC.gov_W)} move = **${pbMult}x Sep-28E book of ₹${n1(bvSep28)}: {{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}: even the bull is below ₹${n1(price)}.`,
  arguments: [
    { h: 'The lender is finished', p: `No new loans since FY22. Gross NPAs ₹${n0(QS.gnpa)} cr (${QS.gnpaPct}%), net NPA ${QS.nnpaPct}% of net advances, CRAR ${QS.crar}% against a 15% minimum. IFCI's own Q1FY27 profit of ₹${n1(QS.pat)} cr came after a ₹${n1(-QS.impairment)} cr write-back; before it, the parent lost money. It pays ~11.5% on ₹3,500 cr of legacy bonds and earns little on what is left.` },
    { h: 'The value is SHCIL and its NSE stake', p: `SHCIL earned ~₹${n0(SH.fy26.pat)} cr in FY26 (custody, depository, e-stamping, NSE dividends). SHCIL's ~10.99 cr NSE shares were carried at ₹${n0(K26.fvociEquity)} cr in Mar-26 and were worth ~₹${n0(X.nseVal)} cr at the 30-Sep close. After tax, IFCI's 52.86% share of the gain is ~₹${n0(X.remarkOwners)} cr; with it, net asset value is ~₹${n1(navPs)} a share.` },
    { h: 'NSE\'s listing removes the mystery, not the discount', p: `Before 24-Sep-2026 the NSE stake was a guess; now it is a price, and it will sit in IFCI's book. At ₹${n1(price)} IFCI trades at ${n2(pNav)}x that NAV: the market is paying ~₹${n0(X.impliedShcilPremium)} cr above book for SHCIL's franchise and the group consolidation, ~${Math.round(X.impliedShcilPremium / X.shcilCorePat)}x SHCIL's ~₹${n0(X.shcilCorePat)} cr of profit outside NSE dividends. Holding companies usually trade at a discount.` },
    { h: 'Valuation: every row of the rule is below the price', p: `At ₹${n1(price)} IFCI is ${n2(trailPb)}x FY26 book and ${n2(fwdPbNow)}x our FY28E book. Its own forward P/B since Apr-2024 has a median of ${OWN.med.toFixed(2)}x; the government financiers it trades with are ${Math.abs(Math.round(FAC.gov_W))}% below their medians for the same window. With no sector factor the rule gives ₹${X.SENS[5].tp}; with the ten private lenders ₹${X.SENS[2].tp}. Justified P/B (₹${n0(mv('jpb').value)}) and residual income show what IFCI's earnings are worth on their own: almost nothing.` },
  ],
  keyRows: [['Earning assets (₹ cr)', 'aum', 'num'], ['Total income (₹ cr)', 'sales', 'num'], ['PBT (₹ cr)', 'pbt', 'num'], ['Net profit incl. minorities (₹ cr)', 'pat', 'num'], ['Owners\' profit (₹ cr)', 'patAttrib', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the NSE stake re-marked at the 30-Sep price, SHCIL\'s IPO sale proceeds (61.875 lakh NSE shares at ₹1,785, ~₹1,104 cr before tax), NSE\'s dividend.',
    'Group consolidation: in-principle DFS approval since Nov-2024; a scheme, swap ratio with SHCIL\'s other shareholders, RBI and NCLT approvals are all still to come. The swap ratio decides whether IFCI\'s minorities gain.',
    'NSE\'s share price: each ₹100 on NSE moves IFCI\'s look-through value by ~₹' + n0(SH.nseSharesApprox * 100 * (1 - X.TAX) * SH.stake / 100) + ' cr (₹' + n1(SH.nseSharesApprox * 100 * (1 - X.TAX) * SH.stake / 100 / shares) + ' a share).',
    'Recapitalisation: the government has injected ₹500 cr a year by preferential allotment (Apr-2024, Feb-2025); another round would dilute at market prices.',
    'Legacy recoveries: any resolution of the ₹3,522 cr gross NPA pool is a write-back to profit.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const IM = SG.incomeMix, AM = SG.assetMix;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Owners\' losses for five straight years to FY23', unit: 'Profit attributable to IFCI shareholders (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Owners\' profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: 'Screener.in (profit for EPS); GAM estimates FY27-29E' },
      { type: 'column', title: 'Government stake up from 55.5% to 72.6% through rescues', unit: 'Promoter (President of India) holding at March (%)', x: ['FY17', 'FY19', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Government', values: [55.53, 56.42, 61.02, 64.86, 66.35, 70.32, 72.57, 72.57], fmt: 'n2' }], labels: 'all', source: 'BSE shareholding pattern via Screener.in' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Earning assets: loans are now 5%; the rest is NSE and cash', unit: '₹ \'000 crore at March', x: AM.labels, series: [{ name: 'Investments (mostly NSE)', values: AM.investments.map(v => +(v / 1000).toFixed(1)), fmt: 'num' }, { name: 'Cash and deposits', values: AM.bank.map(v => +(v / 1000).toFixed(1)), fmt: 'num' }, { name: 'Loans (net)', values: AM.loans.map(v => +(v / 1000).toFixed(1)), fmt: 'num', color: '#7a8a99' }], minLabel: 1, source: 'AR FY25, AR FY26 consolidated balance sheets' },
      { type: 'stacked', title: 'Income is SHCIL\'s fees and NSE dividends, not lending', unit: 'Consolidated revenue by type (₹ crore)', x: IM.labels.slice(0, 3), series: [{ name: 'Interest', values: IM.interest.slice(0, 3), fmt: 'num' }, { name: 'Fees and commission', values: IM.fees.slice(0, 3), fmt: 'num' }, { name: 'Dividends', values: IM.dividends.slice(0, 3), fmt: 'num' }, { name: 'Sales, services, rent, fair value', values: [0, 1, 2].map(i => +(IM.salesServices[i] + IM.rent[i] + IM.fvGains[i]).toFixed(0)), fmt: 'num', color: '#7a8a99' }], minLabel: 60, source: 'AR FY25, AR FY26' },
    ] },
    { pair: [
      { type: 'column', title: 'The lender: 95.7% of loans bad, capital ratio negative', unit: 'Standalone, at the date shown', x: ['Gross NPA % (Mar-26)', 'Gross NPA % (Jun-26)', 'Net NPA % (Jun-26)', 'CRAR % (Jun-26)'], series: [{ name: '%', values: [K26.gnpaPct, QS.gnpaPct, QS.nnpaPct, QS.crar], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 results notes 5, 9; Cofacto (11-Aug-2026) for net NPA' },
      { type: 'hbar', title: `NSE look-through is ₹${n0(lookNse / shares)} of the ₹${n1(price)} price`, unit: '₹ per IFCI share, 30-Sep-2026', x: ['NSE stake (IFCI\'s share, after tax)', 'Net asset value (book + NSE re-mark)', 'GAM target', 'Share price'], series: [{ name: '₹', values: [+(lookNse / shares).toFixed(1), +navPs.toFixed(1), V.tp, price], fmt: 'n1' }], labels: 'all', highlight: 'GAM target', source: 'GAM arithmetic: ~10.99 cr NSE shares × ₹1,763.05, 14.95% tax, 52.86% (AR FY26; Business Today 17-Sep-2026; Screener)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2024: median ${OWN.med.toFixed(2)}x; ${n2(fwdPbNow)}x on 30-Sep`, unit: `Price ÷ next full-year book per share (x; issue-neutral); orange = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2024: ${OWN.med.toFixed(2)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices; owners\' book; GAM FY27-28E (incl. the NSE re-mark)' },
      { type: 'hbar', title: `Government financiers ${pc(FAC.gov_W)} vs their own P/B medians since Apr-2024`, unit: 'Trailing P/B on 30-Sep-2026 vs median since 1-Apr-2024 (%)', x: GOV.map(shortName), series: [{ name: 'Move', values: GOV.map(s => +P[s].pbVsW.toFixed(1)), fmt: 'n1' }], labels: 'all', source: 'Screener.in P/B charts scaled to the NSE close' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.shcil, P2.industry, P3.lender, P3.funding, P3.roaTree, p.financials, P3.moat, P3.guidance, P3.earningsQuality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P4.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
