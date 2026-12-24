// LIC Housing Finance report, part 6: valuation (street table, multiple derivation on exact book, own forward P/B chart,
// cross-checks, sensitivity rows incl. the 12-month window and the issue-neutral adjustment, scenarios, HFC peers).
// Risks, glossary and statement notes are in part6b.
const X = require('./LICHSGFIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, fwdPbNow, trailPb, HPB, HPB_RAW, HPB12, PB5, OWN5, PB12, PB_LEND, RC, PE5, OWNPE, HPE, MULT, SENS,
  SET, RECENT, PEERS, P, shortName, rating, ST, tpMed, tpAt, up, r5, under, s12, streetAtOurBook, byFy, nPre, PREF } = X;
const jpbV = mv('jpb').value, riV = mv('ri').value, peV = mv('pe').value;
const sd = s => { const [y, m, dd] = s.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const f2 = v => (v == null || !Number.isFinite(v) ? 'n.a.' : n2(v)), f1 = v => (v == null || !Number.isFinite(v) || v === 0 ? 'n.a.' : n1(v));
const mvTxt = r => `${shortName(r.s)} ${n2(r.cur)}x vs ${n2(r.med)}x (${pc(r.move)})`;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} by our rule; the street's 0.6x gives ~₹${n0(streetAtOurBook)}`,
  blocks: [
    ...streetBlocks('LICHSGFIN', {
      rating, noOurEps: true,
      streetIntro: `Housing-finance companies are valued on **price to book value (P/B)**, and every broker note we found after Q1FY27 does so: Motilal Oswal and Emkay at 0.6x FY28E book (₹580 each), PL Capital at 0.6x Mar-28E adjusted book (₹550, cut from 0.7x). We apply P/B to the book the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), ₹${n1(bvSep28)} a share.`,
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method, s.multiple, s.on, s.thesis]),
      ourThesis: 'Slow growth, a falling margin and ROE below the cost of equity; the sector rule gives SELL, fundamentals say fair value',
      streetSource: 'Motilal Oswal via InvestmentGuru (4-Aug-2026); Emkay Q1FY27 result update (PDF, 1-Aug-2026); PL Capital Q1FY27 result update (PDF, 31-Jul-2026)',
      derivationIntro: `Rule (PLAYBOOK §4, §7b, §7c): LICHFL's own one-year-forward P/B median since April 2021, times the median move of the listed housing-finance peers' P/B against their own five-year medians on ${ASOF_TXT} (excluding LICHFL), rounded to 0.05x. No growth or returns adjustment and no blend with LICHFL's own de-rating. Both are on exact book per share: Screener's P/B chart is rounded to 0.1x, which at 0.5-0.8x is a 15-20% error.`,
      derivation: [
        ['1. Its own history', `Forward P/B (price ÷ next March's book) since Apr-2021: median ${n2(HPB.med)}x (${HPB.n} points; 25th-75th percentile ${n2(HPB.p25)}-${n2(HPB.p75)}x; range ${n2(HPB.min)}-${n2(HPB.max)}x). By year: ${byFy.map(x => `${x[0]} ${n2(x[1])}x`).join(', ')}. The ${nPre} points before the Sep-2021 allotment are share-issue-neutral (as-traded median ${n2(HPB_RAW.med)}x: no difference). On ${ASOF_TXT}: ${n2(trailPb)}x FY26 book, ${n2(fwdPbNow)}x our FY28E book`, `Starting point ${n2(HPB.med)}x`],
        ['2. Sector move (five HFCs)', `Trailing P/B at the close vs own median since 30-Sep-2021, exact book: ${PB5.rows.map(mvTxt).join('; ')}. Median ${pc1(PB5.f)}. Aadhar and Bajaj Housing (listed 2024) have no five-year median; Sammaan Capital excluded (losses FY25-26)`, `${n2(HPB.med)}x × ${(1 + PB5.f / 100).toFixed(3)} = ${n2(MULT.raw)}x ≈ **${pbMult}x Sep-28E book**`],
        ['3. LICHFL itself (not used)', `${n2(OWN5.cur)}x vs its own five-year median ${n2(OWN5.med)}x: ${pc(OWN5.move)}. The peers fell further because most of them started from 3.5-4x in 2021-22`, 'The rule applies the sector move, not our own (§7c)'],
        ['4. Window check (flagged)', `Last 12 months: own median ${n2(HPB12.med)}x × the seven HFCs' move vs their 12-month medians (${pc1(PB12.f)})`, `${s12.m}x → ₹${n0(under)} (${up(under)}); not used, but the value we would underwrite`],
        ['5. Returns', `ROE ${n1(F.roe[0])}% / ${n1(F.roe[1])}% / ${n1(F.roe[2])}% (FY27-29E) vs ${n1(V.ke)}% cost of equity; justified P/B = (12 − 7) ÷ (${n1(V.ke)} − 7) = ${n2(V.justifiedPb)}x Sep-27E book (₹${n0(jpbV)})`, 'ROE below Ke: below book is right; 0.45x is harsh'],
        ['6. Street', `Three notes at 0.6x FY28E/Mar-28E book; median target ₹${n0(tpMed)}`, `0.6x on our FY28E book = ₹${n0(streetAtOurBook)}`],
      ],
      derivationSource: `Screener.in prices and 'Book value' series to ${ASOF_TXT}; NSE close; LICHFL book from the model (GAM estimates FY27-28E); LICHSGFIN.mult.js.`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median since 2021 ${n1(HPE.med)}x × the five HFCs' P/E move ${pc1(PE5.f)}) gives ₹${n0(peV)}, consistent with the P/B rule because both carry the sector's de-rating. The fundamental checks are far higher: justified P/B ₹${n0(jpbV)}, residual income ₹${n0(riV)}. At ₹${n0(price)} the market already prices a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income) against our 12%. **Read honestly: the rule says SELL because housing-finance stocks have de-rated by a third against their own history; on its own fundamentals LICHFL looks fairly priced to slightly cheap.**`,
    }),
    { pair: [
      { type: 'line', title: `Own forward P/B on exact book: median ${n2(HPB.med)}x since 2021`, unit: 'Price ÷ next full-year book per share (x)', x: X.sPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: X.sPb.map(x => +x[1].toFixed(2)), fmt: 'n2', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0.3, lines: [{ v: HPB.med, text: `Median ${n2(HPB.med)}x` }, { v: pbMult, text: `Our ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; book from the model; issue-neutral before Sep-2021' },
      { type: 'hbar', title: 'HFC peers: P/B now vs five-year median', unit: 'Move of trailing P/B vs own median since 30-Sep-2021 (%)', x: [...PB5.rows.map(r => shortName(r.s)), 'LICHFL (not in the factor)'], series: [{ name: 'Move', values: [...PB5.rows.map(r => +r.move.toFixed(1)), +OWN5.move.toFixed(1)], fmt: 'pct' }], labels: 'all', highlight: 'LICHFL (not in the factor)', source: 'Screener.in prices and book value; NSE close 30-Sep-2026' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivity rows (not used for the target)', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Value (₹)', 'vs CMP'], wide: [0], rows: SENS.map((s, i) => (i === 0 ? { hl: true, cells: [`**${s.k}**`, n2(s.med), pc1(s.f), `**${s.m}x**`, '**{{dcf.tp|inr}}**', '**{{dcf.upside|chg}}**'] } : [s.k, n2(s.med), pc1(s.f), `${s.m}x`, n0(tpAt(s.m)), up(tpAt(s.m))])).concat([
      ['Street multiple on our book (0.6x FY28E)', '–', '–', '0.6x FY28E', n0(streetAtOurBook), up(streetAtOurBook)],
      ['Justified P/B (cross-check)', '–', '–', `${n2(V.justifiedPb)}x Sep-27E`, n0(jpbV), up(jpbV)]]), source: `GAM Research (LICHSGFIN.mult.js). Values = multiple × our Sep-28E book (₹${n1(bvSep28)}), rounded to ₹5. The issue-neutral adjustment changes the own median by ${n2(HPB.med - HPB_RAW.med)}x.` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bull}x (75th percentile of own forward P/B × sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Book +{{F.aumGrowth.0|pct0}} / +{{F.aumGrowth.1|pct0}} / +{{F.aumGrowth.2|pct0}}; NIM {{F.nim.0|pct}} → {{F.nim.2|pct}}; credit cost {{F.creditCost.0|pct}} → {{F.creditCost.2|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}; ${pbMult}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${AS.valuation.blend.methods[0].multiple.bear}x (25th percentile × sector move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B (x) \\ book (bear, base, bull)', ...V.sensPrimary.metrics.map(m => `₹${n1(m)}`)],
        rows: [0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.7].map(x => [x === pbMult ? `**${x.toFixed(2)}**` : x.toFixed(2), ...V.sensPrimary.metrics.map(m => { const v = r5(x * m); return x === pbMult && m === bvSep28 ? `**₹${n0(v)}**` : `₹${n0(v)}`; })]),
        source: 'GAM Research. Steps of 0.05x (the engine grid steps 0.5x, too coarse for a sub-1x P/B); 0.6x is the street multiple.' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: 'GAM Research; g = 7%, book at Sep-27E' },
    ] },
    { exhibit: { type: 'table', title: `Housing-finance peers at the ${ASOF_TXT} close`, head: ['Company', 'Role', 'Total assets FY26 (₹ cr)', 'ROE FY26', 'ROA FY26', 'P/B (x)', '5-yr median P/B', 'Move', 'P/E (x)', 'P/E move'], rows: PEERS.map(p => [p.s === 'LICHSGFIN' ? '**LIC Housing Finance**' : shortName(p.s), p.s === 'LICHSGFIN' ? 'Subject' : SET.includes(p.s) ? 'In the factor' : 'Listed 2024: 12-month only', n0(p.assets), `${n1(p.roe)}%`, `${n2(p.roa)}%`, f2(p.pb), RECENT.includes(p.s) ? 'n.a.' : f2(p.pbMed), RECENT.includes(p.s) ? `${pc(p.pbMove)} (12m)` : pc(p.pbMove), f1(p.pe), p.peMove ? pc(p.peMove) : 'n.a.']).concat([['**Median, five HFCs**', '', '', '', '', '', '', `**${pc1(PB5.f)}**`, '', `**${pc1(PE5.f)}**`]]), source: 'Screener.in (basis as fetched: PNB Housing, Aptus, Aadhar consolidated; others standalone); P/B on exact book; P/E from Screener scaled to the close. Ten diversified NBFCs (Team A lender set) move: ' + pc1(PB_LEND.f) } },
  ],
};

module.exports = { valuation, ...require('./LICHSGFIN.part6b') };
