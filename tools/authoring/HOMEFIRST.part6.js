// Home First Finance report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// sensitivity rows, scenarios, peers). Risks, glossary and statement notes are in part6b.
const X = require('./HOMEFIRST.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, fwdPbNow, fwdPeNow, trailPb, MU, P, shortName, factor, factorPe, ownMed, ownMedRule, ruleTp, ruleUp, tpAt, rating, ST, shortDate, CONS } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const MUL = AS.valuation.blend.methods[0].multiple;
const sg = MU.PB5.rows.map(r => `${shortName(r.s)} ${pc1(r.move)}`).join(', ');
const byFyTxt = MU.byFy.map(r => `${r.fy} ${n2(r.med)}x (QIP-neutral ${n2(r.neu)}x)`).join('; ');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the cross-checks cluster at ₹970-1,100`,
  blocks: [
    ...streetBlocks('HOMEFIRST', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value HomeFirst on **price to book value (P/B) on FY28E book**: Emkay 2.6x, Prabhudas Lilladher 2.6x adjusted book, Arihant 2.17x FY29E adjusted book. P/B is the standard yardstick for lenders with steady returns. We use the same method on Sep-28E book (half FY28E, half FY29E), the book the market will look at in September 2027; it is ~8% larger than FY28E book, so our multiple reads lower than the street\'s for the same price. Targets are as they stood on 30-Sep-2026.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Strong lender, excess capital; the sector has de-rated and the rule follows it',
      streetSource: 'Emkay, Prabhudas Lilladher and Arihant Q1FY27 notes (29-Jul-2026); ICICI Securities and IDBI Capital from Trendlyne report summaries (28-29 Jul 2026). n.d. = method not disclosed in the sources we saw. Motilal Oswal\'s note could not be opened (gap).',
      derivationIntro: `House rule (PLAYBOOK §4, §7b): the stock's own one-year-forward P/B median since 1-Apr-2021, times the housing-finance set's P/B move against its five-year medians on ${ASOF_TXT}. One adjustment: the Apr-2025 QIP raised ₹1,250 cr at ~3.5x book, which mechanically lowers P/B afterwards even if the market values the business the same. Following the house method for issues above book (GODREJPROP, PRESTIGE), the base uses a QIP-neutral series: for each date before the issue, ₹1,250 cr is added to market value and, where the forward book was still pre-issue, to book as well. The unadjusted rule is the first sensitivity row.`,
      derivation: [
        ['1. Its own history', `Forward P/B since Apr-2021: median ${n2(ownMedRule)}x as traded (range ${n2(MU.HPB.min)}-${n2(MU.HPB.max)}x); **${n2(ownMed)}x QIP-neutral** (25th-75th percentile ${n2(MU.HPB_NEU.p25)}-${n2(MU.HPB_NEU.p75)}x). By year: ${byFyTxt}. Now ${n2(fwdPbNow)}x on our FY28E book`, `Starting point: ${n2(ownMed)}x`],
        ['2. Sector move', `HFC P/B at the ${ASOF_TXT} close vs own five-year median, exact book: ${sg} (median ${pc1(factor)}). Out: Aadhar, Bajaj Housing (listed 2024), Sammaan Capital (loss years). HomeFirst itself ${pc1(P.HOMEFIRST.move)}`, `${n2(ownMed)}x × ${(1 + factor / 100).toFixed(3)} = ${n2(MU.MULT.raw)}x → **${pbMult}x Sep-28E book**`],
        ['3. Growth', `Street multiples (2.6x FY28E) assume EPS growth of ~16-20% and ROE of ~15-16%; we forecast EPS +${n0(F.epsGrowth[1])}-${n0(F.epsGrowth[0])}% and ROE ${n1(F.roe[0])}-${n1(F.roe[2])}%`, 'Same growth; no case for a premium to history'],
        ['4. Peers', `Trailing P/B: Aptus ${n2(P.APTUS.pb)}x (ROE ${n1(P.APTUS.roe)}%), Aadhar ${n2(P.AADHARHFC.pb)}x (${n1(P.AADHARHFC.roe)}%), Aavas ${n2(P.AAVAS.pb)}x (${n1(P.AAVAS.roe)}%), Can Fin ${n2(P.CANFINHOME.pb)}x (${n1(P.CANFINHOME.roe)}%); HomeFirst ${n2(trailPb)}x (${n1(P.HOMEFIRST.roe)}%)`, `${pbMult}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: below Aptus and Aadhar today`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% vs a ${n1(V.ke)}% cost of equity. Justified P/B = (16 − 10) ÷ (${n1(V.ke)} − 10) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Supports ~2.1x near-term book, i.e. ~1.9x Sep-28E book'],
        ['6. Street', `Emkay and Prabhudas Lilladher 2.6x FY28E (= ${n2(X.emkayAtOurBook)}x our Sep-28E book); Arihant 2.17x FY29E`, `Our ${pbMult}x is ~30% below the street`],
      ],
      derivationSource: `Screener.in (prices, book value), company book per share, GAM estimates FY27-28E; HOMEFIRST.mult.js. The forward series uses next-full-year book; applying it to Sep-28E book is mildly conservative.`,
      history: { field: 'bvps', from: '2021-04-01', median: ownMedRule, label: `As-traded median: ${n2(ownMedRule)}x (QIP-neutral ${n2(ownMed)}x)`, title: `One-year-forward P/B as traded: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (own forward P/E median ${n1(MU.HPE.med)}x × HFC P/E move ${pc1(factorPe)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}), gives ₹${n0(peV)}. Justified P/B gives ₹${n0(jpbV)} and residual income ₹${n0(riV)} (${n1(V.ke)}% cost of equity, 16% long-run ROE). All three sit between the rule's {{dcf.tp|inr}} and the 30-Sep price. Put the other way, ₹${n0(price)} implies a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income), slightly above HomeFirst's best year (16.5%, FY25). The stock is roughly fairly priced on fundamentals; the rule lands lower because the whole housing-finance group trades well below its history.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple (flagged rows are the QIP adjustment)', head: ['Variant', 'Multiple (x Sep-28E book)', 'Value (₹)', 'vs CMP', 'Why it is not the base'], wide: [0, 4], rows: [
      { hl: true, cells: [`**Base: QIP-neutral own median (${n2(ownMed)}x) × five-year factor (${pc1(factor)})**`, `${pbMult}x`, '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', 'The rule'] },
      ...MU.SENS.map(s => [`${s.flag ? '⚑ ' : ''}${s.k}`, `${n1(s.m)}x`, `₹${n0(tpAt(s.m))}`, pc1((tpAt(s.m) / price - 1) * 100), s.why]),
    ], source: 'HOMEFIRST.mult.js; GAM Research. ⚑ = share-issue (QIP) rows.' } },
    { p: `**The QIP adjustment matters.** Without it the rule gives ${n1(MU.MULT_RULE.base)}x and ₹${n0(ruleTp)} (${pc1(ruleUp)}, HOLD) instead of {{dcf.tp|inr}} (SELL). The as-traded median mixes FY22-FY24 prices on a pre-QIP book of ₹1,600-2,100 cr with today's book that holds ₹1,250 cr of new capital earning less than the old book did. We think the neutral series is the fairer comparison, but the gap is large and we show it.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MUL.bull}x (own 75th percentile × the sector factor).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +25% / +24% / +23%; net total income ÷ AUM {{F.ntiPct.0|pct}} → {{F.ntiPct.2|pct}}; credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}%; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MUL.bear}x (own 25th percentile × the sector factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 10%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Housing-finance companies at the ${ASOF_TXT} close: P/B and P/E vs their own history`, head: ['Company', 'P/B (x)', 'vs own median', 'P/E (x)', 'vs own median', 'ROE FY26'], rows: [...X.HFC_ALL, 'SAMMAANCAP', 'HOMEFIRST'].map(s => P[s]).map(p => [p.s === 'HOMEFIRST' ? '**Home First Finance**' : shortName(p.s), n2(p.pb), pc1(p.move), p.pe > 0 && p.roe > 0 ? n1(p.pe) : 'n.m.', p.pe > 0 && p.roe > 0 ? pc1(p.peMove) : 'n.m.', `${n1(p.roe)}%`]), source: `Screener.in (book value series, P/E series scaled to the NSE close); medians since 30-Sep-2021, or since listing for Aadhar (Nov-2024 data) and Bajaj Housing. Base set median (five names, HomeFirst excluded): P/B ${pc1(factor)}, P/E ${pc1(factorPe)}. Sammaan Capital shown for reference only (loss years).` } },
  ],
};

module.exports = { valuation, ...require('./HOMEFIRST.part6b') };
