// Maharashtra Seamless report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, businesses, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in MAHSEAMLES.ctx.js; forecast and valuation figures are live tokens
// ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MAHSEAMLES.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, EVS, EVB, evSector, evMULT, ALTTP, ebSep, trSep, trPs, rating, evAtPrice, peAtPrice, exCashPe, mcap, tpTr80 } = X;
const P2 = require('./MAHSEAMLES.part2'), P3 = require('./MAHSEAMLES.part3'), P4 = require('./MAHSEAMLES.part4'), P5 = require('./MAHSEAMLES.part5'), P6 = require('./MAHSEAMLES.part6');
const trPct = n0(-X.ndMar26 / mcap * 100);
const W = X.weekly.filter(([d]) => d >= '2023-04-01');
const TRH = [['Mar-22', 719], ['Mar-23', 1233], ['Mar-24', 2154], ['Mar-25', 2936], ['Mar-26', 3900]];

const cover = {
  headline: 'India\'s largest seamless-pipe maker with 39% of its market value in mutual funds: fairly priced',
  lead: `Maharashtra Seamless (D.P. Jindal group) makes seamless and welded steel pipe, mainly for oil and gas wells, and holds over half the Indian seamless market. It has no debt and ₹${n0(C.treasury.jun26.total)} cr of mutual funds and bonds. Operating EBITDA fell from ₹1,199 cr (FY24) to ₹669 cr (FY26) as PSU tenders slowed and Chinese imports rose; Q1FY27 was better (₹179 cr, 16.4% margin) and the order book is the highest in five disclosures. Reported profit is harder to read: other income was 41% of FY26 pre-tax profit and 54% of Q1FY27's. We forecast operating EBITDA of ₹{{F.ebitda.0|num}} / ₹{{F.ebitda.1|num}} / ₹{{F.ebitda.2|num}} cr for FY27-29E. No broker target stood on 30-Sep-2026 that we could verify, so the method is ours: the house rule (own forward EV/EBITDA median since April 2021, ${n1(EVS.med)}x, moved by the ${pc1(evSector)} five-year move of the steel-pipe peers) gives **${evMULT.base}x** Sep-28E EBITDA of ₹${n0(ebSep.base)} cr, plus net treasury of ₹${n0(trSep)} cr at book: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} vs ₹${n0(price)}). Rating: **${rating}**. ${ruleText}`,
  arguments: [
    { h: 'A dominant, debt-free pipe business', p: 'About 55% of Indian seamless pipe (company; ICRA: "more than 50%"), the only domestic maker up to 20 inches, a registered supplier to ONGC and Oil India, rated AA+ (Stable) by ICRA. Seamless volumes have held at 399-442 kt a year for three years. The order book was ₹1,709 cr at 31-Jul-2026, 42% from ONGC and Oil India and 20% exports.' },
    { h: 'No pricing power, and a duty under review', p: 'Seamless EBITDA per tonne fell from ₹25,931 (FY24) to ₹12,591 (FY26) on unchanged volumes, then recovered to ₹15,660 in Q1FY27. PSU orders go by tender and imports are 20-25% of the market. The anti-dumping duty has been extended only to 27-Jan-2027 pending review. The order book covers three to four months, so nothing beyond Q2FY27 is visible. We model a margin of {{F.ebitdaMargin.0|pct}} in FY27E fading to {{F.ebitdaMargin.2|pct}}.' },
    { h: 'A treasury that distorts profit and is not coming back', p: `Net cash and investments were ₹${n0(-X.ndMar26)} cr at Mar-2026 (${trPct}% of market value), 90% in mutual funds including equity, hybrid, gold and silver schemes; the split is not disclosed. Fund gains made other income ₹388 cr in FY26 and ₹174 cr in Q1FY27, after −₹51 cr in Q4FY26. The payout is under 20% and management says there is "no cap" on cash while it waits for a distressed asset. A demerger approved on 22-May-2026 was withdrawn by 8-Aug-2026 without an explanation on the call.` },
    { h: `Valuation: the rule says ${rating}`, p: `At ₹${n0(price)} the stock trades at ${n1(evAtPrice)}x our Sep-28E EBITDA after the treasury (${n1(peAtPrice)}x Sep-28E EPS; ${n1(exCashPe)}x the operations' earnings), against a ${n1(EVS.med)}x median forward EV/EBITDA since 2021. ${evMULT.base}x plus the treasury gives {{dcf.tp|inr}}. Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. On the since-April-2023 window the method gives ~₹${n0(ALTTP.postBreak)} (flagged); with the treasury at a 20% discount, ₹${n0(tpTr80)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether seamless dispatches reach the guided 105-110 kt and margin per tonne holds.',
    'Government decision on the anti-dumping duty on Chinese seamless pipe (current extension ends 27-Jan-2027).',
    'ONGC and Oil India tender flow once the July 2026 order book is shipped.',
    'Any use of the ₹3,848 cr treasury: acquisition, buyback, higher dividend, or a new restructuring proposal.',
    'Telangana finishing line (releases ~100 kt a year of idle hot-mill capacity).',
    'Equity and gold markets: they set other income quarter by quarter.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYX = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Operating EBITDA: ₹1,199 cr (FY24) to ₹669 cr (FY26)', unit: 'EBITDA excl. other income (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Operating EBITDA', values: SA.map(a => a.screenerEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Seamless EBITDA per tonne: halved, then a partial recovery', unit: '₹ per tonne', x: QL, series: [{ name: 'EBITDA per tonne', values: SQ.map(q => q.seamlessEbitdaPerT), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Treasury: ₹719 cr to ₹3,900 cr in four years', unit: 'Cash and investments (₹ crore)', x: TRH.map(t => t[0]), series: [{ name: 'Cash and investments', values: TRH.map(t => t[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated balance sheet). Company: liquid investments ₹3,848 cr at Jun-2026' },
      { type: 'column', title: 'Other income by quarter: −₹51 cr to +₹200 cr', unit: '₹ crore', x: QL, series: [{ name: 'Other income', values: SQ.map(q => q.otherIncome), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹71 at the peak, ₹52 in FY26, ~₹{{F.eps.0|n1}} in FY27E', unit: 'EPS (₹)', x: FYX, series: [{ name: 'EPS', values: [...A.eps.slice(b - 4, b + 1), ...F.eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates. FY22 includes a tax credit' },
      { type: 'column', title: 'Order book: highest of five disclosures at Jul-2026', unit: '₹ crore', x: C.orderBook.points.map(p => p[0]), series: [{ name: 'Order book', values: C.orderBook.points.map(p => p[1]), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: 2-4x before 2023, ${n1(EVB.med)}x since; median ${n1(EVS.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple ${evMULT.base}x (median ${n1(EVS.med)}x)`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point); EV with year-end net treasury; actual EBITDA, GAM estimates FY27-29E' },
      { type: 'line', title: `Share price: ₹${n0(price)} on 30-Sep-2026, of which ~₹${n0(trPs)} is treasury (Sep-27E)`, unit: '₹ per share (weekly close)', x: W.map(x => x[0]), series: [{ name: 'Maharashtra Seamless', values: W.map(x => x[1]), fmt: 'inr', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, source: 'Screener.in weekly prices to 30-Sep-2026' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
