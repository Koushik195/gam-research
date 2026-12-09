// BDL report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-year-forward
// P/E since Apr-2021 and the five-year move of the defence peer set set by HAL). Cross-checks, sensitivities, scenarios, DCF and
// peers are in BDL.part5b.js.
const X = require('./BDL.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNB, FM, byFY, sector, k, dr5, med5, P, SET, EXCL, shortName, MULT, ALT, epsSep, tpAt, rating, ST, latest, medTp, nBuy, nSell, ASOF_TXT, trailPe, medOf, epsRep, rup, sd, streetEps, F } = X;
const B5 = require('./BDL.part5b');
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(SET.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const tps = latest.map(s => s.tp).sort((a, c) => a - c);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: split down the middle; median target ₹${n0(medTp)} at ~40x FY28E`,
  blocks: [
    { p: `We found ${latest.length} broker views dated after the FY26 results and standing on ${ASOF_TXT}: ${nBuy} Buy or Add (Choice, ICICI Direct, Antique, DAM Capital, ICICI Securities), ${latest.length - nBuy - nSell} Neutral (Motilal Oswal) and ${nSell} Reduce or Sell (Elara, Nuvama, Goldman Sachs). Targets range from ₹${n0(tps[0])} to ₹${n0(tps.at(-1))}, median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). All six that disclose a method use **P/E**: ICICI Direct 50x FY28E, MOSL 42x Sep-28E, Choice, ICICI Securities and Nuvama 40x FY28E, Elara 38x Jun-28E. Median EPS among brokers that publish them: ₹${n1(streetEps('FY27E'))} for FY27E and ₹${n1(streetEps('FY28E'))} for FY28E (ours ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}}). The bulls see deferred, not lost, revenue and a QRSAM-led order wave; the bears point to seven years of missed targets, vendor dependence and margins. Most brokers cut ratings or targets after the FY26 results (Nuvama from Buy ₹1,900 to Reduce ₹1,150; MOSL to Neutral; ICICI Securities to Add).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes and company filings to 30-Sep-2026' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; listed Mar-2018, no demerger). Prices and EPS on the post-split basis (1:2, May-2024)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None inside the window: forward EPS FY22-28 (₹${n2(epsRep[2022])}, ${n2(epsRep[2023])}, ${n2(epsRep[2024])}, ${n2(epsRep[2025])}, ${n2(epsRep[2026])}, our ${n2(epsRep[2027])}, ${n2(epsRep[2028])}) never fell below half the best of the previous three years (FY26 ₹11.47 vs half of FY24's ₹16.71 = ₹8.36). House forwardMedian ${n1(FM.median)}x, trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions'],
  ['4. Regime break?', `Yes. EPS went sideways; the multiple went up fivefold. By fiscal year the median forward P/E was ${fyRow}: the market re-rated Indian defence in 2023-24 and BDL more than most (it peaked at ${n1(OWN.max)}x). The window mixes ~20-25x years with ~80-100x years. 1-Dec decision: publish on the rule, show the post-break window (since 1-Apr-2024) and the pre-break window`, 'Flag; see sensitivities'],
  ['5. One-offs (§4)', 'No exceptional items in FY23-26 (₹34 cr in FY22). FY25 carried a ₹141 cr onerous-contract provision and ₹91 cr of receivable impairment, FY26 a ₹57 cr FX gain; all small against the multiple\'s range', 'Reported EPS used'],
  ['6. Sector move (five-year)', `Defence peers (HAL's set, excluding BDL): ${SET.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0]})`).join(', ')}`, `× ${k.toFixed(4)}`],
  ['7. Growth vs the street', `Brokers apply 38-50x (median 40x) to FY28E/Sep-28E EPS; their median FY28E EPS ₹${n1(streetEps('FY28E'))} vs our ₹${n1(F.eps[1])}. We pay more per rupee of earnings, on fewer rupees`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Peers' median trailing P/E ${n1(peerPe)}x; BDL ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)}), depressed by FY26`, 'BDL well above the peer median'],
  ['9. Returns', `ROE {{A.roe.11|pct}} in FY26 and {{F.roe.1|pct}} forecast for FY28E vs a ${n1(X.V.ke)}% cost of equity`, 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: own 75th-percentile forward P/E with the move (${n1(OWN.p75)}x × ${k.toFixed(3)}), on bull EPS: the 2024-26 multiples. Bear: 25th percentile with the move (${n1(OWN.p25)}x × ${k.toFixed(3)}), where it traded before the re-rating`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values BDL' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), the method every broker that discloses one uses. The "On" column shows each broker\'s earnings year.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...latest.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${s.date ? sd(s.date) + ', stale' : 'date not established'})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A nominated missile maker with a full order book; the house rule prices it at its own history after the sector move, on EPS below the street'] },
    ], source: 'Broker PDFs read: Choice, ICICI Direct, MOSL (Aug-2026), ICICI Securities (May-2026); Elara via DSIJ; Nuvama, Antique (Business Today); Goldman Sachs, DAM Capital (press summaries, lower confidence). n.d. = not disclosed in the sources we saw.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the other windows).** BDL traded at ${n1(byFY(2022).med)}x forward earnings in FY22 and ${n1(byFY(2023).med)}x in FY23, then re-rated with the defence sector to ${n1(byFY(2025).med)}x in FY25; since April-2024 it has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x (median ${n1(OWNB.med)}x, every weekly close). The five-and-a-half-year median (${n1(OWN.med)}x) sits between the two regimes. On the post-break window alone, with the peers' move over the same window (${pc1(X.subsets.setBreak)}: defence peers trade below their post-2024 medians), the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}; on the pre-break window (Apr-2021 to Nov-2023) it gives ${ALT.preBreak}x and ~₹${n0(tpAt(ALT.preBreak))}, a SELL. The rating depends on the window: the house rule gives ${rating}; the market's pre-2024 view of BDL would not. We publish on the rule.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
