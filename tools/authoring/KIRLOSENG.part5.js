// Kirloskar Oil Engines report, part 5: street view and valuation (SOTP, standalone multiple derivation, regime-break flag,
// sensitivities, DCF, peers).
const X = require('./KIRLOSENG.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, shares, b, FM, OWN, OWNP, byFY, fwdNow, fwd27, P, dr5, drP, med5, SET, sector5, sectorP, sectorEv, exCum, k, kEv, shortName,
  EPS, MULT, KFD, ARKA, SOTP, ALT, altTp, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, epsCagr, PEERS, EE_EXCLUDED } = X;
const B = SOTP.base, up = t => pc((t / price - 1) * 100), evMult = evMULT.base;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; a sum of the parts with the core at ~35x`,
  blocks: [
    { p: `Of the ${latest.length} brokers whose latest view before 30-Sep-2026 we could date, ${nBuy} rate KOEL Buy and ${nHold} Hold (IDBI Capital, ₹1,645, from May, before the HyperNext order). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)}. The notes we could read value KOEL as a sum of the parts: Motilal Oswal puts the core (standalone) business on 35x two-year-forward EPS (it raised the multiple from 33x in June after the HyperNext order, ₹${n0(2654)} a share), KFD on 12x P/E (₹68) and Arka on 1.3x book (₹100); IDBI Capital also uses an SOTP. The bull case rests on capacity, data centres and margin expansion: Motilal Oswal's EPS rises from ₹41 (FY27E) to ₹82 (FY29E). ${D.street.excluded[0]}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const sensRows = [
  [`**Base: standalone ${MULT.base}x (own median since 1-Apr-2021 × five-year peer move) + KFD ${KFD.pe.base}x + Arka ${ARKA.pb.base}x book**`, `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${MULT.base}x`, n0(V.tp), up(V.tp)],
  ['Post-re-rating window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Peer set excluding Cummins India (the closest peer, ${pc1(dr5.CUMMINSIND)}): ${pc1(exCum)}`, `${n1(OWN.med)}x × ${(1 + exCum / 100).toFixed(3)}`, `${ALT.exCummins}x`, n0(altTp.exCummins), up(altTp.exCummins)],
  ['Street core multiple on our EPS: 35x (Motilal Oswal), our KFD and Arka', '', '35x', n0(altTp.street35), up(altTp.street35)],
  [`Street values for the parts: our standalone, KFD at 12x, Arka at 1.3x book`, '', `${MULT.base}x`, n0(altTp.streetParts), up(altTp.streetParts)],
];

