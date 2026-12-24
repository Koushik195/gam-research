// MTAR Technologies report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 and the five-year move of the HAL defence peer set). Cross-checks, sensitivities,
// scenarios, DCF and peers are in MTARTECH.part5b.js.
const X = require('./MTARTECH.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNB, FM, byFY, sector, k, dr5, med5, P, SET, DEF_EXCLUDED, shortName, MULT, ALT, altTp, epsSep, rating, ST, latest, medTp, medPostQ1, tpMin, tpMax, nBuy, ASOF_TXT, trailPe, medOf, epsRep, F, fwd28, EXDIP } = X;
const B5 = require('./MTARTECH.part5b');
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(SET.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buys and a Hold, targets ₹${n0(tpMin)}-${n0(tpMax)}, all on P/E of 42-50x (95x for the one Hold)`,
  blocks: [
    { p: `Four brokers have notes standing on ${ASOF_TXT}; all use P/E. **Motilal Oswal** (Buy, ₹7,550, 30-Jul-2026): 50x FY28E EPS of ₹149.5, a ~0.4x PEG on 118% PAT growth a year to FY28. **Arihant Capital** (Buy, ₹8,294, 31-Jul-2026): 45x FY29E EPS of ₹184.3, its −1 standard-deviation forward multiple. **JM Financial** (Buy, ₹9,375, initiated 8-Sep-2026): 42x FY29E, with ROE reaching 37% by FY29E. **Arete Securities** (Hold, ₹7,995, 16-May-2026, before the Q1 results): 95x Jun-28E EPS of ₹84. Median target ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); the three notes after the Q1 results have a median of ₹${n0(medPostQ1)}. The pattern is worth noting: Motilal Oswal raised its target four times in 2026 (₹2,900 in Nov-2025 → ₹3,900 → ₹4,810 → ₹6,000 → ₹7,550) as the price rose, and two of the four targets were within about 3% of the price on ${ASOF_TXT}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'GAM Research, from company filings and broker notes to 30-Sep-2026' } },
  ],
};

const excl = Object.keys(DEF_EXCLUDED).map(s => `${shortName(s)} (${DEF_EXCLUDED[s].split(':')[0]})`).join(', ');
const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (listed Mar-2021; house window from 1-Apr-2021)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None by the house test (forward EPS a loss or below half the best of the previous three years): FY24 ₹${n2(epsRep[2024])} and FY25 ₹${n2(epsRep[2025])} against FY23's ₹${n2(epsRep[2023])}, i.e. 54% and 51% of it, just above the 50% line. House forwardMedian ${n1(FM.median)}x; trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions (flagged)'],
  ['4. Turnaround rule (24-Nov)', 'Not met: EPS never a loss or near zero in the window', 'Since-2021 window kept'],
  ['5. Regime break? (1-Dec)', `Not a single re-rating but a cycle. Median forward P/E by fiscal year of the price: ${fyRow}. The 2023-24 highs were paid on halved earnings; the 2025 low on doubts about the recovery. Publish on the rule; narrower windows are sensitivity rows`, 'Flag; see sensitivities'],
  ['6. One-offs (§4)', 'FY26 carried a ₹3.8 cr exceptional charge (labour codes) and a ₹20.7 cr forex gain in other income (net ~₹17 cr pre-tax, ~13% of PBT). Currency gains recur in some form for an 83% exporter (FY25 ₹2.6 cr); other exceptional items in the window were small (₹0.3-2.6 cr a year, FY22-FY25, Screener)', 'Reported EPS used'],
  ['7. Sector move (five-year)', `HAL defence set (MTAR is not in it, so all seven count): ${SET.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded per HAL: ${excl}. Capital-goods set (BHEL.ctx.js): ${pc1(X.subsets.capGoods)}, sensitivity`, `× ${k.toFixed(4)}`],
  ['8. Growth vs the street', `Brokers apply 42-50x to FY28-29E EPS of ₹112-223; our Sep-28E EPS is ₹${n1(epsSep.base)}. The stock has rarely traded as low as the brokers' multiples outside 2025`, 'No adjustment (§7c); see sensitivities'],
  ['9. Peers', `Defence set median trailing P/E ${n1(peerPe)}x; MTAR ${n1(trailPe)}x trailing, ${n1(fwd28)}x our FY28E`, 'MTAR far above the set on trailing, close on forward'],
  ['10. Returns', `ROE {{A.roe.6|pct}} in FY26 and {{F.roe.1|pct}} forecast for FY28E vs a ${n1(X.V.ke)}% cost of equity`, 'No premium or discount added (§7c)'],
  ['11. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
  ['12. Bull / bear', `Bull: own 75th-percentile forward P/E with the move (${n1(OWN.p75)}x × ${k.toFixed(3)}), on bull EPS. Bear: 25th percentile with the move (${n1(OWN.p25)}x × ${k.toFixed(3)}), on bear EPS`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values MTAR' },
    { p: `We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as every broker with a note does. We cross-check with EV/EBITDA and a DCF. Is P/E on Sep-28E meaningful for a company whose EPS has swung from ₹33.6 to ₹17.2 and back to ₹30.6? It is the street's yardstick, and the stock's own forward-P/E history gives the house rule something to work with; we show below how much the answer depends on the window.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...latest.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'Earnings in the brokers\' range; the stock\'s own median multiple, which is above theirs'] },
    ], source: 'Motilal Oswal and Arihant Capital PDFs (30/31-Jul-2026); JM Financial via Business Today (8-Sep-2026); Arete Securities via Investment Guru India (16-May-2026).' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Two flags on the multiple (house rule: publish on the rule as written, show the alternatives).** (1) **Window.** Since April 2024 MTAR has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x forward earnings (median ${n1(OWNB.med)}x, every weekly close); with the defence peers' move over the same window (${pc1(X.subsets.breakWin)}) that gives ${ALT.postBreak}x and ~₹${n0(altTp.postBreak)} (${pc((altTp.postBreak / price - 1) * 100)}, a SELL on our rule). (2) **Dip years.** FY24 and FY25 EPS were 54% and 51% of FY23's, a hair above the trough line; the 100-160x multiples of 2023-24 were paid on those depressed earnings. Leaving out the dates whose forward year is FY24 or FY25, the median is ${n1(EXDIP.med)}x, and with the move ${ALT.exDip}x: ~₹${n0(altTp.exDip)} (${pc((altTp.exDip / price - 1) * 100)}, a HOLD). The house rule gives a BUY; two reasonable variations give a HOLD and a SELL. We publish the rule, and we would underwrite the stock nearer ₹${n0(altTp.exDip)} than ₹${n0(X.V.tp)}.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
