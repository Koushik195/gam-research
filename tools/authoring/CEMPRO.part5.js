// CEMPRO report, part 5: street view and valuation (own forward P/E x construction-sector move, the since-control window as the
// flagged structural-break sensitivity, other windows and peer sets, EV/EBITDA and DCF cross-checks, peers).
const X = require('./CEMPRO.ctx');
const md = v => String(Math.round(v * 100) / 100); // median shown to two decimals (12.45x), so the arithmetic reads true
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, sd, ASOF_TXT, price, b, mcap, FM, half, OWN, OWNW, OWN22, OWN23, OWNSPA, OWNC, OWN12, OWN26, OWNPRE, byFY, fwdNow, sepNow, fwd27, trailPe, trailEps, trail5, trailC, P, dr5, med5, CONS, CG, sector5, sectorEv, subsets, k5, shortName, MULT, ALT, altTp, epsSep, eps12, tpAt, tpMgmtDebt, tpMgmtDebtC, EVS, EVC, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, epsCagr, PEERS, buyBelow, sellAbove, GD } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const dcfV = Math.round(mv('dcf').value / 10) * 10, fmMult = half(FM.median * k5), lo = Math.min(...Object.values(altTp)), hi = Math.max(...Object.values(altTp));
const ici = ST.find(s => s.latest), stale = ST.filter(s => s.stale);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker target we could date, ₹${n0(medTp)}, on about 25x FY28E earnings`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: `Summaries of the ICICI Securities view; CARE Ratings (3-Sep-2026); company calls to ${ASOF_TXT}; GAM Research` } },
    { callout: `**Where we differ from the street.** The method is the same: P/E on forward earnings. The difference is the multiple. The broker's 25x is close to what the market has paid in the last six months (median ${n1(OWN26.med)}x since April 2026). Our house rule starts from what the market has paid over five years (${md(OWN.med)}x) and marks it down for the sector (${pc1(sector5)}), which gives ${peMult}x. The broker also adds cash from a share sale that had not been priced at our date; we do not. With one dated target, "the street median" of ₹${n0(medTp)} is one opinion; a poll by S&P Global counted five analysts in August-September 2026, all positive, whose targets we could not read.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 × five-year move of the construction set**', `${md(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  { hl: true, cells: row('**Structural break: window from the change of control (Jun-2025) × the same peers\' move over that window. The value we would underwrite**', `${n1(OWNC.med)}x × ${kx(subsets.control)}`, ALT.control, altTp.control).map((c, i) => i ? `**${c}**` : c) },
  row('Since control, with Afcons added to the peer set', `${n1(OWNC.med)}x × ${kx(subsets.controlAfcons)}`, ALT.controlAfcons, altTp.controlAfcons),
  row('Since control, no sector move', `${n1(OWNC.med)}x`, ALT.controlNoMove, altTp.controlNoMove),
  row('Window from the share purchase agreement (Nov-2024) × same-window move', `${n1(OWNSPA.med)}x × ${kx(subsets.spa)}`, ALT.spa, altTp.spa),
  row('Last 12 months × same-window move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 × same-window move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row('Window from Apr-2022 (what the turnaround rule would give) × same-window move', `${n1(OWN22.med)}x × ${kx(subsets.w22)}`, ALT.w22, altTp.w22),
  row('Window from Apr-2023 × same-window move', `${n1(OWN23.med)}x × ${kx(subsets.w23)}`, ALT.w23, altTp.w23),
  row('Base, on every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Base, with the house function\'s median (the upper of the two middle points)', `${n1(FM.median)}x × ${k5.toFixed(3)}`, fmMult, tpAt(fmMult)),
  row('Peer set: capital-goods set used in our KEC and BHEL reports', `${md(OWN.med)}x × ${kx(subsets.cg)}`, ALT.cg, altTp.cg),
  row('Peer set: construction set without NCC', `${md(OWN.med)}x × ${kx(subsets.noNcc)}`, ALT.noNcc, altTp.noNcc),
  row('No sector move (own median only)', `${md(OWN.med)}x`, ALT.noMove, altTp.noMove),
  [`Trailing basis: own five-year median trailing P/E × sector move, on EPS for the 12 months to Sep-27E (₹${n1(eps12)})`, `${n1(trail5)}x × ${k5.toFixed(3)}`, `${ALT.trail}x`, n0(altTp.trail), up(altTp.trail), ratingAt(altTp.trail)],
  row('Street: 25x on our FY28E EPS (no cash added)', 'ICICI Securities', 25, Math.round(25 * F.eps[1] / 5) * 5),
  [`Base multiple, with debt rising as management expects (Sep-28E EPS lower)`, `${peMult}x`, `${peMult}x`, n0(tpMgmtDebt), up(tpMgmtDebt), ratingAt(tpMgmtDebt)],
  [`Since-control multiple, with debt rising as management expects`, `${ALT.control}x`, `${ALT.control}x`, n0(tpMgmtDebtC), up(tpMgmtDebtC), ratingAt(tpMgmtDebtC)],
];
const peerRow = p => { const s = p.symbol, me = s === 'CEMPRO'; return [me ? '**Cemindia Projects**' : shortName(s), me ? '–' : CONS.includes(s) ? (CG.includes(s) ? 'Base; capital goods' : 'Base') : CG.includes(s) ? 'Capital goods' : 'Same-window row only', n0(me ? X.M.meta.marketCap : p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[s] ? n1(med5[s]) : '–', dr5[s] == null ? '–' : pc1(dr5[s]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']; };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the since-control window gives ₹${n0(altTp.control)}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('CEMPRO', {
      rating,
      streetIntro: `The one broker whose target stood on ${ASOF_TXT} values Cemindia on **P/E**: about 25x FY28E profit, plus cash from the planned share sale. We know that build only from summaries of a later note that kept the target unchanged; we could not read the August 2026 note. We use the same method, on Sep-28E earnings (half FY28E, half FY29E), without the share sale. The "At our EPS" column applies the broker's multiple to our EPS for its year. The two 2024 notes predate the change of owner and are shown for the record only.`,
      street: [[`${ici.broker} (Aug-26, initiation)`, ici.rating, ici.tp, 'P/E', ici.multiple, 'FY28E', rup(ici.thesis)], ...stale.map(s => [`${s.broker} (${sd(s.date)}; stale)`, s.rating, s.tp, 'n.d.', '–', '–', rup(s.thesis)])],
      ourThesis: 'A better business under the new owner, at a price above every multiple the stock has earned over a full window',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from the stock's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). **EPS by year:** FY20 ₹${A.eps[0].toFixed(2)}, FY21 ₹${A.eps[1].toFixed(2)}, FY22 ₹${A.eps[2].toFixed(2)}, FY23 ₹${A.eps[3].toFixed(2)}, FY24 ₹${A.eps[4].toFixed(2)}, FY25 ₹${A.eps[5].toFixed(2)}, FY26 ₹${A.eps[6].toFixed(2)}. **Turnaround rule: not applied.** That rule is for a company coming out of losses or near-zero earnings and starts the window on 1 April after the first full recovery year. FY21 was a pandemic dip from a low but positive level, not a loss, and FY22 was already above FY20. More to the point, the forward years inside the April 2021 window begin with FY23 (₹${A.eps[3].toFixed(2)}), so no price in the window is divided by FY21's or FY22's EPS. If we did apply it, with FY22 as the recovery year, the window would start in April 2022 and give ${ALT.w22}x and ₹${n0(altTp.w22)}: the same rating. **Trough rule:** no forward year in the window is a loss or below half the highest of the three years before it, so none is left out.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${md(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} points). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x (the last two on our estimates)`, `Starting point: ${md(OWN.med)}x`],
        ['2. Sector move', `Construction set: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${CONS.map(rr).join(', ')}; median ${pc1(sector5)}`, `${md(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Structural break (flagged)', `Before the deal (to 25-Oct-2024) the median was ${n1(OWNPRE.med)}x; since control passed (Jun-2025) it is ${n1(OWNC.med)}x. The same five peers moved ${pc1(subsets.control)} against their own medians over that shorter window`, `${n1(OWNC.med)}x × ${kx(subsets.control)} = ${n1(OWNC.med * (1 + subsets.control / 100))}x → **${ALT.control}x**: our bull multiple and the sensitivity we would underwrite`],
        ['4. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers, from a base that included about ₹200 cr of one-off gains`, 'Supports a multiple above the five-year median; the since-control window already carries it'],
        ['5. Peers (check)', `Trailing P/E: ${CONS.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Afcons ${n1(P.AFCONS.pe)}x; Cemindia ${n1(P.CEMPRO.pe)}x`, `${peMult}x Sep-28E is ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E; ${ALT.control}x is ${n1(ALT.control * epsSep.base / F.eps[1])}x. The price is ${n1(fwdNow)}x`],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.2|pct}} in FY29E, against our ${n1(V.ke)}% discount rate`, `Returns this far above the cost of equity argue against ${peMult}x if they last; they have been above 20% for three years`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${md(OWN.med)}x`, title: `One-year-forward P/E: 4-17x before the deal, 11-33x since; ${n1(fwdNow)}x today`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the construction set's ${pc1(sectorEv)} move; since the change of control the median is ${n1(EVC.med)}x and the stock is at ${n1(evNow)}x FY28E. It agrees with the P/E on both windows. The DCF is higher, ₹${n0(dcfV)}, and it rests on working capital. The engine holds working capital at ${Math.round(F.owcPct)}% of revenue; with new revenue needing 20% our replica gives ₹${n0(DCFALT.d20)}, and at 30% (close to the company's own measure of 110-120 days) ₹${n0(DCFALT.d30)}. The DCF assumes ten years of growth fading from ${Math.round(F.salesGrowth[2])}% to ${AS.dcf.fadeGrowthTo}% and a ${AS.dcf.fadeMarginTo}% margin, discounted at ${n1(V.ke)}%. Even so it is below the price. We do not blend it into the target.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. Rows are on our Sep-28E EPS of ₹' + n1(epsSep.base) + ' unless the row says otherwise' } },
    { callout: `**The window decides the target; it does not decide the rating.** The rule as written looks back to April 2021. ${OWNPRE.n} of its ${OWN.n} points are from before the deal was announced, when Cemindia was a mid-sized contractor with a foreign parent, an 8-10% margin and a 4-17x forward P/E. Since control passed the market has paid ${n1(OWNC.p25)}-${n1(OWNC.p75)}x (middle half of the range). We think the later window describes the company that exists now: the owner, the order flow, the margin and the credit rating have all changed, and those changes are unlikely to reverse. So we publish the rule's ₹${n0(V.tp)} as the target, as the house method requires, and say plainly that **₹${n0(altTp.control)} is the value we would underwrite**. The table's targets run from ₹${n0(lo)} to ₹${n0(hi)}. Only three rows reach the price: the since-control median with no allowance for the sector's de-rating, a window of the last six months, and the broker's 25x. Every other row is a SELL at ₹${n0(price)}. On the rule the rating would be BUY below ₹${n0(buyBelow)} and SELL above ₹${n0(sellAbove)}; on the since-control value, HOLD between about ₹${n0(altTp.control / 1.15)} and ₹${n0(altTp.control / 0.95)}.` },
    { callout: `**A stock-specific re-rating, against a sector de-rating.** Cemindia's trailing P/E is ${pc1(dr5.CEMPRO)} against its own five-year median (${n1(med5.CEMPRO)}x) while the construction set's is ${pc1(sector5)}. Afcons, the closest business peer, is ${pc1(dr5.AFCONS)} on a history that starts only in November 2024. **Two trailing P/Es appear in this report.** Screener shows ${n1(P.CEMPRO.pe)}x at the ${ASOF_TXT} close; the last four quarters' EPS sum to ₹${trailEps.toFixed(2)}, which gives ${n1(trailPe)}x. They agree to the first decimal here. **And three forward P/Es:** ${n1(fwd27)}x our FY27E, ${n1(fwdNow)}x FY28E and ${n1(sepNow)}x Sep-28E; our multiples are applied to Sep-28E.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (the since-control window) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the 25th percentile of the stock's own forward P/E since 2021) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research. The bull case pairs the since-control multiple with higher earnings' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      [`Add: net cash at Mar-27E (cash and bank balances of ₹${n0(X.CASH)} cr less gross debt of ₹${n0(GD[1])} cr)`, '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Construction and capital-goods peers at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(peerRow), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; consolidated. Cemindia is not part of the sector move; its market value is the close times 17.18 cr shares. Afcons listed in November 2024, so its "five-year" median covers under two years. Left out of the base set: ${Object.entries(D.peers.excluded).filter(([k]) => k !== 'AFCONS').map(([k, v]) => `${k} (${String(v).replace(/ \([A-Z]+\.ctx\.js\)/, '')})`).join('; ')}` } },
  ],
};
module.exports = { street, valuation };
