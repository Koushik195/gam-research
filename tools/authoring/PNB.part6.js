// PNB report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, scenarios,
// sensitivities, PSU-bank set). Risks, glossary and statement notes are in part6b.
const X = require('./PNB.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB5, PBbrk, PEbrk, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SETbrk, LARGE, own, PS, shortName, setPe, pbBull, pbBear, peBull, peBear, sensRows, rating, ST, bvps26, tpMed } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, close to the street median`,
  blocks: [
    ...streetBlocks('PNB', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value PNB on **price to adjusted book (P/ABV)** or book, 0.75-0.9x FY28E or Jun-28E book. Book is the right yardstick for a bank whose earnings swing with credit cycles and one-off recoveries. Net NPA is only ~₹3 a share, so P/B and P/ABV are nearly the same; we use consolidated book, which holds the housing-finance and insurance associates at equity-accounted value.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Clean book, thin margins, ROE at the cost of equity; fairly priced',
      streetSource: 'Motilal Oswal via investmentguruindia (20-Jul-2026); Nirmal Bang note (20-Jul-2026); Citi via univest (3-Jul-2026); JM Financial note (6-May-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from PNB's own one-year-forward P/B (price ÷ consolidated book at the next-but-one March) since April 2021, on every weekly close with exact book values, then apply the PSU-bank set's move against its own history (set note at the top of SBIN.ctx.js; PNB's differences at the top of PNB.ctx.js). The Sep-2024 QIP (₹103.75, ~1.0x book) is inside the window, so the base series is share-issue-neutral for it (before the issue the proceeds are added to price and to pre-issue forward book): ${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x neutral. PNB had no loss year in the window, so the turnaround rule does not apply. **Regime break:** forward P/B was 0.3-0.6x from Apr-2021 to Mar-2023, when ROE was 3-4%, and 0.6-1.1x since Apr-2024 with ROE of 13-15%; we publish on the rule and show the post-break window as a flagged sensitivity.`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PB5.med)}x over five years; ${n2(PBbrk.med)}x since Apr-2024 (flagged); ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU-bank set\'s move', `Trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.entries(PS.EXCLUDED).map(([s, w]) => `${shortName(s)} (${w})`).join('; ')}; PNB itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'Supports ~1.0x only if ROE holds at 13%'],
        ['4. Private banks', `The four large private banks: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'Motilal Oswal 0.9x FY28E ABV; JM Financial 0.8x FY28E book; Nirmal Bang 0.75x Jun-28E ABV', `Our ${pbMult}x consolidated is roughly 0.75-0.8x standalone book (rough arithmetic): in line`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY16-FY26, GAM estimates FY27-29E; PSU-bank set: SBIN.psuset.js (Screener book-value series, NSE closes on ${ASOF_TXT}); GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 100) / 100, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)} and residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}: both higher, because they credit PNB with a ~13% ROE for good, at our ${n1(ke)}% cost of equity. We do not lean on them: PNB earned that ROE in two of the last ten years. P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}; own forward P/E median since Apr-2024 ${n2(PEbrk.med)}x × the set's P/E move ${pc1(setPe)}; earlier years excluded because EPS was ₹2-4) gives ₹${n0(mv('pe').value)}, in line with P/B. The street median is ₹${n1(tpMed)}.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median since Apr-2021 × PSU-set move**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
    ], source: `GAM Research; SBIN.psuset.js. Post-break set move since Apr-2024: ${pc1(SETbrk.move)}` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move); P/E ${peBull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE 12-13%; ${pbMult}x Sep-28E book of ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own median, no set move); P/E ${peBear}x.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...V.sensPrimary.metrics.map((m, i) => `${['Bear', 'Base', 'Bull'][i]} ₹${n1(m)}`)], rows: [0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85].map(x => { const r = [`${n2(x)}x`, ...V.sensPrimary.metrics.map(m => n0(Math.round(x * m / 5) * 5))]; return x === pbMult ? { hl: true, cells: r } : r; }), source: 'GAM Research; steps of 0.05x (the engine grid steps 0.5x, too coarse below 1x book)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} PNB trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS. The ECL transition, if charged to book at once, would cut book by ~₹${n0(X.eclPerShareAfterTax)} a share, ~₹3 of value at ${pbMult}x.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'PNB' ? '**PNB**' : shortName(r.sym), r.sym === 'PNB' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large private (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: `Screener.in book-value series and NSE closes on ${ASOF_TXT}; SBIN.psuset.js` } },
  ],
};

module.exports = { valuation, ...require('./PNB.part6b') };
