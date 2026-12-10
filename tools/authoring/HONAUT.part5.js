// Honeywell Automation India report, part 5: street view and valuation (derivation, de-rating flag, sensitivities, DCF, peers).
const X = require('./HONAUT.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNP, OWN12, byFY, fwd27, P, dr5, drP, med5, medP, SET, MNC, MNC_EXCLUDED, sector5, sectorP, sector12, sectorEv, elec5, mnc5, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, PEERS, EE_EXCLUDED } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin and split; ${nBuy} Buy, ${nHold} Hold, median target ₹${n0(medTp)}, P/E on FY28E`,
  blocks: [
    { p: `Only ${latest.length} brokers had a standing, dated view on 30-Sep-2026, both issued after the Q4FY26 results: ${nBuy} positive, ${nHold} neutral, ${nSell} negative. JM Financial upgraded to Buy with ₹44,000 on 21-May-2026, arguing that margins had "turned the corner" now that large provisions for loss-making orders were no longer needed, with the stock at 34x FY28E, the lowest among automation peers. Antique kept Hold with ₹34,369 (45x FY28E), expecting 13% revenue and earnings growth a year to FY28 and only a modest margin recovery. Both use P/E; their FY28E EPS (implied) differ by about a third. We found no note after the Q1FY27 results (29-Jul-2026). ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021 (house rule) × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Post-Apr-2024 window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Last 12 months: own median since 1-Oct-2025 × same-window peer move', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.last12}x`, n0(altTp.last12), up(altTp.last12)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`MNC sub-set (${MNC.map(shortName).join(', ')}: ${pc1(mnc5)})`, `${n1(OWN.med)}x × ${(1 + mnc5 / 100).toFixed(3)}`, `${ALT.mncOnly}x`, n0(altTp.mncOnly), up(altTp.mncOnly)],
  [`Electrical-only sub-set (CG Power, Thermax: ${pc1(elec5)})`, `${n1(OWN.med)}x × ${(1 + elec5 / 100).toFixed(3)}`, `${ALT.electricalOnly}x`, n0(altTp.electricalOnly), up(altTp.electricalOnly)],
  ['Street multiples on our EPS: 50x (JM, Nov-2025) and 45x (Antique) Sep-28E', '', '50x / 45x', `${n0(altTp.street50)} / ${n0(altTp.street45)}`, `${up(altTp.street50)} / ${up(altTp.street45)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the de-rating decides how much of that you believe`,
  blocks: [
    ...streetBlocks('HONAUT', {
      rating,
      streetIntro: 'Brokers value HAIL on **P/E** on FY28E (Antique 45x; JM 50x one-year-forward in Nov-2025). We use P/E on Sep-28E earnings (half FY28E, half FY29E). HAIL\'s net cash (₹3,806 cr, ~13% of market value) earns deposit interest that is already in EPS, so we do not add it separately.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', (s.thesis || '') + (s.caveat ? ` [${s.caveat}]` : '')]),
      ourThesis: 'A good franchise in a margin trough, priced near the bottom of its five-year multiple range',
      streetSource: 'Trade Brains (21-May-2026) for JM Financial; Univest blog for Antique (Q4FY26 coverage); n.d. = not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021 (house rule), adjust it by how far the capital-goods peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows and sub-sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (house grid): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year of the date ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwd27)}x on ${ASOF_TXT} on our FY27E. Trough years: none (lowest, FY22 EPS ₹384, is 69% of the ₹556 three-year high). One-offs: FY26 labour-code charge ₹12.3 cr (~2%), immaterial`, `Starting point: ${n1(OWN.med)}x`],
        ['2. De-rating (flag)', `Forward P/E fell from ~85x (FY22) to ~45x as EPS stagnated; post-Apr-2024 median ${n1(OWNP.med)}x, last 12 months ${n1(OWN12.med)}x. HAIL\'s trailing P/E is ${pc1(dr5.HONAUT)} against its five-year median, against ${pc1(sector5)} for the peers`, 'Rule as written (1-Dec decision); shorter windows = sensitivities'],
        ['3. Sector move (five-year)', `Capital-goods peers (BHEL.ctx.js set; HAIL not in it) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS grew ~1% a year FY20-26; we forecast ~${Math.round(epsCagr)}% a year FY26-29E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: rich unless the recovery holds`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; HAIL ${n1(P.HONAUT.pe)}x`, 'Mid-pack today; the base multiple would put it near the top'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E (diluted by cash) against an ${n1(V.ke)}% cost of equity`, 'Barely above cost of equity on book; does not support a premium on its own'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is HAIL's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), so it repeats the P/E answer. The DCF (₹${n0(dcfR)}) is far lower: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin fading to 15%, the cash flows support about 60% of today's price. Like the rest of Indian capital goods, HAIL's value rests on the multiple the market pays, and its own history says the market used to pay far more than it does now.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**De-rating flag.** The base follows the house rule (since-Apr-2021 window), which includes FY22-23 when the market paid 70-90x forward earnings for HAIL. The stock has de-rated almost every year since, as EPS went nowhere. On the post-Apr-2024 window the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}, still a BUY); on the last 12 months ${ALT.last12}x and ₹${n0(altTp.last12)} (${up(altTp.last12)}, a HOLD). Under GAM Research's house rule on regime breaks we publish on the rule and flag it: our BUY needs both the margin recovery and some return of the old multiple. The street (median ₹${n0(medTp)}) assumes neither in full.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n0(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods and MNC peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'Median P/E since Apr-24', 'vs since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HONAUT' ? '**Honeywell Automation**' : shortName(p.symbol) + (MNC.includes(p.symbol) && !SET.includes(p.symbol) ? ' (MNC sub-set only)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), medP[p.symbol] ? n1(medP[p.symbol]) : '–', drP[p.symbol] == null ? '–' : pc1(drP[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; base set per BHEL.ctx.js. Excluded: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${s} (${why})`).join('; ')}. MNC sub-set exclusions: ${Object.entries(MNC_EXCLUDED).filter(([s]) => !EE_EXCLUDED[s]).map(([s, why]) => `${s} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
