// UCO Bank report, part 6: valuation (street table, multiple derivation with the PSU-set move, sensitivity rows incl. the
// float overhang and the post-QIP window, forward P/B and P/E charts, scenarios, grids, PSU peers). Risks etc. in part6b.
const X = require('./UCOBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, x2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB, PBraw, PB21, PE, peak, mv22, mv21, PBpost, mvPost, pbUnder, tpUnder, fwdPb, fwdPbRaw, fwdPe, now, PEERS, sens, rating, HS, tpAt, tpDil, dilBook, QIP } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const usable = PEERS.filter(p => p.usable);
const r05 = v => Math.round(v * 20) / 20;
const sensRow = (name, mult, note) => [name, `${x2(mult)}x`, `₹${n0(tpAt(mult))}`, pc((tpAt(mult) / price - 1) * 100), note];
const S = k => sens.find(s => s.k.startsWith(k));
const ovMove = (P.IOB.mv22 + P.CENTRALBK.mv22) / 2, ovMult = PB.med * (1 + ovMove / 100);
const SPm = X.M.forecast.dcf.sensPrimary.metrics;
const since = '2018-04-01', cut = a => a.filter(x => x[0] >= since);

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; we would underwrite nearer ₹${tpUnder} until the float overhang clears`,
  blocks: [
    ...streetBlocks('UCOBANK', {
      rating, noOurEps: true,
      streetIntro: `PSU banks are valued on **price to (adjusted) book**, and the one broker that covers UCO does so: HDFC Securities 0.98x FY28E adjusted book. We apply our multiple to our own book (capital + reserves, ₹${n2(X.bvps26)} at Mar-26) rolled to Sep-28E (half FY28E, half FY29E: ₹${n2(bvSep28)}), consistently with our own price history on the same book. The bank's reported book (₹${n2(X.Q1.bvpsReported)} at Jun-26) is narrower, so our multiples read lower than the street's for the same price.`,
      street: [[`${HS.broker} (26-Jul-2026)`, HS.rating, HS.tp, HS.method, HS.multiple, HS.on, HS.thesis]],
      ourThesis: 'Clean, well-capitalised and growing, but ROE ~11-12% and a large float sale ahead; the rule gives BUY, we would underwrite less',
      streetSource: 'HDFC Securities retail research, Pick of the Week (26-Jul-2026). The only dated broker target found (coverage gap).',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; PSU-bank set note at the top of SBIN.ctx.js): own one-year-forward P/B median × the PSU set's P/B move, on Sep-28E book. Three UCO-specific steps. (1) Window: UCO lost money in FY16-FY20 and FY21 EPS was ₹0.17 (trailing P/E up to ~114x), so under the turnaround rule the own window starts on 1-Apr-2022 (the April after FY22, the first full recovery year, when the bank also left PCA) and is paired with the set's move over the same window. (2) The Mar-2025 QIP (${QIP.shares} cr shares at ₹${QIP.price}, ₹${n0(QIP.proceeds)} cr, opened ${QIP.open}) is neutralised as in GODREJPROP: before it, the proceeds are added to market value and, where the forward book is pre-issue, to book. (3) UCO is screened out of the set's move (SBIN.psuset.js), so it uses all eleven usable members; Central Bank is excluded for its FY21 loss.`,
      derivation: [
        ['1. Own history', `Forward P/B (price ÷ next-but-one March book, weekly closes): median ${x2(PB.med)}x since Apr-2022 on the QIP-neutral series (${x2(PBraw.med)}x unadjusted; 25th-75th percentile ${x2(PB.p25)}-${x2(PB.p75)}x); ${x2(PB21.med)}x since Apr-2021; ${x2(PBpost.med)}x since the QIP (Apr-2025); peak ${x2(peak[1])}x (${peak[0]}, the low-float PSU rally); ${x2(now.fwdPb)}x on ${ASOF_TXT}`, `Starting point: ${x2(PB.med)}x`],
        ['2. PSU-set move (same window)', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2022 for the eleven usable members: median ${pc1(mv22.move)} (range ${pc1(Math.min(...usable.map(p => p.mv22)))} to ${pc1(Math.max(...usable.map(p => p.mv22)))}). Since Apr-2021: ${pc1(mv21.move)}`, `${x2(PB.med)}x × ${(1 + mv22.move / 100).toFixed(3)} = ${x2(PB.med * (1 + mv22.move / 100))}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `ROE {{F.roe.0|pct}} (FY27E, after the DTA charge) / {{F.roe.1|pct}} / {{F.roe.2|pct}} vs a ${n1(V.ke)}% cost of equity; advances +16% / +14% / +13%`, 'Returns argue for a multiple below 1x; we do not adjust the base (§7c), see cross-checks'],
        ['4. Peers', `Bank of Baroda ${x2(P.BANKBARODA.pb)}x (FY26 ROE ${n1(P.BANKBARODA.roe)}%), PNB ${x2(P.PNB.pb)}x (${n1(P.PNB.roe)}%), Bank of India ${x2(P.BANKINDIA.pb)}x (${n1(P.BANKINDIA.roe)}%), IOB ${x2(P.IOB.pb)}x (${n1(P.IOB.roe)}%), Central Bank ${x2(P.CENTRALBK.pb)}x (${n1(P.CENTRALBK.roe)}%); UCO ${x2(P.UCOBANK.pb)}x with ROE ${n1(P.UCOBANK.roe)}%`, 'UCO trades in line with PSU banks earning 12-13% ROE although it earns 8.6%'],
        ['5. Street', `One target: ₹${HS.tp} = ${x2(HS.tp / bvSep28)}x our Sep-28E book`, `Our ${pbMult}x is above the only broker`],
      ],
      derivationSource: 'Screener.in prices (weekly closes plus the 30-Sep-2026 NSE close); book per share from the model; SBIN.psuset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with a ${AS.valuation.sustainableRoe}% long-run ROE, ${AS.valuation.g}% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)}x, ₹${n0(jpbV)}; residual income (ROE fading to 12%) gives ₹${n0(riV)}. Both sit close to today's ₹${n2(price)}: at this price the market is already paying for an ROE of ~{{dcf.impliedRoe|pct}} in the long run, above what UCO has earned. P/E (${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}; own forward median since Apr-2022, no sector factor) gives ₹${n0(peV)}, far higher, because UCO's P/E history was set when earnings were tiny and the market priced recovery: we give it no weight. The rule's ${pbMult}x assumes the stock returns to its post-2022 average rating against the set; the returns-based checks say that needs ROE well above our forecasts.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2022, QIP-neutral, × set move**', `**${x2(pbMult)}x**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', 'Turnaround rule + share-issue rule'] },
      ...sens.map(s => sensRow(s.k, r05(s.mult), `${x2(s.own)}x × ${pc1(s.move)}`)),
      sensRow('Post-QIP window (since 1-Apr-2025) × same-window move', pbUnder, `${x2(PBpost.med)}x × ${pc1(mvPost)}: after the low-float rally; **the value we would underwrite**`),
      sensRow('Float-overhang peers\' move (IOB, Central Bank)', r05(ovMult), `${x2(PB.med)}x × ${pc1(ovMove)}: the two other PSU banks still far from 25% float`),
      sensRow(`After a QIP to 25% float (${pc1(dilBook)} on book)`, pbMult * (1 + dilBook / 100), `Same ${pbMult}x on diluted book: ~₹${tpDil}`),
    ], source: 'GAM Research; multiples on Sep-28E book, rounded to 0.05x (QIP row unrounded)' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: 'Price ÷ next-but-one March book (x); QIP-neutral before Mar-2025 (orange line = our multiple)', x: cut(fwdPb).map(x => x[0]), series: [{ name: 'Forward P/B', values: cut(fwdPb).map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Unadjusted', values: cut(fwdPbRaw).map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB.med * 100) / 100, text: `Median since Apr-2022: ${x2(PB.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(now.fwdPe)}x now vs ${n1(PE.med)}x median since Apr-2022`, unit: 'Price ÷ next full-year EPS (x)', x: cut(fwdPe).map(x => x[0]), series: [{ name: 'Forward P/E', values: cut(fwdPe).map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PE.med * 10) / 10, text: `Median since Apr-2022: ${n1(PE.med)}x` }], source: 'Screener.in prices and EPS; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${X.pbBull}x (own 75th percentile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +16% / +14% / +13%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE ~11-12% from FY28E; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${X.pbBear}x (own 25th percentile × set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...SPm.map((b, i) => `${['Bear', 'Base', 'Bull'][i]} ₹${n1(b)}`)], rows: [0.8, 0.9, pbMult, 1.2, 1.35].map(m => (m === pbMult ? { hl: true, cells: [`**${x2(m)}x**`, ...SPm.map(b => `**₹${n0(m * b)}**`)] } : [`${x2(m)}x`, ...SPm.map(b => `₹${n0(m * b)}`)])), source: 'GAM Research (engine grid steps 0.5x, too coarse for a ~1x bank; rebuilt in 0.1-0.15x steps)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${AS.valuation.g}%` },
    ] },
    { exhibit: { type: 'table', title: `PSU banks at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2022', 'vs median', 'ROE FY26', 'ROA FY26', 'In the set?'], wide: [6], rows: PEERS.map(p => [p.sym === 'UCOBANK' ? '**UCO Bank**' : p.name, x2(p.pb), x2(p.med22), pc1(p.mv22), `${n1(p.roe)}%`, `${n2(p.roa)}%`, p.usable ? 'Yes' : `No: ${p.excluded || 'screened out'}`]), source: 'SBIN.psuset.js (Screener book value series, exact NSE closes); ROE/ROA from Screener FY26 net profit on average equity / total assets' } },
  ],
};

module.exports = { valuation, ...require('./UCOBANK.part6b') };
