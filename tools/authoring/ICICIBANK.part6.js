// ICICI Bank report, part 6: valuation (street table, core multiple derivation, core P/B history, sum of the parts,
// cross-checks, scenarios, sensitivities, large-four set). Risks, glossary and statement notes are in part6b.
const X = require('./ICICIBANK.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc1, ASOF_TXT, price, mv, MU, SET, SET5, MID, own, shortName, coreMult, SOTP, SB, sensRows, rating, STR, bvps26,
  fwdPbNow, trailPbNow, pe27, pe28, coreNow, costPs, DISC, underwrite, tpMed, fmPb, listed } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g, C21 = MU.CORE21, base = coreMult.base;
const step = (a, k) => a.filter((_, i) => i % k === 0 || i === a.length - 1);
const core = step(MU.fwdCore, 2), asTr = new Map(MU.fwdPb.map(([d, v]) => [d, v]));
const histChart = { type: 'line', title: 'Core-bank forward P/B: our 1.55x vs its own history', unit: 'Price less subsidiaries ÷ next year-end book less their cost (x)', x: core.map(p => p[0]),
  series: [{ name: 'Core bank', values: core.map(p => p[1]), fmt: 'x', thin: true }, { name: 'As traded (whole price ÷ book)', values: core.map(p => asTr.get(p[0]) ?? null), fmt: 'x', thin: true }],
  labels: 'last', yearTicks: true, yearStep: 1, min: 1, lines: [{ v: Math.round(C21.med * 100) / 100, text: `Core median ${n2(C21.med)}x` }, { v: base, text: `Our core multiple: ${base}x`, color: '#cf8f1f' }],
  source: 'Screener.in and NSE prices; standalone book; subsidiary prices and stakes (ICICIBANK.mult.js); GAM Research' };

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the sum of the parts gives {{dcf.tp|inr}}; the house rule's large-bank factor drives the SELL`,
  blocks: [
    ...streetBlocks('ICICIBANK', {
      rating, noOurEps: true,
      streetIntro: `Brokers value ICICI Bank as a **sum of the parts**: the bank on price to (core) adjusted book, 2.2-2.7x FY28E or Mar-28E, plus the subsidiaries at ₹225-354 a share. We do the same. Book value is the right yardstick for a bank whose earnings move with credit cycles; ABV is ~2% below book (net NPA ~₹8 a share), so P/B and P/ABV are close. Our report models the standalone bank, so the subsidiaries sit in its book at cost (₹${n1(costPs)} a share) and are valued separately.`,
      street: STR.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Best-in-class bank and group, but the large-bank de-rating caps the multiple the house rule allows',
      streetSource: 'PL Capital and JM Financial notes (19-Jul-2026); Motilal Oswal and Anand Rathi via press summaries (19-20 Jul-2026); Kotak via Kotak PCG (30-Sep-2026); Antique, Equirus, Nirmal Bang via press summaries (20-Apr-2026). n.d. = not disclosed in the source we found.',
      derivationTitle: `Our core-bank multiple: ${base}x, and why`,
      derivationIntro: `We follow the house rule for banks: the stock's own one-year-forward P/B median since April 2021, times the large-four set's move against its own history (members, basis and method per the note at the top of HDFCBANK.ctx.js). Because ICICI's price includes listed subsidiaries worth ~₹${n0(MU.insNow + MU.othersMktPs)} a share at market, we measure the multiple on the **core bank**: price less the insurers at market and the other subsidiaries at their 30-Sep-2026 share of the price (${n1(MU.fOthers * 100)}%), over standalone book less their cost. Otherwise the subsidiaries would be counted twice.`,
      derivationTableTitle: 'Deriving the core-bank multiple',
      derivation: [
        ['1. Its own history', `Core forward P/B median ${n2(C21.med)}x since Apr-2021 (25th-75th percentile ${n2(C21.p25)}-${n2(C21.p75)}x; range ${n2(C21.min)}-${n2(C21.max)}x; ${C21.n} weekly points); ${n2(MU.CORE24.med)}x since Oct-2024; ${n2(coreNow)}x on ${ASOF_TXT}. As traded (whole price ÷ book) the median is ${n2(MU.PB21.med)}x, house tool ${fmPb.median}x`, `${n2(C21.med)}x`],
        ['2. The large-four set\'s move', `Trailing P/B on standalone book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. ICICI itself ${pc1(own.moveTrail)}`, `${n2(C21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(C21.med * (1 + SET.move / 100))}x → ${base}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE (whole standalone book)`, 'Supports a higher multiple than the rule'],
        ['4. Mid-size banks', `The mid-size set (FEDERALBNK.bankset.js) re-rated ${pc1(MID.move)}`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'PL 2.7x core ABV; Anand Rathi 2.5x; JM and Motilal Oswal 2.4x; Antique 2.23x (FY28E / Mar-28E)', `Our ${base}x core is far below all of them`],
      ],
      derivationSource: `Screener.in and NSE prices to ${ASOF_TXT}; standalone book (actual to FY26), GAM estimates FY27-29E; peers: HDFCBANK.largeset.js; GAM Research`,
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)} and residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)} for the standalone bank, with the subsidiaries in at cost; adding our net subsidiary value less their cost (₹${n0(SB.subsNet - costPs)}) takes both to ~₹${n0(mv('jpb').value + SB.subsNet - costPs)}-${n0(mv('ri').value + SB.subsNet - costPs)}. Both are well above the rule's ₹${n0(V.tp)}: the gap is the large-bank de-rating factor, not ICICI's own returns.`,
    }),
    { exhibit: histChart },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ per share)', head: ['Part', 'Basis', 'Base', 'Bull', 'Bear'], wide: [1], rows: [
      ['Sep-28E standalone book', 'Average of FY28E and FY29E', ...['base', 'bull', 'bear'].map(k => n1(SOTP[k].bv28))],
      ['Less: subsidiaries at cost', `₹${n0(X.SUB.costBn.total * 100)} cr`, ...['base', 'bull', 'bear'].map(() => `−${n1(costPs)}`)],
      ['Core book', '', ...['base', 'bull', 'bear'].map(k => n1(SOTP[k].core28))],
      ['× core multiple (x)', 'Base: median × set move; bull: median; bear: lower quartile × set move', ...['base', 'bull', 'bear'].map(k => n2(SOTP[k].mult))],
      { hl: true, cells: ['**Core bank**', '', ...['base', 'bull', 'bear'].map(k => `**${n1(SOTP[k].bank)}**`)] },
      ['Subsidiaries, gross', 'Our targets; unlisted at the PL/JM median', ...['base', 'bull', 'bear'].map(k => n1(SOTP[k].subsGross))],
      [`Less: ${DISC}% holding discount`, 'PL', ...['base', 'bull', 'bear'].map(k => `−${n1(SOTP[k].discPs)}`)],
      { hl: true, cells: ['**Value per share**', '', ...['base', 'bull', 'bear'].map(k => `**${n1(SOTP[k].perShare)}**`)] },
      ['Target (rounded to ₹10)', 'Passed to the model as P/B on Sep-28E book', ...['base', 'bull', 'bear'].map(k => `${n0(SOTP[k].tp)} (${n2(SOTP[k].implied)}x)`)],
    ], source: 'GAM Research (ICICIBANK.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Sensitivity of the value to the method choices', head: ['Variant', 'Value (₹)', 'vs CMP'], rows: [
      { hl: true, cells: [`**Base: core median × large-four move, our subsidiary targets, ${DISC}% discount**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, v]) => [k, n0(v), pc1((v / price - 1) * 100)]),
    ], source: 'GAM Research; HDFCBANK.largeset.js, FEDERALBNK.bankset.js' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${coreMult.bull}x core book.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~16%; ${base}x core book of ₹${n0(SB.core28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${coreMult.bear}x core book.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Value sensitivity: implied P/B × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'P/B \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value, bank only (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} ICICI trades at ${n2(trailPbNow)}x FY26 standalone book (₹${n1(bvps26)}), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E and ${n1(pe28)}x FY28E EPS; the core bank at ${n2(coreNow)}x forward core book, already below its own median of ${n2(C21.med)}x. Our target is {{dcf.impliedPb|n2}}x Sep-28E book. Without the sector factor (own core median 1:1, rounded to ${coreMult.bull}x) we would underwrite ₹${n0(underwrite)}; the street median is ₹${n0(tpMed)}.` },
    { exhibit: { type: 'table', title: 'Large-four set at the 30-Sep-2026 close (trailing P/B on last published standalone book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows].map(r => [r.sym === 'ICICIBANK' ? '**ICICI Bank**' : shortName(r.sym), r.sym === 'ICICIBANK' ? 'Self (excluded)' : 'Yes', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: `Screener.in book-value series; NSE closes 30-Sep-2026; HDFCBANK.largeset.js. Five-year set move ${pc1(SET5.move)}` } },
  ],
};

module.exports = { valuation, ...require('./ICICIBANK.part6b') };
