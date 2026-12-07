// APL Apollo report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, volumes and capacity, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in APLAPOLLO.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./APLAPOLLO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, SA, SQ, QL, n0, n1, n2, pc, pc1, price, mv, OWN, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, streetPe, streetEps28, dr5, subsets } = X;
const P2 = require('./APLAPOLLO.part2'), P3 = require('./APLAPOLLO.part3'), P4 = require('./APLAPOLLO.part4'), P5 = require('./APLAPOLLO.part5'), P6 = require('./APLAPOLLO.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'The tube market\'s price-setter, valued on its own history plus the pipe sector\'s re-rating',
  lead: `APL Apollo makes ~65% of India's structural steel tubes (company estimate): it buys hot-rolled coil, converts it and keeps a spread per tonne. Volume grew from 1.64 Mn t (FY21) to 3.49 Mn t (FY26) and EBITDA per tonne recovered from ₹3,797 to ₹5,161 after a January-2025 price increase, so profit rose 59% to ₹1,203 cr in FY26. Q1FY27 showed both sides: volume −6% but ₹5,522 a tonne. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below the street on slower volume. The house rule (own forward P/E median since April 2021, ${n1(OWN.med)}x, moved by the steel-pipe peers' ${pc1(sector)} five-year re-rating) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Flag: the re-rating comes from line-pipe and seamless makers; the closest tube peers de-rated (${pc1(subsets.tubes)}, ~₹${n0(tpAt(ALT.tubes))}), and every broker values the stock at 32-37x (median target ₹${n0(medTp)}).`,
  arguments: [
    { h: 'A leader with real pricing power', p: 'Highest price point in the market, 800+ distributors and 200,000+ fabricators, ROCE of 37% (company) and negative working capital. It raised prices on the general range by ~₹1,500/t in January 2025 and kept the increase: general-range EBITDA went from ₹1,705/t to ₹3,206/t. In Q1FY27 it added ₹100-200/t over rising steel costs while volume fell.' },
    { h: 'Volume is the weak link', p: `Guidance of 15-20% growth was missed in FY26 (+11%) and Q1FY27 (−6%). Capacity goes from 5 to 8 Mn t by FY28; we model ${n0(F.volume[0] / 1000)} / ${n0(F.volume[1] / 1000)} / ${n0(F.volume[2] / 1000)} kt for FY27-29E, so utilisation falls first. The general range competes with cheap secondary-steel tubes, and in July the company cut prices on 15-20% of its range.` },
    { h: 'Competition is coming from upstream', p: 'Tata Steel\'s tubes division crossed 1 Mn t in FY25 and targets ~4 Mn t by 2030; JSW One launched a structural-tube brand in April 2026. Both own the coil. APL Apollo says it sees no share loss and targets 60-65%; the company also stopped disclosing segment margins because rivals used them.' },
    { h: `Valuation: the rule says ${rating}`, p: `At ₹${n0(price)} the stock trades at ${n1(X.fwdNow)}x FY28E and ${n1(X.sepNow)}x Sep-28E EPS, close to its ${n1(OWN.med)}x median. ${MULT.base}x gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Without the sector move: ~₹${n0(tpAt(ALT.noMove))}. The street's median target is ${n1(streetPe)}x our EPS, on FY28E EPS of ₹${n1(streetEps28)} vs our ₹${n2(F.eps[1])}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether volume reached ~1.0 Mn t and EBITDA per tonne held above ₹5,000 after the price cuts.',
    'Gorakhpur (0.2 Mn t, from September 2026) and Siliguri (0.3 Mn t, Q4FY27) ramp-ups; New Malur (~1 Mn t) by end-2027.',
    'The primary-secondary steel price gap (₹10-12/kg in August 2026) as new HR-coil capacity arrives.',
    'Any move by Tata Steel or JSW into structural tubes at scale; pricing in the general range.',
    'A buyback or higher dividend from surplus cash (flagged by the CMD in May 2026).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Volume doubled in five years: 1.64 to 3.49 Mn t', unit: 'Sales volume (thousand tonnes)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumeKt), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'EBITDA per tonne: fell to ₹3,797 (FY25), back to ₹5,161 (FY26)', unit: '₹ per tonne', x: SA.map(a => a.fy), series: [{ name: 'EBITDA/t', values: SA.map(a => a.ebitdaT), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'The general range drove FY26: ₹1,705/t to ₹3,206/t', unit: 'EBITDA per tonne (₹)', x: SA.map(a => a.fy), series: [{ name: 'General', values: SA.map(a => a.generalEbitdaT), fmt: 'num' }, { name: 'Heavy', values: SA.map(a => a.heavyEbitdaT), fmt: 'num' }, { name: 'Rust-proof', values: SA.map(a => a.rustProofEbitdaT), fmt: 'num' }], labels: 'last', source: 'Q4FY25 and Q4FY26 presentations' },
      { type: 'line', title: 'Quarterly spread: ₹1,821 (Q2FY25) to ₹5,522 (Q1FY27)', unit: 'EBITDA per tonne (₹)', x: QL, series: [{ name: 'EBITDA/t', values: SQ.map(q => q.ebitdaT), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: flat for four years, then +59% in FY26', unit: 'EPS (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(X.epsR[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since 2021; ${n1(X.sepNow)}x Sep-28E now`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, house forwardMedian); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'hbar', title: `The pipe peers re-rated; the tube peers did not (P/E vs five-year median)`, unit: '% vs own five-year median P/E at 30-Sep-2026', x: ['APLAPOLLO', ...X.USED].map(X.shortName), series: [{ name: 'Move', values: ['APLAPOLLO', ...X.USED].map(s => Math.round(dr5[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'APL Apollo Tubes', source: 'Screener.in; GAM Research (sector-factor method)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest target per broker on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 5-May to 13-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
