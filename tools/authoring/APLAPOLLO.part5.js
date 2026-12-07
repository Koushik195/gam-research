// APL Apollo report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-year-
// forward P/E since Apr-2021 and the five-year move of the steel-pipes peer set). Cross-checks, sensitivities, scenarios,
// DCF and peers are in APLAPOLLO.part5b.js.
const X = require('./APLAPOLLO.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, OWN, OWNW, FM, byFY, sector, k, dr5, med5, P, USED, EXCL, shortName,
  MULT, ALT, epsSep, rating, ST, latest, postQ1, medTp, medPost, streetPe, streetEps28, ASOF_TXT, trailEps, medOf, epsR, subsets } = X;
const B5 = require('./APLAPOLLO.part5b');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const lo = Math.min(...latest.map(s => s.tp)), hi = Math.max(...latest.map(s => s.tp));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: nine targets standing on 30-Sep, ₹${n0(lo)}-${n0(hi)}, median ₹${n0(medTp)}; all on 32-37x P/E`,
  blocks: [
    { p: `After the Q1 volume update (1-Jul) Nuvama cut its target to ₹2,067 (33x Jun-28E, from 35x) and JM Financial to ₹2,140. After the results (1-Aug) five brokers published: Motilal Oswal (Buy, ₹2,240, 35x FY28E), IDBI Capital (Buy, ₹2,270, 36x), Elara (Accumulate, ₹2,312, 35x Jun-28E), Geojit (Buy, ₹2,325, 37x FY28E) and SBICAP (Buy, ₹2,402, 32x FY28E). HDFC Securities (Add, ₹2,070, 35x FY28E) and Axis Direct (Buy, ₹2,250) had not updated since May. The median of the nine is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); of the five post-results notes ₹${n0(medPost)} (${pc((medPost / price - 1) * 100)}). Every broker that discloses a method uses P/E, at 32-37x, and none applies a sector re-rating. Their median FY28E EPS is ₹${n1(streetEps28)}; ours is ₹${n2(F.eps[1])}. On our Sep-28E EPS the median target implies ${n1(streetPe)}x.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [r]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; listed for decades, no demerger)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS (house forwardMedian, every fifth weekly close, ${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None: EPS ₹${n2(epsR[2022])} / ${n2(epsR[2023])} / ${n2(epsR[2024])} / ${n2(epsR[2025])} / ${n2(epsR[2026])} (FY22-26); no year below half of the prior three-year peak (house check: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'})`, 'Nothing left out'],
  ['4. One-offs (§4)', 'Exceptional items after tax +₹26 cr (FY25) and −₹5 cr (FY26): under 4% of profit, so reported EPS is used', 'Reported EPS'],
  ['5. Regime break? (1-Dec rule)', `Median by fiscal year of the date: ${fyRow}. The FY24 spike (dates Apr-2023 to Mar-2024) is the price holding while FY25 EPS stalled at ₹27; the multiple came back to 31-48x once EPS jumped. No lasting re-rating or de-rating, and no turnaround (EPS positive throughout)`, 'No break; last 12 months shown'],
  ['6. Sector move (five-year)', `Steel-pipe peers' trailing P/E at the 30-Sep close vs five-year medians: ${USED.map(drTxt).join('; ')}. Excluded: ${EXCL.map(s => `${shortName(s)} (${s === 'APLAPOLLO' ? 'the company itself' : 'trough-distorted'}, ${pc1(dr5[s])})`).join('; ')}. Median of six ${pc1(sector)}`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `Brokers use 32-37x FY28E/Jun-28E on FY28E EPS (median ₹${n1(streetEps28)}) ${pc((streetEps28 / F.eps[1] - 1) * 100)} vs ours; their median target is ${n1(streetPe)}x our Sep-28E EPS`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; APL Apollo ${n1(price / trailEps)}x trailing (EPS ₹${n2(trailEps)}), ${pc1(dr5.APLAPOLLO)} vs its own five-year median of ${n1(med5.APLAPOLLO)}x`, 'APL Apollo above the pipe peers, below its own history'],
  ['9. Returns', 'ROE 25.3% in FY26 (company); {{F.roe.1|pct}} forecast for FY28E vs a 12.5% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the street pays 32-37x and the peers' re-rating is what separates us`,
  blocks: [
    { h: 'How the street values APL Apollo' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), because that is how all seven brokers that disclose a method value the stock (five on FY28E, two on Jun-28E). EV/EBITDA and a DCF are cross-checks.' },
    { exhibit: { type: 'table', title: 'How the street values the stock (latest target per broker, standing on 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${sd(s.date)})${s.postQ1 ? '' : ', before Q1 results'}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'A market leader with pricing power, on its own median multiple moved up with the pipe peers'] },
    ], source: 'Broker notes (read: SBICAP, Geojit, Elara, IDBI Capital, Motilal Oswal, HDFC Securities); Nuvama and JM Financial from Business Today (2-Jul-2026); Axis Direct from the Trendlyne listing; n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Flag: the sector move is doing the work.** APL Apollo's own forward median (${n1(OWN.med)}x) is where the street already is. The house rule then lifts it by the steel-pipe peers' ${pc1(sector)} five-year move. That move comes from line-pipe makers riding the US gas-pipeline and LNG cycle (Man Industries ${pc1(dr5.MANINDS)}, Welspun Corp ${pc1(dr5.WELCORP)}) and from seamless and stainless pipe (Maharashtra Seamless ${pc1(dr5.MAHSEAMLES)}, Ratnamani ${pc1(dr5.RATNAMANI)}). The two steel-tube makers closest to APL Apollo's business de-rated (Hi-Tech Pipes ${pc1(dr5.HITECH)}, Surya Roshni ${pc1(dr5.SURYAROSNI)}), and APL Apollo itself trades ${pc1(dr5.APLAPOLLO)} below its own five-year median. On the tubes sub-set the method gives ${ALT.tubes}x (~₹${n0(X.tpAt(ALT.tubes))}); with no sector move ${ALT.noMove}x (~₹${n0(X.tpAt(ALT.noMove))}). We publish the rule's ${MULT.base}x, as the settled rules require (full peer set, sub-sets as sensitivities), and flag that our target is above every broker's.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
