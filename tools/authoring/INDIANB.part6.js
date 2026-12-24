// Indian Bank report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, scenarios,
// sensitivities, PSU set). Risks, glossary and statement notes are in part6b.
const X = require('./INDIANB.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB5, PB24, PE21, PByr, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, LARGE, ALL, own, PS, shortName, setPe, pbBull, pbBear, sensRows, rating, ST, bvps26, underwrite } = X;
const bks = ['bear', 'base', 'bull'].map(c => (c === 'base' ? bvSep28 : X.SC[c].blend.methods.find(m => m.key === 'pb').metric));

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}} on our rule; returns support ~₹${n0(underwrite)}`,
  blocks: [
    ...streetBlocks('INDIANB', {
      rating, noOurEps: true,
      streetIntro: 'Every broker that discloses a method values Indian Bank on **price to adjusted book (P/ABV) or book (P/B)**, 1.24-1.5x FY28E, Sep-28E or FY29E book. No broker adds subsidiaries separately (they are small). Net NPA is only ~₹7 a share, so P/B and P/ABV are nearly the same. Note that brokers use the company\'s book per share (which excludes revaluation and some other reserves); we use Screener\'s consolidated book for both our history and our target, so our multiples look lower for the same price.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Clean bank, fairly priced on returns; expensive against its own history',
      streetSource: 'Motilal Oswal, PL and Emkay via investmentguruindia; Anand Rathi and SBICAP via DSIJ; ICICI Direct and Arihant notes; YES Securities via a Hindu BusinessLine report (10-14 Jul-2026, 21-Aug-2026, 12-May-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ consolidated book at the next-but-one March) since April 2021, on every price point with exact book values, then apply the PSU-bank set's move against each bank's own history (note at the top of SBIN.ctx.js). The QIPs of Jun-2021 (₹142.15, ~0.4x book) and Dec-2023 (₹394, ~1.0x book) fall inside the window, so per the house rule the series is share-issue-neutral (proceeds added to market value, and to book until the forward book contains them); it barely matters (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted). **Regime break, flagged:** the forward P/B median was ${n2(PByr[0][1])}x in 2021, ${n2(PByr[1][1])}x in 2022, ${n2(PByr[2][1])}x in 2023, ${n2(PByr[3][1])}x in 2024, ${n2(PByr[4][1])}x in 2025 and ${n2(PByr[5][1])}x in 2026: PSU banks were re-rated as their books were cleaned up. The rule as written averages across that break; we publish on it and show the post-2024 window as a sensitivity.`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} price points); ${n2(PB24.med)}x since Apr-2024; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU set\'s move', `Trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(PS.EXCLUDED).map(s => `${shortName(s)} (${PS.EXCLUDED[s]})`).join('; ')}; Indian Bank itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, `Supports ~${n2(V.justifiedPb)}x Sep-27E book: well above the rule`],
        ['4. Large private banks', `The four large private banks de-rated: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'Anand Rathi 1.5x FY28E ABV; Motilal Oswal 1.4x Mar-28E ABV; YES 1.4x FY28E; ICICI Direct and PL 1.3x; Arihant 1.24x FY29E (company-basis book)', `Their targets are ${n2(X.tpLo / F.bvps[1])}-${n2(X.tpHi / F.bvps[1])}x our FY28E consolidated book; our ${pbMult}x is below all of them`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY19-FY26, GAM estimates FY27-29E; peers: Screener book-value series and NSE closes on ${ASOF_TXT} (SBIN.psuset.js); GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 10) / 10, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years, Ke ${n1(ke)}%) ₹${n0(mv('ri').value)}; P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) ₹${n0(mv('pe').value)}. The two return-based checks sit ~₹${n0(underwrite - V.tp)} above our rule-based target and close to the price: at ₹${n1(price)} the market implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income), about what we assume. **The value we would underwrite is ~₹${n0(underwrite)}** (average of the two), i.e. the stock is fairly priced on its returns; the rule's ${rating} comes from anchoring on a history that was mostly spent at 0.4-0.7x book. The P/E cross-check is low because the set's P/E fell as PSU earnings rose faster than prices.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median since Apr-2021 × PSU set move**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
      ['Justified P/B / residual income average (what we would underwrite)', n2(underwrite / bvSep28), n0(underwrite), pc1((underwrite / price - 1) * 100)],
    ], source: 'GAM Research; SBIN.psuset.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~14-16%; ${pbMult}x Sep-28E book of ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own median, no factor).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book (bear, base, bull)', ...bks.map(b => `₹${n1(b)}`)], rows: [-0.2, -0.15, -0.1, -0.05, 0, 0.05, 0.1, 0.15, 0.2].map(d => { const m = Math.round((pbMult + d) * 100) / 100; const r = [`${n2(m)}x`, ...bks.map(b => `₹${n0(Math.round(m * b / 5) * 5)}`)]; return d === 0 ? { hl: true, cells: r } : r; }), source: 'GAM Research; book columns = bear, base, bull Sep-28E (0.05x steps; the engine grid steps 0.5x, too coarse at 0.85x)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} Indian Bank trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS, with a ~2.3% dividend yield on the FY26 dividend (₹18.25). Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the move?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'INDIANB' ? '**Indian Bank**' : shortName(r.sym), r.sym === 'INDIANB' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; SBIN.psuset.js; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./INDIANB.part6b') };
