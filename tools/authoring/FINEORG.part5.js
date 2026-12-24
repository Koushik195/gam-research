// Fine Organic report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 and the five-year move of the specialty-chemicals peer set).
// Cross-checks, sensitivities, scenarios, DCF and peers are in FINEORG.part5b.js.
const X = require('./FINEORG.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNP, FM, byFY, sector, k, dr5, med5, P, USED, shortName,
  MULT, epsSep, rating, ST, medTp, ASOF_TXT, trailPe, trailEps, medOf, epsRep, stEps } = X;
const B5 = require('./FINEORG.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and a Sell standing on 30-Sep; median target ₹${n0(medTp)}, all on P/E`,
  blocks: [
    { p: `Three brokers published after the Q1FY27 results and were standing on ${ASOF_TXT}: Prabhudas Lilladher (Buy, ₹6,357, 10-Aug-2026, 35x FY28E EPS of ₹181.6), Anand Rathi (Buy, ₹6,000, 11-Aug-2026, 35x FY28E EPS of ₹171.4) and Motilal Oswal (Sell, ₹4,510, 10-Aug-2026, 28x FY28E EPS of ₹160.9). The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the median FY28E EPS is ₹${n1(stEps('FY28E'))}. The Buys rest on the SEZ and US plants starting a new growth leg from FY28-29; the Sell on full plants, execution risk and price. ICICI Direct's 2-Jan-2026 conviction idea (Buy, ₹5,365, 22x FY29E EV/EBITDA) predates two results and is not in the median.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026: listed in July 2018, so the full house window applies', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: the lowest EPS after the FY23 peak (FY25 ₹${n2(epsRep[2025])}) is above half of ₹${n2(epsRep[2023])}. House forwardMedian ${n1(FM.median)}x`, 'No year excluded'],
  ['4. Turnaround or regime break?', `EPS never near zero, so not a turnaround. By fiscal year of the price: ${fyRow}. FY22's 16x is low because those prices are divided by the one-off-like FY23 EPS (₹${n2(epsRep[2023])}); the window from 1-Apr-2022 gives ${n1(OWNP.med)}x before its own sector move (sensitivity)`, 'No break; sensitivity shown'],
  ['5. One-offs (§4)', 'Exceptional items tiny (₹7 cr insurance in FY26). FY23\'s windfall was trading, not accounting, so it is not removed', 'Reported EPS used'],
  ['6. Sector move (five-year)', `Specialty-chemicals peers' trailing P/E at the ${ASOF_TXT} close vs their five-year medians: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Aarti, Gujarat Fluorochemicals and Atul left out as trough-distorted (as in the JUBLINGREA report)`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `The brokers pay 28-35x FY28E EPS of ₹161-182; our Sep-28E EPS is ₹${n2(epsSep.base)}. Fine's own trailing P/E sits ${pc1(dr5.FINEORG)} vs its five-year median: it did not de-rate with the sector`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Fine ${n1(trailPe)}x on trailing EPS (₹${n2(trailEps)})`, 'Fine trades above the de-rated peers'],
  ['9. Returns', 'ROE 17-19% in FY25-26 (diluted by cash); {{F.roe.1|pct}} forecast for FY28E vs a 12.5% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (the sector move is negative, so the own ${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Fine Organic' },
    { p: 'Every broker note after the Q1FY27 results values the stock on P/E on FY28E EPS (28-35x). We do the same on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), with EV/EBITDA and a DCF as cross-checks.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method, s.multiple, s.on, rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, not in the median)`, s.rating, n0(s.tp), s.method, s.multiple, s.on, rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A fine franchise, but flat volumes to FY28 and a price that ignores the sector\'s de-rating'] },
    ], source: 'PL (10-Aug-2026) and Motilal Oswal (10-Aug-2026) reports read; Anand Rathi (11-Aug-2026) from the DSIJ summary; ICICI Direct (2-Jan-2026) report read.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Why ${MULT.base}x and not the street's 28-35x.** Fine's own median (${n1(OWN.med)}x) was set while the whole specialty-chemicals sector traded at boom multiples. By ${ASOF_TXT} the six usable peers sat ${Math.abs(Math.round(sector))}% below their five-year medians; Fine had not moved (${pc1(dr5.FINEORG)} vs its own median), so on the house rule it now looks expensive against its sector. The brokers' 35x assumes the SEZ and US plants start a new growth phase; that is the bull case (${MULT.bull}x, the own median). The result is robust to the window: from 1-Apr-2022, which drops the low FY22 readings, the rule gives ${X.ALT.post}x as well.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
