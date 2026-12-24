// RBL Bank report, part 6: valuation (street table, multiple derivation with the bank-set move, sensitivity rows,
// forward P/B and P/E charts, cross-checks, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./RBLBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB23, PB21, PB23raw, PB21raw, PBpost, fwdPb, fwdPbRaw, fwdPe, PE23, fwdPbNow, trailPbNow, PEERS, USABLE, mv21, mv23, mvPost, mvLarge, mvAll, set5y, sens, rating, ST, shortDate, tpMed, tpAt, roeTw27 } = X;
const x2 = v => (Math.round(v * 100) / 100).toFixed(2);
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const P = Object.fromEntries(PEERS.map(p => [p.sym, p]));
const mvTxt = (syms, k) => syms.map(s => `${P[s].name.replace(/ Bank| Bank Ltd|Ltd/g, '').trim()} ${pc1(k(s))}`).join(', ');
const m23 = s => { const p = P[s]; return (p.pb / p.med23 - 1) * 100; };
const sensRow = (name, mult, note) => [name, `${x2(mult)}x`, `₹${n0(tpAt(mult))}`, pc((tpAt(mult) / price - 1) * 100), note];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; returns-based checks say the price already assumes double-digit ROE`,
  blocks: [
    ...streetBlocks('RBLBANK', {
      rating, noOurEps: true,
      streetIntro: 'Every broker that discloses a method values RBL on **price to (adjusted) book**: Motilal Oswal 1.4x Mar-28E ABV, ICICI Securities ~1.4x FY28E ABV, Elara 1.1x FY28E book, HSIE 0.9x Mar-28E ABV (from residual income). Adjusted book (book less net NPAs) is within ~1% of book for RBL today (net NPA ₹426 cr vs book ₹42,877 cr), so we use book. We apply the multiple to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E). Targets as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Safer and better funded under ENBD, but ROE ~6-7%; the rule-based multiple already includes the sector re-rating',
      streetSource: 'HSIE Results Daily (18-Jul-2026); Motilal Oswal via InvestmentGuruIndia (18-Jul-2026); ICICI Securities via askfuzz (20-Jul-2026); Elara via Business Today (27-Apr-2026)',
      derivationIntro: `House rule (PLAYBOOK §4/§7b; bank-set note at the top of FEDERALBNK.ctx.js): own one-year-forward P/B median × the bank set's P/B move, on Sep-28E book. Two RBL-specific steps. (1) Window: RBL lost money in FY22 and EPS then broke structurally upward (−₹2.77 in FY22 to ₹15.34 in FY23), so under the 24-Nov turnaround rule the own window starts on 1-Apr-2023 (the April after the first full recovery year) and is paired with the set's move over the same window. (2) The ENBD issue (₹280, ~1.03x Mar-26 book) is neutralised as in GODREJPROP: before 18-Jun-2026 the ₹26,016 cr is added to market value and, where the forward book is still pre-issue, to book. RBL is outside the usable set (FY22 loss; ENBD issue), so it uses all four usable members.`,
      derivation: [
        ['1. Own history', `Forward P/B (house points, exact book): median ${x2(PB23.med)}x since Apr-2023 on the issue-neutral series (${x2(PB23raw.med)}x unadjusted; 25th-75th percentile ${x2(PB23.p25)}-${x2(PB23.p75)}x); ${x2(PB21.med)}x since Apr-2021 (${x2(PB21raw.med)}x unadjusted); ${x2(PBpost.med)}x since the deal was announced (18-Oct-2025); ${n1(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${x2(PB23.med)}x`],
        ['2. Bank-set move (same window)', `Trailing P/B on ${ASOF_TXT} vs own median since Apr-2023: ${mvTxt(USABLE, m23)} (median ${pc1(mv23)}). Since Apr-2021: ${pc1(mv21)}. Excluded as distorted (set note): IDFC First, Bandhan, IndusInd, Yes Bank, and RBL itself`, `${x2(PB23.med)}x × ${(1 + mv23 / 100).toFixed(3)} = ${x2(PB23.med * (1 + mv23 / 100))}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Growth and returns', `ROE ${n1(roeTw27)}% (FY27E, time-weighted) / {{F.roe.1|pct}} / {{F.roe.2|pct}} vs a ${n1(V.ke)}% cost of equity; advances +20% a year`, 'Returns argue for a multiple below 1x; we do not adjust the base (§7c), see cross-checks'],
        ['4. Peers', `Federal ${x2(P.FEDERALBNK.pb)}x (FY26 ROE ${n1(P.FEDERALBNK.roe)}%), City Union ${x2(P.CUB.pb)}x (${n1(P.CUB.roe)}%), Karur Vysya ${x2(P.KARURVYSYA.pb)}x (${n1(P.KARURVYSYA.roe)}%), AU ${x2(P.AUBANK.pb)}x (${n1(P.AUBANK.roe)}%); RBL ${x2(trailPbNow)}x Jun-26 book with ROE ~5%`, 'RBL trades at a P/B close to peers earning 12-16% ROE'],
        ['5. Street', `0.9-1.4x FY28E (adjusted) book; median target ₹${n0(tpMed)} = ${x2(tpMed / bvSep28)}x our Sep-28E book`, 'Our multiple is inside the street\'s range'],
      ],
      derivationSource: 'Screener.in prices (house points: every 5th weekly close, plus the 30-Sep-2026 NSE close); book per share from the model; FEDERALBNK.bankset.js for the set; GAM Research',
      crossNote: `**What the cross-checks tell us.** Justified P/B ((ROE − g) ÷ (Ke − g) with a 12% long-run ROE, 8% growth and a ${n1(V.ke)}% cost of equity) is ${x2(V.justifiedPb)}x Sep-27E book, ₹${n0(jpbV)}; residual income (ROE fading to 12%) gives ₹${n0(riV)}. Both say that at ₹${n0(price)} the market is pricing a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), well above anything RBL has earned since FY19 and above management's own "double digits in 3-4 years". P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}; own forward median since Apr-2023, no sector factor) gives ₹${n0(peV)}. The market and the street are paying for the ENBD option, not for current returns.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the rule\'s choices (flagged rows)', head: ['Variant', 'Multiple', 'Target', 'vs CMP', 'Why we show it'], wide: [4], rows: [
      { hl: true, cells: ['**Base: since Apr-2023, issue-neutral, × set move**', `**${x2(pbMult)}x**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**', 'Turnaround rule + share-issue rule'] },
      sensRow('Rule as written: unadjusted series since Apr-2023', sens.unadjusted, 'First flagged row (share-issue rule); per-share ex-issue book gives the same'),
      sensRow('Since Apr-2021 window (set-note default), issue-neutral', sens.since21, `× ${pc1(mv21)}; unadjusted ${x2(sens.since21raw)}x`),
      sensRow('Five-year set window', sens.five, `Since-2021 own median × five-year move ${pc1(set5y.move)}`),
      sensRow('Post-ENBD window (since 18-Oct-2025) × same-window move', sens.post, `Regime break (1-Dec practice); set move ${pc1(mvPost)}`),
      sensRow('No sector factor', sens.noFactor, 'The 2025-26 mid-bank re-rating reverses'),
      sensRow('All other members (incl. distorted)', sens.all, `Since Apr-2023; since-2021 all-member move ${pc1(mvAll)}`),
      sensRow('Large four banks\' move', sens.large, `Since Apr-2023; since-2021 move ${pc1(mvLarge)}`),
    ], source: 'GAM Research; multiples on Sep-28E book, rounded to 0.05x' } },
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: 'Price ÷ next full-year book (x); issue-neutral before 18-Jun-2026 (orange line = our multiple)', x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }, { name: 'Unadjusted', values: fwdPbRaw.filter(x => x[0] >= '2018-04-01').map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true, color: '#9aa5b1' }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: Math.round(PB23.med * 100) / 100, text: `Median since Apr-2023: ${x2(PB23.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(price / F.eps[1])}x now vs ${PE23.med}x median since Apr-2023`, unit: 'Price ÷ next full-year EPS (x)', x: fwdPe.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.filter(x => x[0] >= '2018-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: PE23.med, text: `Median since Apr-2023: ${PE23.med}x` }], source: 'Screener.in prices and EPS; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (the Buy-rated brokers' multiple).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +20% / +20% / +19%; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE ~6-7%; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (own median, no sector factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Banks at the ${ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2021', 'vs median', 'ROE FY26', 'ROA FY26', 'In the set?'], wide: [6], rows: PEERS.map(p => [p.sym === 'RBLBANK' ? '**RBL Bank**' : p.name, x2(p.pb), x2(p.med21), pc1(p.mv21), `${n1(p.roe)}%`, `${n2(p.roa)}%`, p.excluded ? `No: ${p.excluded}` : (X.USABLE.includes(p.sym) ? 'Yes' : 'Sensitivity (large four)')]), source: 'FEDERALBNK.bankset.js (Screener book value series, exact NSE closes); ROE/ROA from Screener FY26 net profit on average equity / total assets' } },
  ],
};

module.exports = { valuation, ...require('./RBLBANK.part6b') };
