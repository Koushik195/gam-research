// HDFC Bank report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks, sensitivity,
// scenarios, large-four set) and the sum of the parts. Risks, glossary and statement notes are in part6b.
const X = require('./HDFCBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, MU, SUB, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, MID, own, ownRaw, shortName, sensRows, subsRows, discountSens, coreMult, coreValue, subsNet, subsGross, rating, ST, bvps26 } = X;
const { PB21, PB21raw, PBpost, PB5, PBtraded, PE21 } = MU;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const coreNowX = MU.coreNow / F.bvps[1];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${coreMult}x Sep-28E core book plus subsidiaries gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('HDFCBANK', {
      rating, noOurEps: true,
      streetIntro: 'Every broker note we found values HDFC Bank as a **sum of the parts**: the standalone bank on 2.0-2.1x FY28E (or Mar-28E core) adjusted book, plus the listed and unlisted subsidiaries per share, less a holding discount of 10-20%. The subsidiaries add ₹118-146 a share. Net NPA is ₹12,357 cr (~2% of book), so P/B and P/ABV are nearly the same; we use standalone book.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Franchise intact, ROE ~14%, priced at a decade-low multiple',
      streetSource: 'Motilal Oswal and ICICI Direct notes via DSIJ (19-Jul-2026); Prabhudas Lilladher note (19-Jul-2026). Only three dated notes were found (gap).',
      derivationIntro: `We value the standalone bank on P/B and add the subsidiaries separately, as the street does. For the core bank we built its one-year-forward P/B (price ÷ book at the next-but-one March) on every weekly close since 2016, **after deducting 80% of the subsidiaries' value per share from the price** (listed stakes at that week's close; ERGO, HSL and pre-listing HDB at today's value scaled by book). The HDFC Ltd merger of 1-Jul-2023 is a regime break: per the house rule the series is share-issue-neutral, with pre-merger book scaled by ${n2(MU.k)} (Sep-23 book less Q2FY24 profit ÷ Jun-23 book). It does not move the median (${PB21raw.med.toFixed(3)}x as written, ${PB21.med.toFixed(3)}x adjusted).`,
      derivation: [
        ['1. Its own history (core bank)', `Forward core P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PBpost.med)}x since the merger; ${n2(PB5.med)}x over five years; ${n2(coreNowX)}x on ${ASOF_TXT} on our FY28E book. As traded (with subsidiaries): median ${n2(PBtraded.med)}x; house tool (rounded series) ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The large-four set\'s move', `Trailing standalone P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}; none excluded (no loss years, P/E never above 100x). HDFC Bank itself ${pc1(own.moveTrail)} (excluded as self)`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${coreMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'Supports ~1.7x for the bank alone'],
        ['4. Subsidiaries', `HDFC Life at our ₹710, HDFC AMC at our ₹3,440, HDB Financial at Team A's ₹680, ERGO and HSL at the brokers' median: ₹${n0(subsGross)} a share, ₹${n0(subsNet)} after a 20% holding discount (Motilal Oswal and ICICI Direct use 20%)`, `+₹${n0(subsNet)} = ${n2(subsNet / bvSep28)}x Sep-28E book`],
        ['5. Street', 'Motilal Oswal and PL 2.1x, ICICI Direct 2.0x FY28E core ABV, plus subsidiaries', `Our ${coreMult}x core is below all of them`],
      ],
      derivationSource: `Screener.in standalone prices and book to ${ASOF_TXT}; NSE closes of HDFC Life, HDFC AMC and HDB Financial; GAM estimates FY27-29E; HDFCBANK.mult.js and HDFCBANK.largeset.js`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PBtraded.med * 10) / 10, label: `As traded, median since 2021: ${n2(PBtraded.med)}x`, title: `One-year-forward P/B as traded (with subsidiaries): our ${n2(pbMult)}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** In the engine our primary multiple is the sum of the parts expressed on Sep-28E book: ${coreMult}x + ₹${n0(subsNet)} ÷ ₹${n0(bvSep28)} = ${pbMult.toFixed(4)}x. Justified P/B (${n2(V.justifiedPb)}x Sep-27E book, bank only) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years, bank only) ₹${n0(mv('ri').value)}; both exclude the subsidiaries (~₹${n0(subsNet)}). P/E on the same SOTP basis (core ${MU.peBase}x Sep-28E EPS of ₹${n1(epsSep28)}: own core forward P/E median ${n1(PE21.med)}x × the set's ${pc1(SET.move)}, plus subsidiaries = ${peMult.toFixed(2)}x) gives ₹${n0(mv('pe').value)}, in line with the P/B route.`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the core multiple to the method choices (subsidiaries ₹' + n0(subsNet) + ' a share throughout)', head: ['Variant', 'Core P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: ['**Base: merger-neutral core median since Apr-2021 × large-four move**', `**${n2(coreMult)}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
    ], source: 'GAM Research; values before rounding to ₹10. The post-merger row is the one we watch: HDFC Bank\'s own de-rating (−37%) is more than twice the set\'s.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Core ${MU.coreBull}x Sep-28E book (own median, de-rating unwinds) plus subsidiaries at our values less 20%.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~14%; core ${coreMult}x Sep-28E book of ₹${n0(bvSep28)} plus ₹${n0(subsNet)} of subsidiaries.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Core ${MU.coreBear}x (post-merger lower quartile × the set's move) plus subsidiaries at 80% of market (₹${n0(MU.subsMktNet)}).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: SOTP P/B multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: `GAM Research; multiple includes ~${n2(subsNet / bvSep28)}x of subsidiaries` },
      { type: 'table', title: 'Justified P/B value (₹, bank only): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} HDFC Bank trades at ${n2(trailPbNow)}x FY26 standalone book (₹${n1(bvps26)}), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(fwdPeNow)}x FY28E EPS, all including the subsidiaries. Stripping out 80% of the subsidiaries at market (₹${n0(MU.subsMktNet)} a share), the bank alone is at ${n2(coreNowX)}x FY28E book. At the price, residual income implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} for the whole (bank and subsidiaries at book). Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'Large-four set at the 30-Sep-2026 close (standalone trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [
      ...[own, ...SET.rows].map(r => [r.sym === 'HDFCBANK' ? '**HDFC Bank**' : shortName(r.sym), r.sym === 'HDFCBANK' ? 'Self (excluded)' : 'Yes', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]),
      ['HDFC Bank, rule as written (no merger adjustment)', 'Reference', n2(ownRaw.pbNow), n2(ownRaw.medTrail), pc1(ownRaw.moveTrail), pc1(ownRaw.moveTrail5)],
      ['Set median (excl. HDFC Bank)', '', '', '', `**${pc1(SET.move)}**`, pc1(SET5.move)],
      ['Mid-size set median (FEDERALBNK note; sensitivity)', '', '', '', pc1(MID.move), ''],
    ], source: 'Screener.in standalone book-value series; NSE closes 30-Sep-2026; HDFCBANK.largeset.js; GAM Research' } },
  ],
};

