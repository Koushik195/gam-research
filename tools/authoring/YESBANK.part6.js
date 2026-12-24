// Yes Bank report, part 6: valuation (street table, multiple derivation with the bank-set move, sensitivity rows,
// forward P/B and P/E charts, cross-checks, the value we would underwrite, scenarios, peers). Built without
// streetBlocks because its tables round to whole rupees (a ₹21 stock needs one decimal). Risks etc. in part6b.
const X = require('./YESBANK.ctx');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB22, PB22raw, PB21, PBsmbc, PB12, fwdPb, fwdPbRaw, fwdPe, PE25,
  fwdPbNow, trailPbNow, PEERS, USABLE, mv22, mv21, mvSmbc, mv12, sens, rating, ST, shortDate, tpMed, tpAt, underwrite, IS, SM } = X;
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const BM = V.blend.methods, idx = k => BM.findIndex(m => m.key === k);
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const m22 = s => (P[s].pb / P[s].med22 - 1) * 100;
const mvTxt = syms => syms.map(s => `${P[s].name.replace(/ Bank| Small Finance|Ltd/g, '').trim()} ${pc1(m22(s))}`).join(', ');
const sensRow = s => [s.name, `${x2(s.mult)}x`, `₹${n1(s.tp)}`, pc(s.up), `${s.why}; own ${x2(s.base)}x × ${pc1(s.move)}`];
const vl = k => `{{dcf.blend.methods.${idx(k)}.value|inr1}}`, vb = (sc, k) => `{{scen.${sc}.blend.methods.${idx(k)}.value|inr1}}`;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the house rule gives ${pbMult}x Sep-28E book = {{dcf.tp|inr1}}; we would underwrite ~₹${n1(underwrite)}`,
  blocks: [
    { h: 'How the street values Yes Bank' },
    { p: `Brokers that disclose a method value Yes Bank on **price to book or adjusted book**: JM Financial 1.1x FY28E book, Nomura 1.1x Mar-28 book, ICICI Securities P/ABV (1.1x FY28E in April), Goldman Sachs P/B. Adjusted book (book less net NPAs) is within ~1.5% of book (net NPAs ~₹680 cr by our arithmetic against ₹${n0(X.Q1.netWorth)} cr of equity), so we use book. None anchors on SMBC's ₹${SM.price} purchase price, which bought a minority stake without control. We apply the multiple to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Targets as they stood on ${ASOF_TXT}.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, n1(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research (house rule)**', `**${rating}**`, '**{{dcf.tp|n1}}**', '**P/B**', `**${pbMult}x**`, '**Sep-28E**', 'Own median since the turnaround × the bank set\'s re-rating (flagged)'] },
      { cells: ['GAM Research (what we would underwrite)', '–', n1(underwrite), 'P/B', `${x2(sens.last12.mult)}x`, 'Sep-28E', 'Last 12 months\' own multiple × same-window set move'] },
    ], source: 'JM Financial (19-Jul-2026, original note); Business Today (20-Jul, 22-Jul and 21-Aug-2026, citing broker notes and Bloomberg); DSIJ (Ajcon Global, 4-Aug-2026). n.d. = not disclosed in the dated source we could read' } },
    { h: `Our target multiple: ${pbMult}x, and why` },
    { p: `House rule (PLAYBOOK §4/§7b; bank-set note at the top of FEDERALBNK.ctx.js): own one-year-forward P/B median × the bank set's P/B move, on Sep-28E book. Three Yes-specific steps. (1) Window: Yes Bank lost money in FY20 and FY21 and has been profitable since FY22, so under the 24-Nov turnaround rule the own window starts on 1-Apr-2022 (the April after the first full profit year) and is paired with the set's move over the same window; P/B has no trough years. (2) The Carlyle/Advent issue (Dec-2022) and the warrant conversion (FY25) are neutralised as in GODREJPROP/RBLBANK: before each tranche was paid its proceeds are added to market value and, where the forward book does not yet hold them, to book. (3) Yes Bank is one of the five distorted members (FY21 loss), so it is outside the usable set and uses all four usable banks.` },
    { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Forward P/B (all weekly closes, exact book): median ${x2(PB22.med)}x since Apr-2022 on the issue-neutral series (${x2(PB22raw.med)}x unadjusted; 25th-75th percentile ${x2(PB22.p25)}-${x2(PB22.p75)}x); ${x2(PB21.med)}x since Apr-2021; ${x2(PBsmbc.med)}x since the SMBC deal was announced; ${x2(PB12.med)}x in the last 12 months; ${x2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${x2(PB22.med)}x`],
      ['2. Bank-set move (same window)', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2022: ${mvTxt(USABLE)} (median ${pc1(mv22)}). Since Apr-2021: ${pc1(mv21)}. Excluded as distorted (set note): IDFC First, RBL, Bandhan, IndusInd and Yes Bank itself`, `${x2(PB22.med)}x × ${(1 + mv22 / 100).toFixed(3)} = ${x2(PB22.med * (1 + mv22 / 100))}x → **${pbMult}x** (nearest 0.05x)`],
      ['3. Growth and returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} FY27-29E vs a ${n1(V.ke)}% cost of equity; advances +15-16% a year`, 'Returns argue for a multiple below 1x; we do not adjust the base (§7c), see cross-checks'],
      ['4. Peers', `Federal ${x2(P.FEDERALBNK.pb)}x (FY26 ROE ${n1(P.FEDERALBNK.roe)}%), City Union ${x2(P.CUB.pb)}x (${n1(P.CUB.roe)}%), Karur Vysya ${x2(P.KARURVYSYA.pb)}x (${n1(P.KARURVYSYA.roe)}%), AU ${x2(P.AUBANK.pb)}x (${n1(P.AUBANK.roe)}%); Yes Bank ${x2(trailPbNow)}x Jun-26 book with ROE ${n1(P.YESBANK.roe)}%`, `${pbMult}x forward would put Yes Bank near peers earning 12-19% ROE`],
      ['5. Street', `~1.1x FY28E book (JM Financial, Nomura); median target ₹${n1(tpMed)} = ${x2(tpMed / bvSep28)}x our Sep-28E book`, 'Our rule-based multiple is ~45% above the street\'s'],
    ], source: 'Screener.in weekly prices plus the 30-Sep-2026 NSE close; book per share from the model; FEDERALBNK.bankset.js for the set; GAM Research' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2022, issue-neutral, × set move**', `**${x2(pbMult)}x**`, '**{{dcf.tp|inr1}}**', '**{{dcf.upside|chg}}**', 'Turnaround rule + share-issue rule'] },
      ...['unadjusted', 'since21', 'five', 'smbc', 'last12', 'noFactor', 'all', 'large', 'own'].map(k => sensRow(sens[k])),
    ], source: 'GAM Research; multiples on Sep-28E book, rounded to 0.05x' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: the rule's ${pbMult}x vs history`, unit: 'Price ÷ next full-year book (x); issue-neutral before each tranche (grey = unadjusted; orange line = the rule)', x: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2021-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Unadjusted', values: fwdPbRaw.filter(x => x[0] >= '2021-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, min: 0, lines: [{ v: Math.round(PB22.med * 100) / 100, text: `Median since Apr-2022: ${x2(PB22.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, underwrite value and cross-checks vs the price', unit: '₹ per share (base case)', x: ['P/B (house rule)', 'Last 12 months (underwrite)', 'P/E', 'Justified P/B', 'Residual income', 'Street median', 'Share price'], series: [{ name: 'Value', values: [V.tp, underwrite, Math.round(peV * 2) / 2, Math.round(jpbV * 2) / 2, Math.round(riV * 2) / 2, tpMed, price], fmt: 'n1' }], labels: 'all', highlight: 'P/B (house rule)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/B**', '**Target**', `Book Sep-28E ₹${n1(bvSep28)}`, `${pbMult}x (bull ${AS.valuation.blend.methods[0].multiple.bull}x, bear ${AS.valuation.blend.methods[0].multiple.bear}x)`, `**${vl('pb')}**`, '–', vb('bull', 'pb'), vb('bear', 'pb')],
      ['Justified P/B', 'Cross-check', 'Book Sep-27E', `${x2(V.justifiedPb)}x (justified)`, vl('jpb'), pc(mv('jpb').vsTarget), vb('bull', 'jpb'), vb('bear', 'jpb')],
      ['Residual income', 'Cross-check', 'ROE fading to 11%', '–', vl('ri'), pc(mv('ri').vsTarget), vb('bull', 'ri'), vb('bear', 'ri')],
      ['P/E', 'Cross-check', `EPS Sep-28E ₹${n2(epsSep28)}`, `${peMult}x`, vl('pe'), pc(mv('pe').vsTarget), vb('bull', 'pe'), vb('bear', 'pe')],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr1}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr1}}', '{{scen.bear.tp|inr1}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with an 11% long-run ROE, 8% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)}x Sep-27E book, ₹${n1(jpbV)}; residual income (ROE fading to 11%) gives ₹${n1(riV)}. Both say that at ₹${n1(price)} the market already prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), above anything Yes Bank has earned since FY19. P/E (${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}; own forward median since Apr-2025, no sector factor) gives ₹${n1(peV)}. Only the rule's imported re-rating gets the value above ₹30.` },
    { h: 'Why we flag the house target, and the value we would underwrite' },
    { p: `The rule lands ${pc((V.tp / X.tps.at(-1) - 1) * 100)} above the highest broker target and ${pc((V.tp / tpMed - 1) * 100)} above the median. The reason is the sector factor: the four usable mid-size banks re-rated ${pc1(mv22)} against their own medians since Apr-2022 because their ROE held at 12-19%; Yes Bank's own trailing P/B moved ${pc1(sens.own.move)} over the same window. Applying a peer re-rating to a bank whose returns have not changed in the same way is what the rule does (§7c: the stock's own de-rating is not blended in), so we publish it, as for Bandhan and IDFC First. Shorter windows give lower values: since the SMBC announcement ${x2(sens.smbc.mult)}x (₹${n1(sens.smbc.tp)}); the last 12 months ${x2(sens.last12.mult)}x (₹${n1(sens.last12.tp)}).` },
    { callout: `**The value we would underwrite: ~₹${n1(underwrite)} (${pc((underwrite / price - 1) * 100)}).** That is the last 12 months' forward multiple (${x2(PB12.med)}x) with the set's same-window move (${pc1(mv12)}): it reflects the bank after SMBC and after ROA reached ~1%, and sits between the street median (₹${n1(tpMed)}) and the post-SMBC row (₹${n1(sens.smbc.tp)}). The published rating follows the rule (${rating}, {{dcf.tp|inr1}}); a reader should know it rests on Yes Bank being priced like peers that earn far more on their equity.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr1}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (own 75th percentile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr1}}', '{{dcf.upside|chg}}', `Advances +16% / +16% / +15%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE ~8-10%; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr1}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (own median, no sector factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', fmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', fmt: 'inr1', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Banks at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2022', 'vs median', 'ROE FY26', 'ROA FY26', 'In the set?'], wide: [6], rows: PEERS.map(p => [p.sym === 'YESBANK' ? '**Yes Bank**' : p.name, x2(p.pb), x2(p.med22), pc1(m22(p.sym)), `${n1(p.roe)}%`, `${n2(p.roa)}%`, p.excluded ? `No: ${p.excluded}` : (USABLE.includes(p.sym) ? 'Yes' : 'Sensitivity (large four)')]), source: 'FEDERALBNK.bankset.js (Screener book value series, exact NSE closes); ROE/ROA from Screener FY26 net profit on average equity / total assets' } },
  ],
};

module.exports = { valuation, ...require('./YESBANK.part6b') };
