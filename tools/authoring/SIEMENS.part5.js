// Siemens report, part 5: street view and valuation (post-demerger derivation, sensitivities, DCF, peers).
const X = require('./SIEMENS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNL, OWN12, OWNG, byFY, fwdNow, fwd27, sepNow, P, drD, medD, med5, dr5, SET, sector, sector5, sectorL, sector12, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, kEv, evMULT, SCRPE, mv, rating, ST, medTp, medTpPost, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, stMults, stMult, tpAt, eps27rec } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => pc((t / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold, ${nSell} Sell; median target ₹${n0(medTp)}`,
  blocks: [
    { p: D.street.summary },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, company filings to 30-Sep-2026' } },
  ],
};

const rr = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own forward median since the 7-Apr-2025 demerger × same-window peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Since the ENRIN listing (19-Jun-2025) × same-window move', `${n1(OWNL.med)}x × ${(1 + sectorL / 100).toFixed(3)}`, `${ALT.listing}x`, n0(altTp.listing), up(altTp.listing)],
  ['Last 12 months × same-window move', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['House 5-weekly grid instead of every weekly close', `${n1(OWNG.med)}x × ${k.toFixed(3)}`, `${ALT.grid}x`, n0(altTp.grid), up(altTp.grid)],
  ['Five-year peer move instead of the same-window move', `${n1(OWN.med)}x × ${(1 + sector5 / 100).toFixed(3)}`, `${ALT.fiveYearMove}x`, n0(altTp.fiveYearMove), up(altTp.fiveYearMove)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${(1 + subsets.electrical / 100).toFixed(3)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${(1 + subsets.capgoods / 100).toFixed(3)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded names (Hitachi, GE Vernova T&D, Schneider, BHEL, KEC, ENRIN)', `${n1(OWN.med)}x × ${(1 + subsets.withExcl / 100).toFixed(3)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  ['Screener trailing P/E, five-year median (not like-for-like: pre-demerger EPS includes Energy)', `${n1(SCRPE.med5)}x × ${(1 + sector5 / 100).toFixed(3)}`, `${ALT.screener5}x`, n0(altTp.screener5), up(altTp.screener5)],
  [`Street: median disclosed P/E (${Math.min(...stMults)}-${Math.max(...stMults)}x) on our Sep-28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; a full price for a margin recovery that has not started`,
  blocks: [
    ...streetBlocks('SIEMENS', {
      rating,
      streetIntro: 'Brokers that disclose a method value Siemens on **P/E**, on FY28E to Sep-28E earnings, at 45-65x. We use P/E on Sep-28E earnings (half FY28E, half FY29E; March years). The "At our EPS" column applies each broker\'s multiple to our EPS for its year.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'Demand is strong and visible; margins must recover first, and the price already assumes they will',
      streetSource: D.street.src,
      derivationIntro: `Siemens' own valuation history breaks twice. Until 7-Apr-2025 the share carried the Energy business (now Siemens Energy India), and Screener has adjusted the old prices for the demerger but not the old EPS; no ex-Energy EPS exists before FY24, so a like-for-like five-year history (or a pro-forma one) cannot be built. Then the year-end moved to March through an 18-month year. Following the house rule ("from listing / demerger if later", PLAYBOOK §4) we start the own window at the demerger ex-date and pair it with the peers' move over the same window (§7c). The window is short (18 months), so we use every weekly close; forward EPS is our FY27E (before the motors gain) for dates to Mar-2026 and FY28E after. Growth, peers and returns are checks only.`,
      derivation: [
        ['1. Its own history (since the demerger)', `One-year-forward P/E since 7-Apr-2025: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; ${OWN.n} weekly points). On FY27E (Apr-25 to Mar-26 dates) ${n1(byFY(2027).med)}x; on FY28E (Apr-26 onward) ${n1(byFY(2028).med)}x. Before the demerger, Screener's trailing P/E (Energy in the EPS) had a ${n1(SCRPE.pre)}x median since Apr-2021: not comparable`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `Peers (BHEL.ctx.js set) vs their own median since 7-Apr-2025 on ${ASOF_TXT}: ${SET.map(s => rr(drD, s)).join(', ')}; median ${pc1(sector)}. Five-year move ${pc1(sector5)}`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY26-29E on our numbers (FY26 ₹${n1(A.eps[b])}), mostly margin recovery; street FY28E EPS ~₹69-75`, 'Mid-teens growth does not justify 60x+ on its own; the multiple reflects scarcity and the parent'],
        ['4. Peers (check)', `Trailing P/E at the close: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; ABB India ${n1(P.ABB.pe)}x, Hitachi Energy India ${n1(P.POWERINDIA.pe)}x, Siemens Energy India ${n1(P.ENRIN.pe)}x. Siemens ${n1(fwdNow)}x our FY28E`, `${peMult}x Sep-28E = ${n1(peMult * epsSep.base / F.eps[1])}x our FY28E: in line with the MNC electrical names, above the capital-goods group`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 vs an ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY29E on our numbers (diluted by ~₹8,000 cr of cash)`, 'Returns at about the cost of equity: no case for a premium on returns'],
      ],
      derivationSource: `Screener.in (prices; peers' P/E history to ${ASOF_TXT}); peer set at the top of BHEL.ctx.js; GAM estimates; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net treasury) gives ₹${n0(mv('ev').value)}: ${evMult}x is Siemens' ${n1(EVS.med)}x median one-year-forward EV/EBITDA since the demerger times the peers' EV/EBITDA move over the same window (${pc1((kEv - 1) * 100)}), so it says the same thing. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): at an ${n1(V.ke)}% cost of equity, with growth fading from ~14% to 9% and the EBITDA margin to 13% over 15 years, the cash flows justify about a third of the price. The market is paying for decades of high growth at Siemens-quality margins, and for the parent's brand and technology.`,
    }),
    { exhibit: { type: 'line', title: `Forward P/E since the demerger: our ${peMult}x sits at the median`, unit: 'Price ÷ next full March-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', min: 40, lines: [{ v: OWN.med, text: `Median: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices from 7-Apr-2025 plus the 30-Sep-2026 close; GAM FY27E (before the motors gain) and FY28E EPS' } },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Regime-break flag.** The base window is only 18 months long and rests on our own FY27-28E EPS, because the demerger and the 18-month year leave no comparable earlier history. The choice of window barely matters: since the ENRIN listing ₹${n0(altTp.listing)}, last 12 months ₹${n0(altTp.r12)}, all HOLD. What matters is the earnings base: Screener's distorted five-year trailing median (${n1(SCRPE.med5)}x) would give ₹${n0(altTp.screener5)}, and the street's median disclosed multiple (${stMult}x) on our EPS ₹${n0(tpAt(stMult))}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own 75th percentile since the demerger × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 25th percentile × the sector move).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of 15 years of free cash flow (FY28E onward)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net treasury at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment and capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Apr-25', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SIEMENS' ? '**Siemens**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : (p.symbol === 'SIEMENS' ? n0(A.sales[b]) : '–'), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : (p.symbol === 'SIEMENS' ? n1(A.ebitdaMargin[b]) + '%' : '–'), n1(p.pe), ...(['ABB', 'SIEMENS'].includes(p.symbol) ? ['n.m.', 'n.m.', 'n.m.'] : [medD[p.symbol] ? n1(medD[p.symbol]) : '–', drD[p.symbol] == null ? '–' : pc1(drD[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; Siemens' trailing P/E is on Screener's EPS (incl. one-offs); n.m. = not meaningful (Screener's ABB history is broken; Siemens' mixes Energy and an 18-month year). Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
