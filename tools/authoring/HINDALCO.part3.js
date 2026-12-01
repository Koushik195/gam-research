// HINDALCO report, part 3: Novelis (kt x US$/t x INR/USD build), India aluminium (upstream and downstream), copper, moat.
const X = require('./HINDALCO.ctx');
const { D, SA, SQ, QL, A26, A25, AS, n0, n1, seg, MULT, novSep, upSep, dnSep, cuSep, shares, Q1, NOV, NAL } = X;
const N = AS.novBuild, I = AS.indiaBuild;
const mg = (k, i) => n1(seg(k).adjEbitda[i] / seg(k).revenue[i] * 100) + '%';
const hist = f => SA.slice(-2).map(a => a[f]);

const novelis = {
  id: 'novelis', nav: 'Novelis', kicker: 'Segment: Novelis (58% of revenue)', title: 'Novelis: back from two fires, 4.5x levered, and waiting for a US$5 bn mill',
  blocks: [
    { p: `Novelis earned US$480-530 of adjusted EBITDA per tonne in FY22-FY25 on 3.7-3.9 Mt of shipments. FY26 fell to US$462/t on 3,557 kt: two fires at Oswego (New York; Sep and Nov 2025) cut ~145 kt of shipments and cost US$812 m of exceptional losses after insurance, and US tariffs cost ~US$143 m. Q1FY27 recovered to US$${Q1.novelis.usdT}/t (US$${Q1.novelis.usdTExOswego} without US$47 m of business-interruption insurance) on ${Q1.novelis.kt} kt, with the Oswego hot mill restarted in June, a cost programme at a US$225 m run-rate (target US$350-400 m by FY28 exit) and ~US$70 m of tariffs still inside the number. Free cash flow was −US$1.13 bn in the quarter and leverage 4.5x.` },
    { pair: [
      { type: 'column', title: 'Novelis quarterly EBITDA: US$348 m low in Q3FY26, US$516 m in Q1FY27', unit: 'Adjusted EBITDA (US$ m)', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.novEbitdaUsdM), fmt: 'num' }], labels: 'all', source: 'Novelis results' },
      { type: 'column', title: 'Shipments: the fires cost ~145 kt in FY26', unit: 'Shipments (kt)', x: QL, series: [{ name: 'Shipments', values: SQ.map(q => q.novKt), fmt: 'num' }], labels: 'all', source: 'Novelis results' },
    ] },
    { exhibit: { type: 'table', title: 'Our Novelis build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Shipments (kt)', n0(A25.novKt), n0(A26.novKt), ...N.kt.map(n0)],
      ['Adjusted EBITDA (US$/t)', A25.novUsdT, A26.novUsdT, ...N.ebitdaUsdT],
      ['Adjusted EBITDA (US$ m)', n0(A25.novEbitdaUsdM), n0(A26.novEbitdaUsdM), ...N.kt.map((k, i) => n0(k * N.ebitdaUsdT[i] / 1000))],
      ['INR per US$ (EBITDA)', n1(A25.novEbitda / A25.novEbitdaUsdM * 10), n1(A26.novEbitda / A26.novEbitdaUsdM * 10), ...N.fx.map(n1)],
      { hl: true, cells: ['**Revenue (₹ crore)**', `**${n0(A25.novRev)}**`, `**${n0(A26.novRev)}**`, ...seg('nov').revenue.map(v => `**${n0(v)}**`)] },
      { hl: true, cells: ['**EBITDA (₹ crore)**', `**${n0(A25.novEbitda)}**`, `**${n0(A26.novEbitda)}**`, ...seg('nov').adjEbitda.map(v => `**${n0(v)}**`)] },
    ], source: 'Novelis results; GAM estimates (assumptions.json novBuild); the model and the build agree within 0.2%' } },
    { bullets: [
      '**Bay Minette (Alabama, 600 kt):** announced at US$2.5 bn (2022), US$4.1 bn (Feb-2024), "in the order of US$5 bn" since Nov-2025; US$3.8 bn spent by Jun-2026; commissioning under way, commercial shipments from Q1FY28, 18-24 months to full rate at "north of US$1,000/t", start-up costs of US$100-150 m a year. We assume ~200 kt in FY28E and ~450 kt in FY29E.',
      '**Oswego:** cumulative cash hit ~US$1.4 bn net of US$300 m of insurance so far; the final net loss after insurance is guided at ~US$600 m, so ~US$0.8 bn should still come back, some of it in FY28.',
      '**Leverage:** adjusted net debt US$7.9 bn, 4.5x; a little higher at end-September, then below 4x as free cash flow turns positive in Q4FY27. No IPO is planned: the parent injected US$950 m of equity in FY26.',
      '**What could go wrong:** tariffs stay; scrap spreads narrow (management\'s US$600 target does not assume today\'s spreads); Bay Minette ramps slowly into a can-sheet market that others are also adding to.',
    ] },
    { callout: `**How we value it:** ${MULT.nov.base}x Sep-28E EBITDA of ₹${n0(novSep)} cr = ₹${n0(novSep * MULT.nov.base)} cr, ₹${n0(novSep * MULT.nov.base / shares)} a share. ${MULT.nov.base}x is what Hindalco's own share price has implied for Novelis since 2021 (median ${n1(NOV.med)}x, with India valued like NALCO) cut by the non-ferrous de-rating. The street uses 6.5-7.5x (BOB and PL 6.5x, JM 7.0x, Motilal Oswal 7.5x).` },
  ],
};

