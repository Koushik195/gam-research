// Bank of Baroda report, part 6: valuation (street table, multiple derivation, forward P/B chart, cross-checks,
// scenarios, sensitivities, PSU-bank set). Risks, glossary and statement notes are in part6b.
const X = require('./BANKBARODA.ctx');
const { streetBlocks } = require('./valuation-blend');
const { F, V, AS, n0, n1, n2, pc, pc1, ASOF_TXT, price, mv, pbMult, bvSep28, peMult, epsSep28, PB21, PB5, PB24, PE21, fmPb, fwdPbNow, fwdPeNow, trailPbNow, pe27,
  SET, SET5, LARGE, ALL, own, PS, shortName, setPe, pbBull, pbBear, peBull, peBear, sensRows, rating, ST, bvps26 } = X;

const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = r => `${shortName(r.sym)} ${n2(r.pbNow)}x vs ${n2(r.medTrail)}x (${pc1(r.moveTrail)})`;
const ke = V.ke, S0 = AS.valuation.sustainableRoe, g = AS.valuation.g;
const bks = ['bear', 'base', 'bull'].map(c => (c === 'base' ? bvSep28 : X.SC[c].blend.methods.find(m => m.key === 'pb').metric));
const excl = Object.keys(PS.EXCLUDED).filter(s => s !== 'BANKBARODA'), missing = PS.MEMBERS.filter(s => !PS.have(s));
const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}, inside the street's range`,
  blocks: [
    ...streetBlocks('BANKBARODA', {
      rating, noOurEps: true,
      streetIntro: 'Every broker that discloses a method values Bank of Baroda on **price to adjusted book (P/ABV)**: 0.9x FY28E / Mar-28E adjusted book (Motilal Oswal, Prabhudas Lilladher, Anand Rathi). None of the notes we found adds a separate value for the subsidiaries. Adjusted book deducts net NPA (₹7,017 cr, ~4% of book). We use consolidated book from Screener, which holds the subsidiaries at book and includes revaluation reserves, so our multiples are lower than the street\'s for the same price; they are comparable only with our own history, which uses the same book.',
      street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      ourThesis: 'Core ROA ~1% intact; settlement closed; cheap vs own history',
      streetSource: 'Motilal Oswal, Anand Rathi, PL via DSIJ (25-26 Jul-2026); PL note (25-Jul-2026); Citi, Macquarie, JPMorgan, HSBC via Trade Brains (28-Jul-2026); ICICI Securities via DSIJ index; JM Financial via Swastika (27-Jul-2026). n.d. = not disclosed in the source we found.',
      derivationIntro: `We start from the stock's own one-year-forward P/B (price ÷ consolidated book at the next-but-one March) since April 2021, computed on every weekly close with exact book values, then apply the PSU-bank set's move against its own history (note at the top of SBIN.ctx.js; BoB excluded from its own set). Paid-up capital was unchanged from Mar-2021 to Jun-2026, so no share-issue adjustment is needed. BoB had no loss year in the window (FY21 profit ₹1,548 cr), so the since-Apr-2021 window applies; P/B has no trough years.`,
      derivation: [
        ['1. Its own history', `Forward P/B median ${n2(PB21.med)}x since Apr-2021 (25th-75th percentile ${n2(PB21.p25)}-${n2(PB21.p75)}x; range ${n2(PB21.min)}-${n2(PB21.max)}x; ${PB21.n} weekly points); ${n2(PB24.med)}x since Apr-2024; ${n2(fwdPbNow)}x on ${ASOF_TXT} on our FY28E book. House tool (rounded series): ${fmPb.median}x`, `${n2(PB21.med)}x`],
        ['2. The PSU-bank set\'s move', `Trailing P/B on exact book vs own median since Apr-2021: ${SET.rows.map(mvTxt).join('; ')}. Median ${pc1(SET.move)}. Excluded as distorted: ${excl.map(shortName).join(', ') || 'none'} (loss year or P/E above 100x inside the window)${missing.length ? `; no data: ${missing.map(shortName).join(', ')}` : ''}. BoB itself ${pc1(own.moveTrail)}`, `${n2(PB21.med)}x × ${n2(1 + SET.move / 100)} = ${n2(PB21.med * (1 + SET.move / 100))}x → ${pbMult}x`],
        ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% FY27-29E vs Ke ${n1(ke)}%; justified P/B (${S0} − ${g}) ÷ (${n1(ke)} − ${g}) = ${n2(V.justifiedPb)}x on a ${S0}% long-run ROE`, 'Below 1x unless ROE beats Ke'],
        ['4. Large private banks', `The four large private banks de-rated: ${LARGE.rows.map(mvTxt).join('; ')} (median ${pc1(LARGE.move)})`, 'Sensitivity only: a different peer group'],
        ['5. Street', 'Motilal Oswal, PL, Anand Rathi: 0.9x FY28E adjusted book (standalone, bank definition)', `Our ${pbMult}x on consolidated book ≈ ${n2(pbMult * bvps26 / 251.7)}x on the bank's own book definition (FY26 ₹251.7 vs ₹${n0(bvps26)}): close to 0.9x`],
      ],
      derivationSource: `Screener.in prices to ${ASOF_TXT}; consolidated book FY19-FY26, GAM estimates FY27-29E; peers: Screener book-value series and NSE closes on ${ASOF_TXT}; GAM Research`,
      history: { field: 'bvps', from: '2019-01-01', median: Math.round(PB21.med * 100) / 100, label: `Median since 2021: ${n2(PB21.med)}x`, title: `One-year-forward P/B: our ${pbMult}x vs history`, yearStep: 1, min: 0 },
      crossNote: `**What the cross-checks tell us.** Justified P/B (${n2(V.justifiedPb)}x Sep-27E book) gives ₹${n0(mv('jpb').value)}; residual income (ROE fading to ${S0}% over 8 years) ₹${n0(mv('ri').value)}; P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep28)}: own forward P/E median ${n1(PE21.med)}x × the set's P/E move ${pc1(setPe)}) ₹${n0(mv('pe').value)}. The intrinsic checks sit above our target, the P/E check below it (P/E history since 2021 includes the low-profit FY21-FY22 years). At ₹${n1(price)} the price implies a long-run ROE of ~{{dcf.impliedRoe|pct0}} (residual income).`,
    }),
    { exhibit: { type: 'table', title: 'Sensitivity of the multiple and the book to the method choices', head: ['Variant', 'P/B (x)', 'Value on Sep-28E book (₹)', 'vs CMP'], rows: [
      { hl: true, cells: [`**Base: own median × PSU set move (${SET.syms.length} banks)**`, `**${pbMult}**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**'] },
      ...sensRows.map(([k, x, v]) => [k, n2(x), n0(v), pc1((v / price - 1) * 100)]),
    ], source: 'GAM Research; SBIN.psuset.js; ECL and raise sizes from the Q1FY27 analyst meet' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pbBull}x Sep-28E book (own upper quartile × set move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Advances +{{F.aumGrowth.0|pct0}}/+{{F.aumGrowth.1|pct0}}/+{{F.aumGrowth.2|pct0}}; credit cost {{F.creditCost.0|pct}}-{{F.creditCost.2|pct}}; ROE ~12%; ${pbMult}x Sep-28E book of ₹${n0(bvSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pbBear}x Sep-28E book (${SET.move >= 0 ? 'own median, no re-rating' : 'own lower quartile × set move'}).`],
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'table', title: 'Target sensitivity: P/B multiple × Sep-28E book (₹)', head: ['P/B \\ book', ...bks.map(b => `₹${n1(b)}`)], rows: [-0.1, -0.05, 0, 0.05, 0.1].map(d => { const m = Math.round((pbMult + d) * 100) / 100; return [`${n2(m)}x`, ...bks.map(b => `₹${n0(Math.round(m * b / 5) * 5)}`)]; }), source: 'GAM Research; book columns = bear, base, bull Sep-28E (0.05x steps; the engine grid steps 0.5x, too coarse at 0.7x)' },
      { type: 'table', title: 'Justified P/B value (₹): cost of equity × sustainable ROE', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ ROE', source: `GAM Research; g = ${g}%, book at Sep-27E` },
    ] },
    { p: `**What the price implies.** At ₹${n1(price)} BoB trades at ${n2(trailPbNow)}x FY26 consolidated book (₹${n1(bvps26)}), ${n2(fwdPbNow)}x our FY28E book, ${n1(pe27)}x FY27E EPS (depressed by the settlement) and ${n1(fwdPeNow)}x FY28E EPS. Our target is {{dcf.impliedPb|n2}}x Sep-28E book and {{dcf.impliedPe|n1}}x FY28E EPS.` },
    { exhibit: { type: 'table', title: 'PSU-bank set at the 30-Sep-2026 close (trailing P/B on last published book)', head: ['Bank', 'In the set?', 'P/B (x)', 'Median since Apr-2021 (x)', 'Move', 'Five-year move'], rows: [own, ...SET.rows, ...excl.filter(PS.have).map(PS.bank), ...LARGE.rows].map(r => [r.sym === 'BANKBARODA' ? '**Bank of Baroda**' : shortName(r.sym), r.sym === 'BANKBARODA' ? 'Self (excluded)' : SET.syms.includes(r.sym) ? 'Yes' : PS.EXCLUDED[r.sym] ? 'Excluded: distorted' : 'Large four (sensitivity)', n2(r.pbNow), n2(r.medTrail), pc1(r.moveTrail), pc1(r.moveTrail5)]), source: 'Screener.in book-value series; NSE closes 30-Sep-2026; GAM Research' } },
  ],
};

module.exports = { valuation, ...require('./BANKBARODA.part6b') };
