// Bank of Maharashtra report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// post-break flag, scenarios, sensitivities, PSU set). Risks, glossary and statement notes are in part6b.
const X = require('./MAHABANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB21raw, PB5, PBPOST, PE21, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, SETPOST, LARGE, ALLPSU, own, PS, shortName, setPe, pbBull, pbBear, pbPost, underwrite, sensRows, rating, ST, bvps26 } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; the house rule and intrinsic value disagree sharply`,
  blocks: [
    ...streetBlocks('MAHABANK', {
      rating, noOurEps: true,
      streetIntro: 'Brokers that disclose a method value Bank of Maharashtra on **price to adjusted book (P/ABV)** of FY28E / Mar-28E book: HSIE 1.5x (₹90), Systematix 1.5x in April (₹88; ₹96 in July, multiple not disclosed). Ajcon applies 2.25x to current book. Net NPA is only ~₹0.5 a share, so P/B and P/ABV are nearly the same; the bank has no subsidiaries of weight, so no sum of the parts.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Best-run PSU bank, but returns have peaked and the stock trades well above its own history',
      streetSource: 'HSIE note (21-Apr-2026); Systematix via Business Today (07-Jul-2026; Apr-2026 multiple from Business Today 21-Apr-2026); Ajcon note (30-Jul-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ book at the next-but-one March) since April 2021, on every weekly close with exact book values, then apply the PSU-bank set's move against its own history (note at the top of SBIN.ctx.js; Bank of Maharashtra excluded as self). Three QIPs (Jul-2021 ₹404 cr, Jun-2023 ₹1,000 cr, Oct-2024 ₹3,500 cr) were issued inside the window above book, so per the house rule the series is share-issue-neutral: before each issue its proceeds are added to price and, while the forward book does not yet contain them, to book (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted). There were no loss years in the window (the last was FY19), so the turnaround rule does not apply, and P/B has no trough years.`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PBPOST.med)}x since Apr-2023; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU set\'s move', `Trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(PS.EXCLUDED).map(s => `${shortName(s)} (${PS.EXCLUDED[s]})`).join('; ')}; Bank of Maharashtra itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, `Far above ${pbMult}x: see the flag below`],
        ['4. Large banks', `The four large private banks de-rated: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'HSIE and Systematix (April) 1.5x FY28E / Mar-28E adjusted book; Ajcon 2.25x current book', `Our ${pbMult}x is below both`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; book FY19-FY26, GAM estimates FY27-29E; peers: Screener book-value series and NSE closes on ${ASOF_TXT} (SBIN.psuset.js); GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 10) / 10, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}; P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) ₹${n0(mv('pe').value)}. The intrinsic methods say the bank is worth well above the price; the market-history methods say it is worth below it. At ₹${n1(price)} the price implies a long-run ROE of only ~{{dcf.impliedRoe|pct0}} (residual income).`,
    }),
    { h: 'Why we flag the house target, and the value we would underwrite' },
    { p: `The house rule takes the stock's own forward P/B since Apr-2021. In 2021-22 Bank of Maharashtra earned an ROE of 5-9% and traded at 0.7-1.0x forward book; since FY23 its ROE has been 17-23%. The rule's median therefore mixes two different banks, which is why it lands at ${pbMult}x while intrinsic value (justified P/B ${n2(V.justifiedPb)}x) is twice that. It is not a turnaround in the house sense (no loss year after FY19), so we publish on the rule as written (1-Dec regime-break practice) and show the post-break window as a flagged row: own forward median since 1-Apr-2023 (${n2(PBPOST.med)}x) × the set's move over the same window (${pc1(SETPOST.move)}) = ${n2(pbPost)}x, **~₹${n0(underwrite)}** on Sep-28E book. That is the value we would underwrite: it is still ${pc((underwrite / price - 1) * 100)} vs the price, so both readings give the same answer: the stock trades above what its own post-break history and the PSU group's re-rating justify. What would change our mind is evidence that the ~20% ROE survives full tax and slower growth: then the justified-P/B value becomes the better guide.` },
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: share-issue-neutral median since Apr-2021 × PSU set move**', `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
      ['Justified P/B (cross-check, Sep-27E book)', n2(V.justifiedPb), n0(mv('jpb').value), pc1((mv('jpb').value / price - 1) * 100)],
    ], source: 'GAM Research; SBIN.psuset.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; tax to 25%; ROE ~18-21%; ${pbMult}x Sep-28E book of ₹${n1(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (own lower quartile × set move).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} the stock trades at ${n2(trailPbNow)}x FY26 book (₹${n1(bvps26)}, Screener basis; ~2.0x the AR's ₹39.36; ${n2(own.pbNow)}x on Screener's Jun-2026 book-value series of ₹${n2(own.bookNow)}, the basis used for the PSU-set table below), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'MAHABANK' ? '**Bank of Maharashtra**' : shortName(r.sym), r.sym === 'MAHABANK' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; SBIN.psuset.js; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./MAHABANK.part6b') };
