// Colgate-Palmolive (India) report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, toothpaste, toothbrushes & personal care, competition, the parent, moat, Q1FY27, earnings quality & tax,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in COLPAL.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./COLPAL.ctx');
const { F, V, SC, n0, n1, pc1, SQ, Q1, price, mv, MULT, HX, sAllWk, epsSep, rating, ST, peFY27, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, medTp, streetEps, divYield, SENS, val, D } = X;
const P2 = require('./COLPAL.part2'), P3 = require('./COLPAL.part3'), P3b = require('./COLPAL.part3b'), P4 = require('./COLPAL.part4'), P4b = require('./COLPAL.part4b'), P5 = require('./COLPAL.part5'), P5b = require('./COLPAL.part5b'), P6 = require('./COLPAL.part6');
const PEAK = 3764.05, fromPeak = (price / PEAK - 1) * 100;
const Q5 = SQ.slice(4);

const cover = {
  headline: `Volume is back, but Colgate is spending its margin to buy it: at ${MULT.base}x Sep-28E EPS the stock is worth {{dcf.tp|inr}}, about where it trades. ${rating}`,
  lead: `Colgate-Palmolive (India) is the country's oral care leader: ~43% of toothpaste, the #1 toothbrush, a brand two-thirds of Indians name first, ₹6,035 cr of FY26 revenue and a ~31% EBITDA margin, 51% owned by Colgate-Palmolive Company (USA), which earns a royalty of ~4.9% of revenue. After a lost FY26 (revenue flat, volume down), toothpaste volume rose in the high single digits in Q1FY27 and revenue grew 11.8%, but advertising rose 34% and the margin fell 150bp; at the 17-Aug Investor Day management promised "growth ahead of profitability". At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its Sep-2024 peak) the stock trades at ${n1(peFY27)}x FY27E and ${n1(peSep28)}x Sep-28E EPS. The street values Colgate on **P/E (35-40x)**. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E, ~4-5% below the July broker median (FY28E ₹${n1(streetEps('FY28E'))}) because we model the higher advertising. Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Colgate's ${n1(HX.med)}x forward median since 2021 × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume is back, helped by the base and bought with advertising', p: `Volume went from −3% / −5% / −2% in Q1-Q3FY26 (MOFSL) to +4% in Q4 and high single digits in Q1FY27 (6% MOFSL, ~8.5% PL), on a relaunched Strong Teeth, MaxFresh, more grams in ₹10/₹20 packs after the GST cut, and premium brands growing ~6x the core. But the two-year volume CAGR is only ~1.4% (Emkay), and advertising rose 34%. We model revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}.` },
    { h: 'A 70% gross margin that management has chosen to spend', p: `Gross margin is 69-70% thanks to 4-5% annual cost savings; the EBITDA margin peaked at 33.5% (FY24) and was 31.0% in FY26 (including ~80bp of GST inverted-duty cost) and 30.1% in Q1FY27. Advertising is heading above 16% of sales from 13.6%, and the parent's royalty takes ~4.9% of revenue. We take the margin to {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, below every broker we could read.` },
    { h: 'A cash machine with nothing to reinvest in, and a tax file that keeps growing', p: `Capex is ~1% of sales, working capital is negative and the payout is ~100%, so ROE is above 80% and the dividend yield ~${n1(divYield)}%. There is no debt. But ₹1,664 cr of income-tax demands (mostly transfer pricing on related-party deals) sit unprovided in the notes, rising every year; Colgate has been winning at the tribunal so far.` },
    { h: 'Valuation: the rule says fair, the cross-checks say less, the street says more', p: `Colgate has de-rated less than its sector (${pc1(ownDr)} vs ${SET_FACTOR}%). Our rule applies the sector's move to its own ${n1(HX.med)}x median: ${MULT.base}x, {{dcf.tp|inr}}. EV/EBITDA (₹${n0(mv('ev').value)}) and the DCF (₹${n0(mv('dcf').value)}) are lower; brokers sit at ₹2,024-2,570 (median ₹${n0(medTp)}), all on notes written before the Investor Day. Colgate's own de-rating would give ~₹${n0(val(SENS.own))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due on or before 14-Nov-2026): volume on the easiest base of the year (−5% in Q2FY26), advertising as a share of sales, and the first full quarter of input inflation.',
    'Input costs and the rupee: crude-linked laminates and plastics; the May-2026 price increase and any further pricing.',
    'Premium momentum: Visible White Purple, Total, PerioGard, the pump format and the Harry Potter range; quick-commerce share.',
    'Competition: whitening and sensitivity launches by Haleon, HUL and Dabur; D2C brands online.',
    'Tax disputes: High Court admission of the department\'s appeals against ITAT orders (₹540 cr quashed); new transfer-pricing demands.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +11.8% in Q1FY27 after a flat FY26', unit: 'Revenue growth YoY (%)', x: Q5.map(q => q.q), series: [{ name: 'Revenue growth', values: Q5.map(q => q.revenueGrowthPct), fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'Screener.in (standalone)' },
      { type: 'column', title: 'Volume: −3% → −5% → −2% → +4% → +6%', unit: 'Volume growth YoY (%)', x: Q5.map(q => q.q), series: [{ name: 'Volume', values: Q5.map(q => q.volumePct), fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'MOFSL Q1FY27 note (Q1FY27: 6% intrinsic toothpaste; PL ~8.5%)' },
    ] },
    { pair: [
      { type: 'column', title: 'Advertising: 13.1% → 15.7% of revenue in a year', unit: 'Advertising, % of revenue', x: Q5.map(q => q.q), series: [{ name: 'Advertising', values: Q5.map(q => q.adPct), fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Emkay (company data); Screener.in' },
      { type: 'line', title: 'EBITDA margin: 33.5% (FY24) → 31.0% (FY26) → {{F.ebitdaMargin.0|pct}} (FY27E)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 36, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now (on FY28E) vs a ${n1(HX.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs FY23-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Colgate only ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Colgate-Palmolive'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDr], fmt: 'pct' }], labels: 'all', highlight: 'Colgate-Palmolive', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings (Jul-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks, sensitivities and scenarios', unit: '₹ per share', x: ['Bear case', 'DCF', 'EV/EBITDA', 'GAM target', 'CMP', `Post-de-rating window (${SENS.w12}x)`, `Own de-rating (${SENS.own}x)`, 'Bull case'], series: [{ name: 'Value', values: [SC.bear.tp, Math.round(mv('dcf').value), Math.round(mv('ev').value), V.tp, price, val(SENS.w12), val(SENS.own), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.toothpaste, P3.brushes, P3b.competition, P3b.parent, P3b.moat, p.financials, p.margins, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4b.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { D, Q1 },
};
