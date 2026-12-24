// Aavas Financiers report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// scenarios, sensitivity rows, peers). Risks, glossary and statement notes are in part6b.
const X = require('./AAVAS.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, OWN, OWNPE, fmPb, fmPe, FAC, SENS, MULT, P, HFC, FIVE_SET,
  fwdPbNow, fwdPeNow, trailPb, shortName, rating, ST, CONS, shortDate, offer, offerFwdPb, streetPb, peak } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const post = SENS.find(r => /rating watch/.test(r.label));
const drTxt = (s, k) => `${shortName(s)} ${pc1(P[s][k])}`;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; we would underwrite ~₹${n0(post.tp)}`,
  blocks: [
    ...streetBlocks('AAVAS', {
      rating, noOurEps: true,
      streetIntro: `Housing-finance lenders are valued on **price to book value (P/B) on forward book**: it is the method every broker that discloses one uses for the listed HFCs we have published (Bajaj Housing: Motilal Oswal, Emkay, JM Financial, all P/B on FY28E book). The four Aavas notes standing on 30-Sep-2026 were not accessible to us, so their multiples are n.d.; on our numbers their targets equal ${n2(streetPb(X.tpLo))}-${n2(streetPb(X.tpHi))}x Sep-28E book. We value on Sep-28E book (half FY28E, half FY29E) of ₹${n0(bvSep28)}.`,
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, 'n.d.', `${n2(streetPb(s.tp))}x (implied, our book)`, 'Sep-28E (our book)', s.thesis]),
      ourThesis: 'A best-in-class credit franchise at half its usual multiple, discounted for a management and regulatory shock',
      streetSource: `Trendlyne research-report list (ratings and targets; dates are report dates); multiples implied on GAM Sep-28E book. Median target ₹${n0(CONS.median)}. n.d. = not disclosed in the sources we could read`,
      derivationIntro: `The house rule (PLAYBOOK §4/§7b): the stock's own median one-year-forward P/B since Apr-2021, times how far the housing-finance sector has moved against its own five-year medians at the 30-Sep-2026 close (Aavas excluded). No trough rule for P/B. Aavas has five years of history and no turnaround, so the rule applies as written; the stock-specific de-rating since the 2026 management exits is shown as flagged sensitivity rows (1-Dec regime-break practice), and we say plainly which value we would underwrite.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book): **median ${OWN.FROM.med}x since Apr-2021** (${OWN.FROM.n} weekly points; range ${OWN.FROM.min}-${OWN.FROM.max}x; forwardMedianPb ${fmPb.median}x); ${OWN.R12.med}x over the last 12 months; ${OWN.WATCH.med}x since Jun-2026; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${OWN.FROM.med}x`],
        ['2. Sector move', `HFC trailing P/B on ${ASOF_TXT} vs their own five-year medians: ${FIVE_SET.map(s => drTxt(s, 'pbVs5')).join(', ')} (median ${pc1(FAC.pb5)}). Aadhar and Bajaj Housing listed in 2024 (no five-year history). Aavas itself ${pc1(P.AAVAS.pbVs5)} (not used)`, `${OWN.FROM.med}x × ${(1 + FAC.pb5 / 100).toFixed(3)} = ${n2(OWN.FROM.med * (1 + FAC.pb5 / 100))}x → **${pbMult}x Sep-28E book**`],
        ['3. Growth', `We forecast EPS growth of ${n1(F.epsGrowth[0])}-${n1(F.epsGrowth[2])}% and book growth ~15% a year, slower than FY21-23 (AUM +20-25%) when the 2.8x median was set`, 'Argues for a multiple below the historical median, which the sector factor already provides'],
        ['4. Peers', `Trailing P/B: Home First ${n2(P.HOMEFIRST.pb)}x (ROE ${n1(P.HOMEFIRST.roe)}%), Aadhar ${n2(P.AADHARHFC.pb)}x (${n1(P.AADHARHFC.roe)}%), Aptus ${n2(P.APTUS.pb)}x (${n1(P.APTUS.roe)}%), Can Fin ${n2(P.CANFINHOME.pb)}x (${n1(P.CANFINHOME.roe)}%), PNB Housing ${n2(P.PNBHOUSING.pb)}x (${n1(P.PNBHOUSING.roe)}%); Aavas ${n2(trailPb)}x (${n1(P.AAVAS.roe)}%)`, `${pbMult}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: in line with the affordable-housing peers`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% vs a ${n1(V.ke)}% cost of equity. Justified P/B = (15 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, `Fundamentals support ~${n2(V.justifiedPb)}x; the target (${n2(V.tp / V.book)}x Sep-27E book) needs a long-run ROE of ~${n1(V.g + V.tp / V.book * (V.ke - V.g))}%`],
        ['6. Street and the deal', `Broker targets imply ${n2(streetPb(X.tpLo))}-${n2(streetPb(X.tpHi))}x our Sep-28E book; the 2025 open offer (₹${n2(offer)}) was ${n2(offerFwdPb)}x the then one-year-forward (FY26) book`, `Our ${pbMult}x sits at the top of the street range and below the deal multiple`],
      ],
      derivationSource: `Screener.in (prices; peers' trailing P/B scaled to the NSE close on ${ASOF_TXT}); GAM book value FY27-28E; AAVAS.mult.js`,
      history: { field: 'bvps', from: '2021-04-01', median: OWN.FROM.med, label: `Median since Apr-2021: ${OWN.FROM.med}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (${fmPe.median}x own median forward P/E since Apr-2021, no trough years, × the HFC P/E move ${pc1(FAC.pe5)} = ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}), gives ₹${n0(peV)}. The intrinsic methods are lower: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)}, at a ${n1(V.ke)}% cost of equity and a 15% long-run ROE (Aavas has never exceeded 14.2%). Read plainly: the rule says the stock is cheap against its own history and its sector; the intrinsic checks say today's price (₹${n0(price)}) is about fair for a 14-15% ROE business. The gap is the history: Aavas earned a 2.8x multiple when it was growing 20-25% with a stable team, and it is not doing that today.`,
    }),
    { exhibit: { type: 'table', title: 'Multiple sensitivity: what the rule gives under other windows and sets (flagged rows are sensitivities, not the base)', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: SENS.map((r, i) => ({ hl: i === 0, cells: [`${r.flag ? '⚑ ' : ''}${r.label}`, `${r.own}x`, r.f ? pc1(r.f) : '–', `${r.mult}x`, n0(r.tp), pc(r.up)] })), source: 'AAVAS.mult.js; Screener.in; GAM Research. Every row rounds to 0.05x and applies to Sep-28E book.' } },
    { p: `**Which value we would underwrite.** The rule gives {{dcf.tp|inr}} and the house publishes on the rule. But Aavas's discount is partly its own: since the rating watch (Jun-2026) it has traded at a ${OWN.WATCH.med}x median forward P/B while the sector has barely moved over 12 months (${pc1(FAC.pb12)}). Holding that post-watch multiple gives ~₹${n0(post.tp)} (${pc(post.up)}); the last-12-month row gives ₹${n0(SENS.find(r => /Last 12/.test(r.label)).tp)}. Both are still above the BUY threshold. That is the value we would underwrite until the ratings come off watch and a permanent CFO and CRO are in place; the gap to the rule's target is the re-rating if they do.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (own median since Apr-2021, sector back at its norm).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +17.5% / +19% / +19%; net total income ÷ AUM {{F.ntiPct.0|pct}} → {{F.ntiPct.2|pct}}; credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}%; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (own 12-month 25th percentile × the 12-month sector move; about today's forward multiple).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Listed housing-finance companies at the ${ASOF_TXT} close: P/B and P/E vs their own history`, head: ['Company', 'P/B (x)', 'vs 5-yr median', 'vs 12-month median', 'P/E (x)', 'vs 5-yr median', 'ROE FY26'], rows: [...HFC, 'AAVAS'].map(s => P[s]).map(p => [p.symbol === 'AAVAS' ? '**Aavas Financiers**' : shortName(p.symbol), n2(p.pb), p.pbVs5 != null ? pc1(p.pbVs5) : 'n.m.', pc1(p.pbVs12), n1(p.pe), p.peVs5 != null ? pc1(p.peVs5) : 'n.m.', `${n1(p.roe)}%`]), source: `Screener.in; trailing multiples scaled to the NSE close on ${ASOF_TXT}. Sector medians excl. Aavas: P/B vs five-year ${pc1(FAC.pb5)} (five names), vs 12-month ${pc1(FAC.pb12)} (seven); P/E vs five-year ${pc1(FAC.pe5)}. n.m. = listed under five years (Aadhar May-2024, Bajaj Housing Sep-2024).` } },
  ],
};

module.exports = { valuation, ...require('./AAVAS.part6b') };
