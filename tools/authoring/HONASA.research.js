// Honasa report, part B: cover, the story in charts, and the merge of part2-6 (business, history, industry, tailwind test,
// Mamaearth, younger brands, channels and distribution, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, risks, glossary, statement notes). Shared inputs in HONASA.ctx.js. As of 30-Sep-2026.
const X = require('./HONASA.ctx');
const { F, V, SC, A, n0, n1, pc, price, MULT, epsSep, rating, withTp, medTp, shortDate, peSep28, peFY28, peFY27, dcfV, evV, SA, sa, BR, Q1, FY26, FY25, G, YRS, b, FROM_TXT, ROWP, SET, shortName, CONS } = X;
const P2 = require('./HONASA.part2'), P3 = require('./HONASA.part3'), P4 = require('./HONASA.part4'), P5 = require('./HONASA.part5'), P5B = require('./HONASA.part5b'), P6 = require('./HONASA.part6');
const HB = X.X.HB, FA = X.X.FACTOR, SQ = X.SQ;
const oiShare = [['FY24', A.otherIncome[X.ix('FY24')] / A.pbt[X.ix('FY24')]], ['FY25', A.otherIncome[X.ix('FY25')] / A.pbt[X.ix('FY25')]], ['FY26', FY26.otherIncome / FY26.pbt], ...YRS.map((y, i) => [y, F.otherIncome[i] / F.pbt[i]])].map(([y, s]) => [y, Math.round(s * 1000) / 10]);
const facRows = [...SET].sort((a, c) => ROWP[c].move - ROWP[a].move);

