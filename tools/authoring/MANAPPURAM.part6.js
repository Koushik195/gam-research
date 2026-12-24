// Manappuram Finance report, part 6: valuation (street table, multiple derivation, own forward P/B made share-issue-
// neutral for the Bain issue, regime-break sensitivity, cross-checks, scenarios, sensitivities, peers).
// Risks, glossary and statement notes are in part6b.
const X = require('./MANAPPURAM.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { F, V, AS, SER, n0, n1, n2, pc, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PBN, PBR, PBpost, PBpre, PB23, fmPb, fmPe,
  fwdPbNow, trailPb, P, DR_SYMS, sectorPbDr, sectorPeDr, sectorPbPost, shortName, pbRaw, sens, tpAt, rating, ST, shortDate, PEERS, MU } = X;

const drTxt = (s, k = 'pbVs') => `${shortName(s)} ${pc(P[s][k])}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v)), f2 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n2(v));
const dOf = (key, v) => SER.find(x => x.d >= '2021-04-01' && Math.abs(x[key] - v) < 1e-9)?.d;
const sensRow = (label, how, m, flag) => { const tp = tpAt(m), up = (tp / price - 1) * 100; return [label, how, `${n2(m)}x`, `₹${n0(tp)}`, pc(up), ratingFor(up) + (flag ? ' ⚑' : '')]; };
const chartS = SER.filter(x => x.d >= '2016-04-01').filter((_, i, a) => i % 2 === 0 || i === a.length - 1);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the market is paying for the Bain era already`,
  blocks: [
    ...streetBlocks('MANAPPURAM', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value Manappuram on **price to book value (P/B)**, as they do Muthoot: Motilal Oswal 1.8x FY28E book, Equirus 1.8x Sep-28E book, Jefferies 1.5x one-year-forward book. None uses a sum of the parts (Asirvad is ~10% of AUM and was loss-making until Q4FY26), so neither do we. We apply P/B to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Gold lender again, Asirvad healing, Bain a real positive, but the price already assumes Muthoot-like returns',
      streetSource: 'Jefferies via BusinessToday (10-Sep-2026); Motilal Oswal via Investment Guru India (11-Aug-2026); Equirus, Investec, DAM Capital, Nirmal Bang, Morgan Stanley, PhillipCapital, CLSA, 360 ONE via BusinessToday (12-Aug-2026); IDBI Capital and Axis Direct via Trendlyne research reports (5-May-2026). n.d. = not disclosed in the sources we saw',
      derivationIntro: `We follow the method of our Muthoot Finance report: the stock's own one-year-forward P/B since April 2021, adjusted for how far listed lenders had re-rated or de-rated by ${ASOF_TXT}. One change: Bain's ₹2,741 cr issue at ₹236 lifted book per share at a stroke on 27-Mar-2026, so for dates before the issue that look at a post-issue year-end book we value the company as if the issue had happened (price × pre-issue shares + issue money, ÷ post-issue net worth). Without this the old multiples would look too low.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book), share-issue-neutral: median ${n2(PBN.med)}x since Apr-2021 (25th-75th percentile ${n2(PBN.p25)}-${n2(PBN.p75)}x; low ${n2(PBN.min)}x on ${shortDate(dOf('neutral', PBN.min))}, high ${n2(PBN.max)}x on ${shortDate(dOf('neutral', PBN.max))}). Unadjusted ${n2(PBR.med)}x; ${n2(PB23.med)}x since Apr-2023; ${n2(PBpre.med)}x before the Bain deal; ${n2(PBpost.med)}x since it was announced (21-Mar-2025). ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${n2(PBN.med)}x`],
        ['2. Sector move', `Trailing P/B vs five-year median on ${ASOF_TXT}, lender peers excluding Manappuram (the Muthoot set with Muthoot in Manappuram's place): ${DR_SYMS.map(s => drTxt(s)).join(', ')} (median ${n1(sectorPbDr)}%). Left out: HDB Financial and Bajaj Housing Finance (no five-year history), IIFL Finance (RBI gold-loan embargo in 2024 distorts its window). Manappuram itself ${pc(P.MANAPPURAM.pbVs)}`, `${n2(PBN.med)}x × ${(1 + sectorPbDr / 100).toFixed(3)} = ${n2(pbRaw)}x ≈ **${pbMult}x Sep-28E book**`],
        ['3. Growth and returns', 'The window covers ROE of 17-26% (FY21-24, high-yield microfinance) and 7-10% (FY25-26, Asirvad losses). We forecast ROE of ~14%, near the middle. No further adjustment (house rule); the regime question is handled in the sensitivity below', 'No change'],
        ['4. Peers', `Trailing P/B: Muthoot ${n1(P.MUTHOOTFIN.pb)}x (FY26 ROE ${n1(P.MUTHOOTFIN.roe)}%), M&M Financial ${n1(P['M&MFIN'].pb)}x (${n1(P['M&MFIN'].roe)}%), L&T Finance ${n1(P.LTF.pb)}x (${n1(P.LTF.roe)}%), Shriram ${n1(P.SHRIRAMFIN.pb)}x (${n1(P.SHRIRAMFIN.roe)}%); Manappuram ${n1(trailPb)}x FY26 book (ROE ${n1(P.MANAPPURAM.roe)}%)`, 'Manappuram is priced like lenders earning 11-16% ROE; ours is ~14%: no discount to peers, no premium'],
        ['5. Returns', `ROE ~14% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (16 − 8) ÷ (${n1(V.ke)} − 8) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support ~1.4x, above our target multiple'],
        ['6. Street', 'Motilal Oswal and Equirus 1.8x; Jefferies 1.5x one-year-forward', `Our ${pbMult}x is the lowest: the street prices the post-Bain multiple as the new normal`],
      ],
      derivationSource: `Screener.in (prices and P/B history to ${ASOF_TXT}), company filings (share counts, Bain issue), broker notes, GAM Research. Forward P/B uses exact weekly book values, not the rounded house series (${n2(fmPb.median)}x).`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: ${n1(fmPe.median)}x median forward P/E since 2021, FY26 excluded as a trough year, × peers ${n1(sectorPeDr)}%) gives ₹${n0(peV)}. Justified P/B gives ₹${n0(jpbV)} and residual income ₹${n0(riV)}. All four methods land between ₹${n0(Math.min(peV, V.tp))} and ₹${n0(Math.max(jpbV, riV))}, below the ₹${n0(price)} price. Put the other way, the market prices a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income), against our ~14% and management's 15-18% target: it already pays for success.`,
    }),
    { exhibit: { type: 'line', title: `One-year-forward P/B: ${n2(PBN.med)}x median since 2021, ${n2(PBpost.med)}x since the Bain deal`, unit: 'Price ÷ next year-end book value (x)', x: chartS.map(x => x.d), series: [
      { name: 'Share-issue-neutral', values: chartS.map(x => Math.round(x.neutral * 100) / 100), fmt: 'x', thin: true },
      { name: 'Unadjusted', values: chartS.map(x => Math.round(x.raw * 100) / 100), fmt: 'x', thin: true, dash: [4, 3] },
    ], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PBN.med * 100) / 100, text: `Median since 2021: ${n2(PBN.med)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: `Screener.in prices; company book values; GAM estimates for FY27-28E. Before 27-Mar-2026 the neutral series adds Bain's ₹${n0(MU.PROCEEDS)} cr and uses pre-issue shares where the forward book is post-issue` } },
    { h: 'The regime question: is the post-Bain multiple the new normal?' },
    { p: `Since the Bain deal was announced the stock has traded at ${n2(PBpost.p25)}-${n2(PBpost.p75)}x forward book (median ${n2(PBpost.med)}x), against ${n2(PBpre.med)}x before. The bulls say this is a regime break: a second promoter with deep pockets, a cleaner gold-heavy book and a stronger board. Our rule uses the five-year window, which mixes both regimes, because the new regime is 18 months old and its two years of returns (7-10% ROE) are the worst in the window. If we used only the post-deal window, with peers' move over the same window (${n1(sectorPbPost)}%), the multiple would be ${n2(sens.post)}x and the target ~₹${n0(tpAt(sens.post))}, a HOLD. We publish on the rule and flag this as the main reason our view could be wrong.` },
    { exhibit: { type: 'table', title: 'Target under other choices (Sep-28E book ₹' + n1(bvSep28) + ')', head: ['Choice', 'How', 'Multiple', 'Target', 'vs CMP', 'Rating'], wide: [1], rows: [
      { hl: true, cells: sensRow('**Base (published)**', 'Own median since Apr-21, share-issue-neutral × peers\' move', pbMult) },
      sensRow('No share-issue adjustment', `${n2(PBR.med)}x × peers' move`, sens.unadj),
      sensRow('House forward series', `${n2(fmPb.median)}x (rounded, sampled) × peers' move`, sens.house),
      sensRow('No sector move', `${n2(PBN.med)}x as is`, sens.noSector),
      sensRow('Post-Bain window only', `${n2(PBpost.med)}x × peers' move since Mar-25 (${n1(sectorPbPost)}%)`, sens.post, true),
      sensRow('Street (Motilal Oswal, Equirus)', '1.8x', 1.8),
    ], source: 'GAM Research. ⚑ regime-break sensitivity, not the published target' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (75th percentile of forward P/B since 2021, ≈ the post-Bain median).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Gold flat at the 30-Sep-2026 level; AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; yield 18.0% → 17.4%; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct0}}-{{F.roe.1|pct0}}; warrants converted in FY28E; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (25th percentile since 2021).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'P/B (x) \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Listed lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'ROE FY26', 'ROA FY26', 'Revenue growth FY26'], rows: PEERS.map(p => [p.symbol === 'MANAPPURAM' ? '**Manappuram Finance**' : shortName(p.symbol), n0(p.mcapCr), f1(p.pb), p.pbVs != null && !['BAJAJHFL', 'HDBFS'].includes(p.symbol) ? pc(p.pbVs) : 'n.m.', f1(p.pe), p.roe != null && Number.isFinite(p.roe) ? `${n1(p.roe)}%` : 'n.a.', p.roa != null && Number.isFinite(p.roa) ? `${f2(p.roa)}%` : 'n.a.', p.revG != null ? pc(p.revG) : 'n.a.']), source: `Screener.in (consolidated; SBI Cards and Bajaj Housing Finance standalone), trailing multiples scaled to the NSE close on ${ASOF_TXT}; ROA on total assets. Manappuram's trailing P/E is high because FY26 profit was a trough. HDB Financial (listed Jul-2025) and Bajaj Housing Finance (Sep-2024): n.m. Capri Global shown for reference, not in the sector move.` } },
  ],
};

module.exports = { valuation, ...require('./MANAPPURAM.part6b') };
