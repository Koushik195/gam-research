// Sammaan Capital report, part 6: valuation (street table, multiple derivation, own forward P/B chart, cross-checks,
// what the price assumes, scenarios, sensitivities incl. the post-IHC regime row, peers). Risks etc. in part6b.
const X = require('./SAMMAANCAP.ctx');
const { streetBlocks } = require('./valuation-blend');
const { ratingFor } = require('../../src/ratings');
const { F, V, AS, SC, fin, fi, n0, n1, n2, pc, pc1, ASOF_TXT, price, mcap, mv, pbMult, bvSep28, peMult, epsSep28, HPB, HPB_PRE, byFy, PB5, SENS, PEM, fmPe, fwdPbChart,
  PEERS, P, shortName, rating, ST, tpAt, tpIhc, NOWARR, trailPb, bvJun26, fwdPbNow } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const peMv = (() => { const v = X.PE5.rows.map(r => r.move).sort((a, z) => a - z), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; })();
const f5 = SENS[0].f, fy = Object.fromEntries(byFy.map(([y, m, n]) => [y, m]));
const histChart = { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: `Price ÷ book value per share of the next March but one (x); median since Apr-2021 ${n2(HPB.med)}x`, x: fwdPbChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPbChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median: ${n2(HPB.med)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; book value per share (actual to FY26, GAM FY27-28E); exact book, not Screener\'s rounded P/B; last point = 30-Sep-2026 close' };
const withHist = blocks => blocks.map(bk => (bk.exhibit && bk.exhibit.type === 'hbar' && /cross-checks vs the share price/.test(bk.exhibit.title) ? { pair: [histChart, bk.exhibit] } : bk));
const mPb = AS.valuation.blend.methods[0].multiple;
const metOf = c => (c === 'base' ? bvSep28 : SC[c].blend.methods.find(m => m.key === 'pb').metric);
const grid = [0.3, 0.4, 0.45, 0.5, 0.6, 0.7, 0.8, 0.9].map(m => [`${m.toFixed(2)}x`, ...['bear', 'base', 'bull'].map(c => `₹${n0(Math.round(m * metOf(c) / 5) * 5)}`)]);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; every intrinsic cross-check is below the price`,
  blocks: [
    ...withHist(streetBlocks('SAMMAANCAP', {
      rating, noOurEps: true,
      streetIntro: `Lenders, and housing-finance companies in particular, are valued on **price to book value (P/B)**. The one broker with a dated target (Ventura, Buy ₹${ST[0].tp}) does not disclose its method in anything we could read. P/E is a weak yardstick here: FY25-FY26 were losses and FY27-FY28 profit is mostly recoveries. We value Sammaan on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), after the warrants convert.`,
      street: ST.map(s => [`${s.broker} (2-Sep-2026)`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', 'A turnaround story taking shape (title; note login-gated)']),
      ourThesis: 'Clean balance sheet, but core lending loses money until FY29E and ROE stays far below the cost of equity',
      streetSource: 'Trendlyne research-report list (Ventura, 2-Sep-2026). n.d. = method not disclosed in the sources we saw. Prabhudas Lilladher (29-May-2026) is not rated.',
      derivationIntro: `We start from the stock's own one-year-forward P/B since April 2021 (on exact book value, because Screener's P/B chart is rounded to 0.1x). The turnaround rule does not apply: earnings fell into losses (FY25-FY26), and the first post-loss year (FY27) is incomplete. P/B has no trough years to leave out, since book stayed positive. Then we adjust for how far housing-finance stocks had de-rated by ${ASOF_TXT}.`,
      derivation: [
        ['1. Its own history', `Forward P/B median since Apr-2021: **${n2(HPB.med)}x** (25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x; range ${n2(HPB.min)}-${n2(HPB.max)}x; ${HPB.n} points). By year: FY22 ${n2(fy.FY22)}x, FY23 ${n2(fy.FY23)}x, FY24 ${n2(fy.FY24)}x, FY25 ${n2(fy.FY25)}x, FY26 ${n2(fy.FY26)}x, FY27 to date ${n2(fy.FY27)}x. On ${ASOF_TXT} ${n2(fwdPbNow)}x our FY28E book`, `Starting point: ${n2(HPB.med)}x`],
        ['2. Sector move', `Trailing P/B vs five-year median on ${ASOF_TXT}, six listed HFCs (exact book): ${PB5.rows.map(r => `${shortName(r.s)} ${pc(r.move)}`).join(', ')}; median **${pc1(f5)}**. Aadhar and Bajaj Housing are too recently listed. Sammaan itself ${pc(P.SAMMAANCAP.pbVs)} (re-rated on the IHC deal)`, `${n2(HPB.med)}x × ${(1 + f5 / 100).toFixed(3)} ≈ ${n2(HPB.med * (1 + f5 / 100))}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `The window priced ROE of ~6.5% (FY23-FY24), then losses; we forecast ${n1(F.roe[0])}-${n1(F.roe[2])}% for FY27-29E with AUM growth of 22-28% instead of a shrinking book. Faster growth at a lower ROE is not a better regime for a lender earning below its cost of equity`, 'No adjustment'],
        ['4. Peers', `Trailing P/B: LIC Housing ${n2(P.LICHSGFIN.pb)}x (ROE ${n1(P.LICHSGFIN.roe)}%), PNB Housing ${n2(P.PNBHOUSING.pb)}x (${n1(P.PNBHOUSING.roe)}%), Can Fin ${n2(P.CANFINHOME.pb)}x (${n1(P.CANFINHOME.roe)}%), Poonawalla ${n2(P.POONAWALLA.pb)}x (${n1(P.POONAWALLA.roe)}%); Sammaan ${n2(trailPb)}x Jun-26 book (FY26 ROE ${n1(P.SAMMAANCAP.roe)}%)`, `Even LIC Housing, with a ~14% ROE, trades at ${n2(P.LICHSGFIN.pb)}x; ${pbMult}x for a 4-5% ROE is consistent`],
        ['5. Returns', `Justified P/B = (ROE − g) ÷ (Ke − g) = (${AS.valuation.sustainableRoe} − ${V.g}) ÷ (${n1(V.ke)} − ${V.g}) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)}), on a long-run ROE of ${AS.valuation.sustainableRoe}%, above anything we forecast to FY29E`, 'The upper bound of what the fundamentals support'],
        ['6. Street', `Ventura ₹${ST[0].tp} ≈ ${n1(ST[0].tp / bvJun26)}x Jun-26 book and ${n1(ST[0].tp / bvSep28)}x our Sep-28E book; method not disclosed`, 'Not usable as a multiple'],
      ],
      derivationSource: `Screener.in prices and balance sheets to ${ASOF_TXT}; SAMMAANCAP.mult.js (exact-book series); GAM Research. The forward series uses book of the next March but one (12-23 months ahead), the same horizon as our Sep-28E book.`,
      crossNote: `**What the cross-checks tell us.** All four methods sit below the share price. Justified P/B gives ₹${n0(jpbV)} and residual income ₹${n0(riV)}, at a ${n1(V.ke)}% cost of equity (beta 1.4, the stock's history of drawdowns). P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: the ${fmPe.median}x forward median outside trough years × the HFCs' ${pc1(peMv)} P/E move) gives ₹${n0(peV)}, a weak check because the EPS is mostly recoveries. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income): close to the company's FY29 projection of 16.9%, and three times ours.`,
    })),
    { h: 'The post-IHC re-rating: a flagged sensitivity, not our base' },
    { exhibit: { type: 'table', title: 'How the window and peer set change the multiple', head: ['Basis', 'Own median', 'Sector move', 'Multiple', 'Target', 'Rating'], wide: [0], rows: SENS.map((s, i) => {
      const tp = tpAt(s.m), cells = [s.k, `${n2(s.med)}x`, pc1(s.f), `${s.m.toFixed(2)}x`, `₹${n0(tp)}`, ratingFor((tp / price - 1) * 100)];
      return i === 0 ? { hl: true, cells: cells.map(c => `**${c}**`) } : cells;
    }), source: 'SAMMAANCAP.mult.js; GAM Research. Post-IHC window: 11 points since 2-Oct-2025; HFC move over the same window on eight HFCs incl. Aadhar and Bajaj Housing.' } },
    { p: `Since IHC's deal was announced (2-Oct-2025), the stock has traded at a median ${n2(SENS[1].med)}x forward book: the market has re-rated it as a sponsored lender. If that window is the right one, the multiple is ${SENS[1].m}x and the value ₹${n0(tpIhc)} (${ratingFor((tpIhc / price - 1) * 100)}). We do not use it as the base because eleven points over a year that included a ₹7,145 cr loss are not a cycle, and the house rule uses the full five-year window unless a turnaround rule applies. It is the strongest argument against our SELL, and the reason we say below what we would actually underwrite.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${mPb.bull}x (75th percentile of the own series × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; cost of funds {{F.costOfFunds.0|pct}} → {{F.costOfFunds.2|pct}}; recoveries ₹${n0(AS.otherIncome.reduce((a, c) => a + c, 0))} cr over three years; warrants exercised at ₹139; ROE {{F.roe.0|pct0}} → {{F.roe.2|pct0}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${mPb.bear}x (25th percentile × the sector move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book', head: ['P/B', 'Bear book', 'Base book', 'Bull book'], rows: grid, source: `GAM Research; Sep-28E book ₹${n1(metOf('bear'))} / ₹${n1(bvSep28)} / ₹${n1(metOf('bull'))}` },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${V.g}%, book at Sep-27E` },
    ] },
    { p: `**How sensitive the rating is.** Each 0.05x moves the target by ~₹${n0(bvSep28 * 0.05)}. The SELL holds up to ~0.6x (₹${n0(tpAt(0.6))}, still below the −5% line at ₹${n0(price * 0.95)}); HOLD needs ~${n2(price * 0.95 / bvSep28)}x and BUY ~${n2(price * 1.15 / bvSep28)}x, above the post-IHC median. Without the warrants book per share is higher and the target ₹${n0(NOWARR.tp)}.` },
    { exhibit: { type: 'table', title: 'Housing-finance companies and other lenders at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'P/B (x)', 'vs 5-yr median P/B', 'P/E (x)', 'ROE FY26', 'ROA FY26'], rows: PEERS.map(p => {
      const me = p.symbol === 'SAMMAANCAP';
      return [me ? '**Sammaan Capital**' : shortName(p.symbol), n0(me ? mcap : p.mcapCr), n2(me ? trailPb : p.pb), p.pbVs != null ? pc(p.pbVs) : 'n.m.', me || p.pe == null ? 'n.m.' : n1(p.pe), p.roe != null ? `${n1(p.roe)}%` : 'n.a.', p.roa != null ? `${n2(p.roa)}%` : 'n.a.'];
    }), source: `Screener.in (consolidated where available); trailing P/B on exact book, scaled to the NSE close on ${ASOF_TXT}; ROA on total assets. Sammaan: market value on Jun-26 fully paid shares; P/B on Jun-26 book; P/E not meaningful (trailing loss). Aadhar and Bajaj Housing listed in 2024 (no five-year median).` } },
  ],
};

module.exports = { valuation, ...require('./SAMMAANCAP.part6b') };
