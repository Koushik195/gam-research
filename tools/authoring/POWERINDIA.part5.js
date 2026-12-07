// Hitachi Energy India report, part 5: street view and valuation (turnaround-window derivation, sensitivities, DCF, peers).
const X = require('./POWERINDIA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWNPRE, OWNT, OWN12, OWN21, OWN21x23, trough23, byFY, fwdNow, P, drB, med5, medB, SET, sectorB, sector5, sectorEv, subsets, k, k5, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, medTp, medTpPost, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, stMults, stMult, tpAt, streetEps } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100);
const moslSep = (492.2 + 634.0) / 2;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} neutral, ${nSell} negative; median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { p: `Where we differ: our FY28E EPS (₹{{F.eps.1|n1}}) is ~${Math.abs(Math.round((F.eps[1] / streetEps('FY28E') - 1) * 100))}% below the street median (₹${n0(streetEps('FY28E'))}), almost all on margin, and our multiple (${peMult}x Sep-28E) is below the 60-75x brokers use because we derive it from the stock's own post-break history and the peers' de-rating rather than pick it. ${rup(D.street.older)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings to 30-Sep-2026' } },
  ],
};

const rrTxt = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since the 1-Apr-2024 break × same-window peer move (turnaround rule)**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Own median since Apr-2021 (house window; FY23 kept, not a like-for-like trough) × five-year move', `${n1(OWN21.med)}x × ${k5.toFixed(3)}`, `${ALT.since21}x`, n0(altTp.since21), up(altTp.since21)],
  ['Since Apr-2021 with FY23-forward dates left out (FY23 a trough vs the 15-month FY22) × five-year move', `${n1(OWN21x23.med)}x × ${k5.toFixed(3)}`, `${ALT.since21x23}x`, n0(altTp.since21x23), up(altTp.since21x23)],
  ['Same window on every weekly close', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, `${ALT.weekly}x`, n0(altTp.weekly), up(altTp.weekly)],
  ['Earlier break: from 1-Apr-2023 (FY25-forward) × same-window move', `${n1(OWNPRE.med)}x × ${(1 + subsets.pre / 100).toFixed(3)}`, `${ALT.pre}x`, n0(altTp.pre), up(altTp.pre)],
  ['Trailing-based break (from 1-Apr-2026; 6 months) × same-window move', `${n1(OWNT.med)}x × ${(1 + subsets.trail / 100).toFixed(3)}`, `${ALT.trail}x`, n0(altTp.trail), up(altTp.trail)],
  ['Last 12 months × same-window move', `${n1(OWN12.med)}x × ${(1 + subsets.r12 / 100).toFixed(3)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${(1 + subsets.electricalB / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${(1 + subsets.capgoodsB / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded names (ABB, Siemens, GE Vernova T&D, Schneider, BHEL, KEC)', `${n1(OWN.med)}x × ${(1 + subsets.withExclB / 100).toFixed(3)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
  [`Our ${peMult}x on MOSL's Sep-28E EPS (₹${n0(moslSep)})`, '', `${peMult}x`, n0(tpAt(peMult, moslSep)), up(tpAt(peMult, moslSep))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the price already discounts more than the backlog`,
  blocks: [
    ...streetBlocks('POWERINDIA', {
      rating,
      streetIntro: 'The brokers who disclose a method all use **P/E**: MOSL 60x Dec-28E, PL 65x Mar-28E, Emkay 65x Jun-28E, IDBI Capital 75x FY28E. We use P/E on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year (Dec-28E has no exact equivalent in our model).',
      street: ST.map(s => [`${s.broker} (${sd(s.date)}${s.dateNote ? '†' : ''})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A real grid cycle, already in the price; we pay the stock\'s own post-break multiple, not the street\'s',
      streetSource: `${rup(D.street.src)}. † Date of the press report (note date not shown).`,
      derivationIntro: `Two house rules decide the window. **Trough rule:** FY23 EPS (₹${n1(trough23.fy23)}) is below half the 15-month FY22 figure (₹${n1(trough23.fy22_15m)}), but against the company's own 12-month FY22 (~₹${n1(trough23.fy22_12m)}) and CY2019 (₹39.02) it is ${Math.round(trough23.ratio12m * 100)}% of the prior high, so on a like-for-like basis it is not a trough (the house function keeps it too). **Turnaround rule:** EPS then broke structurally upward, from ₹22-39 in FY23-24 (operational EBITDA margin 5.7-6.7%) to ₹86 in FY25, ₹${n1(A.eps[b])} in FY26 (15.4%) and ₹{{F.eps.0|n1}} on our FY27E. On the depressed pre-break EPS the forward P/E was 80-115x, which inflates the since-2021 median. So, as for BHEL, the own window starts at the break, 1-Apr-2024 (the first date whose one-year-forward EPS, FY26, sits at the new level), paired with the peers' move over the same window. Growth, peers and returns are checks only (§7c).`,
      derivation: [
        ['1. Its own history (from the break)', `One-year-forward P/E since 1-Apr-2024: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. Before the break: FY23-forward ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x. Since Apr-2021 (house): ${n1(OWN21.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `Peers (BHEL.ctx.js set) vs their own median since 1-Apr-2024 on ${ASOF_TXT}: ${SET.map(s => rrTxt(drB, s)).join(', ')}; median ${pc1(sectorB)}. Five-year move ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (street ~35-45%)`, 'Fast growth, but the margin step-up is behind it; no case for more than the post-break norm'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Hitachi ${n1(P.POWERINDIA.pe)}x trailing, ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E; on trailing earnings Hitachi is the most expensive name in the group`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E on our numbers`, 'Returns well above the cost of capital now; the premium is earned, the question is how much'],
      ],
      derivationSource: `Screener.in (prices and annual EPS to ${ASOF_TXT}; peers' P/E history); peer set at the top of BHEL.ctx.js; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2024: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history (depressed EPS before FY26)`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Apr-2024 times the peers' EV/EBITDA move over the same window (${pc1(sectorEv)}), so it tells the same story. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): at a ${n1(V.ke)}% discount rate, even with revenue growth fading only to ${X.AS.dcf.fadeGrowthTo}% over 15 years, a ${X.AS.dcf.fadeMarginTo}% margin and ${X.AS.dcf.terminalGrowth}% terminal growth, the cash flows support about half the price. The market is paying for a much longer and more profitable HVDC and grid cycle than the backlog shows.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in prices and EPS; peers per BHEL.ctx.js' } },
    { callout: `**Turnaround flag (house rule).** The since-2021 median (${n1(OWN21.med)}x) includes years when Hitachi earned ₹22-39 a share on a 5-7% margin and the market paid 80-115x for the recovery it expected, so we use the post-break window. The choice decides the rating: the house window gives ${ALT.since21}x and ₹${n0(altTp.since21)} (${up(altTp.since21)}, HOLD); the base gives SELL. Our EPS matters as much: on MOSL's Sep-28E EPS our ${peMult}x gives ₹${n0(tpAt(peMult, moslSep))}. GAM Research may want to review both; we publish on the rule.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own post-break median, no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile since the break × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment and capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-24', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'POWERINDIA' ? '**Hitachi Energy India**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), ...(['ABB', 'POWERINDIA'].includes(p.symbol) ? ['n.m.', 'n.m.', 'n.m.'] : [medB[p.symbol] ? n1(medB[p.symbol]) : '–', drB[p.symbol] == null ? '–' : pc1(drB[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; ABB and Siemens report on non-March years; n.m. = not meaningful (Screener's ABB and Hitachi Energy India P/E histories are unreliable). Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