const india = {
  id: 'india', nav: 'India aluminium', kicker: 'Segment: India aluminium (upstream and downstream)', title: 'India aluminium: a low-cost, unhedged smelter earning a war windfall it cannot keep',
  blocks: [
    { p: `Hindalco's Indian smelters earned US$822/t of EBITDA in FY24, US$1,449 in FY25, US$1,583 in FY26 and a record US$${Q1.upstream.usdT} in Q1FY27 (55% margin) as LME averaged ~US$3,577. The cost base is integrated (own bauxite and alumina, captive power on linkage and e-auction coal), which makes Hindalco one of the lower-cost producers outside the Gulf, but its cost of production rose ~4% in Q1 and is guided +5-6% in Q2 (monsoon coal). Only 29% of remaining FY27 metal is hedged (US$3,004/t) and 21% of FY28 (US$3,160/t). Volume growth comes only from Dec-2027 (Aditya Phase 1, 181 kt) and Dec-2028 (Phase 2, 193 kt); captive coal (~1.5 Mt in FY28 from Chakla and Bandha, Meenakshi in FY29) should cut costs by US$150-200/t when fully running (Kotak). Downstream (FRP, extrusions, foil) sold 446 kt in FY26 at US$248/t and hit US$303/t in Q1FY27; management guides ~US$250/t for the rest of FY27.` },
    { pair: [
      { type: 'line', title: 'Upstream EBITDA per tonne: US$1,467 to US$2,331 in a year', unit: 'US$ per tonne', x: QL, series: [{ name: 'Upstream', values: SQ.map(q => q.upUsdT), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Downstream EBITDA per tonne: US$138-303', unit: 'US$ per tonne', x: QL, series: [{ name: 'Downstream', values: SQ.map(q => q.dnUsdT), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Our India aluminium build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Upstream shipments (kt)', ...hist('upKt').map(n0), ...I.upKt.map(n0)],
      ['Upstream EBITDA (US$/t)', ...hist('upUsdT'), ...I.upUsdT],
      ['LME aluminium (US$/t; history = calendar year)', '~2,419 (CY24)', '~2,630 (CY25)', '~3,280', '~3,000', '~3,000'],
      { hl: true, cells: ['**Upstream EBITDA (₹ crore)**', ...hist('upEbitda').map(v => `**${n0(v)}**`), ...seg('up').adjEbitda.map(v => `**${n0(v)}**`)] },
      ['Upstream margin', n1(A25.upEbitda / A25.upRev * 100) + '%', n1(A26.upEbitda / A26.upRev * 100) + '%', ...[0, 1, 2].map(i => mg('up', i))],
      ['Downstream shipments (kt) / EBITDA (US$/t)', `${A25.dnKt} / ${A25.dnUsdT}`, `${A26.dnKt} / ${A26.dnUsdT}`, ...I.dnKt.map((v, i) => `${v} / ${I.dnUsdT[i]}`)],
      ['Downstream EBITDA (₹ crore)', ...hist('dnEbitda').map(n0), ...seg('dn').adjEbitda.map(n0)],
    ], source: 'Company presentations; GAM estimates (assumptions.json indiaBuild, INR/USD 94.5). LME history: AR FY26 (CY25 ~US$2,630).' } },
    { callout: `**How we value it:** ${MULT.ind.base}x Sep-28E EBITDA (upstream ₹${n0(upSep)} cr, downstream ₹${n0(dnSep)} cr) = ₹${n0((upSep + dnSep) * MULT.ind.base)} cr, ₹${n0((upSep + dnSep) * MULT.ind.base / shares)} a share. The multiple is NALCO's one-year-forward EV/EBITDA median since 2021 (${n1(NAL.med)}x) cut by the de-rating: NALCO is India's purest listed aluminium producer and, like Hindalco, an integrated low-cost one. The street uses 6-7.5x for India; NALCO itself has never sustained that against the EBITDA it went on to earn.` },
  ],
};

const copper = {
  id: 'copper', nav: 'Copper', kicker: 'Segment: Copper', title: 'Copper: India\'s largest smelter, earning on by-products while treatment charges sit near zero',
  blocks: [
    { p: `Hindalco's Dahej complex (refined capacity ~421 kt) sold ${n0(A26.cuKt)} kt of copper in FY26, mostly as continuous-cast rod, and earned ₹${n0(A26.cuEbitda)} cr of EBITDA (US$${A26.cuUsdT}/t). Custom smelters buy concentrate and earn a treatment and refining charge (TC/RC) plus by-products; with mine supply tight, the 2026 benchmark TC/RC is close to zero and spot was −26 to −30 c/lb, so profit now comes from sulphuric acid (prices up after China's export ban), precious metals and rod premiums. Q1FY27 was a record ₹${n0(Q1.copper.ebitda)} cr despite a planned shutdown; Q2 is guided "similar", the base run-rate is ₹600-700 cr a quarter. A 50 kt copper and e-waste recycling plant starts in Aug-2026 (IRR "high teens") and a 300 kt smelter expansion is planned for FY29.` },
    { exhibit: { type: 'table', title: 'Our copper build', head: ['', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Metal sales (kt)', ...hist('cuKt').map(n0), ...I.cuKt.map(n0)],
      ['EBITDA (US$/t)', ...hist('cuUsdT'), ...I.cuUsdT],
      { hl: true, cells: ['**EBITDA (₹ crore)**', ...hist('cuEbitda').map(v => `**${n0(v)}**`), ...seg('cu').adjEbitda.map(v => `**${n0(v)}**`)] },
    ], source: 'Company presentations; GAM estimates' } },
    { callout: `**How we value it:** the India multiple (${MULT.ind.base}x) on Sep-28E EBITDA of ₹${n0(cuSep)} cr = ₹${n0(cuSep * MULT.ind.base / shares)} a share. JM Financial values copper below aluminium (5.5x vs 7.5x); the other brokers use one India multiple, as we do.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: low cost and scale, no pricing power',
  blocks: [
    { verdicts: D.moat, head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (filings, calls to Aug-2026)' },
    { callout: '**Honest verdict:** Hindalco has cost advantages (integrated Indian upstream) and scale advantages (Novelis\' recycling and customer base), but sells LME-priced commodities and a conversion service with modest margins. **This is a well-run cyclical, not a moat business:** its profits will follow aluminium prices down as they followed them up.' },
  ],
};

module.exports = { novelis, india, copper, moat };
