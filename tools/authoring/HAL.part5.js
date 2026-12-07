// HAL report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-year-forward
// P/E since Apr-2021 and the five-year move of the defence peer set). Cross-checks, sensitivities, scenarios, DCF and peers
// are in HAL.part5b.js.
const X = require('./HAL.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNB, FM, byFY, sector, k, dr5, med5, P, SET, EXCL, shortName, MULT, ALT, epsSep, tpAt, rating, ST, latest, medTp, nBuy, ASOF_TXT, trailPe, medOf, epsRep, rup, sd, streetEps, F } = X;
const B5 = require('./HAL.part5b');
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(SET.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const tps = latest.map(s => s.tp).sort((a, c) => a - c);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive; median target ₹${n0(medTp)} at ~30-36x Sep-28E`,
  blocks: [
    { p: `We found ${latest.length} broker views dated after the FY26 results and standing on ${ASOF_TXT}: ${nBuy} Buy or Add and ${latest.length - nBuy} Hold (Nuvama, InCred), no Sell. Targets range from ₹${n0(tps[0])} to ₹${n0(tps.at(-1))}, median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Those that disclose a method use **P/E**: Jefferies 35x Sep-28E (₹6,800, 30-Sep), PL 36x Mar-28E, ICICI Direct 32x FY28E, Nomura and MOSL 30x Sep-28E (MOSL averages with a DCF), Nuvama 30x FY28E, JM Financial 29x H1FY29E; Anand Rathi uses a DCF. Median EPS among brokers that publish them: ₹${n0(streetEps('FY27E'))} for FY27E and ₹${n0(streetEps('FY28E'))} for FY28E (ours ₹{{F.eps.0|num}} / ₹{{F.eps.1|num}}). Bulls (Jefferies, Goldman Sachs, Nomura) make the first Tejas Mk1A delivery the re-rating trigger; the Holds point to slow product execution, a falling gross margin and other income at 40%+ of pre-tax profit. Morgan Stanley's Underweight (₹3,355, Feb-2026) predates the FY26 results and is shown as stale.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes and company filings to 30-Sep-2026' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; listed Mar-2018, no demerger)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: EPS rose every year (FY21 ₹${n2(epsRep[2021])} to FY26 ₹${n2(epsRep[2026])}). House forwardMedian ${n1(FM.median)}x, trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions'],
  ['4. Regime break?', `Yes. EPS did not jump; the multiple did. By fiscal year the median forward P/E was ${fyRow}: the market re-rated Indian defence in 2023-24 (orders, indigenisation policy, budgets). The five-and-a-half-year median mixes ~8-15x years with ~27-34x years. 1-Dec decision: publish on the rule, show the post-break window (since 1-Apr-2024)`, 'Flag; see sensitivities'],
  ['5. One-offs (§4)', 'No material exceptional items (₹6 cr in FY25). FY22-23 tax was unusually low (3% and 10%) and FY24 revenue had a ₹1,502 cr one-off; both are small against the multiple\'s range', 'Reported EPS used'],
  ['6. Sector move (five-year)', `Defence peers with a usable five-year history: ${SET.map(drTxt).join('; ')}; median ${pc1(sector)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0]})`).join(', ')}`, `× ${k.toFixed(4)}`],
  ['7. Growth vs the street', `Brokers apply 29-36x to Sep-28E/FY28E EPS; their median FY28E EPS ₹${n0(streetEps('FY28E'))} vs our ₹${n0(F.eps[1])}. The gap to the street is the multiple, not the earnings`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; HAL ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)})`, 'HAL below the peer median'],
  ['9. Returns', `ROE {{A.roe.11|pct}} in FY26 and {{F.roe.1|pct}} forecast for FY28E vs an ${n1(X.V.ke)}% cost of equity; ROCE 32%`, 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n2(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: own 75th-percentile forward P/E with the move (${n1(OWN.p75)}x × ${k.toFixed(3)}), on bull EPS. Bear: 25th percentile with the move (${n1(OWN.p25)}x × ${k.toFixed(3)}), where it traded before the re-rating`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values HAL' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), the method almost every broker uses. The "On" column shows each broker\'s earnings year.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...latest.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${s.date ? sd(s.date) + ', stale' : 'date not established'})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A monopoly with a full order book, priced at its own history after the sector move; delivery risk left to the scenarios'] },
    ], source: 'Broker PDFs read: ICICI Direct, PL, MOSL (Aug-2026); others from dated press reports (Business Today, IIFL, DSIJ). n.d. = not disclosed in the sources we saw.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window).** HAL traded at ${n1(byFY(2022).med)}x forward earnings in FY22 and ${n1(byFY(2023).med)}x in FY23, then re-rated with the whole defence sector; since April-2024 it has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x (median ${n1(OWNB.med)}x, every weekly close). The five-and-a-half-year median (${n1(OWN.med)}x) mixes both regimes. On the post-break window alone, with the peers' move over the same window (${pc1(X.subsets.setBreak)}: defence peers trade below their post-2024 medians), the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}, ${pc((tpAt(ALT.postBreak) / price - 1) * 100)} vs the price: also a HOLD. The rating does not depend on which window is used; the target does, by ~₹${n0(tpAt(ALT.postBreak) - tpAt(MULT.base))}.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
