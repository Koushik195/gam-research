// Titan report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// jewellery, international and Damas, other businesses, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in TITAN.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./TITAN.ctx');
const { F, V, SA, SQ, n0, n1, pc, price, mv, HA, sectorDr, MULT, epsSep, rating, postQ1, medTp, Q1, FY26, DM, jwlRev, jwlEbit, exBullion } = X;
const P2 = require('./TITAN.part2'), P3 = require('./TITAN.part3'), P4 = require('./TITAN.part4'), P5 = require('./TITAN.part5'), P6 = require('./TITAN.part6');
const r1 = v => Math.round(v * 10) / 10;

const cover = {
  headline: 'India\'s best jeweller after a gold-price year: the business is fine, the price assumes the boom continues',
  lead: `Titan sells jewellery (Tanishq, Mia, Zoya, CaratLane and now Damas in the Gulf: 89% of income and of profit), watches, eyewear and a few newer lines through ${n0(X.C.profile.stores)} stores. FY26 income excluding bullion rose ${FY26.growthPct}% and profit 52%, and Q1FY27 profit rose 63%, mostly because gold became far dearer: in Q1 the average ticket rose ${Q1.tmz.ticketGrowthPct}% and the number of buyers ${Q1.tmz.buyerGrowthPct}%. Q1 profit also includes a ₹${n0(Q1.dutyGain.total)} cr one-time gain from the customs-duty increase. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values Titan on **P/E** (60-70x FY28E to Sep-28E EPS). The house rule (Titan's own forward P/E median since 2021, ${n1(HA.med)}x, cut by the ${Math.abs(sectorDr).toFixed(1)}% de-rating of listed jewellery and retail peers) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull case {{scen.bull.tp|inr}}; bear case {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A trusted brand with room to gain share', p: `Titan had about 8.5% of India's jewellery market in FY26 and aims for ~11% by FY30. Trust in purity matters more as gold gets dearer: over half of Tanishq's sales now involve exchanging old gold. Management guides to 15-20% jewellery growth a year and ~2x revenue and EBIT by FY30.` },
    { h: 'But FY26-27 growth is mostly the gold price', p: `Jewellery income grew ${pc((SA[4].jwlRev / SA[3].jwlRev - 1) * 100)} in FY26 and Tanishq's ${pc(Q1.tmz.growthPct)} in Q1FY27 on ticket size, not buyers. If gold holds, the year-on-year lift is gone by Q4FY27. The duty went from 6% to 15% in May and the Prime Minister has twice asked people not to buy gold. We model India jewellery at +19% in FY27E and +14% after.` },
    { h: 'Margin is capped near 11%', p: `Management calls 11% the "centre of gravity" for the jewellery EBIT margin and expects EBIT to grow a little slower than revenue to FY30: coins and plain gold grow fastest and discounting is "not easing". Q1FY27's reported 14% was 10.9% before one-time gains.` },
    { h: 'Valuation is where we differ', p: `At ₹${n0(price)} Titan trades at ${n1(X.fwdNow)}x our FY28E and ${n1(X.sepNow)}x Sep-28E EPS. Its peers trade ${Math.abs(sectorDr).toFixed(1)}% below their five-year P/E medians; on the house rule Titan is worth ${MULT.base}x. The street's median target (₹${n0(medTp)}) uses 60-70x. The DCF supports well under half the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 business update (early October) and results (due by mid-November 2026): growth against a still-easy base, and how much more customs-duty gain is booked.',
    'Q3-Q4FY27: the first quarters against the gold-boom base (+42% and +50% a year earlier); buyer growth has to do the work.',
    'Gold price and policy: the 15% duty, the government\'s appeals to defer gold buying, and any further steps.',
    'Damas: losses of ₹67 cr in Q1FY27 while the Gulf conflict lasts; purchase-price allocation to be finalised.',
    'Studded-jewellery mix and the lab-grown diamond test (beYon).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const Fy = F.years, hist = SA.map(r => r.fy);
const qs = SQ.slice(-5), prevOf = q => SQ.find(r => r.q === q.q.slice(0, 4) + (+q.q.slice(4) - 1));
const tmzQ = SQ.filter(q => q.tmzEbit);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Jewellery income: ₹${n0(SA[0].jwlRev)} cr in FY22, ₹${n0(SA[4].jwlRev)} cr in FY26`, unit: 'Jewellery income excl. bullion (₹ crore)', x: [...hist, ...Fy], series: [{ name: 'Jewellery', values: [...SA.map(r => r.jwlRev), ...jwlRev.map(Math.round)], fmt: 'num', growth: true }], labels: 'all', source: 'Q1FY27 presentation (reported segment); GAM estimates FY27-29E' },
      { type: 'column', title: 'Growth doubled when gold took off in H2FY26', unit: 'Jewellery income excl. bullion, growth y/y (%)', x: qs.map(q => q.q), series: [{ name: 'Growth', values: qs.map(q => r1((q.jwlRev / prevOf(q).jwlRev - 1) * 100)), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation (consolidated jewellery; Damas included from Q4FY26)' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27: ticket size +31%, buyers +5%', unit: 'Tanishq, Mia, Zoya: growth y/y (%)', x: ['Revenue', 'Average ticket', 'Buyers', 'Coins', 'Plain gold', 'Studded'], series: [{ name: 'Q1FY27', values: [Q1.tmz.growthPct, Q1.tmz.ticketGrowthPct, Q1.tmz.buyerGrowthPct, Q1.tmz.coinsGrowthPct, Q1.tmz.plainGoldGrowthPct, Q1.tmz.studdedGrowthPct], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'line', title: 'Jewellery EBIT margin: ~11%, whatever the quarter', unit: 'Tanishq, Mia, Zoya EBIT margin (%)', x: tmzQ.map(q => q.q), series: [{ name: 'Reported', values: tmzQ.map(q => r1(q.tmzEbit / q.tmzRev * 100)), fmt: 'pct' }], labels: 'all', min: 6, max: 16, lines: [{ v: 10.9, text: 'Q1FY27 before one-time gains: 10.9%', color: '#cf8f1f' }], source: 'Q1FY27 presentation (business view); Q1FY27 call for the normalised margin' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 EBIT: jewellery is 87% of the total', unit: 'Segment EBIT, FY26 (₹ crore)', x: ['Jewellery', 'Watches', 'EyeCare', 'TEAL', 'Emerging businesses'], series: [{ name: 'EBIT', values: [SA[4].jwlEbit, SA[4].watchEbit, SA[4].eyeEbit, SA[4].tealEbit, SA[4].emergingEbit], fmt: 'num' }], labels: 'all', source: 'Annual Report FY26 note 27; Q4FY26 presentation' },
      { type: 'column', title: 'Stock and gold loans both jumped in FY26', unit: '₹ crore at March', x: ['Inventory Mar-25', 'Inventory Mar-26', 'Gold on loan Mar-25', 'Gold on loan Mar-26'], series: [{ name: '₹ cr', values: [X.BS.inventoriesMar25, X.BS.inventories, X.BS.goldOnLoanMar25, X.BS.goldOnLoan], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (consolidated balance sheet)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.sepNow)}x Sep-28E now vs a ${n1(HA.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS (x)', x: X.HS.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.HS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and reported EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (post-Q1 notes)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...postQ1.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...postQ1.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press summaries, 7 to 17 August 2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.jewellery, P3.international, P3.others, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
