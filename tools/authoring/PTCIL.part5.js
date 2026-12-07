// PTC Industries report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own
// one-year-forward P/E since Apr-2021 and the five-year move of the HAL defence peer set). Cross-checks, sensitivities,
// scenarios, DCF and peers are in PTCIL.part5b.js.
const X = require('./PTCIL.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNB, FM, byFY, sector, k, dr5, med5, P, SET, DEF_EXCLUDED, shortName, MULT, ALT, altTp, epsSep, rating, ST, latest, medTp, nBuy, ASOF_TXT, trailPe, medOf, epsRep, rup, F, isec, fwdNow } = X;
const B5 = require('./PTCIL.part5b');
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(SET.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two current Buys, targets ₹21,500 and ₹25,770; the only disclosed method is 50x FY28E`,
  blocks: [
    { p: `Coverage is thin. S&P Global's poll lists three analysts, all Buy; we could identify two with notes standing on ${ASOF_TXT}. **ICICI Securities** (Buy, ₹21,500, 2-Jun-2026) values PTC at **50x FY28E EPS of ₹${n1(isec.eps.FY28E)}**, on revenue of ₹${n0(isec.revenue.FY28E)} cr and a 38.4% EBITDA margin; it expects two years of approvals and order building and an execution phase from FY29. **Goldman Sachs** (Buy, ₹25,770, reiterated after the Q4 results on 1-Jun-2026; initiated at ₹24,725 in Oct-2025) argues that aerospace titanium is supply-constrained and that PTC has the "3Cs" (capabilities, contracts, capacity); it projects 52% EPS growth a year to FY35 and an EBITDA margin above 40% by FY29, but its method is not in any public source. Antique's 2024 initiation (₹13,010) has no later note and is stale. Median of the two current targets: ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). No broker note after the Q1FY27 results was found in public sources.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'GAM Research, from company filings and broker notes to 30-Sep-2026' } },
  ],
};

const excl = Object.keys(DEF_EXCLUDED).map(s => `${shortName(s)} (${DEF_EXCLUDED[s].split(':')[0]})`).join(', ');
const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; BSE-listed since 2015, NSE since 2023)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: EPS rose every year (FY21 ₹${n2(epsRep[2021])} to FY26 ₹${n2(epsRep[2026])}). House forwardMedian ${n1(FM.median)}x; trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions'],
  ['4. Turnaround rule (24-Nov)', `Not met. The earliest forward EPS in the window is FY23's ₹${n2(epsRep[2023])}, never a loss or near zero; EPS grew 40-90% a year rather than jumping from zero`, 'Since-2021 window kept'],
  ['5. Regime break? (1-Dec)', `Yes, in the multiple. Median forward P/E by fiscal year of the price: ${fyRow}. The stock re-rated with Indian defence in 2023-24 (it doubled in Jun-2024). Publish on the rule; the post-break window (since 1-Apr-2024) is a sensitivity row`, 'Flag; see sensitivities'],
  ['6. One-offs (§4)', 'No exceptional items in FY26 (₹0.9 cr in FY25). FY26 other income (₹41 cr incl. a ₹19 cr forex gain) is not excluded: the house median uses reported EPS', 'Reported EPS used'],
  ['7. Sector move (five-year)', `HAL defence set (PTC is not in it, so all seven count): ${SET.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded per HAL: ${excl}`, `× ${k.toFixed(4)}`],
  ['8. Growth vs the street', `I-Sec applies 50x to FY28E EPS of ₹${n1(isec.eps.FY28E)}; our FY28E EPS is ₹${n1(F.eps[1])}. The street's lower multiple sits on much higher earnings`, 'No adjustment (§7c); see sensitivities'],
  ['9. Peers', `Defence set median trailing P/E ${n1(peerPe)}x; PTC ${n1(trailPe)}x trailing, ${n1(fwdNow)}x our FY28E`, 'PTC far above every peer'],
  ['10. Returns', `ROE {{A.roe.5|pct}} in FY26 and {{F.roe.1|pct}} forecast for FY28E vs a ${n1(X.V.ke)}% cost of equity`, 'No premium or discount added (§7c)'],
  ['11. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
  ['12. Bull / bear', `Bull: own 75th-percentile forward P/E with the move (${n1(OWN.p75)}x × ${k.toFixed(3)}), on bull EPS. Bear: 25th percentile with the move (${n1(OWN.p25)}x × ${k.toFixed(3)}), roughly where it traded before the re-rating`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values PTC' },
    { p: `We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). It is the only method a broker discloses (I-Sec, 50x FY28E). Is P/E meaningful on such small current earnings? On FY26 EPS of ₹68 it is not (${n1(price / epsRep[2026])}x). On Sep-28E EPS of ₹${n0(epsSep.base)} it is still very high but it is a real number, and the stock's own forward-P/E history gives the house rule something to work with. We cross-check with EV/EBITDA (which charges the debt) and a DCF.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...latest.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, stale)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A scarce capability priced at its own history; our earnings are a third of the street\'s, our multiple near three times theirs'] },
    ], source: 'ICICI Securities PDF (2-Jun-2026); Goldman Sachs via HDFC Sky (1-Jun-2026) and Investing.com (3-Oct-2025); Antique via Goodreturns (2024). n.d. = not disclosed in the sources we saw.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window).** PTC traded at ${n1(byFY(2022).med)}x forward earnings in FY22 and ${n1(byFY(2023).med)}x in FY23, then ${n1(byFY(2024).med)}-${n1(byFY(2025).med)}x after defence stocks re-rated; since April 2024 it has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x (median ${n1(OWNB.med)}x, every weekly close). On the post-break window alone, with the defence peers' move over the same window (${pc1(X.subsets.breakWin)}: they trade below their post-2024 medians), the method gives ${ALT.postBreak}x and ~₹${n0(altTp.postBreak)} (${pc((altTp.postBreak / price - 1) * 100)}, a BUY on our rule). The rating depends on the window; we publish on the rule. A caution in the other direction: forward multiples this high have been paid for a company whose earnings kept compounding at 40-90% a year; if the aerospace ramp slips and growth slows, the market is unlikely to keep paying them.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
