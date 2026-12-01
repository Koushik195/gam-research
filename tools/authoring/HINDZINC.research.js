// Hindustan Zinc report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, zinc and lead, silver, growth projects, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in HINDZINC.ctx.js; forecast and valuation figures
// are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HINDZINC.ctx');
const { C, SA, SQ, F, A, b, V, BL, bld, n0, n1, pc, price, mv, MULT, OWN, evMove, ebitdaSep, ncSep, rating, medTp, evSeries, evNowFy28, peNowFy28, ST, CAL, Q1 } = X;
const P2 = require('./HINDZINC.part2'), P3 = require('./HINDZINC.part3'), P4 = require('./HINDZINC.part4'), P5 = require('./HINDZINC.part5'), P6 = require('./HINDZINC.part6');
const nc = `${ncSep >= 0 ? 'plus' : 'less'} ₹${n0(Math.abs(ncSep))} cr of net ${ncSep >= 0 ? 'cash' : 'debt'}`;
const fy27Up = Math.round((F.ebitda[0] / A.ebitda[b] - 1) * 100), fy28Down = Math.round((1 - F.ebitda[1] / F.ebitda[0]) * 100);

const cover = {
  headline: 'A world-class mine at a cyclical price peak: fair value at 7.5x EBITDA',
  lead: `Hindustan Zinc owns the world's largest underground zinc mine, a top-10 silver mine and the lowest-cost zinc chain in the industry (US$851 a tonne in Q1FY27). Its profit, though, is set by prices: silver (now ~46% of profit) averaged US$84 an ounce in Q4FY26 and ~US$61 on 30-Sep-2026, while zinc hit a four-year high in September on a supply squeeze. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E: a record FY27 (EBITDA +${fy27Up}%), then ${fy28Down}% lower EBITDA in FY28 as we let zinc ease toward US$3,300 and hold silver at US$60. The street values the stock on **EV/EBITDA on FY28E** (7.5-10x). Our multiple is derived, not picked: the stock's own one-year-forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x), moved by the non-ferrous peers' ${n1(Math.abs(evMove))}% de-rating against their five-year medians, gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${nc} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The asset is the best in the business', p: `Record ore reserves and resources (468.6 Mt), 25+ years of mine life, ~74% of India's primary zinc market and a zinc cost of production that fell from US$1,257/t in FY23 to US$959/t in FY26 and US$851/t in Q1FY27. India's only primary silver producer, among the global top 10. Nothing in our valuation doubts the quality.` },
    { h: 'But earnings are at a price peak', p: `FY26 EBITDA rose 27% on a 75% jump in silver; Q1FY27 EBITDA (₹8,074 cr) was more than twice Q1FY26 on volume up only 3%. Each US$1/oz of silver moves annual EBITDA by ~₹210 cr and each US$100/t of zinc by ~₹740 cr. Silver has already fallen from US$84 (Q4FY26 average) to ~US$61; zinc's squeeze (cash US$3,954 vs three-month US$3,842 on 30-Sep) is the kind that eases. We model ₹{{F.ebitda.0|num}} cr of EBITDA in FY27E and ₹{{F.ebitda.1|num}} cr in FY28E.` },
    { h: 'Growth is real but slow, and expensive', p: `Refined metal has been ~1.05 Mt for four years. The 250 ktpa Debari smelter (₹12,000 cr, 2QFY29) and a tailings plant (4QFY28) add ~25% from FY29-30; a further ~650 ktpa (₹24,000-25,000 cr) awaits board approval. Capex rises to ₹${n0(X.AS.capex[1])}-${n0(X.AS.capex[2])} cr a year in our model, against FY26's ₹5,262 cr.` },
    { h: 'Valuation: fair on its own history, below the street', p: `At ₹${n0(price)} the stock trades at ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS, in line with its ${n1(OWN.med)}x forward median. The street's targets (median ₹${n0(medTp)}) mostly use higher zinc decks than spot did in July, or multiples of 9-10x. We see fair value, with the dividend (~{{F.divYield.0|n1}}% FY27E yield) as the main return.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'LBMA silver and LME zinc: each US$1/oz of silver ≈ ₹210 cr and each US$100/t of zinc ≈ ₹740 cr of annual EBITDA.',
    'Q2FY27 results (due by mid-November 2026): the first quarter at September zinc and July-September silver.',
    'Government offer for sale (27.92% stake): ruled out "at the moment" on 26-Aug-2026, but reported as planned two days earlier.',
    'Board approval of the ~650 ktpa smelter (targeted 3QFY27) and the dividend decisions that go with it.',
    'Commissioning of hot acid leaching and the phosphoric acid plant (2QFY27); Debari smelter progress (2QFY29).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = SA.filter(a => a.zincRev).map(a => a.fy), fyAll = [...fyH, ...F.years];
const hist = k => SA.filter(a => a.zincRev).map(a => a[k]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by metal: silver went from 13% to 24% of revenue', unit: '₹ crore', x: fyAll, series: [{ name: 'Zinc', values: [...hist('zincRev'), ...bld.map(r => Math.round(r.zinc))], fmt: 'num' }, { name: 'Lead', values: [...hist('leadRev'), ...bld.map(r => Math.round(r.lead))], fmt: 'num' }, { name: 'Silver', values: [...hist('silverRev'), ...bld.map(r => Math.round(r.silver))], fmt: 'num' }, { name: 'Other (acid, by-products)', values: [...hist('otherRev'), ...bld.map(r => Math.round(r.other))], fmt: 'num', color: '#7a8a99' }], labels: 'none', source: 'Company decks; GAM estimates (FY27-29E)' },
      { type: 'column', title: `EBITDA: a record ₹${n0(F.ebitda[0])} cr in FY27E, then lower on our price deck`, unit: 'EBITDA (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EBITDA', values: [...A.ebitda.slice(b - 3), ...F.ebitda], fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'LBMA silver: US$29 to US$84 an ounce in under two years, then back to US$73', unit: 'Quarterly average (US$/oz)', x: SQ.map(q => q.q), series: [{ name: 'Silver', values: SQ.map(q => q.silverUsd), fmt: 'n1' }], labels: 'all', source: 'Company decks (Q1FY25 and Q3FY25 derived from half and full-year averages); ~US$61 on 30-Sep-2026 (Trading Economics)' },
      { type: 'line', title: 'LME zinc: US$2,641 to US$3,466 a tonne, US$3,842 three-month on 30-Sep', unit: 'Quarterly average (US$/t)', x: SQ.map(q => q.q), series: [{ name: 'Zinc', values: SQ.map(q => q.zincUsd), fmt: 'num' }], labels: 'all', source: 'Company decks; LME official prices on 30-Sep-2026 (Rio Times)' },
    ] },
    { pair: [
      { type: 'column', title: 'Zinc cost of production: US$1,257 (FY23) to US$851 (Q1FY27)', unit: 'Zinc COP excluding royalty (US$/t)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'COP', values: [...C.history5y.copUsd, Q1.copUsd], fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 deck' },
      { type: 'column', title: 'Volume barely moves: refined zinc and lead ~1.05 Mt for four years', unit: 'Refined metal sold (kt)', x: fyAll, series: [{ name: 'Zinc', values: [...hist('zincKt'), ...BL.zincKt], fmt: 'num' }, { name: 'Lead', values: [...hist('leadKt'), ...BL.leadKt], fmt: 'num' }], labels: 'none', source: 'Company decks; GAM estimates (Debari smelter from 2QFY29)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E vs a ${n1(OWN.med)}x median`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; realised EBITDA, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press, Jul-Aug 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.zinc, P3.silver, P3.growth, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
