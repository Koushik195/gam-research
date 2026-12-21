// NCC report, part 5: street view and valuation (own forward P/E x construction-sector move, peer-set flag, sensitivities, DCF, peers).
const X = require('./NCC.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, byFY, fwdNow, sepNow, trailPe, trailEps, P, dr5, med5, CONS, CG, EXCL, sector5, sectorEv, subsets, k5, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, evNow, DCFALT, mv, rating, ratingAt, ST, medTp, medTpQ1, nBuy, nHold, nSell, sd, epsCagr, PEERS, stMults, stMult, stEps28, tpAt, tpWithSubs, invPerShare, buyBelow, sellAbove, GD } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100), kx = v => (1 + v / 100).toFixed(3);
const row = (label, der, m, t) => [label, der, `${m}x`, n0(t), up(t), ratingAt(t)];
const rr = s => `${shortName(s)} ${pc1(dr5[s])}`;
const lo = Math.min(...stMults), hi = Math.max(...stMults);
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} neutral of the four we could read; median target ₹${n1(medTp)}, on ${lo}-${hi}x FY28E earnings`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Other counts of broker views', head: ['Source (date)', 'What it shows'], wide: [1], rows: D.street.aggregates.map(a => [`${a.source} (${sd(a.date)})`, rup(a.text)]), source: 'Informist; Trendlyne. We could not read the individual notes behind these counts (see data gaps)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: `Broker notes, CARE Ratings and company calls to ${ASOF_TXT}` } },
    { callout: `**Where we differ from the street.** Our method is the same: P/E on forward standalone earnings. Our EPS is lower (FY28E ₹${n1(F.eps[1])} against a median ₹${n1(stEps28)}) because we let debt and finance costs rise with revenue and assume less other income. Our multiple (${peMult}x) is below the street's ${lo}-${hi}x because the house rule marks NCC's own five-year median down by what construction peers have lost against theirs. The median of the two targets set after the Q1FY27 results is ₹${n0(medTpQ1)}; the two earlier ones were set when the stock was at ₹150-160.` },
  ],
};

const sensRows = [
  { hl: true, cells: row('**Base: own forward P/E median since Apr-2021 × five-year move of the construction set**', `${n1(OWN.med)}x × ${k5.toFixed(3)}`, peMult, V.tp).map((c, i) => i ? `**${c}**` : c) },
  row('**Peer set: capital-goods set used in our KEC and BHEL reports**', `${n1(OWN.med)}x × ${kx(subsets.cg)}`, ALT.cg, altTp.cg),
  row('Peer set: construction set plus PNC Infratech', `${n1(OWN.med)}x × ${kx(subsets.withPnc)}`, ALT.withPnc, altTp.withPnc),
  row('Peer set: construction set plus all three excluded names', `${n1(OWN.med)}x × ${kx(subsets.withExcl)}`, ALT.withExcl, altTp.withExcl),
  row('No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row('Base, on every weekly close', `${n1(OWNW.med)}x × ${k5.toFixed(3)}`, ALT.weekly, altTp.weekly),
  row('Base, EPS before exceptional items', `${n1(OWNX.med)}x × ${k5.toFixed(3)}`, ALT.exExc, altTp.exExc),
  row('Window from Apr-2023 × same-window sector move', `${n1(OWN23.med)}x × ${kx(subsets.w23)}`, ALT.w23, altTp.w23),
  row('Window from Apr-2024 × same-window sector move', `${n1(OWN24.med)}x × ${kx(subsets.w24)}`, ALT.w24, altTp.w24),
  row('Last 12 months × same-window sector move', `${n1(OWN12.med)}x × ${kx(subsets.r12)}`, ALT.r12, altTp.r12),
  row('Since 1-Apr-2026 × same-window sector move', `${n1(OWN26.med)}x × ${kx(subsets.w26)}`, ALT.w26, altTp.w26),
  row(`Street: median disclosed P/E (${lo}-${hi}x) on our Sep-28E EPS`, 'Three brokers', stMult, tpAt(stMult)),
  row('Street low: ICICI Direct\'s multiple on our Sep-28E EPS', 'ICICI Direct (10-Aug-2026)', lo, tpAt(lo)),
  [`Base plus investments in subsidiaries at book (₹${n1(invPerShare)} a share)`, `${peMult}x × ₹${n1(epsSep.base)} + ₹${n1(invPerShare)}`, '–', n0(tpWithSubs), up(tpWithSubs), ratingAt(tpWithSubs)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the rule gives ${peMult}x Sep-28E earnings and {{dcf.tp|inr}}; the market pays ${n1(sepNow)}x`,
  blocks: [
    ...streetBlocks('NCC', {
      rating,
      streetIntro: `The three brokers that disclose a method value NCC on **P/E**, on FY28E standalone earnings, at ${lo}-${hi}x. We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker's multiple to our EPS for its year.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A fair price for a contractor that earns 8-9% on equity; the stock moves from here on collections and debt, which we cannot yet call',
      streetSource: rup(D.street.src),
      derivationIntro: `We derive the multiple from NCC's own history and adjust it for how the sector's valuation stands against its own history today (house rule; growth, peers and returns are checks). The trough rule is applied year by year: the forward years in the window are FY23 (EPS ₹9.07), FY24 (₹10.06), FY25 (₹12.10), FY26 (₹9.19) and our FY27-28E; none is a loss or below half the highest of the three years before it (FY26 is 76% of FY25), so no year is left out. EPS was never near zero, so the turnaround rule does not apply.`,
      derivation: [
        ['1. Its own history', `One-year-forward P/E since Apr-2021 on the EPS actually reported: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${OWN.n} points). By forward year: FY23 ${n1(byFY(2023).med)}x, FY24 ${n1(byFY(2024).med)}x, FY25 ${n1(byFY(2025).med)}x, FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x (on our estimates)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Construction set: trailing P/E on ${ASOF_TXT} vs each name's five-year median: ${CONS.map(rr).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k5.toFixed(3)} = ${n1(OWN.med * k5)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers, from a low base; FY29E EPS only just passes FY25's ₹12.10`, 'Not a reason for a premium'],
        ['4. Peers (check)', `Trailing P/E: ${CONS.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; NCC ${n1(P.NCC.pe)}x`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: below every peer but H.G. Infra, as NCC's lower returns warrant`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs our ${n1(V.ke)}% discount rate; {{F.roe.2|pct}} in FY29E`, `${peMult}x earnings is about ${n1(V.tp / F.bvps[1])}x Mar-28E book: reasonable for returns below the cost of equity`],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: 6-10x in FY22-23, above 20x in FY25-26, about 12x since mid-2026`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA less net debt) gives ₹${n0(mv('ev').value)}: ${evMult}x is NCC's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the construction set's ${pc1(sectorEv)} move; the stock is at ${n1(evNow)}x FY28E. It agrees with the P/E. The DCF is higher, ₹${n0(dcfV)}, and it depends almost wholly on working capital. The engine holds working capital at ${Math.round(F.owcPct)}% of revenue; with new revenue needing 27% (the company's June 2026 measure) our replica gives ₹${n0(DCFALT.d27)}, and at 20% ₹${n0(DCFALT.d20)}. The DCF counts ₹867 cr of investments in subsidiaries at book and discounts at ${n1(V.ke)}%. It tells us the shares are not expensive if NCC is paid on time for a decade; the last two years are the evidence against assuming that. We do not blend it into the target.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; rating shown for each row)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP', 'Rating'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series. All rows on our Sep-28E EPS of ₹' + n1(epsSep.base) } },
    { callout: `**The peer set decides the rating: read the target with this in mind.** We compare NCC with listed construction contractors that have a clean five-year P/E history: ${CONS.map(shortName).join(', ')}. Their median move against their own history is ${pc1(sector5)}, which gives ${peMult}x and HOLD. Our KEC and BHEL reports used a wider capital-goods set (${CG.map(shortName).join(', ')}), whose median move is only ${pc1(subsets.cg)}; on that set NCC's multiple is ${ALT.cg}x, the target ₹${n0(altTp.cg)} and the rating ${ratingAt(altTp.cg)}. KEC had only two usable contractor peers and so had to widen; NCC has four, and equipment makers such as Cummins and CG Power are not what NCC is, so we keep the construction set. In the other direction, adding the names we left out for distorted earnings (${EXCL.map(shortName).join(', ')}) gives ${ALT.withExcl}x, ₹${n0(altTp.withExcl)} and ${ratingAt(altTp.withExcl)}. The table's targets run from ₹${n0(Math.min(...Object.values(altTp)))} to ₹${n0(Math.max(...Object.values(altTp)))}. The rating is HOLD because the rule's base lands within 15% of the price; it would be BUY below ₹${n0(buyBelow)} and SELL above ₹${n0(sellAbove)}.` },
    { callout: `**No stock-specific de-rating.** NCC's trailing P/E is ${pc1(dr5.NCC)} against its own five-year median (${n1(med5.NCC)}x) and the construction set's is ${pc1(sector5)}: the stock has fallen with its sector, no more. **Two trailing P/Es appear in this report.** Screener shows ${n1(P.NCC.pe)}x at the ${ASOF_TXT} close, on profit before exceptional items; the last four quarters' reported EPS sum to ₹${trailEps.toFixed(2)}, which gives ${n1(trailPe)}x. We use Screener's figure when comparing NCC with peers and with its own median (same basis for all), and ${n1(trailPe)}x elsewhere.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (the 25th percentile of NCC's own forward P/E, what the market paid in FY22-23) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      [`Less: net debt at Mar-27 (gross debt ₹${n0(GD[1])} cr less cash, margin deposits and investments in subsidiaries; shown as negative net cash)`, '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate ${n1(V.ke)}%, terminal growth ${AS.dcf.terminalGrowth}%, long-run EBITDA margin ${AS.dcf.fadeMarginTo}%` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Construction and capital-goods peers at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median', 'vs that median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'NCC' ? '**NCC (standalone)**' : shortName(p.symbol), p.symbol === 'NCC' ? '–' : CONS.includes(p.symbol) ? (CG.includes(p.symbol) ? 'Base; capital goods' : 'Base') : CG.includes(p.symbol) ? 'Capital goods' : 'Excluded', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; peers consolidated. Excluded: ${EXCL.map(s => `${shortName(s)} (${rup(D.peers.excluded[s]).replace(" (BHEL.ctx.js)", "")})`).join('; ')}. NCC is not part of the sector move.` } },
  ],
};
module.exports = { street, valuation };
