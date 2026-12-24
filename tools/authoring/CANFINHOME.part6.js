// Can Fin Homes report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, scenarios,
// sensitivities, peers). Risks, glossary and statement notes are in part6b.
const X = require('./CANFINHOME.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, MU, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, HPB, PB5, PE5, fwdPbNow, trailPb, trailPeX,
  P, HFC, shortName, tpAt, rating, ST, shortDate, tpMed, tp12, sens12, streetPbSep28 } = X;

const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const MUL = AS.valuation.blend.methods[0].multiple;
const rowTxt = r => `${shortName(r.s)} ${n2(r.cur)}x vs ${n2(r.med)}x (${pc1(r.move)})`;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the street is 45% higher`,
  blocks: [
    ...streetBlocks('CANFINHOME', {
      rating, noOurEps: true,
      streetIntro: 'Lenders are valued on **price to book value (P/B)**: book value grows steadily with retained profit, and a lender\'s worth depends on how far its return on equity exceeds its cost of equity. The brokers covering Can Fin do not disclose their multiples in the summaries we could read (the full notes are login-gated), but P/B on FY28E book is the method every broker that discloses one uses for housing-finance companies (our Bajaj Housing Finance report: Motilal Oswal, JM Financial, Emkay). We value on P/B on Sep-28E book (half FY28E, half FY29E), the book the market will look at in September 2027.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.stale ? ' — stale' : ''}`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Low-cost, low-loss prime lender; growth stuck at ~11-13%; sector de-rated; fairly priced',
      streetSource: 'Broker reports listed on Trendlyne with rating, target and date; thesis from the public summaries. n.d. = method not disclosed in the sources we could read',
      derivationIntro: `House rule (PLAYBOOK §4/§7b): Can Fin's own one-year-forward P/B median since Apr-2021, adjusted by how far the housing-finance sector's P/B has moved against its own five-year medians at the ${ASOF_TXT} close (exact book values, Can Fin excluded). Book value never collapses, so no years are excluded; Can Fin had no loss years and issued no shares, so no turnaround or share-issue adjustment applies.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next full-year book), 58 house points since Apr-2021: **median ${n2(HPB.med)}x** (p25 ${n2(HPB.p25)}x, p75 ${n2(HPB.p75)}x, range ${n2(HPB.min)}-${n2(HPB.max)}x). By year: ${MU.byFy.map(b => `${b.fy} ${n2(b.med)}x`).join(', ')}. ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book`, `Starting point: ${n2(HPB.med)}x`],
        ['2. Sector move', `HFC trailing P/B at the close vs own five-year median: ${PB5.rows.map(rowTxt).join('; ')}. Median **${pc1(PB5.f)}**. Aadhar (listed May-2024) and Bajaj Housing (Sep-2024) lack five years; Sammaan Capital excluded as distorted (legacy-book losses, book cut ~39% in FY26)`, `${n2(HPB.med)}x × ${n2(1 + PB5.f / 100)} = ${n2(MU.MULT.pb.raw)}x → **${pbMult}x Sep-28E book**`],
        ['3. Growth', `EPS ~flat in FY27E, then +13-15%; book +15% a year. The street's ₹${n0(tpMed)} median implies ${n2(streetPbSep28)}x our Sep-28E book`, 'Growth below the 14% plan does not argue for a premium to history'],
        ['4. Peers', `Trailing P/B (exact book): ${HFC.map(s => `${shortName(s)} ${n2(P[s].pb)}x`).join(', ')}; Can Fin ${n2(trailPb)}x on a ${n1(P.CANFINHOME.roe)}% FY26 ROE`, `${pbMult}x Sep-28E = ${n2(V.tp / F.bvps[0])}x Mar-27E book at the target date: between LIC Housing and PNB Housing`],
        ['5. Returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% (FY27-29E) vs a ${n1(V.ke)}% cost of equity. Justified P/B = (16 − 8) ÷ (${n1(V.ke)} − 8) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'Fundamentals support more than the market pays the sector today'],
        ['Sensitivity', MU.SENS.slice(1).map(s => `${s.k}: ${n2(s.med)}x × ${pc1(s.f)} = ${s.m}x → ₹${n0(tpAt(s.m))}`).join('; '), 'Not used for the target (rule as written); the 12-month row is FLAGGED'],
      ],
      derivationSource: `Screener.in prices and book value (exact, not the 0.1x-rounded P/B chart), NSE closes on ${ASOF_TXT}, GAM Research (tools/authoring/CANFINHOME.mult.js). The forward-P/B chart on exact book is in "The story in charts".`,
      crossNote: `**What the cross-checks tell us.** P/E, derived the same way (own median forward P/E ${n1(MU.HPEX.med)}x on EPS before FY26's one-time tax gains × the same five HFCs' P/E move ${pc1(PE5.f)} = ${peMult}x Sep-28E EPS of ₹${n2(epsSep28)}), gives ₹${n0(peV)}, ${pc((peV / V.tp - 1) * 100)} vs the target. The intrinsic methods are higher: justified P/B ₹${n0(jpbV)} and residual income ₹${n0(riV)} at a ${n1(V.ke)}% cost of equity and a 16% long-run ROE. Put the other way, ₹${n0(price)} prices a long-run ROE of only ~{{dcf.impliedRoe|pct}} (residual income), below anything Can Fin has earned in a decade. The market is not paying for Can Fin's returns because it doubts its growth; the sector rule captures that mood and our target follows it.`,
    }),
    { callout: `**FLAG — the window matters.** The five-year sector factor (${pc1(PB5.f)}) is large because Aavas, Home First and Aptus, whose five-year median P/B is 3.5-4.1x, now trade at 1.9-2.7x. Measured over the last 12 months only, Can Fin's median is ${n2(sens12.med)}x and the seven HFCs moved ${pc1(sens12.f)}, giving ${sens12.m}x and **₹${n0(tp12)}** (a BUY). We publish on the rule as written. Which value would we underwrite? The rule's: Can Fin's own forward P/B has fallen ${Math.round((1 - fwdPbNow / HPB.med) * 100)}% below its median, as much as the sector's, for its own reason (growth stuck near 11%), and nothing in Q1FY27 showed that changing.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MUL.bull}x (own p75 × sector factor).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `AUM +{{F.aumGrowth.0|pct}} / +{{F.aumGrowth.1|pct}} / +{{F.aumGrowth.2|pct}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|n2}}-{{F.creditCost.2|n2}}%; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MUL.bear}x (own p25 × sector factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 8%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Housing-finance companies at the ${ASOF_TXT} close: P/B vs their own history`, head: ['Company', 'P/B (x)', '5-yr median (x)', 'vs 5-yr median', '12-month median (x)', 'P/E (x)', 'ROE FY26'], rows: [...HFC, 'SAMMAANCAP', 'CANFINHOME'].map(s => P[s]).map(p => [p.symbol === 'CANFINHOME' ? '**Can Fin Homes**' : shortName(p.symbol), n2(p.pb), p.pbMed5 ? n2(p.pbMed5) : 'n.m.', p.pbVs5 != null ? pc1(p.pbVs5) : 'n.m.', p.pbMed12 ? n2(p.pbMed12) : '–', p.pe ? n1(p.pe) : 'n.a.', `${n1(p.roe)}%`]), source: `Screener.in book value (exact) and P/E, NSE closes on ${ASOF_TXT}; GAM Research. Base factor = median of the first five rows (${pc1(PB5.f)}). n.m. = under five years listed. Sammaan Capital (distorted) shown for completeness: with it the factor is ${pc1(MU.PBS.f)}.` } },
  ],
};

module.exports = { valuation, ...require('./CANFINHOME.part6b') };
