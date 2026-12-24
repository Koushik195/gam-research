// KFin Technologies (KFINTECH) report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in KFINTECH.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KFINTECH.ctx');
const { C, F, V, n0, n1, n2, Q1, FY26, price, mv, pem, HPE, peNow, peSep, rating, ST, sectorPe, drPe, fwdPeChart, shortDate, YRS, SQ, SA, multForBuy, epsCagr, VAR, VAR2, VAR3, buyBelow, epsSep28, BASE, shortName, medAll } = X;
const P2 = require('./KFINTECH.part2'), P3 = require('./KFINTECH.part3'), P4 = require('./KFINTECH.part4'), P4b = require('./KFINTECH.part4b'), P5 = require('./KFINTECH.part5'), P6 = require('./KFINTECH.part6');
const noMove = VAR.at(-1), capSet = VAR[4], camsOnly = VAR[8], last12 = VAR[3], mkt = VAR2[0], mosl = VAR2[1], liab = VAR3[3], bearM = VAR3[4], guide = VAR3[2];
const P = C.profile;

const cover = {
  headline: 'The second registrar, de-rated for Ascent and a falling fee yield; we initiate with BUY',
  lead: `KFin runs the share registers of ${P.mfShareQ1}% of India's mutual-fund assets (by average AUM serviced) and of half the NSE-500 companies, and since October 2025 a fund administrator in Singapore (Ascent). The stock has fallen from a forward P/E of about 50x in FY25-26 to **${n1(peNow)}x FY28E** as the fee yield on mutual-fund assets fell (3.64 bps in FY25 to 3.15 bps in Q1FY27) and Ascent and the lower yield cut the group margin from 41.5% to 34.2% (Q1FY26 to Q1FY27). The street values it on **P/E on FY28E (38-39x)**; all four dated targets are Buys (median ₹${n0(medAll)}). KFin listed in December 2022, so we use its own multiple since 1-Apr-2023 (median ${n1(HPE.med)}x forward EPS) and the move of its peers over the same window (+${n1(sectorPe)}%: the listed AMCs re-rated while CDSL and CAMS de-rated). The rule gives **${pem.base}x Sep-28E EPS of ₹${n2(epsSep28)} and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}} from the NSE close of ₹${price}): we initiate with ${rating}.** The EV/EBITDA cross-check gives ₹${n0(mv('ev').value)}; the DCF only ₹${n0(mv('dcf').value)}. KFin's own de-rating (${n1(drPe.KFINTECH)}%) is stock-specific, so we state what we underwrite: with no sector move the own median gives ₹${n0(noMove.tp)} (still ${noMove.rating}); against the capital-market names alone it is ₹${n0(capSet.tp)} (${capSet.rating}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'One of two registrars, with a third of the market', p: `${P.mfShareQ1}% of mutual-fund AAUM (${P.mfAmcsServiced} operating AMC clients of ${P.mfAmcsTotal}); its AAUM grew ${P.mfAaumGrowthQ1}% in Q1FY27 against ${P.industryAaumGrowthQ1}% for the industry. Issuer registry for ${n0(P.issuerClients)} companies and ${P.ipoIssueShareQ1}% of Q1FY27 IPO issue size.` },
    { h: 'The fee yield keeps falling', p: `Domestic MF revenue grew ${Q1.dmfGrowth}% in Q1FY27 while AUM grew ${P.mfAaumGrowthQ1}%: telescopic pricing, a debt-to-liquid shift and a provision for the renewal of one large AMC contract. We model 3.12 / 3.03 / 2.94 bps for FY27-29E, about 3% a year down.` },
    { h: 'Ascent: growth now, margin later', p: `International revenue +${Q1.intlGrowth}% in Q1FY27 (+${Q1.intlExAscentGrowth}% without Ascent), non-MF revenue ${P.nonMfShareQ1}% of the total. Ascent's EBITDA margin is ~${Q1.ascentEbitdaMargin}%; management targets double digits within a year and 40% for the group by end-FY27. We assume ${F.ebitdaMargin[0]}% / ${F.ebitdaMargin[1]}% / ${F.ebitdaMargin[2]}% (FY27-29E).` },
    { h: 'Below guidance and the street on earnings', p: `EPS +{{F.epsGrowth.0|pct}} in FY27E (guidance: PAT +12-15%) then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}; ${Math.round(epsCagr)}% a year FY26-29E. On management's guidance the target is ₹${n0(guide.tp)}; on MOSL's or Emkay's EPS ~₹1,275. A BUY needs only ${n1(multForBuy)}x Sep-28E, or a price below ~₹${n0(buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter of the cost programme management promised, and whether the MF yield holds near 3.15 bps.',
    'Renewal of the large AMC contract management flagged on the Q1FY27 call: the terms set the yield path for FY28.',
    'Ascent reaching a double-digit EBITDA margin (guided within 12 months of Jul-2026).',
    'Large IPOs in the pipeline management named (PhonePe, Zepto, Jio, Manipal Health, Razorpay): issuer revenue and new folios.',
    `General Atlantic's remaining ~13% (after the 20-Aug-2026 block sale): further sales are a supply overhang until done.`,
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue: domestic mutual funds still two-thirds', unit: 'Revenue by line (₹ crore); FY27E-29E GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Domestic MF', values: [...SA.map(a => a.dmf), ...X.AS.revenueBuild.dmf.revenue].map(Math.round), fmt: 'num' }, { name: 'Issuer', values: [...SA.map(a => a.issuer), ...X.AS.revenueBuild.issuer.revenue].map(Math.round), fmt: 'num' }, { name: 'International & other', values: [...SA.map(a => a.intl), ...X.AS.revenueBuild.intl.revenue].map(Math.round), fmt: 'num' }, { name: 'Other operating', values: [...SA.map(a => a.ope), ...X.AS.revenueBuild.ope.revenue].map(Math.round), fmt: 'num' }], minLabel: 80, source: 'Q4FY25 and Q4FY26 decks; GAM estimates' },
      { type: 'line', title: 'The MF fee yield falls every quarter', unit: 'Domestic MF revenue ÷ average MF AAUM serviced (bps, annualised)', x: SQ.filter(q => q.yieldBps).map(q => q.q), series: [{ name: 'Yield', values: SQ.filter(q => q.yieldBps).map(q => q.yieldBps), fmt: 'n2' }], labels: 'all', min: 2.8, max: 3.6, source: 'Quarterly decks; GAM arithmetic (Q2FY26 AAUM not retrieved)' },
    ] },
    { pair: [
      { type: 'line', title: 'Ascent pulled the margin down from Q3FY26', unit: 'EBITDA ÷ revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Reported', values: SQ.map(q => q.margin), fmt: 'pct' }, { name: 'Excluding Ascent', values: SQ.map(q => q.marginExAscent), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Quarterly decks (company split)' },
      { type: 'column', title: 'Non-MF revenue: 26% to 40% of the total in a year', unit: 'Revenue outside domestic mutual funds (% of revenue)', x: SQ.map(q => q.q), series: [{ name: 'Share', values: SQ.map(q => q.nonMfShare), fmt: 'pct' }], labels: 'all', source: 'Quarterly decks; company definition' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: median ${n1(HPE.med)}x since Apr-2023, ${n1(peNow)}x now`, unit: 'Price ÷ next full-year EPS (x), since listing', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: pem.base, text: `Our target: ${pem.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Registrars and CDSL de-rated; the AMCs re-rated', unit: `Trailing P/E on ${X.ASOF_TXT} vs median since 1-Apr-2023 (%)`, x: ['KFINTECH', ...BASE].map(shortName), series: [{ name: 'Move', values: ['KFINTECH', ...BASE].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: shortName('KFINTECH'), source: 'Screener.in; GAM Research (KFin itself not used in the median)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (views standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${price}`, x: [...ST.map(s => `${s.broker.split(' (')[0]} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Mar-Jul 2026); * secondary source' },
      { type: 'hbar', title: 'What would change the rating', unit: '12-month target (₹)', x: ['Bear case', 'Market multiple holds', 'CAMS alone', 'Capital-market set', 'Bear multiple', 'Last 12 months', 'No sector move', 'GAM base', 'Management guidance'], series: [{ name: 'Target', values: [X.SC.bear.tp, mkt.tp, camsOnly.tp, capSet.tp, bearM.tp, last12.tp, noMove.tp, V.tp, guide.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mf, P3.issuer, P3.intl, P4.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
