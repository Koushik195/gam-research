// Schaeffler India report, part 5: street view and valuation (derivation, peer-set flag, sensitivities, DCF, peers).
const X = require('./SCHAEFFLER.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNP, OWN12, FM, byCY, fwd26, fwd27, P, dr5, med5, SET, EE_SET, AUTO, BEAR_X, sector5, sectorP, sector12, sectorEv, sectorRaw, timkenRaw, cg5, auto5, skf5, k, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, PEERS, trailPe } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const EXC = D.peers.excluded;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nSell} Reduce; median target ₹${n0(medTp)}; P/E on one-year-forward EPS`,
  blocks: [
    { p: `We found ${latest.length} dated broker targets standing on 30-Sep-2026: ${nBuy} positive, ${nHold} neutral, ${nSell} negative. Mirae Asset Sharekhan (Buy, ₹5,032, 23-Jul-2026; unchanged since April) likes the localisation, export and e-mobility story and sees ~19% EBITDA margins as proof of pricing power; its CY28E EPS of ₹114.2 puts its target at ~44x. Nuvama (Buy, ₹4,700, 03-Nov-2025, 50x Sep-27E EPS) expected 12% revenue growth a year to CY27E; it kept Buy after Q4CY25 and raised CY26-27E EPS ~4%, but we could not find a later target. Kotak Institutional Equities rated the stock Reduce with ₹3,700 (reported 22-Apr-2026), on valuation. The one broker that discloses a method uses P/E on one-year-forward EPS. ${D.street.older}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Evidence'], wide: [1], rows: D.critiques, source: 'Broker notes, filings and price data to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021 × five-year move of Timken (standalone series) + the capital-goods six**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  [`Same set, Timken on Screener's consolidated series (raw sector-factor.js, ${pc1(sectorRaw)})`, `${n1(OWN.med)}x × ${(1 + sectorRaw / 100).toFixed(3)}`, `${ALT.rawFactor}x`, n0(altTp.rawFactor), up(altTp.rawFactor)],
  [`Capital-goods six only (BHEL.ctx.js set, ${pc1(cg5)})`, `${n1(OWN.med)}x × ${(1 + cg5 / 100).toFixed(3)}`, `${ALT.capGoodsOnly}x`, n0(altTp.capGoodsOnly), up(altTp.capGoodsOnly)],
  [`Base set plus SKF India (${pc1(skf5)}; excluded in the base: 2025 demerger)`, `${n1(OWN.med)}x × ${(1 + skf5 / 100).toFixed(3)}`, `${ALT.withSkf}x`, n0(altTp.withSkf), up(altTp.withSkf)],
  [`Auto-components set (UNOMINDA/SONACOMS/RKFORGE reports, ${pc1(auto5)})`, `${n1(OWN.med)}x × ${(1 + auto5 / 100).toFixed(3)}`, `${ALT.autoSet}x`, n0(altTp.autoSet), up(altTp.autoSet)],
  ['Post-Jan-2023 window (after the CY21-22 re-rating) × same-window peer move', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postJan23}x`, n0(altTp.postJan23), up(altTp.postJan23)],
  ['Last 12 months × the peers\' 12-month move', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.last12}x`, n0(altTp.last12), up(altTp.last12)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Street multiples on our Sep-28E EPS: 50x (Nuvama) and ~44x (Sharekhan, implied on CY28E)', '', '50x / 44x', `${n0(altTp.street50)} / ${n0(altTp.streetSk)}`, `${up(altTp.street50)} / ${up(altTp.streetSk)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a HOLD, close to the BUY line`,
  blocks: [
    ...streetBlocks('SCHAEFFLER', {
      rating,
      streetIntro: 'Brokers value Schaeffler India on **P/E** on one-year-forward EPS (Nuvama 50x Sep-27E; Sharekhan does not state its method, but its target is ~44x CY28E). We use P/E on Sep-28E earnings (a quarter of CY27E plus three quarters of CY28E, the twelve months to Sep-2028). Net cash (~₹1,800 cr at Dec-2025, ~3% of market value) earns interest that is already in EPS, so we do not add it separately.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method && /^P\/E$/.test(s.method) ? 'P/E' : (s.method || 'n.d.'), s.multiple ? `${s.multiple}x` : '–', s.on || '–', s.thesis || '']),
      ourThesis: 'A well-run compounder priced near its own five-year median; we see ~14% EPS growth but no margin step-up',
      streetSource: 'Mirae Asset Sharekhan (23-Jul-2026) and Nuvama (03-Nov-2025) PDFs; Business Today (22-Apr-2026) for Kotak; n.d. = not disclosed',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021, adjust it by how far the peer set\'s P/E sits against its own five-year medians, and nothing else (§4, §7c). Growth, peers and returns are checks; other windows and peer sets are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E since 1-Apr-2021 (price ÷ next full calendar year's EPS, every 5th weekly close; house forwardMedian): median ${n1(OWN.med)}x (${OWN.n} points), 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by calendar year ${[2021, 2022, 2023, 2024, 2025, 2026].map(y => `${y} ${n1(byCY(y).med)}x`).join(', ')}. Today ${n1(fwd26)}x CY26E and ${n1(fwd27)}x CY27E. Trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}. Every point uses CY22 or later EPS (consolidated); the standalone "(S)" years feed only points before Apr-2021`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (five-year)', `Timken + capital-goods set vs own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(sector5)}. Timken's median uses Screener's standalone series (its consolidated series is negative before Feb-2026; on that series the move is ${pc1(timkenRaw)})`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS +${n1(((A.eps[b] / A.eps[b - 3]) ** (1 / 3) - 1) * 100)}% a year CY22-25; we forecast ~${Math.round(epsCagr)}% a year CY25-28E`, `${peMult}x is ~${n1(peMult / epsCagr)}x growth: full, not cheap`],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Schaeffler ${n1(trailPe)}x`, 'Below Timken and Cummins, above L&T and Kalpataru'],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in CY25, {{F.roe.1|pct}} in CY27E, against an ${n1(V.ke)}% cost of equity; debt-free`, 'A good spread; supports a premium, not a higher one than history'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}; Timken India from its standalone series); BHEL.ctx.js capital-goods set; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `Forward P/E: ~20x in 2021, ~50x in 2023-24, ~42x now; median ${n1(OWN.med)}x`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is Schaeffler's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(sectorEv)}), so it repeats the P/E answer. The DCF (₹${n0(dcfR)}) is half the price: at an ${n1(V.ke)}% cost of equity and 6% terminal growth, the cash the business throws off supports about ${Math.round(mv('dcf').value / F.eps[1])}x our CY27E EPS, not the ${Math.round(fwd27)}x the market pays. Like most Indian MNC subsidiaries, Schaeffler's value rests on the scarcity premium the market pays for a debt-free, parent-backed franchise.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js and the published auto-component reports' } },
    { callout: `**Flag: the rating sits close to the BUY line, and on one data choice.** The base target (₹${n0(V.tp)}, ${up(V.tp)}) is ~2% short of the +15% BUY threshold. With Timken on Screener's consolidated series (as sector-factor.js reads it) the move is ${pc1(sectorRaw)}, the multiple ${ALT.rawFactor}x and the target ₹${n0(altTp.rawFactor)} (${up(altTp.rawFactor)}, a BUY); the capital-goods six alone or adding SKF India also give a BUY. We keep the base: Timken's consolidated series has only ~34 usable points, all from 2026. The auto-components set (${pc1(auto5)}) confirms the base. **Which set should be the base?** Schaeffler is half an auto-component maker and half an industrial one; the auto set fits its revenue better than capital goods do, and gives the same answer here. We keep the TIMKEN mirror until a house rule says otherwise.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (CY26-28E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n0(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n0(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Dec-26E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Bearing, capital-goods and auto-component peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'Latest-year revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SCHAEFFLER' ? '**Schaeffler India**' : shortName(p.symbol), p.symbol === 'SCHAEFFLER' ? '–' : p.symbol === 'TIMKEN' ? 'Base (bearings)' : EE_SET.includes(p.symbol) ? 'Base (capital goods)' : AUTO.includes(p.symbol) ? 'Auto (sensitivity)' : 'Excluded', n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT} (Schaeffler: CY2025 revenue, margin and ROE; others FY2026). Timken's five-year median from its standalone series. Excluded: ${BEAR_X.map(s => `${shortName(s)} (${EXC[s]})`).join('; ')}. Schaeffler's own trailing-P/E median is not shown because Screener's consolidated series has gaps before 2023.` } },
  ],
};
module.exports = { street, valuation };