const stake = n => { const r = SUB.rows.find(x => x.name.startsWith(n)); return r ? `${r.stake}%` : '–'; };
const sotp = {
  id: 'sotp', nav: 'Sum of the parts', kicker: 'Valuation', title: `Sum of the parts: the bank ₹${n0(coreValue)}, the subsidiaries ₹${n0(subsNet)} after the discount`,
  blocks: [
    { p: `HDFC Bank owns ${stake('HDFC Life')} of HDFC Life, ${stake('HDFC AMC')} of HDFC AMC, ${stake('HDB')} of HDB Financial, ${stake('HDFC ERGO')} of HDFC ERGO and ${stake('HDFC Securities')} of HDFC Securities at Jun-2026 (Q1FY27 deck). The three listed stakes are valued at our own published targets (HDB at Team A's), not at market, so the target does not move with their daily prices; the two unlisted ones at the median of the three brokers' per-share values. We deduct 20%, as Motilal Oswal and ICICI Direct do (PL uses 10%), because the stakes cannot be sold freely and in size.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ a share of HDFC Bank)', head: ['Part', 'Basis', 'Our value', 'At market / brokers'], rows: [
      ['Standalone bank', `${coreMult}x Sep-28E book of ₹${n0(bvSep28)}`, n0(coreValue), `${n2(coreNowX)}x FY28E book: ₹${n0(MU.coreNow)}`],
      ...subsRows.map(([n, basis, ours, mkt]) => [n, basis, n1(ours), n1(mkt)]),
      ['Subsidiaries, gross', '', n0(subsGross), n0(MU.subsMktNet / 0.8)],
      ['Less 20% holding discount', '', `−${n0(subsGross - subsNet)}`, `−${n0(MU.subsMktNet / 4)}`],
      { hl: true, cells: ['**Total**', '', `**${n0(coreValue + subsNet)}** → {{dcf.tp|inr}}`, `**${n1(price)}** (CMP)`] },
    ], source: 'Q1FY27 presentation (stakes); NSE closes 30-Sep-2026; GAM and Team A targets; Motilal Oswal, PL and ICICI Direct (19-Jul-2026) for ERGO and HSL; GAM Research' } },
    { exhibit: { type: 'table', title: 'Target sensitivity to the holding discount', head: ['Holding discount', 'Value (₹)', 'vs CMP'], rows: discountSens.map(([d, v]) => [`${d}%`, n0(v), pc1((v / price - 1) * 100)]), source: 'GAM Research; before rounding to ₹10' } },
  ],
};

module.exports = { valuation, sotp, ...require('./HDFCBANK.part6b') };