const cover = {
  headline: 'A real recovery, priced as if the hard part were over: on the street\'s P/E method, with the FMCG de-rating over Honasa\'s own window applied, our target is {{dcf.tp|inr}} ({{dcf.upside|chg}})',
  lead: `Honasa Consumer (Mamaearth, The Derma Co, Aqualogica, Dr. Sheth's, BBlunt, Staze and, since January, Reginald Men; founders Varun and Ghazal Alagh own ${n1(G.promoterPctJun26)}%) sold ₹${n0(A.sales[b])} cr of beauty and personal-care products in FY26 (+16% reported, ~20% like-for-like) and earned ₹${n0(A.pat[b])} cr, after a 2024 distribution reset that cost it a loss quarter and 58% of its share price. Q1FY27 was its best quarter: revenue +27% (+32% like-for-like), EBITDA ₹${Q1.ebitda} cr (${Q1.ebitdaMargin}%; ~12.5% before a one-off ESOP reversal and seasonality), profit ₹${Q1.pat} cr. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, in line with the consensus (₹${CONS.eps.FY27E} / ${CONS.eps.FY28E} / ${CONS.eps.FY29E}). The street values Honasa on **P/E** (Kotak and Emkay: 50x forward EPS); so do we, on the house rule: Honasa's own ${n1(HB.med)}x one-year-forward P/E since ${FROM_TXT} (after the listing rally) × the 11-name FMCG set's move against its own medians over the same window (${FA.pe.toFixed(1)}%) = **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(evV)}; DCF ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The stock is up ${n0(X.chg12m)}% in a year and trades at ${n1(peFY28)}x FY28E EPS.`,
  arguments: [
    { h: 'The recovery is real', p: `After FY25 (revenue +8%, EBITDA margin 3.4%, a ₹63 cr return of distributor stock), FY26 delivered +20% like-for-like growth, EBITDA ₹${n0(A.ebitda[b])} cr (3.4x) and ₹${n0(FY26.freeCash)} cr of free cash. Distributor stock is under 30 days and tracked weekly; general-trade secondary sales grew 40%+ in Q1FY27 and The Derma Co reached ₹1,000 cr of annualised sales. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'But the margin is an advertising number', p: `Gross margin has sat at ~70% for five years; the EBITDA margin moves with advertising, which fell from 36.0% of sales in FY25 to ${FY26.adPct}% in FY26 and ${Q1.adPct}% in Q1FY27. Q1's ${Q1.ebitdaMargin}% included ~100-150bp of one-off ESOP reversal. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} (guidance: +100-150bp a year to ~15% by FY31). If a rival with deeper pockets (HUL behind Minimalist) forces spending back up, the margin story reverses.` },
    { h: 'Growth leans on The Derma Co, offline and an acquisition', p: `Mamaearth (~54% of sales on HDFC Securities' split) is guided to a "double-digit" CAGR; the younger brands grew 40%+ in Q1FY27, but 10pp of that was Reginald Men, bought for ₹198 cr in January, and brands other than The Derma Co have struggled to pass ₹200 cr of run-rate. Online is 68% of sales, where entry is cheap; the offline build is only two years old.` },
    { h: 'The price already assumes the plan', p: `At ₹${n0(price)} Honasa trades at ${n1(peFY27)}x FY27E and ${n1(peFY28)}x FY28E, above its own ${n1(HB.med)}x median since April 2024, while the FMCG group trades ${Math.abs(FA.pe).toFixed(0)}% below its medians over the same months. Brokers' targets (median ₹${n0(medTp)}) pay 50x for management's FY31 plan. Pre-IPO venture investors still held ~24% at June 2026 and sold again on 29 September.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter without the settlement-netting gap, so reported = like-for-like growth; margin without Q1\'s ESOP reversal and summer mix.',
    'Advertising intensity: whether A&P stays near 32% of sales as growth continues, or has to rise to defend share.',
    'Mamaearth\'s offline expansion (~2 lakh outlets towards 3-5 lakh) and The Derma Co offline (20% of its sales).',
    'Stock supply: Peak XV (14.8%), Sequoia (3.4%), Sofina (3.3%) and Stellaris (2.1%) at Jun-2026; the 29-Sep block deal; FII/DII absorption.',
    'New categories: FIKN fragrances (launched Aug-2026), nutraceuticals via Honasa Health after the Fluence deal fell away; any acquisition.',
    'Competition: HUL\'s Minimalist going offline; actives and sunscreen price competition online and in quick commerce.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: `Younger brands overtake Mamaearth in FY27E on our numbers: ₹${n0(BR[2].yb)} cr vs ₹${n0(BR[2].me)} cr by FY29E`, unit: '₹ crore, reported; FY25-26 split implied by HDFC Securities\' growth rates (not disclosed by the company); FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Mamaearth', values: [sa('FY25').mamaearth, sa('FY26').mamaearth, ...BR.map(r => Math.round(r.me))], fmt: 'num' }, { name: 'Younger brands (incl. The Derma Co, Reginald Men)', values: [sa('FY25').younger, sa('FY26').younger, ...BR.map(r => Math.round(r.yb))], fmt: 'num' }], minLabel: 300, source: 'HDFC Securities (29-Sep-2026) growth rates; GAM estimates' },
      { type: 'column', title: 'Revenue growth by quarter: −7% in Q2FY25, +27% in Q1FY27 (+32% like-for-like)', unit: 'Reported revenue, % YoY', x: SQ.filter(q => q.revenueLy).map(q => q.q), series: [{ name: 'YoY growth', values: SQ.filter(q => q.revenueLy).map(q => Math.round((q.revenue / q.revenueLy - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Investor presentations; Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: 'The margin story is the advertising story: A&P down 8pp from the trough quarter, EBITDA margin up 21pp', unit: '% of reported revenue, by quarter', x: SQ.map(q => q.q), series: [{ name: 'Advertising', values: SQ.map(q => q.adPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMargin), fmt: 'pct' }], labels: 'last', source: 'Investor presentations, Q1FY25-Q1FY27' },
      { type: 'column', title: 'Other income: a third of FY26 profit before tax, falling to ~18% by FY29E as operations grow', unit: 'Other income ÷ profit before tax (%); FY27-29E = GAM', x: oiShare.map(r => r[0]), series: [{ name: 'Share of PBT', values: oiShare.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since ${FROM_TXT}: median ${n1(HB.med)}x (60-86x before the Nov-2024 reset, 27-46x after); ${n1(peFY28)}x on FY28E now`, unit: 'Price ÷ next full-year EPS (x), every weekly close; FY26 reported, FY27-28E = GAM', x: X.X.chart.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.X.chart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; AR FY26; GAM FY27-28E' },
      { type: 'hbar', title: `The 11 FMCG peers trade ${Math.abs(FA.pe).toFixed(0)}% below their medians since ${FROM_TXT} (median move)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs median since 1-Apr-2024 (%)', x: [...facRows.map(shortName), 'Honasa'], series: [{ name: 'vs median', values: [...facRows.map(s => ROWP[s].move), ROWP.HONASA.move], fmt: 'pct' }], labels: 'all', highlight: 'Honasa', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker.replace(' Institutional Equities', '')} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press summaries (May-Sep 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['Bear case', 'GAM target', 'EV/EBITDA', 'DCF', 'CMP', 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, V.tp, Math.round(evV), Math.round(dcfV), price, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mamaearth, P3.younger, P3.channels, P4.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
