// Union Bank report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// scenarios, sensitivities, PSU-bank set). Risks, glossary and statement notes are in part6b.
const X = require('./UNIONBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB24, PE21, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, LARGE, own, PS, shortName, setPe, pbBull, pbBear, sensRows, rating, ST, bvps26, ISSUES, uw, uwMult } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} on the rule; we would underwrite ~₹${uw}`,
  blocks: [
    ...streetBlocks('UNIONBANK', {
      rating, noOurEps: true,
      streetIntro: 'Both brokers we found value Union Bank on **price to adjusted book (P/ABV)**, ~1.0x FY28E or Mar-28E adjusted book; neither adds separate value for the life-insurance JV or the AMC. Book is the right yardstick for a bank whose profit swings with the credit cycle. Net NPA is ~₹6.6 a share (~4% of book), so P/B and P/ABV differ by about that; we use consolidated book, which holds the associates at book.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Best balance sheet in its history, but ROE is falling back to the cost of equity',
      streetSource: 'Prabhudas Lilladher Q1FY27 note (16-Jul-2026); HSIE Results Daily via HDFC Sky (16-Jul-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ consolidated book at the next-but-one March) since April 2021, on every weekly close, then apply the PSU-bank set's move against its own history (the note at the top of SBIN.ctx.js; Union excludes itself). **Turnaround rule:** Union lost money in FY18-FY20 and FY21 was its first full profit year, so the window starts 1-Apr-2021, the standard start. **Share issues:** Union sold ₹${n0(ISSUES.reduce((s, x) => s + x.proceeds, 0))} cr of new shares in three QIPs inside the window (+19% shares), two of them below book, so per the house rule the series is share-issue-neutral: before each issue its proceeds are added to market value and, where the forward book does not yet hold them, to book. It barely changes the median (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted).`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PB24.med)}x since Apr-2024; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU-bank set\'s move', `Trailing P/B on last published book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(PS.EXCLUDED).map(shortName).join(', ')} (${Object.values(PS.EXCLUDED).join('; ')}); Union itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'Supports well above the rule, but only if ROE stays at 14%'],
        ['4. Regime break', `Union earned 6-8% ROE in FY21-22 and 15-17% in FY24-26; since Apr-2024 its own median is ${n2(PB24.med)}x (the set fell ${pc1(X.SET24.move)} over that window)`, `Value we would underwrite: ${n2(uwMult)}x → ~₹${uw}`],
        ['5. Street', 'PL 1.0x Mar-28E ABV; HSIE ~1.0x FY28E ABV', `Our ${pbMult}x is well below both`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY16-FY26, GAM estimates FY27-29E; peers: Screener book-value series and NSE closes on ${ASOF_TXT}; BSE QIP filings; GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 10) / 10, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)} and residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}: both well above the price, because they assume a 14% long-run ROE against a ${n1(ke)}% cost of equity. P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) gives only ₹${n0(mv('pe').value)}. The market has never paid Union what the fundamental models say; PSU banks trade at a structural discount for Government ownership. At ₹${n1(price)} the price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income).`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median since Apr-2021 × PSU-set move**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
      ['Own median since Apr-2024, no set factor (the value we would underwrite)', n2(uwMult), n0(uwMult * bvSep28), pc1((uwMult * bvSep28 / price - 1) * 100)],
    ], source: 'GAM Research; SBIN.psuset.js' } },
    { callout: `**Every version of the rule lands at ₹${n0(Math.min(...sensRows.map(r => r[2])))}-${n0(Math.max(...sensRows.map(r => r[2])))}**, below both brokers (₹190-200). We publish on the rule. But Union's history mixes two banks: a post-merger lender with 13.7% GNPA and 6% ROE (FY21) and today's with 2.7% GNPA and 15%+ ROE. On its own post-re-rating history (since Apr-2024) the stock is worth ~₹${uw} on our book, about today's price; that is the value we would underwrite.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}} a year; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}} incl. ECL; ROE ~13%; ${pbMult}x Sep-28E book of ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own median, no set factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      // The engine's grid steps ±0.5x/±1x, which goes negative at a 0.65x multiple (engine gap); we build a ±0.1x grid here.
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book (bear, base, bull)', ...V.sensPrimary.metrics.map(m => `₹${n1(m)}`)], rows: [-0.2, -0.1, 0, 0.1, 0.2].map(d => Math.round((pbMult + d) * 100) / 100).map(x => ({ hl: x === pbMult, cells: [`${n2(x)}x`, ...V.sensPrimary.metrics.map(m => `₹${n0(Math.round(x * m / 5) * 5)}`)] })), source: 'GAM Research; values rounded to ₹5' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} Union trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}; ${n2(own.pbNow)}x on the later book Screener published, which the PSU-set table uses), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'UNIONBANK' ? '**Union Bank**' : shortName(r.sym), r.sym === 'UNIONBANK' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four private (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./UNIONBANK.part6b') };
