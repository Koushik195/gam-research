// Cummins India report, part 5: street view and valuation (derivation, regime-break flag, sensitivities, DCF, peers).
const X = require('./CUMMINSIND.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNP, OWN12, byFY, fwdNow, fwd27, P, dr5, drP, med5, medP, SET, sector5, sectorP, sector12, sectorEv, elec5, cap5, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, medTpPost, nBuy, nHold, nSell, epsCagr, PEERS, EE_EXCLUDED } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; P/E of 45-55x on FY28E`,
  blocks: [
    { p: `Of the ${latest.length} brokers whose latest view before 30-Sep-2026 we could date, ${nBuy} are positive, ${nHold} neutral and ${nSell} negative (IDBI Capital, ₹5,046). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median is ₹${n0(medTp)} (₹${n0(medTpPost)} for the notes after the Q1 results). The three notes that disclose a method all use P/E: Citi 55x Mar-28E, PL 45x Mar-28E, MOSL 45x two-year-forward EPS averaged with a DCF. After Q1 the brokers cut FY27 EPS by 0-4% and argued the margin miss was temporary (price increases, distribution mix). ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (house rule) × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Post-re-rating window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Last 12 months: own median since 1-Oct-2025 × same-window peer move', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.last12}x`, n0(altTp.last12), up(altTp.last12)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Electrical-only sub-set (CG Power, Thermax: ${pc1(elec5)})`, `${n1(OWN.med)}x × ${(1 + elec5 / 100).toFixed(3)}`, `${ALT.electricalOnly}x`, n0(altTp.electricalOnly), up(altTp.electricalOnly)],
  [`Capital-goods-only sub-set (L&T, Kalpataru, Triveni: ${pc1(cap5)})`, `${n1(OWN.med)}x × ${(1 + cap5 / 100).toFixed(3)}`, `${ALT.capGoodsOnly}x`, n0(altTp.capGoodsOnly), up(altTp.capGoodsOnly)],
  ['Street multiple on our EPS: 45x Sep-28E (MOSL / PL)', '', '45x', n0(altTp.street45), up(altTp.street45)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the FY24 re-rating decides the answer`,
  blocks: [
    ...streetBlocks('CUMMINSIND', {
      rating,
      streetIntro: 'Brokers value Cummins India on **P/E**, on FY28E / Mar-28E or two-year-forward earnings (MOSL averages its P/E value with a DCF). We use P/E on Sep-28E earnings (half FY28E, half FY29E).',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', (s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'A better business than before FY24, priced as if the post-FY24 multiple is permanent',
      streetSource: 'Broker PDFs (Citi, MOSL, PL), Trendlyne listing (IDBI Capital, Geojit) and a Zee Business report (HSBC, Nomura, JPMorgan), all dated on or before 30-Sep-2026; n.d. = method not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021 (house rule), adjust it by how far the capital-goods peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E. Trough years: none (FY21 EPS ₹22.9 vs ₹26.8 three-year high)`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Regime break (flag)', `Forward P/E ~20x in FY22-23, re-rated through FY24 as CPCB IV+ lifted margins; 41-49x since. Post-Apr-2024 median ${n1(OWNP.med)}x; last 12 months ${n1(OWN12.med)}x. One-offs: only FY26 (−₹82 cr, ~3% of profit), immaterial`, 'Rule as written (1-Dec decision); post-break = sensitivity'],
        ['3. Sector move (five-year)', `Peers (BHEL.ctx.js set, Cummins India excluded) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}. Cummins India itself ${pc1(dr5.CUMMINSIND)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS grew ~30% a year FY21-26 (₹22.9 to ₹${n1(A.eps[b])}); we forecast ~${Math.round(epsCagr)}% for FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Cummins India ${n1(P.CUMMINSIND.pe)}x`, 'Above every peer except CG Power and Thermax'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E against an ${n1(V.ke)}% cost of equity`, 'Excellent returns: supports a premium, not a specific number'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Cummins India's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}). The DCF (₹${n0(dcfR)}) is lower still: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin fading to 19%, the cash flows support under half of today's price. Like most Indian capital-goods stocks after 2023, Cummins India's price rests on the multiple the market is willing to pay for growth, not on cash flows we can see.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Regime-break flag.** The base follows the house rule (since-Apr-2021 window), which mixes two regimes: ~20x forward earnings before the FY24 re-rating and 40-50x after it. On the post-Apr-2024 window alone the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}, a HOLD); on the last 12 months ₹${n0(altTp.last12)}. Under GAM Research's house rule on regime breaks we publish on the rule and flag the difference: if you believe the post-FY24 business deserves its post-FY24 multiple, the stock is roughly fairly priced, not a SELL. The street (median ₹${n0(medTp)}) takes that view and also has higher EPS.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash and investments at Mar-27 (incl. JV/associate at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'Median P/E since Apr-24', 'vs since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CUMMINSIND' ? '**Cummins India**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), medP[p.symbol] ? n1(medP[p.symbol]) : '–', drP[p.symbol] == null ? '–' : pc1(drP[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; set per BHEL.ctx.js. Excluded from the electrical list: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
