// REC Ltd report, part 6: valuation (street table, multiple derivation, own forward P/B chart, cross-checks,
// scenarios, own sensitivity grid, the sector-factor sensitivities and the peer table). Risks etc. in part6b.
const X = require('./RECLTD.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, SC, n0, n1, n2, pc, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PBF, PBpost, PBpre, PB12, PEF, PEX, fmPb, fwdPb, fwdPbNow, fwdPeNow, trailPb, trailPbJun,
  PEERS, P, DR_SYMS, GF_SYMS, secPb5, secPe5, secPbP, govPb5, govPe5, govPbP, shortName, tpAt, sens, swap, rating, ST, shortDate, onSep28, mosl, emkay, MU, buyBelow, sellAbove } = X;

const drTxt = (s, k) => `${shortName(s)} ${pc(P[s][k])}`;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const bk = { bear: SC.bear.blend.methods[0].metric, base: bvSep28, bull: SC.bull.blend.methods[0].metric };
const histChart = { type: 'line', title: `One-year-forward P/B since Apr-2021: our ${pbMult.toFixed(2)}x vs history`, unit: 'Price ÷ next full-year book value per share (x)', x: fwdPb.map(x => x[0]), series: [{ name: 'Forward multiple', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBF.med, text: `Median since Apr-21: ${n2(PBF.med)}x` }, { v: PBpost.med, text: `Since Sep-23: ${n2(PBpost.med)}x`, color: '#7a7a7a' }, { v: pbMult, text: `Our target: ${pbMult.toFixed(2)}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices and the NSE close on 30-Sep-2026; book value per share (post-bonus basis); GAM estimates FY27-28E.' };
const withHist = blocks => blocks.map(b => (b.exhibit && b.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(b.exhibit.title) ? { pair: [histChart, b.exhibit] } : b));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult.toFixed(2)}x Sep-28E book gives {{dcf.tp|inr}}; every intrinsic check is higher, the P/E check lower`,
  blocks: [
    ...withHist(streetBlocks('RECLTD', {
      rating, noOurEps: true,
      streetIntro: `Both brokers with a dated note and a disclosed method value REC on **price to book value (P/B) on FY28E book**: Motilal Oswal 1.1x, Emkay 1.2x (adjusted book). P/B suits a lender whose earnings are mostly a return on a steadily compounding book. We use the same method on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E, ₹${n0(bvSep28)}), ~6% larger than FY28E book, so our multiple reads lower for the same price. Targets are as they stood on ${ASOF_TXT}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, `${s.multiple}x`, s.on, s.thesis]),
      ourThesis: 'High ROE, no growth, policy-driven: cheap at 0.73x forward book even after a de-rating',
      streetSource: 'Motilal Oswal (25-Jul-2026), Emkay (26-Jul-2026). Morgan Stanley cut estimates on 20-Aug-2026 without a public target; no other notes dated Jul-Sep 2026 found.',
      derivationIntro: `House rule: REC's own one-year-forward P/B median since Apr-2021, times the move in listed lenders' P/B against their own five-year medians (the sector factor), rounded to 0.05x. We use every weekly close (${PBF.n} points); the house forward series (every fifth close) gives ${fmPb.median}x and the same ${pbMult.toFixed(2)}x after the factor. **Flag:** the window spans a regime break. REC traded at ${n2(PBpre.med)}x forward book before Sep-2023 (stressed assets, the PSU discount) and ${n2(PBpost.med)}x after the 2023-24 re-rating of government financiers. As agreed (WORK-SPLIT, 1-Dec), we publish on the rule as written and show the post-break window as a sensitivity below.`,
      derivation: [
        ['1. Its own history', `Forward P/B: **median ${n2(PBF.med)}x since Apr-2021** (25th-75th percentile ${n2(PBF.p25)}-${n2(PBF.p75)}x; range ${n2(PBF.min)}-${n2(PBF.max)}x); ${n2(PBpre.med)}x before Sep-2023, ${n2(PBpost.med)}x since; ${n2(PB12.med)}x over the last 12 months; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${n2(PBF.med)}x`],
        ['2. Sector move', `Ten listed lenders' trailing P/B on ${ASOF_TXT} vs their own five-year medians: ${DR_SYMS.map(s => drTxt(s, 'pbVs5')).join(', ')} (median **${pc(secPb5)}**, reproducing the shared −4.5%)`, `${n2(PBF.med)}x × ${(1 + secPb5 / 100).toFixed(3)} = ${n2(PBF.med * (1 + secPb5 / 100))}x ≈ **${pbMult.toFixed(2)}x Sep-28E book**`],
        ['3. Growth', `The street pays 1.1-1.2x with EPS growth of ~2-5% a year to FY28E; we forecast ${n1((F.eps[1] / F.eps[0] - 1) * 100)}% and ${n1((F.eps[2] / F.eps[1] - 1) * 100)}% for FY28-29E`, 'No case for a premium to history'],
        ['4. Government financiers', `Trailing P/B: PFC ${n2(P.PFC.pb)}x (ROE ${n0(P.PFC.roe)}%), HUDCO ${n2(P.HUDCO.pb)}x (${n0(P.HUDCO.roe)}%), IRFC ${n2(P.IRFC.pb)}x (${n0(P.IRFC.roe)}%); REC ${n2(P.RECLTD.pb)}x (${n0(P.RECLTD.roe)}%)`, `${pbMult.toFixed(2)}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: in line with PFC, below HUDCO and IRFC`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(V.ke)}% cost of equity: justified P/B (16 − 8) ÷ (${n1(V.ke)} − 8) = ${n2(V.justifiedPb)}x (₹${n0(jpbV)})`, 'Fundamentals support well above book; the market does not pay it'],
        ['6. Street', `Motilal Oswal 1.1x FY28E (= ${n2(onSep28(1.1))}x our Sep-28E book; its ₹${mosl.tp} = ${n2(mosl.tp / bvSep28)}x), Emkay 1.2x (₹${emkay.tp} = ${n2(emkay.tp / bvSep28)}x)`, `Our ${pbMult.toFixed(2)}x is ~0.15-0.2x below the street on the same book`],
      ],
      derivationSource: `Screener.in (prices; peers' P/B and P/E history to ${ASOF_TXT}, scaled to the NSE close), broker notes, GAM Research.`,
      crossNote: `**What the cross-checks tell us.** The intrinsic methods are far above the target: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)} (${n1(V.ke)}% cost of equity, 16% long-run ROE). At ₹${n0(price)} the market prices a long-run ROE of only ~{{dcf.impliedRoe|pct}}: it expects the government, banks and borrowers to compete REC's excess return away, and it discounts the merger. P/E, derived the same way (${n2(PEF.med)}x median forward P/E since Apr-2021 × the lenders' P/E move ${pc(secPe5)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}), gives ₹${n0(peV)}, ${pc((peV / V.tp - 1) * 100)} vs the target, because REC's 2021-22 P/E of 2-3x drags the median down. We keep the market's method, P/B, for the target.`,
    })),
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MU.bull}x (75th percentile of REC's own forward P/B since Apr-2021 × the sector factor) on bull Sep-28E book ₹${n0(bk.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Book +${F.aumGrowth.map(v => n0(v)).join('/')}%; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost 20bp from FY28E; ROE ~{{F.roe.1|pct}}; ${pbMult.toFixed(2)}x Sep-28E book ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MU.bear}x (25th percentile × the factor: the 2021-22 trough) on bear book ₹${n0(bk.bear)}.`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹ per share)', head: ['P/B (x)', `Bear book ₹${n0(bk.bear)}`, `Base book ₹${n0(bk.base)}`, `Bull book ₹${n0(bk.bull)}`], rows: [0.45, 0.6, 0.7, 0.85, 1.0, 1.1].map(m => [m === pbMult ? `**${m.toFixed(2)}x (base)**` : `${m.toFixed(2)}x`, n0(Math.round(m * bk.bear / 5) * 5), n0(Math.round(m * bk.base / 5) * 5), n0(Math.round(m * bk.bull / 5) * 5)]), source: 'GAM Research. (The Excel model\'s own grid steps ±0.5x and is not meaningful below 1x.)' } },
    ...require('./RECLTD.part6s').blocks,
  ],
};

module.exports = { valuation, ...require('./RECLTD.part6b') };