const sotpTable = { exhibit: { type: 'table', title: 'Sum of the parts (₹; Sep-28E basis, 12-month target)', head: ['Part', 'Method', 'Metric', 'Multiple', 'Value (₹ cr)', '₹ / share', 'Bull (₹/sh)', 'Bear (₹/sh)'], rows: [
  ['Standalone KOEL (B2B engines and gensets)', 'P/E', `Sep-28E EPS ₹${n2(EPS.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, n0(B.standalone * shares), n0(B.standalone), n0(SOTP.bull.standalone), n0(SOTP.bear.standalone)],
  ['KOEL Fluid Dynamics (pumps, 100%)', 'P/E', `Sep-27E PAT ₹${n0(KFD.earn)} cr`, `${KFD.pe.base}x (bull ${KFD.pe.bull}x, bear ${KFD.pe.bear}x)`, n0(KFD.value.base), n0(B.kfd), n0(SOTP.bull.kfd), n0(SOTP.bear.kfd)],
  ['Arka (NBFC, 100%)', 'P/B', `Sep-28E book ₹${n0(ARKA.book)} cr`, `${ARKA.pb.base}x (bull ${ARKA.pb.bull}x, bear ${ARKA.pb.bear}x)`, n0(ARKA.value.base), n0(B.arka), n0(SOTP.bull.arka), n0(SOTP.bear.arka)],
  { hl: true, cells: ['**Sum of the parts**', '', '', `**= ${n2(B.implied)}x standalone EPS**`, `**${n0(B.perShare * shares)}**`, `**${n0(B.perShare)}**`, `**${n0(SOTP.bull.perShare)}**`, `**${n0(SOTP.bear.perShare)}**`] },
  { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**', '**{{scen.bear.tp|inr}}**'] },
], source: 'GAM Research. Net cash is not added: the standalone P/E already earns treasury income, and the subsidiaries are valued directly (not at cost). No listed stakes, so the market-less-20% rule does not apply.' } };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: a sum of the parts of {{dcf.tp|inr}}; the standalone multiple (${MULT.base}x) decides the answer`,
  blocks: [
    ...streetBlocks('KIRLOSENG', {
      rating, noOurEps: true,
      streetIntro: 'Brokers value KOEL as a sum of the parts: the core (standalone engines) business on P/E of two-year-forward EPS, KOEL Fluid Dynamics on P/E and Arka on P/B. We do the same, applied to the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Because the engine cannot add parts to a P/E, the "multiple" in our row is the sum of the parts divided by standalone Sep-28E EPS.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', (s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'A better genset franchise, but the price needs both the street\'s EPS and a post-FY24 multiple',
      streetSource: 'Motilal Oswal PDFs; Trendlyne listing (ICICI Direct, IDBI Capital); Business Today (JM Financial); all dated on or before 30-Sep-2026; n.d. = method not disclosed',
      derivationTitle: `The standalone multiple: ${MULT.base}x, and why`,
      derivationIntro: 'We start from KOEL\'s own one-year-forward P/E median since Apr-2021 (house rule), adjust it by how far the capital-goods peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E on standalone EPS since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E. Trough years: none (FY21 EPS ₹11.7 vs ₹15.6 three-year high). The price includes KFD and Arka, so these multiples slightly overstate what the market paid for the engine business alone`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Regime break (flag)', `Forward P/E ~10-18x in FY22-24, re-rated to 25-46x from FY25 as margins rose and the data-centre story arrived. Post-Apr-2024 median ${n1(OWNP.med)}x. One-offs: FY25 +₹21 cr, FY26 −₹30 cr (4-6% of PBT), immaterial`, 'Rule as written (1-Dec decision); post-break = sensitivity'],
        ['3. Sector move (five-year)', `Capital-goods set (BHEL.ctx.js; KOEL is not in it, so all six count) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector5)}. KOEL itself ${pc1(dr5.KIRLOSENG)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${MULT.base}x**`],
        ['4. Growth (check)', `Standalone EPS grew ~22% a year FY21-26 (₹11.7 to ₹${n1(A.eps[b])}); we forecast ~${Math.round(epsCagr)}% for FY26-29E`, `${MULT.base}x is ~${n1(MULT.base / epsCagr)}x growth`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; KOEL ${n1(P.KIRLOSENG.pe)}x (standalone EPS, subsidiaries in the price)`, `KOEL trades above Cummins India and most of the set; only CG Power (${n1(P.CGPOWER.pe)}x) is higher`],
        ['6. Returns (check)', `Standalone ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E (equity includes ₹1,538 cr of subsidiaries) against a ${n1(V.ke)}% cost of equity`, 'Returns a little above the cost of equity: no case for a premium multiple'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is KOEL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}); it is low because KOEL's EV in 2021-23 was small after netting ₹1,500 cr+ of cash and subsidiary investments. The DCF (₹${n0(dcfR)}, standalone cash flows plus net treasury including the subsidiaries at cost) is a little above the target but far below the price: at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a 13.5% long-run margin, the engine business does not support ₹${n0(price)}. Every method we run, including the street's own 35x core multiple on our EPS (₹${n0(altTp.street35)}), lands below the price; only the street's EPS and multiple together reach it.`,
    }),
    sotpTable,
    { exhibit: { type: 'table', title: 'What else the standalone multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Standalone multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Regime-break flag.** The base follows the house rule (since-Apr-2021 window), which mixes two regimes: ~10-18x forward earnings before the FY25 re-rating and 25-46x after it. On the post-Apr-2024 window alone the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}): still a SELL on the rule's thresholds. Under GAM Research's house rule on regime breaks we publish on the rule and flag the difference. The call does not hinge on the window: KOEL is expensive on any multiple we can derive, because our EPS is well below the street's.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Standalone ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(EPS.bull)}; KFD ${KFD.pe.bull}x; Arka ${ARKA.pb.bull}x book.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; standalone ${MULT.base}x Sep-28E EPS of ₹${n1(EPS.base)} + KFD + Arka.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Standalone ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(EPS.bear)}; KFD ${KFD.pe.bear}x; Arka ${ARKA.pb.bear}x book.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary (standalone)', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27 (incl. subsidiaries at cost)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods peers and pump makers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'vs since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'KIRLOSENG' ? '**Kirloskar Oil Engines (standalone)**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), drP[p.symbol] == null ? '–' : pc1(drP[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; capital-goods set per BHEL.ctx.js (all six count for KOEL); Kirloskar Brothers and Shakti Pumps value KFD only. Excluded from the wider list: ${Object.entries(EE_EXCLUDED).filter(([s]) => s !== 'KIRLOSENG').map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
