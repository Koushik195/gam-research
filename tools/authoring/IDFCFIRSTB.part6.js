// IDFC First Bank report, part 6: valuation (street table, multiple derivation with the bank-set move, forward P/B and
// P/E charts, cross-checks, scenarios, sensitivities, peers). Risks, glossary and statement notes are in part6b.
const X = require('./IDFCFIRSTB.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB, fwdPb, fwdPe, fwdPbNow, fwdPeNow, trailPbNow, bvpsJun26, PEERS, P, BS, shortName, setMove, setMove5, largeMove, allNineMove, ownTrail, derivedRaw, SENS, fmPe, rating, ST, shortDate, tpMed, tpAt, MU } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const methods = AS.valuation.blend.methods;
const setSyms = MU.set.syms, setTxt = setSyms.map(s => `${shortName(s)} ${pc1(P[s].move)}`).join(', ');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} on the house rule; returns-based checks say the price is already full`,
  blocks: [
    ...streetBlocks('IDFCFIRSTB', {
      rating, noOurEps: true,
      streetIntro: 'Brokers value IDFC First Bank on **price to book (P/B) or price to adjusted book (P/ABV: book less net NPAs)**, the usual yardstick for banks: Motilal Oswal 1.4x Mar-28E ABV, ICICI Direct 1.55x FY28E book, Nuvama 1.4x Jun-28E ABV. Net NPAs are only 0.44% of loans (~₹1,300 cr, ~3% of book), so P/B and P/ABV differ little. We use P/B on the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), as the bank-set note (FEDERALBNK) sets out. Targets as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Operating leverage is real; the rule lifts the multiple with re-rated peers; returns do not yet justify it',
      streetSource: 'Motilal Oswal (26-Jul-2026) and ICICI Direct (28-Jul-2026) notes (PDF); others via Business Today (27-Jul-2026, Bloomberg-based). n.d. = method not disclosed in the sources we saw',
      derivationIntro: `House rule (bank-set note at the top of FEDERALBNK.ctx.js): the stock's own one-year-forward P/B median since April 2021, times how far the mid-size private-bank set trades against its own medians at ${ASOF_TXT}. IDFC First is outside the set (its FY22 EPS of ₹0.21 and the IDFC Ltd merger make it a distorted peer), so the move is the median of all four usable members. Book per share is Screener's unrounded series; FY27E-FY28E book is ours.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next-but-one March book): median ${PB.med}x since Apr-2021 (${MU.n} weekly points; 25th-75th percentile ${PB.p25}-${PB.p75}x; range ${PB.min}-${PB.max}x); ${PB.med5}x five-year; ${PB.post}x since Apr-2024; ${n2(PB.now)}x now. Share-issue-neutral for the 2025 CCPS (proceeds added to market value before the announcement): ${PB.med}x, the same as the rule as written (${PB.medRaw}x). IDFC Ltd merger: as-traded book.`, `Starting point: ${PB.med}x`],
        ['2. Sector move', `Trailing P/B vs own median since Apr-2021 at ${ASOF_TXT}: ${setTxt}; median ${pc1(setMove)}. Excluded as distorted (loss years or P/E above 100x inside the window): IDFC First itself, RBL, Bandhan, IndusInd, Yes Bank.`, `${PB.med}x × ${(1 + setMove / 100).toFixed(3)} = ${n2(derivedRaw)}x → **${pbMult}x** (nearest 0.05x)`],
        ['3. Flag: the set re-rated, IDFC First did not', `IDFC First trades ${pc1(ownTrail.moveTrail)} vs its own trailing median; the excluded banks range from ${pc1(P.INDUSINDBK.move)} (IndusInd) to ${pc1(P.RBLBANK.move)} (RBL); the large four de-rated ${pc1(largeMove)}.`, `All nine members: ${SENS.allNine.mult}x (₹${SENS.allNine.tp}); large four: ${SENS.large.mult}x (₹${SENS.large.tp}); no factor: ${SENS.noFactor.mult}x (₹${SENS.noFactor.tp})`],
        ['4. Peers', `Trailing P/B: Federal ${n2(P.FEDERALBNK.pb)}x (FY26 ROA ${n2(P.FEDERALBNK.roa)}%), City Union ${n2(P.CUB.pb)}x (${n2(P.CUB.roa)}%), Karur Vysya ${n2(P.KARURVYSYA.pb)}x (${n2(P.KARURVYSYA.roa)}%), RBL ${n2(P.RBLBANK.pb)}x (${n2(P.RBLBANK.roa)}%); IDFC First ${n2(trailPbNow)}x on Jun-26 book (FY26 ROA ${n2(P.IDFCFIRSTB.roa)}%)`, `${pbMult}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: Federal's multiple for ~1% ROA`],
        ['5. Returns', `ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B at a 14% long-run ROE = ${n2(V.justifiedPb)}x (₹${n0(jpbV)}); residual income ₹${n0(riV)}. The price implies a long-run ROE of ~{{dcf.impliedRoe|pct}}.`, 'Returns support ~1.0-1.1x book, not 1.75x'],
        ['6. Street', `1.4-1.55x FY28E book; median target ₹${n0(tpMed)} = ${n2(tpMed / bvSep28)}x our Sep-28E book`, `Our rule-based ${pbMult}x is above every broker's multiple`],
      ],
      derivationSource: `Screener.in prices and book value to ${ASOF_TXT}; FEDERALBNK.bankset.js (set move); IDFCFIRSTB.mult.js; broker notes; GAM Research.`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}: own median forward P/E since 2021 of ${fmPe.median}x, leaving out the trough years ${fmPe.troughYears.join(' and ')}, whose EPS was below half the FY24 level) gives ₹${n0(peV)}. Justified P/B (₹${n0(jpbV)}) and residual income (₹${n0(riV)}) use a ${n1(V.ke)}% cost of equity and a 14% long-run ROE; both are below the price, because the bank has not yet earned its cost of equity. The house rule gives {{dcf.tp|inr}} because the bank set re-rated by ${pc1(setMove)}; the value we would underwrite is ~₹${SENS.allNine.tp} (all nine members' move, close to the street's ₹${n0(tpMed)}), and below ~₹${SENS.noFactor.tp} if the sector premium fades.`,
    }),
    { pair: [
      { type: 'line', title: `One-year-forward P/B: our ${pbMult}x vs history`, unit: `Price ÷ next-but-one March book (x); orange line = our ${pbMult}x`, x: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.filter(x => x[0] >= '2018-04-01').map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: PB.med, text: `Median since 2021: ${PB.med}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices and book value; GAM estimates FY27-28E' },
      { type: 'line', title: `One-year-forward P/E: ${n1(fwdPeNow)}x now vs ${fmPe.median}x median (ex trough years)`, unit: 'Price ÷ next full-year EPS (x); FY20-FY22, FY25 and FY26 were loss or trough years', x: fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPe.map(x => (x[1] > 60 ? null : x[1])), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: fmPe.median, text: `Median: ${fmPe.median}x` }], source: 'Screener.in prices and EPS; GAM estimates (points above 60x not shown)' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivity of the target to the sector factor (flagged)', head: ['Case', 'Multiple (x Sep-28E book)', 'Value (₹)', 'Rating at ₹' + n1(price)], rows: [
      { hl: true, cells: ['**Base: own median × four usable members\' move (+' + n1(setMove) + '%)**', `**${pbMult}x**`, '**{{dcf.tp|num}}**', `**${rating}**`] },
      ['Rule as written (no CCPS adjustment)', `${SENS.ruleAsWritten.mult}x`, n0(SENS.ruleAsWritten.tp), X.rating],
      [`Five-year window (set ${pc1(setMove5)})`, `${SENS.five.mult}x`, n0(SENS.five.tp), require('../../src/ratings').ratingFor((SENS.five.tp / price - 1) * 100)],
      [`All nine members excl. self (${pc1(allNineMove)})`, `${SENS.allNine.mult}x`, n0(SENS.allNine.tp), require('../../src/ratings').ratingFor((SENS.allNine.tp / price - 1) * 100)],
      ['No sector factor (own median only)', `${SENS.noFactor.mult}x`, n0(SENS.noFactor.tp), require('../../src/ratings').ratingFor((SENS.noFactor.tp / price - 1) * 100)],
      [`Own move vs its median (${pc1(ownTrail.moveTrail)})`, `${SENS.ownTrailMove.mult}x`, n0(SENS.ownTrailMove.tp), require('../../src/ratings').ratingFor((SENS.ownTrailMove.tp / price - 1) * 100)],
      [`Large four banks' move (${pc1(largeMove)})`, `${SENS.large.mult}x`, n0(SENS.large.tp), require('../../src/ratings').ratingFor((SENS.large.tp / price - 1) * 100)],
    ], source: 'FEDERALBNK.bankset.js, IDFCFIRSTB.mult.js, GAM Research. Values on Sep-28E book, rounded to ₹5' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${methods[0].multiple.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Loans +20% / +20% / +19%; cost-to-income {{F.costToIncome.0|pct}} → {{F.costToIncome.2|pct}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${methods[0].multiple.bear}x.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: 'Banks at the 30-Sep-2026 close', head: ['Bank', 'Market value (₹ cr)', 'P/B (x)', 'Median P/B since Apr-21', 'vs median', 'ROE FY26', 'ROA FY26', 'In the set?'], rows: PEERS.map(p => [p.sym === 'IDFCFIRSTB' ? '**IDFC First Bank**' : shortName(p.sym), n0(p.mcapCr), n2(p.pb), n2(p.med), pc1(p.move), `${n1(p.roe)}%`, `${n2(p.roa)}%`, BS.LARGE.includes(p.sym) ? 'Large four (sensitivity)' : p.excluded ? 'Excluded (distorted)' : 'Yes']), source: `Screener.in (book value series, FY26 statements), NSE close on ${ASOF_TXT}; FEDERALBNK.bankset.js. ROE and ROA on Screener's consolidated or standalone basis as fetched.` } },
  ],
};

module.exports = { valuation, ...require('./IDFCFIRSTB.part6b') };
