// RVNL report, part 5: street view and valuation (own forward P/E x railway-PSU sector move, regime-break flag, sensitivities, DCF, peers).
const X = require('./RVNL.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, sd, sep, ASOF_TXT, price, b, shares, OWN, OWNW, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, GRIDS, gapLo, gapHi, nLow, nHigh, byFY, fwdNow, sepNow, trailPe, P, dr5, med5, RAIL, CONS, EXTRA, sector5, sectorEv, subsets, k5, shortName, peerPeMed, peerPeMin, peerPeMax, peerEvMed,
  MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, medTpFresh, nBuy, nHold, nSell, epsCagr, PEERS, tpAt, invPerShare, buyBelow, sellAbove, troughLine, epsBy, TRE0 } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value);
// PL Capital's method on our numbers: 35x core EPS (EBITDA less depreciation, after tax) + joint ventures at book + cash
const coreEps = sep(F.ebit) * (1 - AS.taxRate[1] / 100) / shares, cashPs = A.cash[b] / shares;
const plStyle = Math.round((35 * coreEps + invPerShare + cashPs) / 5) * 5;
const PL = ST.find(s => s.broker === 'PL Capital');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage, ${nSell} Sells and ${nHold} Hold; median target ₹${n0(medTp)}`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'How the targets have moved', head: ['Broker', 'Date', 'Rating', 'Target (₹)'], rows: D.street.history.map(r => r.map(rup)), source: rup(D.street.src) } },
    { exhibit: { type: 'table', title: 'Other counts of broker views', head: ['Source (date)', 'What it shows'], wide: [1], rows: D.street.aggregates.map(a => [`${a.source} (${sd(a.date)})`, rup(a.text)]), source: 'StockAnalysis (S&P Global poll); Trendlyne' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes, the auditor's report and company calls to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** We agree with the direction: the two brokers with a view from 2026 both say Sell. Our target is lower than either (₹${n0(medTpFresh)} is the average of the two; ₹${n0(medTp)} the median of all three, one of them ten months old). PL Capital pays 35x for the contracting business's earnings before other income and adds joint ventures and cash; on our numbers that method gives about ₹${n0(plStyle)}. The house rule pays ${peMult}x for all of the earnings, roughly what the other railway PSUs trade on today (${n1(peerPeMin)}-${n1(peerPeMax)}x trailing).` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 × five-year move of the railway PSUs**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Regime break: window from Jul-2023 (after the re-rating) × same-window sector move**', `${n1(OWNPOST.med)}x × ${kx(subsets.post)}`, ALT.post, altTp.post),
  row('**Regime break: window before Jul-2023 × five-year sector move**', `${n1(OWNPRE.med)}x × ${k5.toFixed(3)}`, ALT.pre, altTp.pre),
  row('Sampling: every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Sampling: the other four 5-week grids, lowest and highest', `${n1(Math.min(...GRIDS))}x and ${n1(Math.max(...GRIDS))}x × ${k5.toFixed(3)}`, `${ALT.gridLo}-${ALT.gridHi}`, altTp.gridLo).slice(0, 3).concat([`${n0(altTp.gridLo)}-${n0(altTp.gridHi)}`, `${up(altTp.gridLo)} to ${up(altTp.gridHi)}`, `${ratingAt(altTp.gridLo)} / ${ratingAt(altTp.gridHi)}`]),
  row('Peer set: construction contractors (the set in our NCC report)', `${n1(OWN.med)}x × ${kx(subsets.cons)}`, ALT.cons, altTp.cons),
  row('Peer set: railway PSUs plus IRCTC', `${n1(OWN.med)}x × ${kx(subsets.withIrctc)}`, ALT.withIrctc, altTp.withIrctc),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Last 12 months × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 × same-window sector move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Railway PSUs\' median trailing P/E today, on our Sep-28E EPS', RAIL.map(s => `${n1(P[s].pe)}x`).join(', '), ALT.peers, altTp.peers),
  ['PL Capital\'s method on our numbers', `35x core EPS of ₹${n1(coreEps)} + joint ventures ₹${n1(invPerShare)} + cash ₹${n1(cashPs)}`, '35x core', n0(plStyle), up(plStyle), ratingAt(plStyle)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('RVNL', {
      rating,
      streetIntro: `Only one broker discloses a method after the Q1FY27 results: PL Capital values RVNL on a **P/E** (35x FY28E earnings before other income) and adds the joint ventures and cash. IDBI Capital's and Antique's notes, as far as public reports show, also argue from P/E. We use P/E on Sep-28E earnings (half FY28E, half FY29E), applied to all of EPS, which already includes interest income and the joint ventures' profit.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)}${s.confirmed ? `; standing ${sd(s.confirmed)}` : ''})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A 4-5% margin contractor with a 9% return on equity, priced at twice what other railway PSUs trade on',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from RVNL's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). The trough rule is applied year by year: the forward years in the window are FY23 (EPS ₹${epsBy[2023].toFixed(2)}), FY24 (₹${epsBy[2024].toFixed(2)}), FY25 (₹${epsBy[2025].toFixed(2)}), FY26 (₹${epsBy[2026].toFixed(2)}) and our FY27-28E. None is a loss or below half the highest of the three years before it, though FY26 and FY27E pass narrowly (the line is ₹${troughLine(2026).toFixed(2)}, half of FY24's EPS), so no year is left out. EPS was never near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${n1(OWN.med)}x (${OWN.n} points). The series is two clusters: ${nLow} points below 15x (to early 2023) and ${nHigh} above 40x (from 2024); the median sits in the gap between ${n1(gapLo)}x and ${n1(gapHi)}x. By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Railway PSUs: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${RAIL.map(rr).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers, from a depressed base; FY29E EPS is still below FY23's`, 'Not a reason for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${RAIL.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; RVNL ${n1(P.RVNL.pe)}x`, `${peMult}x Sep-28E is ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: inside the peers' ${n1(peerPeMin)}-${n1(peerPeMax)}x range`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% discount rate; {{F.roe.2|pct}} in FY29E`, `${peMult}x earnings is about ${n1(V.tp / F.bvps[1])}x Mar-28E book, for returns below the cost of equity`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: 'One-year-forward P/E: about 5x to early 2023, 60-140x in 2024-25, about 40x today', yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury of about ₹${n0(F.treasury[1])} cr, which counts cash and the joint ventures at book) gives ₹${n0(mv('ev').value)}: ${evMult}x is RVNL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the railway PSUs' ${pc1(sectorEv)} move, and that history has the same two clusters as the P/E; the stock is at ${n1(evNow)}x FY28E and the peers at ${n1(peerEvMed)}x trailing. The DCF is ₹${n0(dcfV)}. It is low partly because our engine holds working capital at ${Math.round(F.owcPct)}% of revenue, FY26's peak level; with new revenue needing 15% our replica gives ₹${n0(DCFALT.d15)}, and at 9% (FY25's level) ₹${n0(DCFALT.d9)}. All of these are below the share price. We do not blend them into the target.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**A regime break: read the target with this in mind.** RVNL's forward P/E was about 5x until early 2023 and has been above 40x since early 2024; there are almost no observations in between. The median of such a series is not a level the stock has ever traded at for long, and it moves with the sampling: ${n1(OWN.med)}x on the house grid, ${n1(OWNW.med)}x on every weekly close, ${n1(Math.min(...GRIDS))}-${n1(Math.max(...GRIDS))}x on the other four grids. We publish on the rule as written (${peMult}x, {{dcf.tp|inr}}, ${rating}). Taking only the period since the re-rating gives ${ALT.post}x and ₹${n0(altTp.post)} (${ratingAt(altTp.post)}); taking only the period before it gives ${ALT.pre}x and ₹${n0(altTp.pre)}. **Which would we underwrite? The rule's answer, or close to it.** The post-2023 multiple was paid for a company earning 6% margins on nominated work with EPS rising to ₹7.44; that company now earns 4% on a mixed book and EPS of ₹${epsBy[2026].toFixed(2)}. The pre-2023 multiple of 5x belonged to an ignored small PSU and is as unlikely to return. ${peMult}x happens to be what RITES, Container Corporation, Ircon and RailTel trade on today (${n1(peerPeMed)}x median trailing), and Ircon, the nearest business, is at ${n1(P.IRCON.pe)}x. Every row that does not rely on RVNL's own 2024-25 multiples gives a value below the share price.` },
    { callout: `**RVNL is still at a premium to its own history; its peers are not.** RVNL's trailing P/E of ${n1(P.RVNL.pe)}x is ${pc1(dr5.RVNL)} against its own five-year median (${n1(med5.RVNL)}x), while the railway PSUs are ${pc1(sector5)} against theirs: the stock has fallen 68% from its peak, but earnings fell too, and the multiple has not come back to the group's. We apply no extra adjustment for that; the sector move is the only adjustment the rule allows.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the lowest trailing P/E among the railway PSUs today, Ircon's) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (cash, lien deposits and joint ventures at book; the IRFC loan is offset by receivables from the Ministry)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(dcfV)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹, rounded to the nearest 10): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Railway PSUs and construction contractors at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RVNL' ? '**RVNL**' : shortName(p.symbol), p.symbol === 'RVNL' ? '–' : RAIL.includes(p.symbol) ? 'Base (railway PSU)' : CONS.includes(p.symbol) ? 'Construction (sensitivity)' : 'Sensitivity', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. RVNL is not part of the sector move. IRCTC is left out of the base set as in our RailTel report (its P/E history is not usable before May-2024); IRFC is a lender valued on book` } },
  ],
};
module.exports = { street, valuation };
