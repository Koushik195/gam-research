// Welspun Corp report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-
// year-forward P/E since Apr-2021 on EPS before one-offs and the five-year move of the steel-pipes peer set). Cross-checks,
// scenarios, DCF and peers are in WELCORP.part5b.js.
const X = require('./WELCORP.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNR, OWNB, FM, byFY, sector, k, dr5, med5, P, USED, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, rating, ST, medTp, medPost, streetPe, ASOF_TXT, trailEps, trailEpsX, medOf, epsB, epsR, troughFy, subsets } = X;
const B5 = require('./WELCORP.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: eight targets standing on 30-Sep; median ₹${n0(medTp)}, ₹${n0(medPost)} after the US order`,
  blocks: [
    { p: `Before the US$1.8 bn order, targets clustered at ₹1,726-2,233 (Kotak PCG Add ₹1,726 on 28-Jul; JM Financial ₹1,930; 360 ONE ₹2,233). After it, Systematix (Hold, ₹2,363; SOTP on 1HFY29E EV/EBITDA), Nuvama (₹2,437), Investec (Buy, ₹2,878, up from ₹1,925), Equirus (₹3,107; 13x EV/EBITDA, Dec-27) and Jefferies (Buy, ₹3,250, 3-Sep) moved up. The median of all eight is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); of the five post-order notes ₹${n0(medPost)} (${pc((medPost / price - 1) * 100)}). LSEG's early-September median was ₹2,437 (7 analysts). The stock ran through most targets within weeks: at ₹${n0(price)} it was above every target except Investec's, Equirus's and Jefferies'. On our Sep-28E EPS of ₹${n2(epsSep.base)}, the post-order median target implies ${n1(streetPe)}x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing or demerger since)', 'Five and a half years'],
  ['2. Own forward P/E (base)', `Price ÷ next full-year EPS before one-offs (Screener "Profit for PE"; FY27E less the ₹548 cr EPIC gain), house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `${troughFy.join(', ')} left out: EPS before one-offs ₹${n2(epsB[2023])} vs ₹${n2(epsB[2021])} in FY21 (below half). On reported EPS (₹${n2(epsR[2023])} vs ₹${n2(epsR[2021])}) the house forwardMedian also drops ${FM.troughYears.join(', ')}`, 'Dates Apr-21 to Mar-22 excluded'],
  ['4. One-offs (§4)', `Material: ₹843 cr pre-tax gains in FY25 and ₹548 cr in Q1FY27 (EPIC, Nauyaan). On reported EPS the median is ${n1(OWNR.med)}x (house forwardMedian ${n1(FM.median)}x), lower because FY25-26 dates divide by gain-inflated FY25-27 EPS. Batch practice (A18): base on EPS before one-offs; reported-EPS median is a sensitivity`, 'EPS before one-offs used'],
  ['5. Regime break? (1-Dec rule)', `Yes. By fiscal year of the date: ${fyRow}. The stock went from ~₹850 (Apr-2026) to ₹${n0(price)} and its forward P/E from ~11x to ~25x on the US order book and a sector re-rating (Man Industries +109% vs its median). Not a turnaround under the 24-Nov rule (EPS was positive; the FY23 trough is caught by the trough rule). Publish on the rule; post-break window shown as a sensitivity and flagged`, 'Flag; see sensitivities'],
  ['6. Sector move (five-year)', `Steel-pipe peers' trailing P/E at the 30-Sep close vs five-year medians: ${USED.map(drTxt).join('; ')}. ${EXCL.map(s => `${shortName(s)} excluded: ${rup(D.peers.excluded[s].split(':')[0])} (${pc1(dr5[s])})`).join('; ')}. Median of six ${pc1(sector)}`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `The post-order median target (₹${n0(medPost)}) is ${n1(streetPe)}x our Sep-28E EPS; Kotak's pre-order ₹1,726 was ~19x its FY28E`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; Welspun ${n1(price / trailEps)}x on trailing reported EPS (₹${n2(trailEps)}) and ${n1(price / trailEpsX)}x before the Q1 gain`, 'Welspun above the pipe peers'],
  ['9. Returns', 'ROE 19.4% in FY26 (Screener); {{F.roe.1|pct}} forecast for FY28E vs a 13.1% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values Welspun Corp' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Most notes quote one- or two-year-forward P/E (Kotak PCG; Nuvama cites ~22x FY28E); Equirus (13x EV/EBITDA) and Systematix (SOTP on EV/EBITDA) use enterprise multiples, which we run as a cross-check. P/E has one advantage here: it carries EPIC\'s share of profit, which EV/EBITDA leaves out.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest target per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.postOrder ? '' : ', pre-order'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A real US up-cycle, priced at three times the stock\'s own long-run multiple'] },
    ], source: 'Kotak PCG one-pager (read); other targets from Business Today (28-Jul, 24-Aug and 26-Aug-2026) and Business Standard/JM Financial (3-Sep-2026) reports; n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window).** For five years the market paid 5-12x Welspun's next-year earnings before one-offs (median ${n1(OWN.med)}x), the multiple of a cyclical pipe exporter. Since April-2026 it has paid ${n1(OWNB.min)}-${n1(OWNB.max)}x (median ${n1(OWNB.med)}x), and ${n1(X.sepNow)}x Sep-28E at the 30-Sep close, as the US order book doubled and line-pipe peers re-rated (Man Industries +109%, Jindal Saw's P/E inflated by falling profit). On the post-break window alone (since 1-Apr-2026, every weekly close) with the peers' move over the same six months (${pc1(subsets.usedBreak)}), the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}: still well below the price. Only if the market's new multiple is right and lasting (the street's ~${n1(streetPe)}x) is today's price fair. We publish the rule's ${MULT.base}x and flag that it rests on a history in which Welspun was a lower-quality, lower-return business.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
