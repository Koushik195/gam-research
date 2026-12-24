// Kotak Mahindra Bank report, part 6: valuation (street table, SOTP, multiple derivation, cross-checks, scenarios,
// sensitivities, large-four set). Risks, glossary and statement notes are in part6b.
const X = require('./KOTAKBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc1, ASOF_TXT, price, mv, ST, SOTP, EQ, SUBS, SUBS_HI, SUBS_LO, INV, R_SA, KSUB, subsBookNow, CORE21, CORE5, CORE24, SA21, CONS21,
  SET, own, LS, shortName, pbCore, pbCoreBull, pbCoreBear, pbCons, coreNow, fwdConsNow, trailConsNow, sensRows, rating, consSep28 } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g, sb = SOTP.base;
// The engine carries the SOTP as an equivalent multiple of consolidated book; show it as what it is.
const eqTxt = k => `${{ base: pbCore, bull: pbCoreBull, bear: pbCoreBear }[k]}x core + ₹${n0(SOTP[k].subs)}`;
const relabel = blocks => JSON.parse(JSON.stringify(blocks)
  .replace(`${EQ('base')}x (bull ${EQ('bull')}x, bear ${EQ('bear')}x)`, `${eqTxt('base')} (bull ${eqTxt('bull')}; bear ${eqTxt('bear')}); = ${n2(EQ('base'))}x group book`)
  .replaceAll(`${EQ('base')}x`, `${pbCore}x core + subs`));

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbCore}x core bank book plus ₹${n0(SUBS)} for the subsidiaries gives {{dcf.tp|inr}}`,
  blocks: [
    ...relabel(streetBlocks('KOTAKBANK', {
      rating, noOurEps: true,
      streetIntro: 'Every broker that discloses a method values Kotak as a **sum of the parts (SOTP)**: the standalone bank on price to adjusted book (P/ABV, 1.6-2.0x FY28E or Jun-28E), plus each subsidiary on its own yardstick, less a holding-company discount. Book value is the right yardstick for the bank; the subsidiaries are unlisted, so the street\'s values are the best market-based evidence there is. We follow the same structure.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Cheap against its own history; low ROE and the CEO change explain why',
      streetSource: 'Motilal Oswal via investmentguruindia; ICICI Direct note; PL note; Emkay note (all 19-Jul-2026); ICICI Securities, Axis Direct, Deven Choksey, Geojit targets via Trendlyne (notes not read); Jefferies and Bernstein via Outlook Business (20-Jul-2026). n.d. = not disclosed in the source we found.',
      derivationTitle: `Our SOTP: ${pbCore}x Sep-28E core bank book + ₹${n0(SUBS)} a share`,
      derivationIntro: `We value the **core bank** (standalone book less the ₹${n0(X.C.investmentInSubsCost.value)} cr the bank paid for its subsidiaries) on P/B, and add the subsidiaries at the street's median value. For the multiple we follow the house rule as the large-bank set applies it (note at the top of HDFCBANK.ctx.js): the stock's own one-year-forward P/B since April 2021, moved by the large-four set's re-rating since then. Because the street's SOTP strips the subsidiaries out of the bank multiple, we build the same "core bank" history: on each weekly close since 2016, price less the subsidiaries (their book per share at the time × ${n2(KSUB)}, today's street value ÷ today's book), divided by forward core book (standalone book of the next-but-one March, less ₹${n1(INV)}). The as-traded standalone P/B (the rule as written) is in the sensitivity table.`,
      derivation: [
        ['1. Its own history (core bank)', `Forward core P/B median ${n2(CORE21.med)}x since Apr-2021 (25th-75th percentile ${n2(CORE21.p25)}-${n2(CORE21.p75)}x; range ${n2(CORE21.min)}-${n2(CORE21.max)}x; ${CORE21.n} weekly points); ${n2(CORE5.med)}x since Sep-2021; ${n2(CORE24.med)}x since the RBI restrictions were lifted (Feb-2025); ${n2(coreNow)}x on ${ASOF_TXT} on our FY28E core book`, `${n2(CORE21.med)}x`],
        ['2. The large four\'s move', `Standalone trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Kotak itself ${pc1(own.moveTrail)} (excluded as self)`, `${n2(CORE21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(CORE21.med * (1 + SET.move / 100))}x → ${pbCore}x`],
        ['3. Growth and returns', `Group ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; bank ROE ~12% (Q1FY27); justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'A bank-only ROA of ~2% supports more than 1.55x once capital is used'],
        ['4. Subsidiaries', `Street values net of holding discount: ${Object.entries(X.D.street.subsValues).filter(([k]) => !/^_|median/.test(k)).map(([k, v]) => `${k} ₹${v}`).join(', ')}`, `Median ₹${n0(SUBS)} a share (${n1(KSUB)}x their ₹${n1(subsBookNow)} book)`],
        ['5. Street', 'Bank at 2.0x (MOSL, PL core), ~2.1x (ICICI Direct), 1.6x (Emkay)', `Our ${pbCore}x core is between Emkay and the rest`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; standalone and consolidated book (research/screener-standalone.json, screener.json); GAM estimates FY27-29E; HDFCBANK.largeset.js; GAM Research`,
      crossNote: `**What the cross-checks tell us.** Consolidated P/B (${pbCons}x Sep-28E group book of ₹${n1(consSep28)}: own forward median ${n2(CONS21.med)}x × the set move) gives ₹${n0(mv('pbc').value)}; justified P/B (${n2(V.justifiedPb)}x Sep-27E group book) ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}%) ₹${n0(mv('ri').value)}. The intrinsic checks are well below the price because group ROE (~11.6%) is below our ${n1(ke)}% cost of equity: they say that Kotak is worth its price only if it earns more on its capital or returns some. At ₹${n0(price)} the stock implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income).`,
    })),
    { exhibit: { type: 'table', title: 'Sum of the parts, base case (₹ a share)', head: ['Part', 'Basis', 'Book (₹)', 'Multiple', 'Value (₹)'], rows: [
      ['Core bank', `Sep-28E standalone book ₹${n1(sb.sa)} (group book ₹${n1(sb.cons)} × ${n1(R_SA * 100)}%) less ₹${n1(INV)} cost of subsidiaries`, n1(sb.core), `${pbCore}x`, n0(sb.bank)],
      ['Subsidiaries', 'Street median, net of holding discount', n1(subsBookNow), `${n1(KSUB)}x`, n0(SUBS)],
      { hl: true, cells: ['**Total**', '', '', `= ${n2(EQ('base'))}x group book`, `**${n0(sb.value)} → {{dcf.tp|inr}}**`] },
    ], source: 'GAM Research; KOTAKBANK.ctx.js' } },
    { exhibit: { type: 'table', title: 'Sensitivity to the method choices', head: ['Variant', 'Value (₹)', 'vs CMP'], rows: [
      { hl: true, cells: [`**Base: core forward P/B median × large-four move (${pbCore}x) + ₹${n0(SUBS)}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, v, u]) => [k, n0(v), pc1(u)]),
    ], source: `GAM Research. Rule-as-written row: ${n2(SA21.med)}x as-traded standalone forward P/B median × the set move on Sep-28E standalone book of ₹${n1(sb.sa)}.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbCoreBull}x core book (own upper quartile × set move) + ₹${n0(SUBS_HI)} subsidiaries (highest broker value).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}} a year; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; group ROE ~11.6%; ${pbCore}x core book + ₹${n0(SUBS)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbCoreBear}x core book (own lower quartile × set move) + ₹${n0(SUBS_LO)} subsidiaries (lowest broker value).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: equivalent multiple × Sep-28E group book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'x group book \\ book (bear, base, bull)', source: `GAM Research; ${n2(EQ('base'))}x group book = ${pbCore}x core + ₹${n0(SUBS)}` },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n0(price)} Kotak trades at ${n2(trailConsNow)}x FY26 group book (₹${n1(X.bvps26)}), ${n2(fwdConsNow)}x our FY28E group book, ${n2(own.pbNow)}x the last published standalone book and, after taking out ₹${n0(SUBS)} for the subsidiaries, ${n2(coreNow)}x FY28E core bank book. Our target is {{dcf.impliedPb|n2}}x Sep-28E group book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'The large-four set at the 30-Sep-2026 close (standalone trailing P/B)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows].map(r => [r.sym === 'KOTAKBANK' ? '**Kotak Mahindra**' : shortName(r.sym), r.sym === 'KOTAKBANK' ? 'Self (excluded)' : 'Yes', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in standalone book-value series; NSE closes 30-Sep-2026; HDFCBANK.largeset.js; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./KOTAKBANK.part6b') };
