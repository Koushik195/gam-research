// State Bank of India report, part 6: valuation (street table, bank-multiple derivation, core P/B chart, SOTP,
// cross-checks, scenarios, sensitivities, PSU set). Risks, glossary and statement notes are in part6b.
const X = require('./SBIN.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, CORE21, CORE21raw, CORE5, TOT21, fmPb, fwdCoreNow, fwdTotalNow, trailPbNow, SET, SET5, LARGE, ALLPSU, own, PS, shortName,
  bankMult, SOTP, SB, HOLD, sensRows, sensSotp, rating, ST, subsNowPs, coreNowPs } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const coreSer = X.fwdCore.filter(x => x[0] >= '2020-04-01');
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: the bank at ${n2(bankMult.base)}x Sep-28E book plus the listed subsidiaries gives {{dcf.tp|inr}}`,
  blocks: [
    ...streetBlocks('SBIN', {
      rating, noOurEps: true, derivationTitle: `Our bank multiple: ${n2(bankMult.base)}x core book, and why`,
      streetIntro: 'Every broker that discloses a method values SBI as a **sum of the parts**: the standalone bank on **price to adjusted book (P/ABV), 1.4-1.5x FY28E / Mar-28E**, plus the subsidiaries at market or broker multiples, less a holding discount (Motilal Oswal 20%, PL ~15%). Net NPA is ₹18,830 cr, ~₹20 a share, so P/B and P/ABV differ by ~3%; we use P/B on standalone book.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method === 'n/d' ? 'n.d.' : s.method, s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Best-ever balance sheet; fair price on its own history',
      streetSource: 'Motilal Oswal (investmentguruindia, 8-Aug-2026); PL (8-Aug-2026); Anand Rathi (Business Standard, 9-Aug-2026); ICICI Securities (12-Aug-2026); CLSA, HSBC, Bernstein via Outlook Business (10-Aug-2026); Emkay, JM, Systematix via Equentis (10-Aug-2026); DRChoksey via Trendlyne (11-Aug-2026); UBS, Nomura via Upstox (10-Aug-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `SBI's share price contains its listed subsidiaries, so its own P/B history overstates what the market pays for the bank. We therefore build a **core-bank forward P/B**: price less SBI's share of SBI Life, SBI Card and SBI MF at each week's market price after the same ${HOLD}% holding discount we use in the target, divided by standalone book at the next-but-one March (realised FY22-FY26, our FY27E-FY28E). SBI MF had no price before 21-Jul-2026, so its past value moves with HDFC AMC's share price (our proxy). The Jul-2025 QIP (₹817, ~1.6x book) is neutralised per the house rule (proceeds added to price and to pre-issue book); it barely matters (${CORE21raw.med.toFixed(3)}x as written, ${CORE21.med.toFixed(3)}x adjusted). Unlisted SBI General and SBI Caps and the Yes Bank and UTI stakes stay inside the core multiple, as they did throughout the history.`,
      derivation: [
        ['1. Its own history (core bank)', `Core forward P/B median ${n2(CORE21.med)}x since Apr-2021 (25th-75th percentile ${n2(CORE21.p25)}-${n2(CORE21.p75)}x; range ${n2(CORE21.min)}-${n2(CORE21.max)}x; ${CORE21.n} weekly points); ${n2(fwdCoreNow)}x on ${ASOF_TXT} on our FY28E book. Whole stock (no subsidiary deduction) ${n2(TOT21.med)}x median, ${n2(fwdTotalNow)}x now; house tool on the whole stock (rounded series) ${fmPb.median}x`, `${n2(CORE21.med)}x`],
        ['2. The PSU-bank set\'s move', `Trailing P/B vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${Object.keys(PS.EXCLUDED).map(shortName).join(', ')} (loss year or P/E above 100x inside the window); SBI itself ${pc1(own.moveTrail)}`, `${n2(CORE21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(CORE21.med * (1 + SET.move / 100))}x → ${n2(bankMult.base)}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x`, 'The bank earns its cost of equity; the market has never paid the full justified multiple'],
        ['4. Large private banks', `The large four de-rated: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'Core bank 1.4-1.5x FY28E / Mar-28E ABV (Motilal Oswal, Anand Rathi, Systematix 1.5x; PL, ICICI Securities 1.4x)', `Our ${n2(bankMult.base)}x is below all of them`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; standalone book FY22-FY26, GAM estimates FY27-29E; SBI Life, SBI Card, HDFC AMC prices (Screener); peers: Screener book-value series and NSE closes on ${ASOF_TXT}; GAM Research`,
      crossNote: `**What the cross-checks tell us.** On the bank alone, justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)} and residual income (ROE fading to ${S0}%) ₹${n0(mv('ri').value)}, against ₹${n0(SB.bankPs)} for the bank in our SOTP. Intrinsic value is well above what the market has paid for SBI's core bank in five years: the gap is the price of state ownership. Adding the subsidiaries (₹${n0(SB.subsNetPs)}) to the residual-income value would give ~₹${n0(mv('ri').value + SB.subsNetPs)}, close to the street; we do not use it because the market has not, in any sustained way since 2021, priced the bank there.`,
    }),
    { pair: [
      { type: 'line', title: `Core-bank forward P/B: our ${n2(bankMult.base)}x vs history`, unit: '(Price − 80% of listed subsidiaries) ÷ next-but-one March standalone book (x)', x: coreSer.map(x => x[0]), series: [{ name: 'Core forward P/B', values: coreSer.map(x => Math.round(x[1] * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(CORE21.med * 100) / 100, text: `Median since 2021: ${n2(CORE21.med)}x` }, { v: bankMult.base, text: `Our multiple: ${n2(bankMult.base)}x`, color: '#cf8f1f' }], source: 'Screener.in prices; SBI Life, SBI Card, HDFC AMC prices; book FY20-FY26, GAM estimates FY27-28E; GAM Research' },
      { type: 'hbar', title: 'Sum of the parts: the bank is ~four-fifths of the value', unit: '₹ per SBI share (base case; subsidiaries after the holding discount)', x: SB.parts.map(p => p.name.replace(/ \(.*/, '')), series: [{ name: 'Value', values: SB.parts.map((p, i) => Math.round(i === 0 ? p.perShare : p.perShare * (1 - HOLD / 100))), fmt: 'num' }], labels: 'all', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Sum of the parts (₹ per SBI share)', head: ['Part', 'Method', 'Bear', 'Base', 'Bull'], rows: [
      ...SB.parts.map((p, i) => [p.name, i === 0 ? `P/B ${n2(bankMult.bear)} / ${n2(bankMult.base)} / ${n2(bankMult.bull)}x Sep-28E book (₹${n0(SOTP.bear.bv28)} / ${n0(SB.bv28)} / ${n0(SOTP.bull.bv28)})` : i === 3 ? p.method : `GAM bear / target / bull (${p.key === 'life' ? 'SBI Life' : 'SBI Card'})`, n1(SOTP.bear.parts[i].perShare), n1(p.perShare), n1(SOTP.bull.parts[i].perShare)]),
      [`Less ${HOLD}% holding discount on subsidiaries`, '', `−${n1(SOTP.bear.discPs)}`, `−${n1(SB.discPs)}`, `−${n1(SOTP.bull.discPs)}`],
      { hl: true, cells: ['**Value per share**', '', `**${n1(SOTP.bear.perShare)}**`, `**${n1(SB.perShare)}**`, `**${n1(SOTP.bull.perShare)}**`] },
      ['Implied multiple of standalone Sep-28E book (carried into the engine)', '', `${n2(SOTP.bear.implied)}x`, `${n2(SB.implied)}x`, `${n2(SOTP.bull.implied)}x`],
    ], source: 'GAM Research; SBIN.ctx.js / SBIN.sotp.js. Target rounded to ₹5.' } },
    { exhibit: { type: 'table', title: 'Sensitivity to the method choices', head: ['Variant', 'Bank P/B (x)', 'Value (₹/share)', 'vs CMP'], rows: [
      { hl: true, cells: [`**Base: core median × PSU set move; subsidiaries less ${HOLD}%**`, `**${n2(bankMult.base)}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
      ...sensSotp.map(([k, v]) => [k, n2(bankMult.base), n0(v), pc1((v / price - 1) * 100)]),
      ['Street core multiple (1.45x) with our subsidiaries', '1.45', n0(1.45 * SB.bv28 + SB.subsNetPs), pc1(((1.45 * SB.bv28 + SB.subsNetPs) / price - 1) * 100)],
    ], source: 'GAM Research; SBIN.psuset.js. Unrounded multiples in the variant rows.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Bank at ${n2(bankMult.bull)}x (own upper quartile × set move); SBI Life and SBI Card at our bull values.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~15%; bank ${n2(bankMult.base)}x Sep-28E book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Bank at ${n2(bankMult.bear)}x (own median, no set move); SBI Life and SBI Card at our bear values.`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: implied SOTP multiple × Sep-28E book (₹)', grid: 'dcf.sensPrimary.grid', rowsRef: 'dcf.sensPrimary.mults', colsRef: 'dcf.sensPrimary.metrics', rowFmt: 'x', colFmt: 'inr1', corner: 'Multiple \\ book (bear, base, bull)', source: 'GAM Research' },
      { type: 'table', title: 'Justified P/B value of the bank (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, standalone book at Sep-27E; excludes the subsidiaries` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} SBI trades at ${n2(trailPbNow)}x FY26 standalone book and ${n2(fwdTotalNow)}x our FY28E book. Strip out the listed subsidiaries at market less ${HOLD}% (₹${n0(subsNowPs * (1 - HOLD / 100))} a share) and the core bank is priced at ₹${n0(coreNowPs)}, ${n2(fwdCoreNow)}x FY28E book, a little above its ${n2(CORE21.med)}x median. Our target is {{dcf.impliedPb|n2}}x Sep-28E standalone book and {{dcf.impliedPe|n1}}x FY28E EPS for the whole group.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...Object.keys(PS.EXCLUDED).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'SBIN' ? '**SBI (standalone)**' : shortName(r.sym), r.sym === 'SBIN' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; GAM Research (SBIN.psuset.js; note at the top of SBIN.ctx.js). SBI here is on the Jun-2026 book published with Q1FY27 (7-Aug-2026), hence 1.56x, vs 1.63x on FY26 book elsewhere in the report' } },
  ],
};

module.exports = { valuation, ...require('./SBIN.part6b') };
