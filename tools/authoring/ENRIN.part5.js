// Siemens Energy India report, part 5: street view and valuation (recently-listed derivation, sensitivities, DCF, peers).
const X = require('./ENRIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { SYM, D, F, V, A, n0, n1, pc1, rup, ASOF_TXT, price, b, OWN, OWNL, OWN12, OWNG, byFY, fwdNow, fy28Now, trailPe, trailEps, P, drW, dr5, medW, med5, SET, sector, sectorL, sector12, sector5, sectorEv, subsets, k, kEv, shortName, MULT, ALT, altTp, epsT, EVS, evMULT, mv, rating, ST, medTp, medTpFirm, medTpRecent, nBuy, nHold, nSell, sd, epsCagr, PEERS, EE_EXCLUDED, stMults, stMult, tpAt, fwd, FROM } = X;
const peMult = MULT.base, evMult = evMULT.base;
const up = t => { const v = (t / price - 1) * 100; return `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`; };
const f3 = x => (1 + x / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} positive, ${nHold} Neutral/Hold, ${nSell} Reduce; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `${rup(D.street.summary)} The median of all twelve standing targets is ₹${n0(medTp)}; excluding the two snippet-only targets it is ₹${n0(medTpFirm)}; for the five notes published since May-2026 it is ₹${n0(medTpRecent)}. ${rup(D.street.older)} ${rup(D.street.excludedLater)}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who / source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (dr, s) => `${shortName(s)} ${pc1(dr[s])}`;
const sensRows = [
  ['**Base: own median since 1-Jul-2025 (listing month skipped) × same-window peer move**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Own median from listing (19-Jun-2025, incl. the listing month) × same-window move', `${n1(OWNL.med)}x × ${f3(sectorL)}`, `${ALT.listing}x`, n0(altTp.listing), up(altTp.listing)],
  ['Last 12 months (from 1-Oct-2025) × same-window move', `${n1(OWN12.med)}x × ${f3(sector12)}`, `${ALT.r12}x`, n0(altTp.r12), up(altTp.r12)],
  ['Base window on the house grid (every fifth weekly close)', `${n1(OWNG.med)}x × ${k.toFixed(3)}`, `${ALT.grid}x`, n0(altTp.grid), up(altTp.grid)],
  ['Peers\' five-year move instead of the same-window move', `${n1(OWN.med)}x × ${f3(sector5)}`, `${ALT.five}x`, n0(altTp.five), up(altTp.five)],
  ['Peer move: electrical names only (CG Power, Thermax)', `${n1(OWN.med)}x × ${f3(subsets.electrical)}`, `${ALT.electrical}x`, n0(altTp.electrical), up(altTp.electrical)],
  ['Peer move: capital-goods names only', `${n1(OWN.med)}x × ${f3(subsets.capgoods)}`, `${ALT.capgoods}x`, n0(altTp.capgoods), up(altTp.capgoods)],
  ['Peer move incl. the excluded names (ex ABB)', `${n1(OWN.med)}x × ${f3(subsets.withExcl)}`, `${ALT.withExcl}x`, n0(altTp.withExcl), up(altTp.withExcl)],
  ['**Flag:** peer move of the closest T&D rivals (Hitachi Energy, GE Vernova T&D, CG Power; two are outside the set)', `${n1(OWN.med)}x × ${f3(subsets.td)}`, `${ALT.td}x`, n0(altTp.td), up(altTp.td)],
  ['No sector move (own median only; = bull multiple)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Street: median disclosed P/E since May-2026 (${stMults.join(', ')}x) on our FY28E EPS`, '', `${stMult}x`, n0(tpAt(stMult)), up(tpAt(stMult))],
];
const fwdF = fwd.filter(x => x[0] >= FROM);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x FY28E (Sep-28E) earnings gives {{dcf.tp|inr}}; the rule rests on a 15-month history`,
  blocks: [
    ...streetBlocks(SYM, {
      rating,
      streetIntro: 'Brokers value Siemens Energy India on **P/E**: 53-70x, on FY27E (65x) in late 2025 and on Sep-28E (53-55x) or FY28E (70x) since mid-2026. For this company "FY28E" and "Sep-28E" are the same twelve months (Oct-2027 to Sep-2028), which is also the year our 12-month target values, so no blending of years is needed. The "At our EPS" column applies each broker\'s multiple to our EPS for its year (FY27E = Sep-27; Jun-27E = ¼ FY26E + ¾ FY27E).',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})${s.weak ? ' †' : ''}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A well-placed franchise at a rich price; the rule gives upside because its own short history is richer still',
      streetSource: `${rup(D.street.src)}. † target from a search snippet of a page we could not open (flagged).`,
      derivationIntro: `Siemens Energy India listed on 19-Jun-2025, so there is no five-year own history and Siemens Ltd's earlier multiples mixed Energy with other businesses. Under the recently-listed rule (PLAYBOOK §7c) we skip the listing month (price discovery, 5% circuit limits, removal from NSE indices on 27-Jun) and take the median one-year-forward P/E from 1-Jul-2025 to ${ASOF_TXT} on every weekly close (${OWN.n} points), paired with the peers' P/E move over the same window. Forward EPS follows the September year: dates in Jul-Sep 2025 use FY26E, later dates FY27E (our estimates; FY26 results were not out by ${ASOF_TXT}). No forward year is a trough. Growth, peers and returns are checks only (§7c).`,
      derivation: [
        ['1. Its own history (since 1-Jul-2025)', `Median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). On FY26E (Jul-Sep 2025): ${n1(byFY(2026).med)}x; on FY27E (Oct-25 to Sep-26): ${n1(byFY(2027).med)}x. Last 12 months ${n1(OWN12.med)}x`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move (same window)', `BHEL.ctx.js set vs its own median since 1-Jul-2025, at the ${ASOF_TXT} close: ${SET.map(s => rrTxt(drW, s)).join(', ')}; median ${pc1(sector)}. Five-year move ${pc1(sector5)}. Hitachi Energy ${pc1(drW.POWERINDIA)}, GE Vernova T&D ${pc1(drW['GVT&D'])} (excluded, see below)`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS ~${Math.round(epsCagr)}% a year FY25-28E on our numbers (street ~28-32% PAT CAGR); ~${Math.round((Math.sqrt(F.eps[2] / F.eps[0]) - 1) * 100)}% a year FY26-28E`, `${peMult}x is ~${n1(peMult / epsCagr)}x FY25-28E growth: full`],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; Hitachi Energy ${n1(P.POWERINDIA.pe)}x, GE Vernova T&D ${n1(P['GVT&D'].pe)}x; Siemens Energy India ${n1(trailPe)}x trailing, ${n1(fy28Now)}x our FY28E`, `${peMult}x FY28E: below its T&D rivals' trailing multiples, above most capital goods`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY25 (year-end equity) vs a ${n1(V.ke)}% cost of equity; {{F.roe.2|pct}} in FY28E on our numbers`, 'High returns justify a premium, which the base already carries'],
      ],
      derivationSource: `Screener.in (prices, P/E series) to ${ASOF_TXT}; NSE close on ${ASOF_TXT}; peer set at the top of BHEL.ctx.js; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x FY28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since 1-Jul-2025 times the peers' EV/EBITDA move over the same window (${pc1(sectorEv)}), so it tells the same story. The DCF is far lower (₹${n0(Math.round(mv('dcf').value / 10) * 10)}): at a ${n1(V.ke)}% discount rate, 6% terminal growth and a margin fading to ${X.AS.dcf.fadeMarginTo}% (the business earned 13-16% EBITDA in FY23-24), cash flows support well under half the price. The market, and our rule, assume today's growth and margins last much longer than our 15-year fade.`,
    }),
    { pair: [
      { type: 'line', title: `One-year-forward P/E since Jul-2025: our ${peMult}x vs a ${n1(OWN.med)}x median`, unit: 'Price ÷ next full September-year EPS (x)', x: fwdF.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdF.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes, NSE close 30-Sep-2026; FY26E/FY27E EPS = GAM' },
      { type: 'line', title: `Forward EV/EBITDA: ${n1(EVS.med)}x median since Jul-2025`, unit: 'EV ÷ next September-year EBITDA (x)', x: X.fwdEv.filter(x => x[0] >= FROM).map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.filter(x => x[0] >= FROM).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median: ${n1(EVS.med)}x` }, { v: evMult, text: `Cross-check: ${evMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; net cash Sep-2025 / Mar-2026; EBITDA = GAM' },
    ] },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per BHEL.ctx.js' } },
    { callout: `**Flags.** (1) A short history: the own median rests on ${OWN.n} weekly closes in 15 months, much of it while the stock was re-pricing after listing (${n1(OWN.min)}-${n1(OWN.max)}x). (2) Peer choice matters: the settled set (capital goods and electricals) barely moved (${pc1(sector)}), but the closest transmission rivals de-rated sharply over the same window (Hitachi Energy ${pc1(drW.POWERINDIA)}, GE Vernova T&D ${pc1(drW['GVT&D'])}); on their move the rule gives ₹${n0(altTp.td)} (${up(altTp.td)}, HOLD). (3) Most variants stay at BUY (₹${n0(Math.min(altTp.r12, altTp.capgoods, altTp.withExcl))}-${n0(Math.max(altTp.listing, altTp.grid, altTp.electrical))}); the street's own multiples on our EPS give ₹${n0(tpAt(stMult))}. We publish on the rule and flag that the rating depends on which peers' de-rating one believes applies.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median, no sector move) on FY28E EPS of ₹${n1(epsT.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY26-28E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x FY28E EPS of ₹${n1(epsT.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile since Jul-2025 × the sector move) on FY28E EPS of ₹${n1(epsT.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Sep-26E (end of FY26E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Sep-26)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rolled 12 months to Sep-27, rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. September year: the valuation date is the end of FY26E (30-Sep-2026), rolled forward 12 months at the cost of equity.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Electrical-equipment and capital-goods peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median since Jul-25', 'vs that median', '5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => { const self = p.symbol === SYM; return [self ? '**Siemens Energy India**' : `${shortName(p.symbol)}${EE_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), p.revenue ? n0(p.revenue) : '–', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', self ? n1(trailPe) : n1(p.pe), ...(self ? ['n.a.', 'n.a.', 'n.a.'] : p.symbol === 'ABB' ? ['n.m.', 'n.m.', 'n.m.'] : [medW[p.symbol] ? n1(medW[p.symbol]) : '–', drW[p.symbol] == null ? '–' : pc1(drW[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–']), n1(p.evEbitda), self ? `${n1(A.roe[b])}%` : p.roe != null ? p.roe + '%' : '–']; }), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; Siemens Energy India's P/E is on EPS for the four quarters to Jun-2026 (₹${n1(trailEps)}) and its ROE is FY25 on year-end equity (our model); ABB and Siemens Energy India report on non-March years. Excluded from the sector move: ${Object.entries(EE_EXCLUDED).map(([s, why]) => `${shortName(s)} (${rup(why)})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
