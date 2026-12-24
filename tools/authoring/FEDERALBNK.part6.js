// Federal Bank report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// scenarios, sensitivities, bank set). Risks, glossary and statement notes are in part6b.
const X = require('./FEDERALBNK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, SC, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB24, PE21, fmPb, fmPe, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, LARGE, ALL9, own, BS, shortName, setPe, pbBull, pbBear, peBull, peBear, sensRows, rating, ST, bvps26 } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; every cross-check is lower`,
  blocks: [
    ...streetBlocks('FEDERALBNK', {
      rating, noOurEps: true,
      streetIntro: 'Every broker that discloses a method values Federal Bank on **price to adjusted book (P/ABV)**, 1.5-2.0x FY28E or Sep-28E book; Anand Rathi adds ₹25 a share for Fedfina and the life insurer. Book value is the right yardstick for a bank whose earnings move with credit cycles. Net NPA is only ~₹2 a share, so P/B and P/ABV are nearly the same; we use consolidated book, which already holds Fedfina and the insurer at book.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Good franchise, ROE at the cost of equity; the re-rating has run ahead',
      streetSource: 'Motilal Oswal and Anand Rathi via DSIJ (17-Jul-2026); PL via investmentguruindia (12-Aug-2026); ICICI Direct note (19-Jul-2026); Nomura via Business Today (4-May-2026); HSIE note (27-Apr-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ book at the next-but-one March) since April 2021, computed on every weekly close with exact book values, then apply the bank set's move against its own history (note at the top of FEDERALBNK.ctx.js). The Blackstone warrants (₹227, ~1.5x book) were issued inside the window, so per the house rule we use a share-issue-neutral series: before the 24-Oct-2025 board approval the proceeds are added to price and to forward book. It barely changes the median (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted).`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PB24.med)}x since Oct-2024; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The bank set\'s move', `Trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(BS.EXCLUDED).map(shortName).join(', ')} (loss years or P/E above 100x inside the window); Federal itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a 14% long-run ROE`, 'Supports ~1.4x only if ROE reaches 14%'],
        ['4. Large banks', `The four large private banks de-rated: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'Motilal Oswal / Anand Rathi 2.0x FY28E, PL 1.8x Sep-28E, ICICI Direct 1.75x FY28E, HSIE 1.5x Mar-28E', `Our ${pbMult}x is below all of them`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY19-FY26, GAM estimates FY27-29E; peers: Screener book-value series and NSE closes on ${ASOF_TXT}; GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 10) / 10, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}; P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}, own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) ₹${n0(mv('pe').value)}. All are below our target, which already sits at the bottom of the street. At ₹${n1(price)} the price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income), above anything Federal has earned since FY15.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median × set move (AU, CUB, KVB)**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
    ], source: 'GAM Research; FEDERALBNK.bankset.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~12%; ${pbMult}x Sep-28E book of ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own median, no re-rating).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} Federal trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}, incl. the warrant money), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'Bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(BS.EXCLUDED).map(BS.bank), ...LARGE.rows].map(r => [r.sym === 'FEDERALBNK' ? '**Federal Bank**' : shortName(r.sym), r.sym === 'FEDERALBNK' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : BS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./FEDERALBNK.part6b') };
