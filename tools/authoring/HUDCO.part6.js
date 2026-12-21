// HUDCO report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, sensitivity
// rows incl. the regime break and the government-financier factor, scenarios, peers). Risks etc. in part6b.
const X = require('./HUDCO.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, fmPb, PB21, PBpost, PBpre, PE21, PE21rep, PEpost, fwdPbNow, trailPb, pbQ1, PEERS, P, DR_SYMS, GOV_SYMS,
  sectorPbDr, sectorPeDr, govPbDr, govPeDr, sectorPbPost, POST, shortName, pbRaw, pbBull, pbBear, pbGov, pbPost, peRep, rating, ST, minDate, fwdPb, eps26Core } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const r5 = v => Math.round(v / 5) * 5, tpAt = m => r5(m * bvSep28), up = v => pc((v / price - 1) * 100);
const d = s => { const [y, m] = s.split('-'); return `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const sd = s => { const [y, m, dd] = s.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = (s, k = 'pbVs') => `${shortName(s)} ${pc(P[s][k])}`;
const f1 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n1(v));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the answer depends on which HUDCO you think you own`,
  blocks: [
    ...streetBlocks('HUDCO', {
      rating, noOurEps: true,
      streetIntro: 'Government lenders are valued on **price to book value (P/B)**, and the one current broker note that states a basis does the same: Sharekhan (19-Feb-2026) says HUDCO "trades at 1.4x FY2028 BV" and its ₹260 target is ~1.9x FY28E book. DAM Capital\'s Aug-2025 initiation used 13x FY27E EPS (P/E) but is more than a year old. Fewer than two current notes disclose a method, so the choice of P/B rests on the convention for this group as much as on the street. We apply P/B to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E).',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})${s.stale ? ', stale' : ''}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Real, pre-sanctioned growth at a thinning margin; ROE ~16-17%; valuation sits between two regimes',
      streetSource: 'Sharekhan stock updates (PDFs, 21-Nov-2025 and 19-Feb-2026); HDFC Securities via HDFC Sky (PDF blocked, 403); DAM Capital via BusinessToday (22-Aug-2025). n.d. = not disclosed in the sources we saw',
      derivationIntro: `Rule: the stock's own one-year-forward P/B median since April 2021 (house series: every fifth weekly price, book rounded to 0.1x), times the median move of ten listed lenders' P/B against their own medians on ${ASOF_TXT}, rounded to 0.05x. No growth uplift and no blend with HUDCO's own de-rating. HUDCO's history has a clear break in Oct-2023; following the 1-Dec decision we publish on the rule and show the post-break window as a flagged sensitivity.`,
      derivation: [
        ['1. Its own history', `Forward P/B since Apr-2021: median ${fmPb.median.toFixed(1)}x (${fmPb.series.length} points; 25th-75th percentile ${PB21.p25.toFixed(1)}-${PB21.p75.toFixed(1)}x; low ${PB21.min.toFixed(1)}x in ${d(minDate(fwdPb, '2021-04-01', PB21.min))}, high ${PB21.max.toFixed(1)}x in ${d(minDate(fwdPb, '2021-04-01', PB21.max))}). Before Oct-2023: median ${PBpre.med.toFixed(1)}x (${PBpre.n} points, range ${PBpre.min.toFixed(1)}-${PBpre.max.toFixed(1)}x); since: ${PBpost.med.toFixed(1)}x (${PBpost.n} points, ${PBpost.min.toFixed(1)}-${PBpost.max.toFixed(1)}x). On ${ASOF_TXT}: ${n1(fwdPbNow)}x our FY28E book; ${n2(pbQ1)}x Jun-26 common book`, `Starting point: ${fmPb.median.toFixed(1)}x, which sits at the seam between the two regimes`],
        ['2. Sector move (ten lenders)', `Trailing P/B vs own median since 30-Sep-2021: ${DR_SYMS.map(s => drTxt(s)).join(', ')}; median ${n1(sectorPbDr)}% (Team A figure −4.5%; reproduced)`, `${fmPb.median.toFixed(1)}x × ${(1 + sectorPbDr / 100).toFixed(3)} = ${n2(pbRaw)}x ≈ **${pbMult}x Sep-28E book**`],
        ['3. Government financiers (sensitivity)', `${GOV_SYMS.map(s => drTxt(s)).join(', ')}; median ${n1(govPbDr)}% (P/E: ${n1(govPeDr)}%). HUDCO itself ${pc(P.HUDCO.pbVs)}`, `${n2(pbGov)}x → ₹${n0(tpAt(pbGov))} (${up(tpAt(pbGov))}); not used`],
        ['4. Regime break (flagged)', `Post-break window (since ${d(POST)}): own median ${PBpost.med.toFixed(1)}x × ten lenders' move vs their own medians over the same window (${n1(sectorPbPost)}%)`, `${n2(pbPost)}x → ₹${n0(tpAt(pbPost))} (${up(tpAt(pbPost))}); not used`],
        ['5. Returns', `ROE ~16-17% (FY27-29E) vs ${n1(V.ke)}% cost of equity; justified P/B = (15 − 8) ÷ (${n1(V.ke)} − 8) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support ~1.4x, close to the base multiple'],
        ['6. Street', 'Sharekhan: stock at 1.4x FY28E book, target ~1.9x (Feb-2026)', `Our ${pbMult}x is below the only current street multiple`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; book on common equity (perpetuals as debt from FY26); peers from Screener P/B and P/E charts scaled to the NSE close; GAM Research.`,
      history: { field: 'bvps', from: '2016-04-01', median: fmPb.median, label: `Median since 2021: ${fmPb.median.toFixed(1)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 2, min: 0 },
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: ${PE21.med.toFixed(1)}x median forward P/E since 2021 on EPS before the FY26 one-offs (FY26 at ₹${n1(eps26Core)}) × the ten lenders' P/E move ${n1(sectorPeDr)}%) gives ₹${n0(peV)}. Justified P/B gives ₹${n0(jpbV)} and residual income ₹${n0(riV)}. All three sit within ~₹30 of the target, and all three are below the post-2023 trading range: the market of 2024-25 paid for growth that the margin has not delivered. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income), in line with what HUDCO earns. The stock is fairly priced on its fundamentals; the upside in our base case is book growth.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity rows (not used for the target)', head: ['Case', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base (rule)**', `${pbMult}x Sep-28E book`, '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', 'Own median since Apr-2021 × ten-lender P/B move'] },
      ['Government-financier factor', `${pbGov}x`, n0(tpAt(pbGov)), up(tpAt(pbGov)), `PFC, REC, IRFC median ${n1(govPbDr)}%: closer business peers; only three names`],
      ['Post-break window (flagged)', `${pbPost}x`, n0(tpAt(pbPost)), up(tpAt(pbPost)), `Since ${d(POST)} only: assumes the 2024-26 regime is the new normal`],
      ['Pre-break window', `${n2(PBpre.med * (1 + sectorPbDr / 100))}x`, n0(r5(PBpre.med * (1 + sectorPbDr / 100) * bvSep28)), up(r5(PBpre.med * (1 + sectorPbDr / 100) * bvSep28)), 'Apr-2021 to Sep-2023: flat book, NPA clean-up'],
      ['P/E on reported FY26 EPS', `${peRep}x`, n0(r5(peRep * epsSep28)), up(r5(peRep * epsSep28)), `Median since 2021 on reported EPS: ${PE21rep.med.toFixed(1)}x (same as on clean EPS)`],
      ['P/E, post-break window', `${Math.round(PEpost.med * (1 + sectorPeDr / 100) * 2) / 2}x`, n0(r5(Math.round(PEpost.med * (1 + sectorPeDr / 100) * 2) / 2 * epsSep28)), up(r5(Math.round(PEpost.med * (1 + sectorPeDr / 100) * 2) / 2 * epsSep28)), `Since ${d(POST)}: ${PEpost.med.toFixed(1)}x × ${n1(sectorPeDr)}%`],
    ], source: 'GAM Research. Values = multiple × our Sep-28E book (₹' + n1(bvSep28) + ') or EPS (₹' + n1(epsSep28) + '), rounded to ₹5.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (75th percentile of forward P/B since 2021 × sector factor).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Book +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; spread ~1.9-2.0%; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; no write-backs; ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (25th percentile × sector factor), the pre-2023 level: the market goes back to valuing HUDCO as a no-growth PSU.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'n2', colFmt: 'inr1', corner: 'P/B (x) \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Sector factor: lenders' trailing P/B and P/E vs own median since 30-Sep-2021, at the ${ASOF_TXT} close`, head: ['Company', 'Set', 'P/B (x)', 'Median P/B', 'Move', 'P/E (x)', 'Median P/E', 'Move', 'ROE FY26'], rows: [...DR_SYMS, ...GOV_SYMS, 'HUDCO'].map(s => P[s]).map(p => [p.symbol === 'HUDCO' ? '**HUDCO**' : shortName(p.symbol), DR_SYMS.includes(p.symbol) ? 'Ten lenders' : GOV_SYMS.includes(p.symbol) ? 'Gov. financiers' : '–', f1(p.pb), f1(p.pbMed), p.pbVs != null ? pc(p.pbVs) : 'n.a.', f1(p.pe), f1(p.peMed), p.peVs != null ? pc(p.peVs) : 'n.a.', p.roe != null && Number.isFinite(p.roe) ? `${n1(p.roe)}%` : 'n.a.']).concat([['**Median, ten lenders**', '', '', '', `**${pc1(sectorPbDr)}**`, '', '', `**${pc1(sectorPeDr)}**`, ''], ['**Median, PFC / REC / IRFC**', '', '', '', `**${pc1(govPbDr)}**`, '', '', `**${pc1(govPeDr)}**`, '']]), source: `Screener.in P/B and P/E charts (weekly), scaled to the NSE close on ${ASOF_TXT}; medians of positive weekly points since 30-Sep-2021. HUDCO's Screener P/B uses reported book incl. perpetuals.` } },
  ],
};

module.exports = { valuation, ...require('./HUDCO.part6b') };
