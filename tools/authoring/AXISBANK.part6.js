// Axis Bank report, part 6: valuation (street table, SOTP, multiple derivation with the large-four move, sensitivity
// rows, forward P/B and P/E charts, cross-checks, scenarios, peers). Risks, glossary and statement notes in part6b.
const X = require('./AXISBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, x2, pc, pc1, ASOF_TXT, price, mv, bvSep28, epsSep28, effMult, PB21, CORE21, CORE5, PE21, fwdPb, fwdCore, fwdPe, fwdPbNow, corePbNow, trailPbNow, r, SET, SET5, MID, core, subsTgtPs, subsNowPs, sensRows, PEERS, rating, ST, shortDate, tpMed, peDerived, up, tpOf } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const others = SET.syms.map(s => `${P[s].name.replace(/ Bank| Ltd|Limited|of India/g, '').trim()} ${pc1(P[s].mv21)}`).join(', ');
const coreVal = core.base * bvSep28;
const sotpRows = [
  ['Standalone bank', `${x2(core.base)}x Sep-28E book of ₹${n0(bvSep28)}`, n0(coreVal), `${n1(coreVal / V.tp * 100)}%`],
  ...X.SUBS.map(s => [s.name, s.basis, n0(s.tgt * (1 - X.HOLD / 100) / X.shares), `${n1(s.tgt * (1 - X.HOLD / 100) / X.shares / V.tp * 100)}%`]),
  { hl: true, cells: ['**Target (rounded to ₹10)**', `= effective ${x2(effMult)}x Sep-28E book`, '**{{dcf.tp|inr}}**', '100%'] },
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the bank at ${x2(core.base)}x Sep-28E book plus ₹${n0(subsTgtPs)} of subsidiaries gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('AXISBANK', {
      rating, noOurEps: true, derivationTitle: `Our multiple: ${x2(core.base)}x Sep-28E book for the bank plus the subsidiaries (effective ${x2(effMult)}x), and why`,
      streetIntro: 'Four of the five brokers that disclose a method value Axis as a **sum of the parts**: the standalone bank on ~1.7x FY28E/Mar-28E core (adjusted) book, plus Axis Finance, Axis AMC, Axis Securities, Axis Capital and the Max Life stake at ₹130-196 a share; Arihant uses 1.51x FY29E adjusted book (book less net NPAs) for the whole group. Net NPAs are ~2.5% of book, so P/ABV and P/B differ little; we use book. We apply the multiple to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Targets as they stood on 30-Sep-2026; foreign brokers\' methods were not in our sources.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple || '–', s.on || '–', s.thesis || '–']),
      ourThesis: 'Good bank, margins under pressure; the large banks\' de-rating keeps the bank multiple below the street\'s 1.7x',
      streetSource: 'Motilal Oswal (18-Jul-2026); JM Financial (18-Jul-2026); PL Capital (19-Jul-2026); ICICI Securities (19-Jul-2026); Business Today (20-Jul-2026) for the other targets',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; large-four set note at the top of HDFCBANK.ctx.js): own one-year-forward P/B median since Apr-2021 × the set's P/B move, on Sep-28E standalone book; subsidiaries added separately. Because the subsidiaries are unlisted, we cannot price a "core bank" series from the market; we subtract today's subsidiary value as a share of forward book (${x2(r)}x: ₹${n0(subsNowPs)} a share at 30-Sep marks ÷ FY28E book) from every point, assuming the subsidiaries kept the same weight. No share-issue adjustment is needed (Citi was paid in cash; shares ~310-311 cr throughout). P/B has no trough years.`,
      derivation: [
        ['1. Own history', `Forward P/B (all weekly closes, exact standalone book; FY27-28E ours): as traded ${x2(PB21.med)}x median since Apr-2021 (25th-75th ${x2(PB21.p25)}-${x2(PB21.p75)}x); core bank ${x2(CORE21.med)}x (${x2(CORE21.p25)}-${x2(CORE21.p75)}x); five-year core ${x2(CORE5.med)}x; ${n2(fwdPbNow)}x as traded and ${n2(corePbNow)}x core on ${ASOF_TXT}`, `Starting point: ${x2(CORE21.med)}x core`],
        ['2. Large-four move', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2021: ${others} (median ${pc1(SET.move)}); five-year ${pc1(SET5.move)}. Axis itself ${pc1(X.own.moveTrail)} (not used: no own de-rating, §7c)`, `${x2(CORE21.med)}x × ${(1 + SET.move / 100).toFixed(3)} = ${x2(CORE21.med * (1 + SET.move / 100))}x → **${x2(core.base)}x** (nearest 0.05x)`],
        ['3. Subsidiaries', `Axis Finance at the Kedaara price, Axis AMC at listed AMCs' P/E, Max Life at MFSL's mark, Securities and Capital at the brokers' median; less 20%`, `+₹${n0(subsTgtPs)} a share (${x2(subsTgtPs / bvSep28)}x Sep-28E book)`],
        ['4. Growth and returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} vs a ${n1(V.ke)}% cost of equity; book +14% a year`, 'Returns just above Ke support ~1.1-1.3x book (cross-checks)'],
        ['5. Street', `~1.7x core ABV + ₹130-196 subsidiaries; median target ₹${n0(tpMed)} = ${x2(tpMed / bvSep28)}x our Sep-28E book`, 'We are below every broker'],
      ],
      derivationSource: 'Screener.in prices (weekly closes plus the 30-Sep-2026 NSE close); standalone book per share from the model; HDFCBANK.largeset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((15% ROE − 8%) ÷ (${n1(V.ke)}% − 8%)) is ${x2(V.justifiedPb)}x Sep-27E standalone book, ₹${n0(jpbV)}, or ~₹${n0(jpbV + subsTgtPs)} with the subsidiaries; residual income (ROE fading to 15%) gives ₹${n0(riV)}, ~₹${n0(riV + subsTgtPs)} with the subsidiaries. Both bracket our target. P/E (${peDerived}x Sep-28E standalone EPS of ₹${n1(epsSep28)}: own forward median ${n1(PE21.med)}x since Apr-2021, FY23 EPS before the Citi charge, × the same ${pc1(SET.move)} move) gives ₹${n0(peV)} for the whole group. At ₹${n0(price)} the market prices a long-run ROE of ~{{dcf.impliedRoe|pct}} on standalone residual income, about what Axis earns today.`,
    }),
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ a share at the 12-month target date)', head: ['Part', 'Basis', '₹ a share', 'Share of target'], wide: [1], rows: sotpRows, source: 'GAM Research; subsidiaries after a 20% holding discount (part values in the Subsidiaries chapter). The engine carries the SOTP as one effective P/B multiple on Sep-28E standalone book.' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the rule\'s choices (flagged rows)', head: ['Variant', 'Bank multiple', 'Subsidiaries (₹/sh)', 'Target', 'vs CMP', 'Why we show it'], wide: [5], rows: [
      { hl: true, cells: ['**Base: core median since Apr-2021 × large-four move + subsidiaries**', `**${x2(core.base)}x**`, `**${n0(subsTgtPs)}**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', 'House rule, SOTP as the street does'] },
      ...sensRows.map(s => [s.k, `${x2(s.m)}x`, n0(s.s), `₹${n0(s.tp)}`, pc(up(s.tp)), s.why]),
      ['Street multiple: 1.7x core book + our subsidiaries', '1.70x', n0(subsTgtPs), `₹${n0(tpOf(1.7))}`, pc(up(tpOf(1.7))), 'What the brokers pay for the bank'],
    ], source: 'GAM Research; multiples on Sep-28E standalone book, rounded to 0.05x' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: core bank ${n2(corePbNow)}x vs ${x2(CORE21.med)}x median`, unit: `Price ÷ next-but-one March book (x); core = less ${x2(r)}x for subsidiaries; orange = our ${x2(core.base)}x`, x: fwdPb.filter(x => x[0] >= '2016-04-01').map(x => x[0]), series: [{ name: 'As traded', values: fwdPb.filter(x => x[0] >= '2016-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Core bank', values: fwdCore.filter(x => x[0] >= '2016-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(CORE21.med * 100) / 100, text: `Core median since Apr-2021: ${x2(CORE21.med)}x` }, { v: core.base, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; standalone book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(price / F.eps[1])}x now vs ${n1(PE21.med)}x median since Apr-2021`, unit: 'Price ÷ next-but-one March EPS (x); FY23 EPS before the Citi charge; from Apr-2020 (FY19-FY21 EPS too small for a meaningful P/E)', x: fwdPe.filter(x => x[0] >= '2020-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.filter(x => x[0] >= '2020-04-01').map(x => Math.round(x[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PE21.med * 10) / 10, text: `Median since Apr-2021: ${n1(PE21.med)}x` }], source: 'Screener.in prices and EPS; Motilal Oswal FY23 EPS ex one-off; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Bank ${x2(core.bull)}x (75th percentile × move) + ₹${n0(subsTgtPs)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +15% / +14% / +14%; credit cost ~0.75-0.8%; ROE ~13-14%; bank ${x2(core.base)}x + ₹${n0(subsTgtPs)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Bank ${x2(core.bear)}x (25th percentile × move) + ₹${n0(subsTgtPs)}.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: effective P/B × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research; effective multiple = bank multiple + subsidiaries ÷ book' },
      { type: 'table', title: 'Justified P/B value (₹, standalone): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E; subsidiaries not included' },
    ] },
    { exhibit: { type: 'table', title: `Large banks at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'Basis', 'P/B (x)', 'Median since Apr-2021', 'vs median', 'Five-year move', 'ROE FY26'], rows: PEERS.map(p => [p.sym === 'AXISBANK' ? '**Axis Bank (self, excluded)**' : p.name, p.basis, x2(p.pb), x2(p.med21), pc1(p.mv21), pc1(p.mv5), `${n1(p.roe)}%`]), source: `HDFCBANK.largeset.js (Screener book value series, exact NSE closes; HDFC Bank merger-neutral); ROE from Screener FY26. Mid-size bank set (FEDERALBNK note): ${pc1(MID.move)} (sensitivity row).` } },
  ],
};

module.exports = { valuation, ...require('./AXISBANK.part6b') };
