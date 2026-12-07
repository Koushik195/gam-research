// Jubilant Ingrevia report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021, FY24 trough out, and the five-year move of the specialty-chemicals peer set).
// Cross-checks, sensitivities, scenarios, DCF and peers are in JUBLINGREA.part5b.js.
const X = require('./JUBLINGREA.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNALL, OWNP, FM, byFY, sector, k, dr5, med5, P, USED, shortName,
  MULT, epsSep, rating, ST, medTp, ASOF_TXT, trailPe, trailEps, medOf, epsRep } = X;
const B5 = require('./JUBLINGREA.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `${y === 2023 ? 'FY23 (trough EPS ahead) ' : `FY${y - 2000} `}${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current);
const arEps = 980 / 30.5;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys and a Hold standing on 30-Sep; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Three brokers had a fundamental view standing on ${ASOF_TXT}: Anand Rathi (Buy, ₹980, 24-Jul-2026), Axis Securities (Buy, ₹835, 24-Aug-2026) and Prabhudas Lilladher (Hold, ₹711, 24-Jul-2026). All three value the segments separately on FY28E EV/EBITDA (PL 16x / 9x / 5x for Specialty / Nutrition / Intermediates; Anand Rathi 18x / 12x / 8x) and quote the result as a P/E: PL 27x FY28E, Anand Rathi 30.5x. The median target is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Axis also issued a 3-6 month trading idea on 24-Sep-2026 at ₹705 (CMP ₹640), which it says may differ from its long-term view; we show it but leave it out of the median.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026: listed 19-Mar-2021 after the demerger; the first weeks are kept (no IPO premium: the stock traded at 17-25x and then rose)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points kept): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `FY24 is out: EPS ₹${n2(epsRep[2024])} against half of FY22's ₹${n2(epsRep[2022])} (₹${n2(epsRep[2022] / 2)}), so the Apr-2022 to Mar-2023 prices (~43x on that EPS) are dropped. FY25 (₹${n2(epsRep[2025])}) clears the bar. House forwardMedian ${n1(FM.median)}x; ${n1(FM.medianAll)}x with the trough`, 'FY24 excluded'],
  ['4. Turnaround or regime break?', `EPS never fell near zero (₹11.5 at the low), so not a turnaround under the 24-Nov rule. By fiscal year of the price: ${fyRow}. The late-2024 spike (45-49x) faded within a year; no lasting break. 1-Dec decision: the Pinnacle-era window (since 1-Apr-2024, ${n1(OWNP.med)}x) is shown as a sensitivity`, 'No break; sensitivity shown'],
  ['5. One-offs (§4)', 'Exceptional items small (FY26: ₹13 cr labour-code charge, ₹10 cr after tax; Screener −₹1 to −₹9 cr a year)', 'Reported EPS used'],
  ['6. Sector move (five-year)', `Specialty-chemicals peers' trailing P/E at the ${ASOF_TXT} close vs their five-year medians: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}. Aarti, Gujarat Fluorochemicals and Atul left out as trough-distorted (house rule)`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `PL's ₹711 is 27x its FY28E EPS (₹26.2); Anand Rathi's ₹980 is 30.5x (~₹${n1(arEps)}). Our Sep-28E EPS is ₹${n2(epsSep.base)}`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Jubilant ${n1(trailPe)}x on trailing EPS (₹${n2(trailEps)})`, 'In line with the peers on trailing earnings'],
  ['9. Returns', 'ROE 9-10% in FY25-26; {{F.roe.1|pct}} forecast for FY28E vs a 12.5% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (the sector move is negative, so the own ${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Jubilant Ingrevia' },
    { p: 'All three brokers build a sum of the parts on FY28E segment EBITDA and translate it into a P/E. We cannot derive segment multiples from the stock\'s own history (only the whole company trades), so, like the published chemicals reports, we value on the consolidated P/E for the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), with EV/EBITDA and the brokers\' SOTP multiples as cross-checks.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, not in the median)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A better business at a de-rated sector multiple; the price already pays for most of the CDMO ramp'] },
    ], source: 'PL (24-Jul and 27-May-2026) and Axis Punch (24-Sep-2026) reports read; Anand Rathi and Axis Securities (24-Aug) from DSIJ summaries; Anand Rathi 1-Jul from the Trendlyne listing. n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Why ${MULT.base}x and not the street's 27-30x.** The stock's own median (${n1(OWN.med)}x) was set mostly when the whole sector traded at boom multiples; on 30-Sep-2026 the six usable peers sat ${Math.abs(Math.round(sector))}% below their five-year medians. The house rule carries that de-rating across. The brokers' higher multiples bet on a re-rating as CDMO grows; that is a view we show (bull case, ${MULT.bull}x), not one we put in the base. With the trough year left in, the median would be ${n1(OWNALL.med)}x (${X.ALT.withTrough}x after the move).` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
